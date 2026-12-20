import React, { useEffect, useRef, useState } from "react";
import { createRoot } from "react-dom/client";
import {
  ArrowDown, ArrowUp, ArrowUpRight, Check, ChevronDown, CircleHelp, Code2, FileText,
  Image, LoaderCircle, Monitor, Pencil, Plus, RefreshCw,
  Save, Smartphone, Trash2, UploadCloud, Video, X,
} from "lucide-react";
import "./studio.css";

const categories = ["Videos", "Motion", "Graphics"];
const pages = ["Gallery", "Profile", "Experience", "Services", "Education & tools", "Code"];
const anchors = { Gallery: "work", Profile: "top", Experience: "career", Services: "services", "Education & tools": "career", Code: "top" };
const assetKinds = { Videos: "video", Motion: "motion", Graphics: "graphic" };
const fields = {
  EXPERIENCE: [["role", "Job title"], ["company", "Company"], ["period", "Dates"], ["place", "Location"], ["points", "Responsibilities", "list"], ["ig", "Instagram URL"]],
  SERVICES: [["title", "Service title"], ["desc", "Description", "long"], ["deliverables", "Deliverables", "list"]],
  EDUCATION: [["title", "Qualification"], ["org", "Institution"], ["period", "Dates"]],
};
const profileFields = [
  ["name", "Full name"], ["role", "Professional title"], ["location", "Location"], ["email", "Email address"],
  ["phone", "Display phone number"], ["phoneHref", "Phone link"], ["linkedin", "LinkedIn URL"], ["drive", "Work archive URL"],
];
const copyFields = [
  ["heroFirstName", "Hero first name"], ["heroLastName", "Hero last name"], ["heroIntroduction", "Hero introduction", "long"],
  ["aboutHeadingStart", "About headline, first phrase"], ["aboutHeadingAccent", "About headline, italic phrase"], ["aboutHeadingEnd", "About headline, last phrase"],
  ["aboutIntroduction", "About introduction", "long"], ["aboutCompany", "Company mentioned in About"], ["aboutCompanyDetail", "Company description", "long"],
  ["aboutDetails", "Expanded About text", "long"], ["servicesIntroduction", "Services introduction", "long"], ["contactAvailability", "Contact availability", "long"],
];

async function api(route, method = "GET", payload) {
  const headers = { "X-Portfolio-Studio": "1" };
  if (payload !== undefined) headers["Content-Type"] = payload instanceof File ? "application/octet-stream" : "application/json";
  const response = await fetch(`/studio-api/${route}`, {
    method, headers, body: payload instanceof File ? payload : JSON.stringify(payload), cache: "no-store",
  });
  const data = await response.json();
  if (!response.ok) throw new Error(data.error);
  return data;
}

function shifted(list, index, offset) {
  const next = [...list];
  const destination = index + offset;
  [next[index], next[destination]] = [next[destination], next[index]];
  return next;
}

function Field({ label, value, onChange, mode, ...props }) {
  const textArea = mode === "long" || mode === "list";
  return (
    <label className="field">
      <span>{label}{mode === "list" && <small>One per line</small>}</span>
      {textArea ? (
        <textarea {...props} rows={3} value={Array.isArray(value) ? value.join("\n") : value ?? ""} onChange={(event) => onChange(event.target.value)} />
      ) : (
        <input {...props} value={value ?? ""} onChange={(event) => onChange(event.target.value)} />
      )}
    </label>
  );
}

function Modal({ title, children, close, locked = false }) {
  const dialog = useRef(null);
  useEffect(() => {
    const element = dialog.current;
    element.showModal();
    return () => element.close();
  }, []);
  return (
    <dialog ref={dialog} aria-label={title} onCancel={(event) => { event.preventDefault(); if (!locked) close(); }} className="modal">
      <header><h2>{title}</h2><button type="button" className="icon" aria-label="Close" disabled={locked} onClick={close}><X size={19} /></button></header>
      {children}
    </dialog>
  );
}

