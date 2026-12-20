import { execFile } from "node:child_process";
import { constants, createWriteStream } from "node:fs";
import { access, copyFile, mkdir, mkdtemp, open, readFile, rm } from "node:fs/promises";
import { createServer } from "node:http";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { Transform } from "node:stream";
import { pipeline } from "node:stream/promises";
import { setTimeout as delay } from "node:timers/promises";
import { fileURLToPath } from "node:url";
import { promisify } from "node:util";
import ts from "typescript";
import { createServer as createViteServer } from "vite";
import { assetPaths, checkContent, readContent, revision, updateContent, writeAtomic } from "./content.mjs";

const root = fileURLToPath(new URL("../", import.meta.url));
const dataFile = join(root, "src/data.ts");
const port = Number(process.env.PORTFOLIO_STUDIO_PORT || 4410);
const origin = `http://127.0.0.1:${port}`;
const production = "https://kiran-nagane.netlify.app";
const deploys = "https://app.netlify.com/projects/kiran-nagane/deploys";
const execute = promisify(execFile);
const run = async (command, args, options = {}) => (await execute(command, args, { cwd: root, maxBuffer: 3 * 1024 * 1024, ...options })).stdout.trimEnd();
const git = (...args) => run("git", args);
const sources = [
  "index.html", "src/App.tsx", "src/index.css", ...["Nav", "Hero", "About", "Work", "Services", "Experience", "Contact", "Footer"]
    .map((name) => `src/components/${name}.tsx`),
];
let job = null;
let writing = false;

function httpError(statusCode, message) {
  return Object.assign(new Error(message), { statusCode });
}

function json(response, value, status = 200) {
  response.writeHead(status, { "Content-Type": "application/json; charset=utf-8", "Cache-Control": "no-store" });
  response.end(JSON.stringify(value));
}

async function requestJson(request, limit = 1_500_000) {
  let size = 0;
  const chunks = [];
  for await (const chunk of request) {
    size += chunk.length;
    if (size > limit) throw httpError(413, "This update is too large.");
    chunks.push(chunk);
  }
  try {
    return JSON.parse(Buffer.concat(chunks).toString("utf8"));
  } catch {
    throw httpError(400, "The editor sent an invalid update.");
  }
}

async function mutate(operation) {
  if (writing || (job && !job.done)) throw httpError(409, "Wait for the current operation to complete.");
  writing = true;
  try {
    return await operation();
  } finally {
    writing = false;
  }
}

async function loadState() {
  const source = await readFile(dataFile, "utf8");
  let branch = "";
  try { branch = await git("branch", "--show-current"); } catch {}
  return { content: readContent(source), revision: revision(source), branch, sources, deploys };
}

async function save(data) {
  const source = await readFile(dataFile, "utf8");
  if (data.revision !== revision(source)) throw httpError(409, "Portfolio content changed on disk. Reload Studio before saving.");
  const current = readContent(source);
  try {
    checkContent(data.content, current);
    for (const path of new Set(assetPaths(data.content))) await access(join(root, "public", path));
  } catch (error) {
    throw httpError(400, error.code === "ENOENT" ? "One of the media paths does not exist. Upload the missing file first." : error.message);
  }
  const updated = updateContent(source, data.content);
  if (updated !== source) await writeAtomic(dataFile, updated);
  return { revision: revision(updated) };
}

async function saveSource(path, request) {
  const data = await requestJson(request);
  const target = join(root, path);
  const current = await readFile(target, "utf8");
  if (data.revision !== revision(current)) throw httpError(409, "This file changed on disk. Reopen it before saving.");
  if (typeof data.text !== "string") throw httpError(400, "Enter source text before saving.");
  if (path.endsWith(".tsx")) {
    const parsed = ts.createSourceFile(path, data.text, ts.ScriptTarget.Latest, true, ts.ScriptKind.TSX);
    const diagnostic = parsed.parseDiagnostics[0];
    if (diagnostic) throw httpError(400, ts.flattenDiagnosticMessageText(diagnostic.messageText, " "));
  }
  await writeAtomic(target, data.text);
  return { revision: revision(data.text) };
}

async function receiveFile(request, destination, maximum) {
  if (Number(request.headers["content-length"]) > maximum) throw httpError(413, "This file is too large for the editor.");
  let total = 0;
  const limiter = new Transform({
    transform(chunk, _encoding, callback) {
      total += chunk.length;
      callback(total > maximum ? httpError(413, "This file is too large for the editor.") : null, chunk);
    },
  });
  await pipeline(request, limiter, createWriteStream(destination, { flags: "wx" }));
  if (!total) throw httpError(400, "Choose a nonempty file.");
}

