export const chunkSize = 3 * 1024 * 1024;
export const maximumVideo = 16 * 1024 * 1024;
export const maximumOther = 8 * 1024 * 1024;
const dailyBudget = 256 * 1024 * 1024;
const mediaId = /^[a-f0-9-]{36}$/;
export const acceptedTypes = ["image/jpeg", "image/png", "image/webp", "application/pdf", "video/mp4", "video/webm"];

export function error(status, message) {
  return Object.assign(new Error(message), { status });
}

function matchesType(data, type) {
  const buffer = Buffer.from(data);
  const prefix = buffer.subarray(0, 12);
  const hex = prefix.toString("hex");
  switch (type) {
    case "image/jpeg": return hex.startsWith("ffd8ff");
    case "image/png": return hex.startsWith("89504e470d0a1a0a");
    case "image/webp": return prefix.subarray(0, 4).toString() === "RIFF" && prefix.subarray(8).toString() === "WEBP";
    case "application/pdf": return prefix.subarray(0, 5).toString() === "%PDF-";
    case "video/mp4": return prefix.subarray(4, 8).toString() === "ftyp";
    case "video/webm": return hex.startsWith("1a45dfa3");
    default: return false;
  }
}

export async function reserveUpload(store, type, size) {
  const maximum = typeof type === "string" && type.startsWith("video/") ? maximumVideo : maximumOther;
  if (!acceptedTypes.includes(type) || !Number.isSafeInteger(size) || size < 12 || size > maximum) {
    throw error(400, `Choose a supported file up to ${maximum / 1024 / 1024} MiB.`);
  }
  const bucket = `budgets/${new Date().toISOString().slice(0, 10)}`;
  for (let attempt = 0; attempt < 4; attempt++) {
    const previous = await store.getWithMetadata(bucket, { type: "json" });
    const used = previous?.data?.bytes || 0;
    if (used + size > dailyBudget || (previous?.data?.count || 0) >= 150) {
      throw error(429, "Today’s upload allowance has been reached. Existing projects can still be edited.");
    }
    const next = { bytes: used + size, count: (previous?.data?.count || 0) + 1 };
    const result = await store.setJSON(bucket, next, previous ? { onlyIfMatch: previous.etag } : { onlyIfNew: true });
    if (result.modified) {
      const id = crypto.randomUUID();
      await store.setJSON(`pending/${id}`, { type, size, chunks: Math.ceil(size / chunkSize), expires: Date.now() + 30 * 60 * 1000 });
      return id;
    }
  }
  throw error(409, "Several uploads started at once. Try again.");
}

async function pending(store, id) {
  if (!mediaId.test(id)) throw error(404, "Upload not found.");
  const upload = await store.get(`pending/${id}`, { type: "json" });
  if (!upload || upload.expires <= Date.now()) throw error(410, "The upload expired. Select the file again.");
  return upload;
}

export async function acceptChunk(store, request, id, index) {
  const upload = await pending(store, id);
  if (!Number.isInteger(index) || index < 0 || index >= upload.chunks) throw error(400, "Invalid upload part.");
  const data = await request.arrayBuffer();
  const expected = Math.min(chunkSize, upload.size - index * chunkSize);
  if (data.byteLength !== expected || (index === 0 && !matchesType(data, upload.type))) throw error(400, "This file does not match its selected type or size.");
  await store.set(`parts/${id}/${index}`, data, { onlyIfNew: true });
}

export async function finishUpload(store, id) {
  if (!mediaId.test(id)) throw error(404, "Upload not found.");
  if (await store.get(`files/${id}`, { type: "json" })) return `/portfolio-media/${id}`;
  const upload = await pending(store, id);
  const parts = await Promise.all(Array.from({ length: upload.chunks }, (_, index) => store.getMetadata(`parts/${id}/${index}`)));
  if (parts.some((part) => !part)) throw error(409, "Upload is incomplete.");
  const { type, size, chunks } = upload;
  await store.setJSON(`files/${id}`, { type, size, chunks }, { onlyIfNew: true });
  await store.delete(`pending/${id}`);
  return `/portfolio-media/${id}`;
}

export async function serveMedia(store, request, id) {
  if (!mediaId.test(id)) throw error(404, "Media not found.");
  const media = await store.get(`files/${id}`, { type: "json" });
  if (!media) throw error(404, "Media not found.");

  const range = request.headers.get("Range");
  const match = range?.match(/^bytes=(\d*)-(\d*)$/);
  const suffix = match && match[1] === "" && match[2] !== "";
  const first = suffix ? Math.max(0, media.size - Number(match[2])) : Number(match?.[1] || 0);
  const last = Math.min(media.size - 1, !suffix && match?.[2] ? Number(match[2]) : media.size - 1);
  if ((range && (!match || (!match[1] && !match[2]))) || first >= media.size || first > last) {
    return new Response(null, { status: 416, headers: { "Content-Range": `bytes */${media.size}` } });
  }

  const headers = new Headers({
    "Content-Type": media.type, "Content-Length": String(last - first + 1), "Accept-Ranges": "bytes",
    "Cache-Control": "public, max-age=31536000, immutable", "X-Content-Type-Options": "nosniff",
  });
  if (media.type === "application/pdf") headers.set("Content-Disposition", 'attachment; filename="kiran-nagane-resume.pdf"');
  if (range) headers.set("Content-Range", `bytes ${first}-${last}/${media.size}`);
  if (request.method === "HEAD") return new Response(null, { status: range ? 206 : 200, headers });

  let index = Math.floor(first / chunkSize);
  const finalIndex = Math.floor(last / chunkSize);
  const body = new ReadableStream({
    async pull(controller) {
      const data = await store.get(`parts/${id}/${index}`, { type: "arrayBuffer" });
      if (!data) throw new Error("A published media part is missing.");
      const start = index * chunkSize;
      controller.enqueue(new Uint8Array(data, Math.max(0, first - start), Math.min(data.byteLength, last - start + 1) - Math.max(0, first - start)));
      if (++index > finalIndex) controller.close();
    },
  });
  return new Response(body, { status: range ? 206 : 200, headers });
}