function ProjectEditor({ category, original, busy, error, close, submit }) {
  const [title, setTitle] = useState(original?.title ?? "");
  const [tag, setTag] = useState(original?.tag ?? (category === "Graphics" ? "Graphic design" : category === "Motion" ? "Motion graphics" : "Video editing"));
  const [file, setFile] = useState(null);
  const [start, setStart] = useState("");
  const [first, setFirst] = useState(true);
  const image = category === "Graphics";

  return (
    <Modal title={original ? "Edit project" : `Add to ${category}`} close={close} locked={busy}>
      <form onSubmit={(event) => { event.preventDefault(); submit({ title: title.trim(), tag: tag.trim(), file, start, first }); }}>
        <div className="modal-body">
          {error && <p className="notice error" role="alert">{error}</p>}
          <Field label="Project title" value={title} onChange={setTitle} required autoFocus />
          <Field label="Description" value={tag} onChange={setTag} />
          <label className="upload-field">
            <UploadCloud size={22} />
            <span>{file ? file.name : original ? "Choose a replacement file" : image ? "Choose a graphic" : "Choose a video"}</span>
            <small>{image ? "JPG, PNG, or WebP" : "MP4 or MOV · Poster and muted preview generated automatically"}</small>
            <input type="file" required={!original} accept={image ? ".jpg,.jpeg,.png,.webp" : "video/*,.mov,.mp4"} onChange={(event) => {
              const selection = event.target.files?.[0];
              setFile(selection);
              if (selection && !title) setTitle(selection.name.replace(/\.[^.]+$/, "").replace(/[-_]/g, " "));
            }} />
          </label>
          {!image && file && <Field label="Preview start (seconds)" type="number" min="0" step="0.1" value={start} onChange={setStart} placeholder="Automatic" />}
          {!original && <label className="checkbox"><input type="checkbox" checked={first} onChange={(event) => setFirst(event.target.checked)} /> Place this project first in its tab</label>}
        </div>
        <footer>
          <button type="button" className="button" onClick={close} disabled={busy}>Cancel</button>
          <button type="submit" className="button primary" disabled={busy || !title.trim()}>
            {busy ? <><LoaderCircle className="spin" size={16} /> Preparing media</> : original ? "Apply changes" : "Add project"}
          </button>
        </footer>
      </form>
    </Modal>
  );
}

function OrderButtons({ index, count, move }) {
  return <>
    <button type="button" className="icon" aria-label="Move up" disabled={index === 0} onClick={() => move(-1)}><ArrowUp size={16} /></button>
    <button type="button" className="icon" aria-label="Move down" disabled={index + 1 === count} onClick={() => move(1)}><ArrowDown size={16} /></button>
  </>;
}

function Records({ name, list, change }) {
  const [expanded, setExpanded] = useState(-1);
  const labels = { EXPERIENCE: "experience", SERVICES: "service", EDUCATION: "qualification" };
  const label = labels[name];
  return (
    <div className="records">
      {list.map((item, index) => (
        <article className="record" key={index}>
          <header>
            <button type="button" className="record-title" aria-expanded={expanded === index} onClick={() => setExpanded(expanded === index ? -1 : index)}>
              <ChevronDown className={expanded === index ? "turn" : ""} size={17} />
              <span><strong>{item.role || item.title || `New ${label}`}</strong>{(item.company || item.period) && <small>{item.company || item.period}</small>}</span>
            </button>
            <OrderButtons index={index} count={list.length} move={(offset) => { change(shifted(list, index, offset)); setExpanded(index + offset); }} />
            <button type="button" className="icon danger" aria-label={`Remove ${label}`} onClick={() => {
              if (confirm(`Remove this ${label}?`)) { change(list.filter((_, entry) => entry !== index)); setExpanded(-1); }
            }}><Trash2 size={16} /></button>
          </header>
          {expanded === index && <div className="record-fields">
            {fields[name].map(([key, text, mode]) => <Field key={key} label={text} value={item[key]} mode={mode} onChange={(value) =>
              change(list.map((entry, entryIndex) => entryIndex === index ? { ...entry, [key]: mode === "list" ? value.split("\n") : value } : entry))} />)}
          </div>}
        </article>
      ))}
      <button type="button" className="button add" onClick={() => {
        change([...list, Object.fromEntries(fields[name].map(([key, , mode]) => [key, mode === "list" ? [] : ""]))]);
        setExpanded(list.length);
      }}><Plus size={17} /> Add {label}</button>
    </div>
  );
}

