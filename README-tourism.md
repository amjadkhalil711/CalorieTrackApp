# Yemen Tourism static site (deliverable packaging)

This repository includes a **standalone static site** under `./yemen-tourism/`.
The final deliverable for handoff is a single zip archive: **`yemen-tourism.zip`**.

## Folder layout

```
yemen-tourism/
  index.html
  css/
    style.css
  js/
    app.js
  assets/
    ...images, icons, fonts...
```

Keep the static site **self-contained** inside `yemen-tourism/` so the zip can be delivered and opened independently.

## Preview the static site locally

Because some browsers restrict local file access (e.g. `file://`), preview using a small local HTTP server:

### Option A: Python (no install required)

```bash
cd yemen-tourism
python3 -m http.server 8080
```

Then open:

- http://localhost:8080/

### Option B: Node (via npx)

```bash
cd yemen-tourism
npx serve -l 8080 .
```

## Managing assets

- Put all static assets in `yemen-tourism/assets/`.
- Reference assets using **relative paths** from `index.html` / CSS, for example:
  - HTML: `src="./assets/hero.jpg"`
  - CSS: `background-image: url("../assets/hero.jpg");`
- Avoid referencing files outside `yemen-tourism/` (e.g. the React Native `./assets/` folder) so the zip is fully portable.

## Produce the `.zip` deliverable

From the repo root:

```bash
npm run zip-tourism
```

This generates:

- `./yemen-tourism.zip`

Notes:

- The zip file is generated output and should **not** be committed.
- The packaging script excludes common macOS metadata files.

## Verification checklist (before handoff)

1. **List archive contents** and confirm it includes HTML/CSS/JS and your assets:

   ```bash
   unzip -l yemen-tourism.zip
   ```

   You should see at minimum:
   - `index.html`
   - `css/style.css`
   - `js/app.js`
   - `assets/...`

2. **Test integrity** of the archive:

   ```bash
   unzip -t yemen-tourism.zip
   ```

3. **Test the handoff experience** by extracting into a clean folder and opening via a local server:

   ```bash
   rm -rf /tmp/yemen-tourism-preview
   mkdir -p /tmp/yemen-tourism-preview
   unzip yemen-tourism.zip -d /tmp/yemen-tourism-preview
   cd /tmp/yemen-tourism-preview
   python3 -m http.server 8080
   ```

   Then open http://localhost:8080/ and confirm the page loads and assets render.
