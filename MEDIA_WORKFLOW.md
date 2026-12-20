cd "$HOME/Documents/Projects/Websites/Kiran-Portfolio" && npm run studio

# Kiran’s portfolio media workflow for macOS

Use this guide to add or rearrange work, preview it locally, and deploy it to the existing Netlify site. The [GitHub repository](https://github.com/imsudhirpawar/Kiran-Nagane-Portfolio) uses `main`, and the live site is [kiran-nagane.netlify.app](https://kiran-nagane.netlify.app/).

## 1. Set up a new Mac

Install Apple’s command-line tools if Git is missing.

```sh
xcode-select --install
```

If `brew --version` fails, install Homebrew and follow the installer’s **Next steps** to add it to your shell. [Homebrew installation instructions](https://brew.sh/)

```sh
/bin/bash -c "$(curl -fsSL https://raw.githubusercontent.com/Homebrew/install/HEAD/install.sh)"
```

Install FFmpeg, which includes `ffprobe`, and Node.js 24, which matches Netlify. Run the `export` line again in a new Terminal window if there’s no Node.js 24 on your PATH. [FFmpeg formula](https://formulae.brew.sh/formula/ffmpeg) · [Node.js 24 formula](https://formulae.brew.sh/formula/node@24)

```sh
brew install ffmpeg node@24
export PATH="$(brew --prefix node@24)/bin:$PATH"
git --version
node --version
ffmpeg -version | head -n 1
ffprobe -version | head -n 1
```

### Connect this Mac to GitHub over SSH

If this Mac already has a GitHub SSH key that can write to this repository, use that key in `kiran_key` below. Otherwise, run the following. Choose a passphrase when prompted and keep the private key on your Mac.

```sh
kiran_key="$HOME/.ssh/id_ed25519_kiran_github"
mkdir -p "$HOME/.ssh"
if [ ! -f "$kiran_key" ]; then
  ssh-keygen -t ed25519 -f "$kiran_key" -C "Kiran portfolio on $(hostname)"
fi
pbcopy < "$kiran_key.pub"
```

In the repository’s [Deploy keys settings](https://github.com/imsudhirpawar/Kiran-Nagane-Portfolio/settings/keys), click **Add deploy key**, give it a name, paste the public key, enable **Allow write access**, and save it. This is scoped to the portfolio repository. [GitHub deploy key documentation](https://docs.github.com/en/authentication/connecting-to-github-with-ssh/managing-deploy-keys#deploy-keys)

Test the key. On the first connection, compare the host fingerprint with GitHub’s published list before accepting. A successful test says you authenticated and may still exit with status 1 because GitHub doesn’t offer shell access. [GitHub SSH fingerprints](https://docs.github.com/en/authentication/keeping-your-account-and-data-secure/githubs-ssh-key-fingerprints) · [Testing SSH](https://docs.github.com/en/authentication/connecting-to-github-with-ssh/testing-your-ssh-connection)

```sh
ssh -T -o IdentitiesOnly=yes -i "$kiran_key" git@github.com
```

Clone the repo once. If you already have a clone you want to use, go into its folder and set its SSH remote and key using the two `git` commands after `cd`.

```sh
kiran_ssh="ssh -o IdentitiesOnly=yes -i \"$kiran_key\""
GIT_SSH_COMMAND="$kiran_ssh" git clone git@github.com:imsudhirpawar/Kiran-Nagane-Portfolio.git "$HOME/Documents/Projects/Websites/Kiran-Portfolio"
cd "$HOME/Documents/Projects/Websites/Kiran-Portfolio"
git remote set-url origin git@github.com:imsudhirpawar/Kiran-Nagane-Portfolio.git
git config core.sshCommand "$kiran_ssh"
git config user.name "Sudhir Pawar"
git config user.email "imsudhirpawar@gmail.com"
npm ci
```

If your clone predates the media setup and `scripts/prepare-video.sh` is missing after `git pull --ff-only`, copy the scripts, this guide, and the updated README from your local website folder into the clone. Include these files in your next commit so the next Mac gets the setup when you clone.

```sh
website="$HOME/Documents/Projects/Websites/Kiran Porfolio Updated"
cd "$HOME/Documents/Projects/Websites/Kiran-Portfolio"
mkdir -p scripts
cp "$website/scripts/prepare-video.sh" "$website/scripts/publish-video.mjs" scripts/
cp "$website/MEDIA_WORKFLOW.md" "$website/README.md" ./
git add -- scripts/prepare-video.sh scripts/publish-video.mjs MEDIA_WORKFLOW.md README.md
```

## 2. Add and publish a clip interactively

Run this from the GitHub checkout on `main`. The script uses the repository’s configured SSH key.

```sh
cd "$HOME/Documents/Projects/Websites/Kiran-Portfolio"
npm ci
bash scripts/prepare-video.sh
```

Answer the prompts for the source file, **Videos** or **Motion**, the project title, filename, short description, poster start time, and whether the clip goes first or last. Drag the file into Terminal at the first prompt or paste its path. The original file can stay in Downloads, Movies, or any other folder.

The script makes the web video, poster, and muted preview, adds the entry to `src/data.ts`, and runs the build. Answer **yes** at the last prompt to commit and push the four project files. The script then checks that the live site serves the video and lists it in the gallery. Answer **no** to leave the clip ready for local review. You can run `npm run dev` and publish it manually using the last section of this guide.

If Git rejects the push, the commit remains on your Mac. Fix the Git error, then run `git push origin main` again. If the deploy check times out, use the [Netlify Deploys dashboard](https://app.netlify.com/projects/kiran-nagane/deploys) and rerun verification with your clip’s actual path.

```sh
node scripts/publish-video.mjs --verify /media/video-edits/brand-film.mp4
```

## 3. Generate media without publishing

Work from the repository root. The command below is for the GitHub checkout. To try it in the original working folder on the current Mac, use `cd "$HOME/Documents/Projects/Websites/Kiran Porfolio Updated"` first.

```sh
cd "$HOME/Documents/Projects/Websites/Kiran-Portfolio"
git pull --ff-only
bash scripts/prepare-video.sh "$HOME/Movies/Brand Film.mov" videos brand-film 2
```

Replace the source path with your actual file. The easiest way to enter a path with spaces is to drag the file into Terminal after typing `bash scripts/prepare-video.sh `. Use `videos` for the **Videos** tab, or `motion` for **Motion**. Give each project a distinct lowercase name with hyphens. The final number is the start time in seconds for the poster and the muted preview. Leave it off to use the built-in default.

```sh
bash scripts/prepare-video.sh "$HOME/Movies/Animated Billboard.mp4" motion animated-billboard 1.5
bash scripts/prepare-video.sh --help
```

For the first example, the script produces these three files.

| File | What the website uses it for |
| --- | --- |
| `public/media/video-edits/brand-film.mp4` | Full H.264 video for the viewer, with the first audio track if the source has audio |
| `public/media/video-edits/brand-film.jpg` | Still frame shown before playback |
| `public/media/video-edits/brand-film-preview.mp4` | Muted excerpt of up to four seconds for the autoplay gallery |

Motion outputs go in `public/media/motion-graphics/`. The script keeps the original aspect ratio, never overwrites an existing set when you reuse a name, and prints the site paths and aspect ratio. The source file stays where it is. If the poster catches a black frame, choose a later time and a new slug, or use the manual commands below to generate a new poster under a different filename.

### Make only the poster and muted preview with FFmpeg

Use these commands if you already have the web-ready MP4 in `public`. Run them from the repository root. Change the filename and seek time for your video. `-n` protects files you’ve already generated.

```sh
video="public/media/video-edits/brand-film.mp4"
start=2
scale_filter="scale='min(iw,576)':'min(ih,576)':force_original_aspect_ratio=decrease:force_divisible_by=2:reset_sar=1"

ffmpeg -n -ss "$start" -i "$video" -map 0:v:0 -frames:v 1 \
  -vf "$scale_filter" -q:v 3 "${video%.mp4}.jpg"

ffmpeg -n -ss "$start" -i "$video" -t 4 -map 0:v:0 -an \
  -vf "$scale_filter,fps='min(source_fps,16)'" \
  -c:v libx264 -preset veryfast -crf 27 -pix_fmt yuv420p \
  -movflags +faststart "${video%.mp4}-preview.mp4"

ffprobe -v error -select_streams v:0 -show_entries stream=width,height \
  -of csv=p=0:s=x "$video"
```

## 4. Register the files in the gallery manually

Open [src/data.ts](src/data.ts) and find `WORK_GALLERIES`. Add an entry to the correct array. Use a new `id` and copy the path and aspect ratio printed by the script. For example, a landscape 1280 × 720 export could use this entry inside `Videos`.

```ts
{
  id: 301,
  title: "Brand Film",
  tag: "Video editing",
  src: "/media/video-edits/brand-film.jpg",
  video: "/media/video-edits/brand-film.mp4",
  preview: "/media/video-edits/brand-film-preview.mp4",
  aspectRatio: "1280 / 720",
},
```

File paths inside `src/data.ts` begin with `/media/` or `/images/`. Files on disk sit under `public/`. Dragging a new file into `public` makes it available to the website. Adding it to the array puts it in the gallery.

- **Rearrange work** by moving a whole entry up or down within its array. Keep its ID. Masonry cards flow down columns and reflow at different screen widths.
- **Add graphics** by copying the original file to `public/images/portfolio/` and adding an entry to `Graphics` with its ID, title, tag, `src`, and original aspect ratio. On a Mac, run `sips -g pixelWidth -g pixelHeight "public/images/portfolio/your-file.jpg"` to read its dimensions.
- **Update experience, services, or contact details** in `EXPERIENCE`, `SERVICES`, or `CONTACT` in [src/data.ts](src/data.ts). Put the newest role first in `EXPERIENCE`. Replace `public/kiran-nagane-resume.pdf` to update the résumé download.
- **Change layout or copy** in [src/components](src/components). Page order is in [src/App.tsx](src/App.tsx), and shared styles are in [src/index.css](src/index.css).

## 5. Preview and publish manually

```sh
npm run dev
```

Open the URL Terminal prints. Check the right tab, poster, inline preview, full playback, and fullscreen. Press **Control+C** when you’re done.

```sh
npm run build
git status --short
git add -- src/data.ts public/media/video-edits/brand-film.mp4 public/media/video-edits/brand-film.jpg public/media/video-edits/brand-film-preview.mp4
git diff --cached --stat
git commit -m "Add Brand Film to portfolio"
git push origin main
```

The staging command is for the Brand Film example. Use the files the script printed for your own video. Stage other files explicitly if you edited them. Keep your raw exports, `node_modules`, and `dist` out of Git. If the script reports that the web video reached 100 MiB, trim the clip or export a smaller version and run the command again. [GitHub file size limits](https://docs.github.com/en/repositories/working-with-files/managing-large-files/about-large-files-on-github)

After the push, open [the Netlify Deploys page](https://app.netlify.com/projects/kiran-nagane/deploys) and check that the new production commit is **Published**. Then test the clip at the [live portfolio](https://kiran-nagane.netlify.app/).