function App() {
  const [boot, setBoot] = useState(null);
  const [content, setContent] = useState(null);
  const [revision, setRevision] = useState("");
  const [dirty, setDirty] = useState(false);
  const [page, setPage] = useState("Gallery");
  const [category, setCategory] = useState("Videos");
  const [project, setProject] = useState(null);
  const [busy, setBusy] = useState("");
  const [status, setStatus] = useState(null);
  const [viewport, setViewport] = useState("desktop");
  const [preview, setPreview] = useState(0);
  const [plan, setPlan] = useState(null);
  const [job, setJob] = useState(null);
  const [code, setCode] = useState(null);
  const [query, setQuery] = useState("");
  const importId = useRef(0);
  const previewFrame = useRef(null);

  useEffect(() => {
    api("state").then((data) => { setBoot(data); setContent(data.content); setRevision(data.revision); }).catch((error) => setStatus({ error: error.message }));
    api("job").then(setJob).catch(() => {});
  }, []);
  useEffect(() => {
    if (!job || job.done) return;
    const timer = setInterval(() => api("job").then(setJob).catch((error) => setStatus({ error: error.message })), 1800);
    return () => clearInterval(timer);
  }, [job?.done, Boolean(job)]);
  useEffect(() => {
    if (!dirty && !code?.dirty) return;
    const warn = (event) => { event.preventDefault(); event.returnValue = ""; };
    window.addEventListener("beforeunload", warn);
    return () => window.removeEventListener("beforeunload", warn);
  }, [dirty, code?.dirty]);

  const locked = Boolean(busy || (job && !job.done));
  function scrollPreview() {
    const frame = previewFrame.current;
    if (!frame?.contentWindow || !frame.contentDocument) return;
    const target = frame.contentDocument.getElementById(anchors[page]);
    target?.scrollIntoView({ behavior: "instant" });
  }

  function select(next) {
    setPage(next);
    setQuery("");
  }

  function update(key, value) {
    setContent((current) => ({ ...current, [key]: typeof value === "function" ? value(current[key]) : value }));
    setDirty(true);
    setStatus(null);
  }

  function updateGallery(change) {
    update("WORK_GALLERIES", (galleries) => ({ ...galleries, [category]: change(galleries[category]) }));
  }

  async function action(label, task) {
    setBusy(label);
    setStatus(null);
    try { await task(); } catch (error) { setStatus({ error: error.message }); } finally { setBusy(""); }
  }

  async function upload(file, kind, title, start = "") {
    const cleaned = title.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "").slice(0, 56).replace(/-$/, "");
    const slug = `${cleaned || kind}-${Date.now().toString(36)}-${++importId.current}`;
    return api(`upload?${new URLSearchParams({ kind, slug, start })}`, "POST", file);
  }

  function saveProject(input) {
    action(input.file ? "Preparing media…" : "Updating project…", async () => {
      const assets = input.file ? await upload(input.file, assetKinds[category], input.title, input.start) : {};
      const id = project.original?.id ?? Math.max(0, ...Object.values(content.WORK_GALLERIES).flat().map((item) => item.id)) + 1;
      const item = { ...project.original, id, title: input.title, tag: input.tag, ...assets };
      updateGallery((list) => project.original
        ? list.map((entry) => entry.id === id ? item : entry)
        : input.first ? [item, ...list] : [...list, item]);
      setProject(null);
      setStatus({ success: "Project ready. Save & preview to see it on the portfolio." });
    });
  }

  async function save() {
    if (dirty) {
      const reply = await api("state", "PUT", { content, revision });
      setRevision(reply.revision);
      setDirty(false);
    }
    if (code?.dirty) {
      const reply = await api(`source?${new URLSearchParams({ path: code.path })}`, "PUT", code);
      setCode({ ...code, revision: reply.revision, dirty: false });
    }
    setPreview((value) => value + 1);
  }

  function preparePublish() {
    action("Preparing changes…", async () => {
      if (dirty || code?.dirty) await save();
      const changes = await api("publish");
      if (!changes.paths.length && !changes.ahead) {
        setStatus({ success: "Everything in this checkout is already on GitHub." });
        return;
      }
      setPlan(changes);
    });
  }

  function publish() {
    action("Starting publish…", async () => {
      const progress = await api("publish", "POST", plan);
      setJob(progress);
      setPlan(null);
    });
  }

  function openSource(path) {
    if (code?.dirty && !confirm("Discard the unsaved changes in this file?")) return;
    action("Opening file…", async () => {
      const value = await api(`source?${new URLSearchParams({ path })}`);
      setCode({ ...value, path, dirty: false });
    });
  }

  const notice = (status || job) && (
    <div className={`notice ${status?.error || job?.error ? "error" : ""}`} role={status?.error || job?.error ? "alert" : "status"}>
      {!job?.done && job ? <LoaderCircle className="spin" size={16} /> : status?.error || job?.error ? <CircleHelp size={17} /> : <Check size={17} />}
      <div>
        {status?.error || status?.success || job?.error || job?.phase}
        {job?.commit && <a href={boot?.deploys} target="_blank" rel="noreferrer">Netlify deploys <ArrowUpRight size={14} /></a>}
      </div>
      {(status || job?.done) && <button type="button" className="icon" aria-label="Dismiss status" onClick={() => { setStatus(null); if (job?.done) setJob(null); }}><X size={16} /></button>}
    </div>
  );

  return (
    <>
      <header className="topbar">
        <div className="identity"><span className="monogram">KN</span><div><strong>Portfolio Studio</strong><small>Kiran Nagane</small></div></div>
        <div className="top-actions">
          <span className="save-state"><i className={dirty || code?.dirty ? "pending" : ""} />{dirty || code?.dirty ? "Unsaved changes" : boot ? "Local workspace" : "Connecting…"}</span>
          <button type="button" className="button" disabled={!content || locked} onClick={() => action("Saving…", async () => { await save(); setStatus({ success: "Saved locally. Preview refreshed." }); })}><Save size={17} /> Save &amp; preview</button>
          <button type="button" className="button primary" disabled={!content || locked} onClick={preparePublish}><UploadCloud size={17} /> Publish</button>
        </div>
      </header>
      <div className="workspace">
        <main className="editor">
          <nav className="sections" aria-label="Editor sections">
            {pages.map((entry) => <button type="button" key={entry} className={page === entry ? "selected" : ""} aria-pressed={page === entry} onClick={() => select(entry)}>{entry === "Code" && <Code2 size={15} />}{entry}</button>)}
          </nav>
          <div className="editor-content">
            {notice}
            {!content && !status && <p className="empty">Loading portfolio…</p>}
            {content && (
              <fieldset disabled={locked} className="edit-form">
                {page === "Gallery" && <>
                  <div className="section-heading">
                    <div><h1>Proof of work</h1><p>Manage what appears in the portfolio gallery.</p></div>
                    <button type="button" className="button primary" onClick={() => setProject({ original: null })}><Plus size={17} /> Add project</button>
                  </div>
                  <div className="gallery-tools">
                    <div className="segments" role="group" aria-label="Gallery type">{categories.map((entry) => <button type="button" key={entry} aria-pressed={category === entry} onClick={() => setCategory(entry)}>{entry} <span>{content.WORK_GALLERIES[entry].length}</span></button>)}</div>
                    <input aria-label="Find a project" placeholder="Find a project" value={query} onChange={(event) => setQuery(event.target.value)} />
                  </div>
                  <div className="project-grid">
                    {content.WORK_GALLERIES[category].map((item, index, list) => !item.title.toLowerCase().includes(query.toLowerCase()) ? null : (
                      <article className="project-card" key={item.id}>
                        <button type="button" className="project-image" aria-label={`Edit ${item.title}`} onClick={() => setProject({ original: item })}>
                          <img src={item.src} alt="" loading="lazy" />
                          {item.video && <Video className="video-icon" size={17} />}
                        </button>
                        <div className="project-meta"><strong title={item.title}>{item.title}</strong><small>{item.tag}</small></div>
                        <div className="card-actions">
                          <OrderButtons index={index} count={list.length} move={(offset) => updateGallery((entries) => shifted(entries, index, offset))} />
                          <button type="button" className="icon" aria-label={`Edit ${item.title}`} onClick={() => setProject({ original: item })}><Pencil size={16} /></button>
                          <button type="button" className="icon danger" aria-label={`Remove ${item.title}`} onClick={() => {
                            if (confirm(`Remove “${item.title}” from the gallery?`)) updateGallery((entries) => entries.filter((entry) => entry.id !== item.id));
                          }}><Trash2 size={16} /></button>
                        </div>
                      </article>
                    ))}
                  </div>
                  {!content.WORK_GALLERIES[category].some((item) => item.title.toLowerCase().includes(query.toLowerCase())) && <p className="empty">No matching projects.</p>}
                </>}

                {page === "Profile" && <>
                  <div className="section-heading"><div><h1>Profile &amp; copy</h1><p>Edit your headline, contact details, and page introductions.</p></div></div>
                  <div className="record-fields two-columns">
                    {profileFields.map(([key, label]) => <Field key={key} label={label} value={content.CONTACT[key]} onChange={(value) => update("CONTACT", (profile) => ({ ...profile, [key]: value }))} />)}
                  </div>
                  <div className="file-pair">
                    {[["portrait", "Portrait", Image, ".jpg,.jpeg,.png,.webp"], ["resume", "Résumé (PDF)", FileText, ".pdf"]].map(([key, label, Icon, accept]) => (
                      <label key={key} className="asset-picker">
                        <Icon size={22} /><span><strong>{label}</strong><small>Choose a replacement</small></span>
                        <input type="file" accept={accept} onChange={(event) => {
                          const file = event.target.files?.[0];
                          if (!file) return;
                          action("Uploading file…", async () => {
                            const asset = await upload(file, key, key);
                            update("CONTACT", (profile) => ({ ...profile, [key]: asset.src }));
                            setStatus({ success: `${label} uploaded. Save to apply it.` });
                          });
                        }} />
                      </label>
                    ))}
                  </div>
                  <details className="copy"><summary>Page text</summary><div className="record-fields">
                    {copyFields.map(([key, label, mode]) => <Field key={key} label={label} mode={mode} value={content.SITE_COPY[key]} onChange={(value) => update("SITE_COPY", (copy) => ({ ...copy, [key]: value }))} />)}
                  </div></details>
                </>}

                {page === "Experience" && <>
                  <div className="section-heading"><div><h1>Experience</h1><p>Keep the most recent role at the top.</p></div></div>
                  <Records name="EXPERIENCE" list={content.EXPERIENCE} change={(list) => update("EXPERIENCE", list)} />
                </>}
                {page === "Services" && <>
                  <div className="section-heading"><div><h1>Services</h1><p>Edit and reorder the services shown on the site.</p></div></div>
                  <Records name="SERVICES" list={content.SERVICES} change={(list) => update("SERVICES", list)} />
                </>}
                {page === "Education & tools" && <>
                  <div className="section-heading"><div><h1>Education &amp; tools</h1><p>Update qualifications and the tools you use.</p></div></div>
                  <Records name="EDUCATION" list={content.EDUCATION} change={(list) => update("EDUCATION", list)} />
                  <div className="tool-fields"><Field label="Tools" mode="list" value={content.TOOLS} onChange={(value) => update("TOOLS", value.split("\n"))} /></div>
                </>}

                {page === "Code" && <>
                  <div className="section-heading"><div><h1>Source editor</h1><p>Edit layout, styling, and page markup.</p></div></div>
                  <label className="field"><span>Portfolio file</span><select value={code?.path || ""} onChange={(event) => event.target.value && openSource(event.target.value)}><option value="">Choose a file</option>{boot.sources.map((path) => <option value={path} key={path}>{path}</option>)}</select></label>
                  {code && <textarea className="code-editor" aria-label={`Edit ${code.path}`} spellCheck={false} value={code.text} onChange={(event) => setCode({ ...code, text: event.target.value, dirty: true })} />}
                </>}
              </fieldset>
            )}
          </div>
        </main>
        <aside className="preview" aria-label="Portfolio preview">
          <header className="preview-toolbar">
            <span><span className="live-dot" /> Website preview</span>
            <div>
              <button type="button" className="icon" aria-label="Desktop preview" aria-pressed={viewport === "desktop"} onClick={() => setViewport("desktop")}><Monitor size={18} /></button>
              <button type="button" className="icon" aria-label="Mobile preview" aria-pressed={viewport === "phone"} onClick={() => setViewport("phone")}><Smartphone size={18} /></button>
              <button type="button" className="icon" aria-label="Refresh preview" onClick={() => setPreview((value) => value + 1)}><RefreshCw size={17} /></button>
              <a className="icon" href={`/#${anchors[page]}`} aria-label="Open portfolio in a new tab" target="_blank" rel="noreferrer"><ArrowUpRight size={19} /></a>
            </div>
          </header>
          <div className={`preview-body ${viewport === "phone" ? "phone" : ""}`}>
            <iframe key={`${page}-${preview}`} ref={previewFrame} onLoad={scrollPreview} title="Local portfolio preview" src={`/?studio-preview=${preview}#${anchors[page]}`} />
          </div>
        </aside>
      </div>
      {project && <ProjectEditor category={category} original={project.original} busy={Boolean(busy)} error={status?.error} close={() => { setProject(null); setStatus(null); }} submit={saveProject} />}
      {plan && <Modal title="Publish portfolio" close={() => setPlan(null)} locked={Boolean(busy)}>
        <div className="modal-body">
          <p>Studio will build the site, push to <strong>main</strong>, and check the live Netlify deploy.</p>
          {plan.ahead > 0 && <p>This also pushes {plan.ahead} local commit{plan.ahead === 1 ? "" : "s"}.</p>}
          {plan.paths.length > 0 && <ul className="publish-files">{plan.paths.map((path) => <li key={path}>{path}</li>)}</ul>}
        </div>
        <footer><button type="button" className="button" onClick={() => setPlan(null)}>Cancel</button><button type="button" className="button primary" onClick={publish} disabled={Boolean(busy)}>Publish to Netlify</button></footer>
      </Modal>}
    </>
  );
}

createRoot(document.getElementById("studio-root")).render(<App />);
