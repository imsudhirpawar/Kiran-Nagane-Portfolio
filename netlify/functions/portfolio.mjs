import { getStore } from "@netlify/blobs";
import { getPortfolioContent } from "../../src/data.ts";
import { assetPaths, checkContent } from "../../studio/schema.mjs";
import { acceptChunk, error, finishUpload, reserveUpload, serveMedia } from "../../studio/cloud-storage.mjs";

const base = getPortfolioContent();
const builtInAssets = new Set(assetPaths(base));
const initial = { draft: base, published: null };
const headers = { "Cache-Control": "no-store", "X-Content-Type-Options": "nosniff" };
const json = (data, status = 200) => Response.json(data, { status, headers });
const stateKey = "portfolio-state-v1";

async function readState(store) {
  const saved = await store.getWithMetadata(stateKey, { type: "json" });
  return { value: saved?.data || initial, revision: saved?.etag || "initial" };
}

async function updateState(store, state, value) {
  const write = await store.setJSON(stateKey, value, state.revision === "initial" ? { onlyIfNew: true } : { onlyIfMatch: state.revision });
  if (!write.modified) throw error(409, "Another editor saved changes. Reload before saving again.");
  return write.etag;
}

async function body(request) {
  const data = await request.text();
  if (data.length > 350_000) throw error(413, "This content update is too large.");
  try { return JSON.parse(data); } catch { throw error(400, "The editor sent invalid data."); }
}

async function saveDraft(store, state, request) {
  const { content, revision } = await body(request);
  if (revision !== state.revision) throw error(409, "The draft changed. Reload Studio before saving again.");
  try { checkContent(content, base); } catch (validation) { throw error(400, validation.message); }
  const uploaded = [...new Set(assetPaths(content))].filter((path) => !builtInAssets.has(path));
  for (const path of uploaded) {
    if (!/^\/portfolio-media\/[a-f0-9-]{36}$/.test(path) || !await store.get(`files/${path.split("/").pop()}`, { type: "json" })) {
      throw error(400, "Upload and finish each media file before saving.");
    }
  }
  return json({ revision: await updateState(store, state, { ...state.value, draft: content }) });
}

export function portfolioHandler(store) {
  return async (request) => {
    const url = new URL(request.url);
    const path = url.pathname;
    const method = request.method;
    try {
      if (path.startsWith("/portfolio-media/") && (method === "GET" || method === "HEAD")) {
        return await serveMedia(store, request, path.split("/").pop());
      }
      if (method !== "GET" && (request.headers.get("Origin") !== url.origin || request.headers.get("X-Portfolio-Studio") !== "1")) {
        throw error(403, "Open the online editor from the portfolio website.");
      }
      if (path === "/api/portfolio/upload") {
        const id = url.searchParams.get("id") || "";
        if (method === "POST" && id) return json({ src: await finishUpload(store, id) });
        if (method === "POST") {
          const { type, size } = await body(request);
          return json({ id: await reserveUpload(store, type, size) });
        }
        if (method === "PUT") {
          const index = url.searchParams.get("part");
          if (!/^\d+$/.test(index || "")) throw error(400, "Choose an upload part.");
          await acceptChunk(store, request, id, Number(index));
          return json({ accepted: true });
        }
      }
      const state = await readState(store);
      if (path === "/api/portfolio/published" && method === "GET") return json({ content: state.value.published });
      if (path === "/api/portfolio/state" && method === "GET") return json({ content: state.value.draft, revision: state.revision, sources: [] });
      if (path === "/api/portfolio/state" && method === "PUT") return await saveDraft(store, state, request);
      if (path === "/api/portfolio/publish" && method === "POST") {
        const { revision } = await body(request);
        if (revision !== state.revision) throw error(409, "The draft changed. Reload Studio before publishing.");
        const updated = await updateState(store, state, { draft: state.value.draft, published: state.value.draft });
        return json({ revision: updated, live: true, phase: "Published to the live portfolio" });
      }
      throw error(404, "This editor endpoint does not exist.");
    } catch (failure) {
      if (!failure.status) console.error(failure);
      return json({ error: failure.status ? failure.message : "The online editor could not complete this request." }, failure.status || 500);
    }
  };
}

export default (request) => portfolioHandler(getStore({ name: "portfolio-studio", consistency: "strong" }))(request);
export const config = { path: ["/api/portfolio/*", "/portfolio-media/:id"] };
