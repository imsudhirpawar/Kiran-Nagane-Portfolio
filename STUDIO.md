# Portfolio Studio

Studio runs on your Mac and edits the checkout you start it from. The editing interface and endpoints run only on localhost and stay out of the production build.

## Open Studio

From the portfolio’s GitHub checkout, run:

```sh
npm run studio
```

Studio opens [http://127.0.0.1:4410/studio](http://127.0.0.1:4410/studio) in your browser. Keep Terminal open while you edit. Press **Control+C** in Terminal to stop Studio.

On a new Mac, follow [the one-time setup guide](MEDIA_WORKFLOW.md#1-set-up-a-new-mac) to install Node.js 24 and FFmpeg, clone the repository, install dependencies, and configure the repository’s SSH key. If you created a key with a passphrase, load it before publishing with `ssh-add --apple-use-keychain "$HOME/.ssh/id_ed25519_kiran_github"`. After setup, the only launch command is `npm run studio`.

## Edit and preview

| Tab | What you can edit |
| --- | --- |
| **Gallery** | Switch between Videos, Motion, and Graphics. Add projects, change names and descriptions, replace media, reorder cards with the arrows, or remove a project. |
| **Profile** | Change your name, role, location, links, introductory copy, portrait, or PDF résumé. Use **Page text** to expand the text controls. |
| **Experience** | Add, edit, remove, and reorder career entries. |
| **Services** | Add, edit, remove, or reorder service descriptions and deliverables. |
| **Education & tools** | Maintain qualifications and software tools. |
| **Code** | Edit the existing page components, global styles, page order, or HTML metadata. |

Choose **Save & preview** to write edits to the project and refresh the website preview. Use the monitor and phone controls to change its width.

Choose a video from anywhere on your Mac. Studio uses FFmpeg to create the optimized video, poster, and short muted preview. It registers the clip when you save. Graphics use the original image file. Removing a project takes it out of the gallery and keeps its media file available.

## Publish

1. Choose **Publish**. Studio saves your edits and lists the files and local commits it plans to send.
2. Choose **Publish to Netlify**. Studio builds the project, pushes to `main` using SSH, and checks the live site for the exact commit. [Netlify build metadata](https://docs.netlify.com/build/configure-builds/environment-variables/#git-metadata)
3. If the live check takes longer than five minutes, use **Netlify deploys** from the status message. If GitHub rejects the push, Studio shows the error and keeps the commit available for retry.

Publishing requires the portfolio’s GitHub checkout on `main`, and Netlify must remain connected to that branch. Studio can save and preview locally in a folder without Git.
