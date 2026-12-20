import { execFileSync } from "node:child_process";
import { existsSync, readFileSync, statSync, writeFileSync } from "node:fs";
import { homedir } from "node:os";
import { basename, extname, resolve } from "node:path";
import { stdin, stdout } from "node:process";
import { createInterface } from "node:readline/promises";
import { setTimeout as delay } from "node:timers/promises";
import { fileURLToPath } from "node:url";
import ts from "typescript";

const root = fileURLToPath(new URL("..", import.meta.url));
const dataPath = "src/data.ts";
const production = "https://kiran-nagane.netlify.app";
const deployDashboard = "https://app.netlify.com/projects/kiran-nagane/deploys";

function run(command, args, capture = false) {
  return execFileSync(command, args, {
    cwd: root,
    encoding: "utf8",
    stdio: capture ? ["ignore", "pipe", "pipe"] : "inherit",
  })?.trim();
}

function insertGalleryEntry(source, category, entry, first) {
  const parsed = ts.createSourceFile(dataPath, source, ts.ScriptTarget.Latest, true);
  const declarations = parsed.statements.filter(ts.isVariableStatement)
    .flatMap((statement) => [...statement.declarationList.declarations]);
  const galleries = declarations.find((declaration) => declaration.name.getText(parsed) === "WORK_GALLERIES")?.initializer;
  const object = galleries && ts.isSatisfiesExpression(galleries) ? galleries.expression : galleries;
  const gallery = object && ts.isObjectLiteralExpression(object) && object.properties.find(
    (property) => ts.isPropertyAssignment(property) && property.name.getText(parsed) === category,
  );
  if (!gallery || !ts.isArrayLiteralExpression(gallery.initializer)) {
    throw new Error(`Couldn't find the ${category} array in ${dataPath}.`);
  }

  const ids = [];
  function collectIds(node) {
    if (ts.isPropertyAssignment(node) && node.name.getText(parsed) === "id" && ts.isNumericLiteral(node.initializer)) {
      ids.push(Number(node.initializer.text));
    }
    ts.forEachChild(node, collectIds);
  }
  collectIds(object);

  const fields = Object.entries({ id: Math.max(0, ...ids) + 1, ...entry })
    .map(([name, value]) => `${name}: ${JSON.stringify(value)}`).join(", ");
  const rows = gallery.initializer.elements;
  const line = `    { ${fields} },`;
  if (first || !rows.length) {
    const afterOpen = gallery.initializer.getStart(parsed) + 1;
    return source.slice(0, afterOpen) + "\n" + line + source.slice(afterOpen);
  }

  const last = rows[rows.length - 1];
  const afterLast = last.getEnd() + (rows.hasTrailingComma ? 1 : 0);
  const separator = rows.hasTrailingComma ? "" : ",";
  return source.slice(0, afterLast) + separator + "\n" + line + source.slice(afterLast);
}

async function waitForLiveVideo(videoPath) {
  if (!/^\/media\/(video-edits|motion-graphics)\/[a-z0-9]+(?:-[a-z0-9]+)*\.mp4$/.test(videoPath)) {
    throw new Error("Provide the public video path, such as /media/video-edits/brand-film.mp4.");
  }

  console.log(`Waiting for the new clip at ${production}/#work`);
  const deadline = Date.now() + 300_000;
  const get = (path, options) => fetch(`${production}${path}`, {
    ...options,
    cache: "no-store",
    signal: AbortSignal.timeout(8_000),
  });

  while (Date.now() < deadline) {
    try {
      const nonce = `?portfolio-check=${Date.now()}`;
      const video = await get(videoPath + nonce, { method: "HEAD" });
      if (video.ok && video.headers.get("content-type")?.startsWith("video/mp4")) {
        const home = await get("/" + nonce);
        if (home.ok) {
          const html = await home.text();
          const scripts = [...html.matchAll(/\bsrc="(\/assets\/[^"]+\.js)"/g)];
          for (const [, script] of scripts) {
            const bundle = await get(script);
            if (bundle.ok && (await bundle.text()).includes(videoPath)) {
              console.log(`Live and verified: ${production}/#work`);
              return;
            }
          }
        }
      }
    } catch {
      // A temporary network failure can be retried on the next poll.
    }
    await delay(8_000);
  }

  throw new Error(`The clip wasn't verified live within five minutes. Check ${deployDashboard}, then rerun:\nnode scripts/publish-video.mjs --verify ${videoPath}`);
}

