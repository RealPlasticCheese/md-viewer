# Markdown Viewer

A small offline app for reading Markdown files. Once it is installed, double-clicking a `.md` file opens it, already formatted, in its own window.

It is a web app installed through Chrome. Chrome keeps its own copy of these files, so after installing you don't need this folder or a server to use it. You only need them again to install on another machine, or to update or change the app.

## Install

You need Google Chrome and Python 3.

1. **Start the local server.**

   - **Linux.** Open a terminal in the repository folder and run [`./serve.sh`](serve.sh). The script uses `python3`.
   - **Windows.** Double-click [`serve.cmd`](serve.cmd). The script uses the Python `py` launcher.

   Leave the server running while you install the app.

2. **Open the app in Chrome.** Go to `http://localhost:8080/`.
   Use exactly that address. Chrome treats a different port, `127.0.0.1` or the machine name as a different app, and it only allows installing from `localhost` or an `https` site.
3. **Install it.** Click **Install app** in the blue bar at the top of the page, then confirm.
   If the blue bar isn't there, use the install icon at the right end of the address bar, or open the ⋮ menu → **Cast, save, and share** → **Install Markdown Viewer**.
   The app opens in its own window and appears in the Start menu as **Markdown Viewer**. Back in the Chrome tab, the bar changes to **Installed**.
   The bar only appears in a Chrome tab where the app isn't installed yet. You won't see it in the installed app, or in a tab once the app is installed.
4. **Stop the server.** Close the `serve.cmd` window on Windows or press Ctrl+C in the Linux terminal. The app now runs from Chrome's copy, even offline.

## Make double-clicking a .md file open it

When the app is installed, Chrome tells Windows that Markdown Viewer can open `.md` and `.markdown` files. If no other app is set as the default for `.md`, double-clicking a `.md` file opens it straight away.

If a different app opens instead (VS Code, Notepad and so on):

1. Right-click any `.md` file → **Open with** → **Choose another app**.
2. Select **Markdown Viewer**, then click **Always**.

Repeat for `.markdown` if you use that extension. The app can also open `.txt` files, but you probably want to leave those with Notepad.

The first time Markdown Viewer opens a file, Chrome may ask whether to allow it. Allow it, and tick the box to remember the choice if one is shown.

## First use

- **Opening files:** double-click a `.md` file, use **Open Markdown File**, or drag a file onto the window.
- **Links to other files:** the first time you click a link to another Markdown file, the app asks you to choose the folder that holds the file (or any folder above it). It remembers that folder, so you are asked once per folder. A link that points above that folder asks you for a higher one.

## Update an existing installation

Use this when this folder holds a newer version than the installed app, for example after changing the app (see below) or copying in a newer folder.

Everything else stays as it is: the Start menu entry, double-clicking `.md` files, and the folders you've allowed for following links. Only the app's own files are replaced.

1. **Start the local server.** Run `serve.cmd` on Windows or `./serve.sh` on Linux.
2. **Open Markdown Viewer**, from the Start menu or by double-clicking a `.md` file. This first launch still shows the old version. While it opens, Chrome checks the server, sees that `sw.js` has changed, downloads the new files and deletes the old ones.
   The server logs a `GET /sw.js` with status `200`, followed by requests for `index.html`, `marked.min.js` and the other files.
3. **Close the app and open it again.** It's now running the new version.
4. **Stop the server.**

If the server logs show only `GET /sw.js` and no requests for the other files, Chrome didn't see a new version. Check that the version name in `sw.js` was changed.

To check which version the app is running, press Ctrl+Shift+I in the app window and look under **Application** → **Cache storage**. The name listed there, for example `md-viewer-v3`, is the version.

If you open the app while the server isn't running, nothing breaks. It keeps running the version it has and checks again the next time you open it with the server running.

## Change the app

Chrome only updates the installed app when `sw.js` changes. After editing any file:

1. Open `sw.js` and change the version name in `const CACHE = "md-viewer-v3";` (for example to `md-viewer-v4`). If you skip this, Chrome never picks up your changes.
2. Follow **Update an existing installation** above.

## Uninstall

In the app window, open the ⋮ menu → **Uninstall Markdown Viewer**. You can also go to Windows **Settings** → **Apps** → **Installed apps** → **Markdown Viewer** → **Uninstall**.

Afterwards, right-click a `.md` file → **Open with** → **Choose another app** to pick a new default.

## What's in this folder

| File | What it does |
| --- | --- |
| `index.html` | The whole app: layout, styles, opening files, drag and drop, following links, the install bar |
| `marked.min.js` | The library that turns Markdown into HTML |
| `sw.js` | Saves the app's files in Chrome so it works offline; the `CACHE` name is its version |
| `manifest.webmanifest` | App name, icons, and the file types it can open |
| `icon-192.png`, `icon-512.png` | App icons |
| [`serve.sh`](serve.sh) | Linux launcher for the local server |
| [`serve.cmd`](serve.cmd) | Windows launcher for the local server |
| `index.v1.html`, `sw.v1.js` | Earlier versions, kept for reference and not used by the app |

## License

Markdown Viewer is released under the [MIT License](LICENSE). The bundled
Marked library retains its [upstream license notices](LICENSE-MARKED.md).
