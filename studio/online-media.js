import { acceptedTypes, chunkSize, maximumOther, maximumVideo } from "./cloud-storage.mjs";

function validate(file) {
  const type = file.type.split(";")[0];
  const maximum = type.startsWith("video/") ? maximumVideo : maximumOther;
  if (!acceptedTypes.includes(type) || file.size < 12 || file.size > maximum) {
    throw new Error(`Choose a supported file up to ${maximum / 1024 / 1024} MiB.`);
  }
  return type;
}

export async function uploadOnline(api, file) {
  const type = validate(file);
  const { id } = await api("upload", "POST", { type, size: file.size });
  for (let offset = 0; offset < file.size; offset += chunkSize) {
    await api(`upload?id=${id}&part=${offset / chunkSize}`, "PUT", file.slice(offset, offset + chunkSize));
  }
  return api(`upload?id=${id}`, "POST");
}

function ready(video, event, start) {
  return new Promise((resolve, reject) => {
    function finish(failure) {
      clearTimeout(timer);
      video.removeEventListener(event, loaded);
      video.removeEventListener("error", failed);
      if (failure) reject(failure);
      else resolve();
    }
    const loaded = () => finish();
    const failed = () => finish(new Error("This browser could not read the video. Try an H.264 MP4."));
    const timer = setTimeout(failed, 15000);
    video.addEventListener(event, loaded, { once: true });
    video.addEventListener("error", failed, { once: true });
    start();
  });
}

async function recordPreview(video, canvas, paint, start) {
  const type = ["video/webm;codecs=vp8", "video/mp4"].find((format) => globalThis.MediaRecorder?.isTypeSupported(format));
  if (!type || !canvas.captureStream) return null;
  const stream = canvas.captureStream(15);
  let interval;
  let timeout;
  try {
    const recorder = new MediaRecorder(stream, { mimeType: type, videoBitsPerSecond: 480000 });
    const chunks = [];
    recorder.ondataavailable = (event) => { if (event.data.size) chunks.push(event.data); };
    await video.play();
    return await new Promise((resolve, reject) => {
      recorder.onstop = () => resolve(chunks.length ? new Blob(chunks, { type: recorder.mimeType }) : null);
      recorder.onerror = reject;
      recorder.start();
      interval = setInterval(() => {
        paint();
        if ((video.ended || video.currentTime - start >= 4) && recorder.state === "recording") recorder.stop();
      }, 65);
      timeout = setTimeout(() => { if (recorder.state === "recording") recorder.stop(); }, 5000);
    });
  } catch {
    return null;
  } finally {
    clearInterval(interval);
    clearTimeout(timeout);
    stream.getTracks().forEach((track) => track.stop());
    video.pause();
  }
}

async function inspectVideo(url, chosenStart, makePreview) {
  const video = document.createElement("video");
  video.muted = true;
  video.playsInline = true;
  video.preload = makePreview ? "auto" : "metadata";
  try {
    await ready(video, "loadedmetadata", () => { video.src = url; });
    const aspectRatio = `${video.videoWidth} / ${video.videoHeight}`;
    if (!makePreview) return { aspectRatio };
    const start = Math.max(0, Math.min(chosenStart === "" ? 1 : Number(chosenStart), video.duration - 0.1));
    if (start !== video.currentTime) await ready(video, "seeked", () => { video.currentTime = start; });
    if (video.readyState < 2) await ready(video, "loadeddata", () => {});
    const canvas = document.createElement("canvas");
    const scale = Math.min(1, 640 / Math.max(video.videoWidth, video.videoHeight));
    canvas.width = Math.max(2, Math.round(video.videoWidth * scale / 2) * 2);
    canvas.height = Math.max(2, Math.round(video.videoHeight * scale / 2) * 2);
    const context = canvas.getContext("2d");
    const paint = () => context.drawImage(video, 0, 0, canvas.width, canvas.height);
    paint();
    const poster = await new Promise((resolve) => canvas.toBlob(resolve, "image/jpeg", 0.88));
    if (!poster) throw new Error("Could not create a poster for this video.");
    const preview = await recordPreview(video, canvas, paint, start);
    return { aspectRatio, poster, preview };
  } finally {
    video.removeAttribute("src");
    video.load();
  }
}

export async function prepareOnlineProject(api, category, file, original, start) {
  if (file) validate(file);
  if (category === "Graphics") {
    const image = await createImageBitmap(file);
    const aspectRatio = `${image.width} / ${image.height}`;
    image.close();
    return { ...await uploadOnline(api, file), aspectRatio };
  }
  const url = file ? URL.createObjectURL(file) : original.video;
  try {
    const { aspectRatio, poster, preview } = await inspectVideo(url, start, true);
    const video = file ? (await uploadOnline(api, file)).src : original.video;
    return {
      video, aspectRatio, src: (await uploadOnline(api, poster)).src,
      preview: preview ? (await uploadOnline(api, preview)).src : undefined,
    };
  } finally {
    if (file) URL.revokeObjectURL(url);
  }
}

export async function originalRatio(item) {
  if (item.video) return (await inspectVideo(item.video, "", false)).aspectRatio;
  const image = new Image();
  image.src = item.src;
  await image.decode();
  return `${image.naturalWidth} / ${image.naturalHeight}`;
}
