# Kiran Nagane portfolio

## Portfolio Studio

Run `npm run studio` to open the local editor and preview. See the [Studio guide](STUDIO.md) for uploads, editing, and publishing.

## Preview locally

Use Node.js 24.

```sh
npm ci
npm run dev
```

## Deploy

**Netlify with a Git repository.** Import the project as a new site. The included `netlify.toml` sets the build command to `npm run build` and the publish directory to `dist`.

**Netlify Drop or another static host.** Run `npm ci` and `npm run build`, then upload the entire `dist` folder. Serve it at the site's root. Include `assets`, `images`, `media` and the PDF alongside `index.html`.

Run `npm run preview` after building to check the production output locally. Contact uses direct email, telephone and LinkedIn links, so the site needs no backend or API keys.

## Update content

- Edit `src/data.ts` for contact details, work, skills and experience. If contact details or experience change, also update the downloadable résumé at `public/kiran-nagane-resume.pdf`.
- Add videos, motion work, and graphics to `public/media` and list them under `Videos`, `Motion`, or `Graphics` in `WORK_GALLERIES` in `src/data.ts`. For images, set `src` to the image. For clips, set `src` to a poster image and `video` to an H.264 MP4. Use `preview` for a short, muted gallery loop and `aspectRatio` to preserve the clip’s framing.

Run `bash scripts/prepare-video.sh` for a guided import and deploy. See the [macOS media workflow](MEDIA_WORKFLOW.md) for setup, manual FFmpeg commands, and deployment steps.
