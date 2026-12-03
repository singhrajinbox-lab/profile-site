# Raj Singh: profile website

A one-page profile site for recruiters hiring for entry-level investment banking operations roles.

## How to update the site

All the words, links and dates live in one file: `content.json`.

1. On GitHub, open this repository and click `content.json`.
2. Click the pencil icon (Edit this file).
3. Change the text between the quotation marks. Keep the quotation marks and commas as they are.
4. Click **Commit changes**.
5. Vercel rebuilds the site by itself. The live site updates in about a minute.

### Common updates

- **CIBOP finished:** in `content.json`, find the Imarticus Learning entry under `education` and change `"In progress"` to the finish date. Also update the hero `lead` and the About text.
- **New resume:** export your Word resume as PDF, name it `resume.pdf`, then on GitHub open the `content` folder, click **Add file > Upload files**, upload it and commit. It replaces the old one.
- **New photo:** ask for help. The photo is stored in three sizes in `assets/img`.

## How it works

- `content.json`: all content.
- `build.mjs`: turns `content.json` into `index.html`. Vercel runs `node build.mjs` on every change.
- `index.html`: the built page (kept in the repository as well, so the site works even if a build fails).
- `assets/`: styles, scripts and photos.
- `content/resume.pdf`: the resume behind the Download resume buttons.
