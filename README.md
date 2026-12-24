# Calc

Scientific + graphing calculator. One codebase, two ways to run it:

- **Phone**: a web app you install to your home screen (works offline).
- **PC**: a single `Calc.exe` of about 3 MB (no installer, double-click to run).

Both are built automatically by GitHub when you upload this project. You don't need to install anything.

## Upload to GitHub

1. Make a GitHub account, then click **+ → New repository**. Name it `calc`. Set it to **Public**
   (free GitHub Pages needs public). Create it.
2. Unzip this zip on your computer.
3. In the new repo click **Add file → Upload files**. Drag in **everything inside the unzipped folder**
   (`web`, `build`, `package.json`, `neutralino.config.json`, `README.md`, `.gitignore`, `.github` ...).
   Click **Commit changes**.
   - If the `.github` folder did not upload (hidden folders are sometimes skipped), do
     **Add file → Create new file**, type `.github/workflows/pages.yml` as the name, and paste in the contents of
     `github-workflows/pages.yml`. Repeat for `windows.yml`.
4. Turn on the phone app: **Settings → Pages → Build and deployment → Source: GitHub Actions**.
5. Open the **Actions** tab. Two jobs run on their own:
   - **Phone app (GitHub Pages)** takes about 1 minute.
   - **Windows app (.exe)** takes about 1 to 2 minutes.
   If the phone job failed because Pages was not switched on yet, switch it on (step 4) and click **Re-run all jobs**.

### Or upload with Git instead of the browser

Create the empty repository first (step 1), then run these inside the unzipped folder, one at a time:

    git init -b main
    git add .
    git commit -m "Calc"
    git remote add origin https://github.com/YOUR-USERNAME/calc.git
    git push -u origin main

Then do steps 4 and 5.

## Phone

Open `https://YOUR-USERNAME.github.io/calc/` on your phone.

- **iPhone**: Safari → Share button → **Add to Home Screen**.
- **Android**: Chrome → ⋮ menu → **Install app** (or **Add to Home screen**).

It opens full screen like an app and keeps working with no internet after the first visit.
Updates download in the background when you have internet and show the next time you open it.

- Tap **History** to reuse an earlier calculation, tap the answer to copy it, hold **DEL** to erase quickly.
- Turn the phone sideways to get the scientific keys beside the numbers.

## PC (.exe)

Go to your repo's front page → **Releases** (right-hand side) → **Calc (latest build)** → download
`Calc.exe`. Put it anywhere and double-click.

- It uses the **Microsoft Edge WebView2** component to draw the window. Windows 11 and almost every up-to-date
  Windows 10 already have it. If Calc.exe says it is missing, install the free "Evergreen Bootstrapper" from
  Microsoft's WebView2 page, then run it again.
- Windows may show "Windows protected your PC" because the file is not code-signed.
  Click **More info → Run anyway**. It is your own build, so this is expected.
- Ctrl + / Ctrl - zoom, and Ctrl 0 resets.
- The app opens a tiny local server on port 47123 (only reachable from your own PC). If another program already
  uses that port, change `"port"` in `neutralino.config.json`. Your history and settings are saved per port.

## Changing the app later

All of the calculator lives in `web/index.html`. Edit it, upload the new file to GitHub, and both the
phone app and the .exe rebuild by themselves.
If you change files in `web/` and want phones to refresh sooner, bump `VERSION` in `web/sw.js`
(for example `calc-v5`).

## Build the .exe on your own PC instead (optional)

Install Node.js, open a terminal in this folder, then:

    npm install
    npm run dist

The exe appears at `dist/Calc/Calc-win_x64.exe`.