async function probe(path) {
  const { streams } = JSON.parse(await run("ffprobe", ["-v", "error", "-select_streams", "v:0", "-show_entries", "stream=codec_name,width,height", "-of", "json", path]));
  if (!streams[0]?.width || !streams[0]?.height) throw httpError(400, "This file has no readable image or video.");
  return streams[0];
}

async function upload(request, query) {
  const kind = query.get("kind");
  const slug = query.get("slug");
  const start = query.get("start") || "";
  const folder = { video: "video-edits", motion: "motion-graphics" }[kind];
  if (!["video", "motion", "graphic", "portrait", "resume"].includes(kind)
    || !/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(slug || "") || slug.length > 80
    || (start && !/^\d+(?:\.\d+)?$/.test(start))) throw httpError(400, "Choose a media type, a valid file name, and a preview start in seconds.");
  const directory = await mkdtemp(join(tmpdir(), "portfolio-upload-"));
  const input = join(directory, "source");
  try {
    await receiveFile(request, input, (folder ? 2048 : 45) * 1024 * 1024);
    if (folder) {
      await run("bash", ["scripts/prepare-video.sh", input, kind === "video" ? "videos" : "motion", slug, start], { timeout: 900_000 });
      const base = `/media/${folder}/${slug}`;
      const { width, height } = await probe(join(root, "public", `${base}.mp4`));
      return { src: `${base}.jpg`, video: `${base}.mp4`, preview: `${base}-preview.mp4`, aspectRatio: `${width} / ${height}` };
    }

    let extension;
    let aspectRatio;
    if (kind === "resume") {
      const file = await open(input, "r");
      const header = Buffer.alloc(5);
      try { await file.read(header); } finally { await file.close(); }
      if (header.toString() !== "%PDF-") throw httpError(400, "Choose a valid PDF résumé.");
      extension = "pdf";
    } else {
      const file = await open(input, "r");
      const magic = Buffer.alloc(12);
      try { await file.read(magic); } finally { await file.close(); }
      if (magic.subarray(0, 3).toString("hex") === "ffd8ff") extension = "jpg";
      if (magic.subarray(0, 8).toString("hex") === "89504e470d0a1a0a") extension = "png";
      if (magic.subarray(0, 4).toString() === "RIFF" && magic.subarray(8).toString() === "WEBP") extension = "webp";
      if (!extension) throw httpError(400, "Choose a JPG, PNG, or WebP image.");
      const image = await probe(input);
      aspectRatio = `${image.width} / ${image.height}`;
    }
    const output = `/media/studio/${slug}.${extension}`;
    await mkdir(join(root, "public/media/studio"), { recursive: true });
    try {
      await copyFile(input, join(root, "public", output), constants.COPYFILE_EXCL);
    } catch (error) {
      if (error.code === "EEXIST") throw httpError(409, "A file with this name already exists. Choose a new name.");
      throw error;
    }
    return { src: output, ...(aspectRatio ? { aspectRatio } : {}) };
  } finally {
    await rm(directory, { recursive: true, force: true });
  }
}

const studioFiles = ["studio", "scripts", "README.md", "MEDIA_WORKFLOW.md", "STUDIO.md", "package.json", "package-lock.json", "vite.config.ts"];

async function publishPlan() {
  const { content, branch } = await loadState();
  if (branch !== "main") throw httpError(409, "Open Studio from the GitHub checkout on main to publish.");
  const remote = await git("remote", "get-url", "--push", "origin");
  if (!/^git@github\.com:imsudhirpawar\/Kiran-Nagane-Portfolio\.git$/i.test(remote)) {
    throw httpError(409, "Set the portfolio repository’s SSH URL as origin before publishing.");
  }
  const tracked = [...sources, "src/data.ts", ...studioFiles, ...assetPaths(content).map((path) => `public${path}`)];
  const result = await git("status", "--porcelain=v1", "-uall", "-z", "--no-renames", "--", ...new Set(tracked));
  const paths = result.split("\0").filter(Boolean).map((line) => line.slice(3));
  const ahead = Number(await git("rev-list", "--count", "origin/main..HEAD"));
  return { paths, ahead };
}