function sourcePath(input) {
  const unquoted = input.replace(/^(['"])(.*)\1$/, "$2").replace(/\\([\s'"()&])/g, "$1");
  return resolve(unquoted.replace(/^~(?=\/)/, homedir()));
}

async function interactive() {
  let branch;
  try {
    branch = run("git", ["branch", "--show-current"], true);
  } catch {
    throw new Error("Run this from your GitHub checkout. See the one-time setup in MEDIA_WORKFLOW.md.");
  }
  if (branch !== "main") throw new Error("Switch to main before publishing to the production site.");
  const remote = run("git", ["remote", "get-url", "--push", "origin"], true);
  if (remote !== "git@github.com:imsudhirpawar/Kiran-Nagane-Portfolio.git"
      && remote !== "ssh://git@github.com/imsudhirpawar/Kiran-Nagane-Portfolio.git") {
    throw new Error("Configure origin to use the portfolio’s GitHub SSH URL. See MEDIA_WORKFLOW.md.");
  }
  if (run("git", ["status", "--porcelain", "--", dataPath], true)) {
    throw new Error(`Review and commit or stash your existing changes to ${dataPath} before adding another clip.`);
  }
  run("git", ["pull", "--ff-only", "origin", "main"]);

  const prompt = createInterface({ input: stdin, output: stdout });
  async function ask(label, fallback, valid) {
    while (true) {
      const answer = (await prompt.question(`${label}${fallback ? ` [${fallback}]` : ""}: `)).trim() || fallback;
      if (valid(answer)) return answer;
      console.log("Please enter one of the requested values.");
    }
  }

  try {
    const input = await ask("Video file path (you can drag the file here)", "", (value) => value && existsSync(sourcePath(value)) && statSync(sourcePath(value)).isFile());
    const file = sourcePath(input);
    const kind = await ask("Tab (videos/motion)", "videos", (value) => /^(videos|motion)$/i.test(value));
    const motion = kind.toLowerCase() === "motion";
    const category = motion ? "Motion" : "Videos";
    const folder = motion ? "motion-graphics" : "video-edits";
    const fileName = basename(file, extname(file));
    const title = await ask("Project title", fileName, Boolean);
    const suggestedSlug = title.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "") || "new-clip";
    const slug = await ask("File name (lowercase words with hyphens)", suggestedSlug, (value) => /^[a-z0-9]+(-[a-z0-9]+)*$/.test(value));
    const tag = await ask("Short description", motion ? "Motion graphics" : "Video editing", Boolean);
    const start = await ask("Poster and preview start in seconds (blank for automatic)", "", (value) => value === "" || /^[0-9]+(\.[0-9]+)?$/.test(value));
    const placement = await ask("Position in the tab (first/last)", "first", (value) => /^(first|last)$/i.test(value));
    const base = `/media/${folder}/${slug}`;
    const entry = {
      title, tag, src: `${base}.jpg`, video: `${base}.mp4`, preview: `${base}-preview.mp4`,
    };
    const assets = [entry.src, entry.video, entry.preview].map((path) => `public${path}`);
    const source = readFileSync(resolve(root, dataPath), "utf8");

    run("bash", ["scripts/prepare-video.sh", file, motion ? "motion" : "videos", slug, start]);
    const dimensions = run("ffprobe", ["-v", "error", "-select_streams", "v:0", "-show_entries", "stream=width,height", "-of", "csv=p=0:s=x", assets[1]], true);
    const updated = insertGalleryEntry(source, category, { ...entry, aspectRatio: dimensions.replace("x", " / ") }, placement.toLowerCase() === "first");
    if (readFileSync(resolve(root, dataPath), "utf8") !== source) {
      throw new Error(`${dataPath} changed during encoding. The media is ready. Add its entry manually to keep your edits.`);
    }
    writeFileSync(resolve(root, dataPath), updated);
    run("npm", ["run", "build"]);

    const paths = [dataPath, ...assets];
    console.log(`\n${title} is ready in ${category}. Files to publish:\n${paths.join("\n")}\n`);
    const publish = await ask("Commit and push to main now? (yes/no)", "no", (value) => /^(yes|no)$/i.test(value));
    if (publish.toLowerCase() === "no") {
      console.log("The new clip is saved locally. Run npm run dev to preview it.");
      return;
    }
    run("git", ["add", "--", ...paths]);
    run("git", ["commit", "--only", "-m", `Add ${title} to ${category}`, "--", ...paths]);
    try {
      run("git", ["push", "origin", "HEAD:refs/heads/main"]);
    } catch {
      throw new Error("The clip is committed locally. Resolve the Git error above, then run git push origin main.");
    }
    await waitForLiveVideo(entry.video);
  } finally {
    prompt.close();
  }
}

try {
  if (process.argv[2] === "--verify") {
    await waitForLiveVideo(process.argv[3] ?? "");
  } else {
    await interactive();
  }
} catch (error) {
  console.error(error.message);
  process.exitCode = 1;
}
