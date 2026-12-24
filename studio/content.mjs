import { createHash, randomUUID } from "node:crypto";
import { rename, rm, writeFile } from "node:fs/promises";
import ts from "typescript";

const names = ["CONTACT", "SITE_COPY", "WORK_GALLERIES", "EXPERIENCE", "SERVICES", "EDUCATION", "TOOLS"];
export { assetPaths, checkContent, galleryNames } from "./schema.mjs";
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