async function checkLive(commit) {
  const deadline = Date.now() + 300_000;
  while (Date.now() < deadline) {
    try {
      const response = await fetch(`${production}/portfolio-version.json?check=${Date.now()}`, { signal: AbortSignal.timeout(7_000), cache: "no-store" });
      if (response.ok && (await response.json()).commit === commit) return true;
    } catch {}
    await delay(8_000);
  }
  return false;
}

function publish(plan) {
  job = { phase: "Checking GitHub", done: false };
  void (async () => {
    try {
      await git("fetch", "origin", "main");
      await git("merge-base", "--is-ancestor", "origin/main", "HEAD").catch(() => {
        throw new Error("GitHub has updates your checkout does not have. Sync main before publishing.");
      });
      const current = await publishPlan();
      if (JSON.stringify(current.paths) !== JSON.stringify(plan.paths) || current.ahead !== plan.ahead) {
        throw new Error("The changes to publish are different now. Review them again.");
      }
      job.phase = "Building the portfolio";
      await run("npm", ["run", "build"], { timeout: 120_000 });
      if (plan.paths.length) {
        await git("add", "--", ...plan.paths);
        await git("commit", "--only", "-m", "Update portfolio from Studio", "--", ...plan.paths);
      }
      const commit = await git("rev-parse", "HEAD");
      job.phase = "Pushing to GitHub";
      await git("push", "origin", "HEAD:refs/heads/main");
      job.commit = commit;
      job.phase = "Waiting for Netlify";
      const live = await checkLive(commit);
      job = { done: true, live, commit, phase: live ? "Verified live on Netlify" : "Pushed to GitHub. Check Netlify for the deploy status." };
    } catch (error) {
      const output = error.stderr?.trim() || error.stdout?.trim() || error.message;
      job = { ...job, done: true, error: output.split("\n").slice(-10).join("\n") };
    }
  })();
  return job;
}

async function handle(request, response, url) {
  const route = url.pathname;
  const method = request.method;
  if (method !== "GET" && (request.headers.origin !== origin || request.headers["x-portfolio-studio"] !== "1")) {
    throw httpError(403, "Open the editor from the local Studio address.");
  }
  if (method === "GET" && route === "/studio-api/state") return json(response, await loadState());
  if (method === "PUT" && route === "/studio-api/state") return json(response, await mutate(async () => save(await requestJson(request))));
  if (method === "POST" && route === "/studio-api/upload") return json(response, await mutate(() => upload(request, url.searchParams)));
  if (method === "GET" && route === "/studio-api/publish") return json(response, await publishPlan());
  if (method === "POST" && route === "/studio-api/publish") {
    return json(response, await mutate(async () => {
      const expected = await requestJson(request);
      const plan = await publishPlan();
      if (JSON.stringify(plan) !== JSON.stringify(expected)) throw httpError(409, "Review the latest changes before publishing.");
      if (!plan.paths.length && !plan.ahead) throw httpError(409, "There are no changes to publish.");
      return publish(plan);
    }));
  }
  if (method === "GET" && route === "/studio-api/job") return json(response, job);
  if (route === "/studio-api/source" && sources.includes(url.searchParams.get("path"))) {
    const path = url.searchParams.get("path");
    if (method === "GET") {
      const text = await readFile(join(root, path), "utf8");
      return json(response, { text, revision: revision(text) });
    }
    if (method === "PUT") return json(response, await mutate(() => saveSource(path, request)));
  }
  throw httpError(404, "This Studio endpoint does not exist.");
}

const server = createServer((request, response) => {
  if (request.headers.host !== `127.0.0.1:${port}`) {
    json(response, { error: "Use the localhost address printed by Studio." }, 403);
    return;
  }
  const url = new URL(request.url, origin);
  if (url.pathname.startsWith("/studio-api/")) {
    void handle(request, response, url).catch((error) => {
      if (!response.destroyed) json(response, { error: error.stderr?.trim() || error.message }, error.statusCode || 500);
    });
    return;
  }
  if (url.pathname === "/studio") request.url = "/studio/index.html";
  vite.middlewares(request, response);
});
const vite = await createViteServer({
  root,
  server: { middlewareMode: true, hmr: { server }, watch: { ignored: ["**/Videos and Motions/**"] } },
});
server.listen(port, "127.0.0.1", () => {
  console.log(`Portfolio Studio: ${origin}/studio`);
  if (process.platform === "darwin" && !process.env.PORTFOLIO_STUDIO_NO_OPEN) {
    execFile("open", [`${origin}/studio`]);
  }
});
