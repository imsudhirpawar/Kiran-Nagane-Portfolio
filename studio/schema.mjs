export const galleryNames = ["Videos", "Motion", "Graphics"];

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
    && (!item.aspectRatio || /^[1-9]\d{0,4}\s*\/\s*[1-9]\d{0,4}$/.test(item.aspectRatio))
    && (!item.fit || item.fit === "contain" || item.fit === "cover")))) throw new Error("Every gallery item needs a title and valid media paths.");
  const ids = galleryNames.flatMap((name) => data.WORK_GALLERIES[name].map((item) => item.id));
  if (new Set(ids).size !== ids.length) throw new Error("Gallery IDs must be unique.");
  if (!list(data.EXPERIENCE, (item) => record(item, ["period", "role", "company", "place"]) && list(item.points, str) && (!item.ig || url(item.ig)))
    || !list(data.SERVICES, (item) => record(item, ["title", "desc"]) && list(item.deliverables, str))
    || !list(data.EDUCATION, (item) => record(item, ["period", "title", "org"])) || !list(data.TOOLS, str)) {
    throw new Error("Check the experience, services, education, and tools fields.");
  }
}
