# NoL — Hybrid Experience

Personal technology brand, portfolio and research platform.
Next.js (App Router), TypeScript (strict), Tailwind CSS, Motion, Three.js, React Three Fiber, Lucide.

> **Read this first.** This code was written in an environment where npm packages could not be installed.
> `npm install`, lint, type check and production build have **not** been run with the real packages.
> Run them (section C and D) before you deploy. If something fails, copy the full error message and ask for a fix.

## A. Android Termux setup

Install Termux from F-Droid or its GitHub releases (the Play Store build may differ). Then:

```bash
pkg update && pkg upgrade        # refresh and upgrade Termux packages
pkg install nodejs-lts git unzip # Node.js (with npm), Git, and the ZIP extractor
termux-setup-storage             # allow Termux to read your Downloads folder
node -v                          # must be 20.9 or newer
```

Extract into the Termux home folder, **not** into shared storage. `npm install` fails in `/sdcard`
because Android storage does not support the links npm needs.

```bash
cd ~                                          # go to the Termux home folder
unzip ~/storage/downloads/nol-portfolio.zip   # extract the project
cd nol-portfolio                              # enter the project
ls                                            # you should see package.json
```

If your browser renamed the file (for example `nol-portfolio (1).zip`), use that name in quotes.

## B. Install dependencies

```bash
npm install   # downloads all packages (several hundred MB; use Wi-Fi)
```

This also creates `package-lock.json`. Commit it, so Vercel installs the same versions.

## C. Run the local development server

```bash
npm run dev   # starts the site at http://localhost:3000
```

Open `http://localhost:3000` in your phone browser. Keep Termux running; press `Ctrl` + `C` to stop.
The first start on Android is slow: Next.js downloads a WebAssembly compiler because it has no native
Android one. For the same reason the scripts use `--webpack` (the default bundler does not run on Android).

Preview the no-3D fallback with `http://localhost:3000/?no3d`.

## D. Check and build for production

```bash
npm run lint        # looks for code problems
npm run typecheck   # checks TypeScript types
npm run build       # creates the production version (needs internet for fonts)
npm run start       # serves the production version at http://localhost:3000
```

If Android closes the build for lack of memory, close other apps and run `termux-wake-lock` first.
You can also skip the local build and let Vercel build it; read the Vercel build log for errors.

## E. Upload to GitHub

1. On github.com create a **new empty repository** named `nol-portfolio` (no README, no .gitignore).
2. Create a token: GitHub > Settings > Developer settings > Fine-grained tokens. Give it access to
   this repository only, with **Contents: Read and write**.
3. In Termux, inside the project folder:

```bash
git config --global user.name "Your Name"          # name shown on commits
git config --global user.email "you@example.com"   # your GitHub email or noreply address
git init -b main                                   # start a repository
git add .                                          # stage all files (.gitignore excludes the rest)
git commit -m "Initial NoL website"                # save a snapshot
git remote add origin https://github.com/YOUR-USERNAME/nol-portfolio.git
git push -u origin main                            # upload
```

When asked for a password, paste the **token**, not your GitHub password. Never put the token in a file.

Later updates:

```bash
git add .
git commit -m "Update content"
git push
```

## F. Deploy on Vercel

1. Sign in at vercel.com with GitHub.
2. **Add New > Project**, then import `nol-portfolio`.
3. Framework: **Next.js** (detected). Keep the default settings.
4. Press **Deploy**.
5. After you know the address, add the environment variable `NEXT_PUBLIC_SITE_URL`
   (for example `https://nol-portfolio.vercel.app`) in Project > Settings > Environment Variables, then redeploy.

Every push to `main` deploys again. Check Vercel's plan terms before using a free plan for business work.

## G. Domain

1. Buy a domain from any registrar.
2. Vercel > Project > Settings > Domains > add the domain.
3. At the registrar, add exactly the DNS records Vercel shows.
4. Set `NEXT_PUBLIC_SITE_URL` to `https://yourdomain` and redeploy.

## Editing content

All text lives in `src/content/`. You can edit on the phone with `nano src/content/site.ts`
(`Ctrl`+`O` saves, `Ctrl`+`X` exits) or with the pencil button on GitHub.

| File | What it controls |
| --- | --- |
| `site.ts` | Name, biography, email, social links, domain, tagline |
| `projects.ts` | Projects, status, description, links |
| `research.ts` | Published notes and research plans |
| `learning.ts` | Current focus and learning log |
| `expertise.ts` | Eight domains and capability labels |
| `services.ts` | Service availability |
| `roadmap.ts` | Roadmap stages and current stage |
| `about.ts` | Philosophy, journey, vision, principles |

**Confirm these defaults before publishing:**

- Capability labels in `expertise.ts` were set conservatively (Studying / Exploring).
- Pi Network dApp Gateway and Radar Investor show **To be confirmed**; set their real status.
- PQC Research Lab and Cybersecurity Learning Lab are marked **Planned**.
- Service states, current focus, the first log entry and the About text are drafts in your voice. Rewrite anything that is not true.

The social preview image is `public/images/og.png` (1200×630). Replace it if the tagline changes.

## Structure

```
src/app          pages, SEO files, global styles
src/components   layout, navigation, hero, three, sections, projects, research, ui
src/content      editable content
src/lib          helpers (metadata, geometry, device detection)
src/types        content types
public/images    social preview image
```

## Behaviour of the 3D hero

- Loads after the page text; a static SVG shows meanwhile.
- Phones and low-memory devices get fewer particles and a lower pixel ratio.
- Static SVG is used without WebGL 2, with reduced motion or data saver, or if the 3D context fails.
- Rendering stops when the hero is off screen; a button pauses it.
