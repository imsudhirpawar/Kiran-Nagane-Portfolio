import { createHash, randomUUID } from "node:crypto";
import { rename, rm, writeFile } from "node:fs/promises";
import ts from "typescript";

const names = ["CONTACT", "SITE_COPY", "WORK_GALLERIES", "EXPERIENCE", "SERVICES", "EDUCATION", "TOOLS"];
export const galleryNames = ["Videos", "Motion", "Graphics"];
export const revision = (source) => createHash("sha256").update(source).digest("hex");

function readLiteral(node) {
  if (ts.isSatisfiesExpression(node) || ts.isAsExpression(node)) return readLiteral(node.expression);
  if (ts.isStringLiteral(node)) return node.text;
  if (ts.isNumericLiteral(node)) return Number(node.text);
  if (ts.isArrayLiteralExpression(node)) return node.elements.map(readLiteral);
  if (ts.isObjectLiteralExpression(node)) {
    return Object.fromEntries(node.properties.map((property) => {
      if (!ts.isPropertyAssignment(property) || !(ts.isIdentifier(property.name) || ts.isStringLiteral(property.name))) {
        throw new Error("Studio content must use plain data fields.");
      }
      return [property.name.text, readLiteral(property.initializer)];
    }));
  }
  throw new Error("Studio content must use plain strings, numbers, lists, and fields.");
}

function entriesIn(source) {
  const tree = ts.createSourceFile("data.ts", source, ts.ScriptTarget.Latest, true);
  if (tree.parseDiagnostics.length) throw new Error("Fix the syntax error in src/data.ts before editing in Studio.");
  return names.map((name) => {
    const match = tree.statements.filter(ts.isVariableStatement)
      .flatMap((statement) => [...statement.declarationList.declarations])
      .find((declaration) => ts.isIdentifier(declaration.name) && declaration.name.text === name);
    if (!match?.initializer) throw new Error(`Missing ${name} in src/data.ts.`);
    const wrapper = match.initializer;
    const value = ts.isSatisfiesExpression(wrapper) || ts.isAsExpression(wrapper) ? wrapper.expression : wrapper;
    return [name, value, tree];
  });
}

export function readContent(source) {
  return Object.fromEntries(entriesIn(source).map(([name, node]) => [name, readLiteral(node)]));
}

export function updateContent(source, content) {
  const edits = entriesIn(source).filter(([name, node]) => JSON.stringify(content[name]) !== JSON.stringify(readLiteral(node)));
  for (const [name, node, tree] of edits.sort((left, right) => right[1].pos - left[1].pos)) {
    source = source.slice(0, node.getStart(tree)) + JSON.stringify(content[name], null, 2) + source.slice(node.end);
  }
  return source;
}

export async function writeAtomic(path, value) {
  const temporary = `${path}.${randomUUID()}.tmp`;
  try {
    await writeFile(temporary, value);
    await rename(temporary, path);
  } finally {
    await rm(temporary, { force: true });
  }
}

export function assetPaths(content) {
  return [content.CONTACT.portrait, content.CONTACT.resume, ...galleryNames.flatMap((name) =>
    content.WORK_GALLERIES[name].flatMap((entry) => [entry.src, entry.video, entry.preview].filter(Boolean)))];
}

export function checkContent(data, current) {
  const str = (value) => typeof value === "string" && value.length <= 5000;
  const object = (value) => value && !Array.isArray(value) && typeof value === "object";
  const record = (value, keys) => object(value) && keys.every((key) => str(value[key]));
  const list = (value, check) => Array.isArray(value) && value.length <= 1000 && value.every(check);
  const url = (value) => /^https:\/\/[^\s/]+/i.test(value);
  const asset = (value) => str(value) && /^\/(?:[\w-]+\/)*[\w.-]+$/.test(value) && !value.includes("..");

  if (!object(data) || !record(data.CONTACT, Object.keys(current.CONTACT))
    || !record(data.SITE_COPY, Object.keys(current.SITE_COPY))
    || !url(data.CONTACT.drive) || !url(data.CONTACT.linkedin)
    || !asset(data.CONTACT.portrait) || !asset(data.CONTACT.resume)) throw new Error("Check the profile fields, asset paths, and HTTPS links.");
  if (!object(data.WORK_GALLERIES) || !galleryNames.every((name) => list(data.WORK_GALLERIES[name], (item) =>
    record(item, ["title", "tag", "src"]) && item.title.trim() && asset(item.src) && Number.isSafeInteger(item.id)
    && (name === "Graphics" ? !item.video && !item.preview : asset(item.video) && (!item.preview || asset(item.preview)))
    && (!item.aspectRatio || /^\d+\s*\/\s*\d+$/.test(item.aspectRatio))))) throw new Error("Every gallery item needs a title and valid media paths.");
  const ids = galleryNames.flatMap((name) => data.WORK_GALLERIES[name].map((item) => item.id));
  if (new Set(ids).size !== ids.length) throw new Error("Gallery IDs must be unique.");
  if (!list(data.EXPERIENCE, (item) => record(item, ["period", "role", "company", "place"]) && list(item.points, str) && (!item.ig || url(item.ig)))
    || !list(data.SERVICES, (item) => record(item, ["title", "desc"]) && list(item.deliverables, str))
    || !list(data.EDUCATION, (item) => record(item, ["period", "title", "org"])) || !list(data.TOOLS, str)) {
    throw new Error("Check the experience, services, education, and tools fields.");
  }
}
