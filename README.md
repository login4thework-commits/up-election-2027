# UP ELECTION 2027

A lightweight static dashboard for reviewing:

- Form 20 Analysis 2022
- Form 20 Analysis 2024
- Priliminary Reports

The app is built with plain HTML, CSS, and JavaScript, so it can be hosted easily on GitHub Pages.

## Files

- `index.html` - main app shell
- `styles.css` - UI styling and responsive layout
- `app.js` - assembly dataset, filters, tabs, and direct Google Drive links

## Run Locally

Open `index.html` directly in a browser, or run a local static server:

```bash
cd /Users/yogeshchaudhary/Documents/APP
python3 -m http.server 8000
```

Then open:

```text
http://localhost:8000
```

## Publish On GitHub

1. Create a new GitHub repository.
2. Upload these files to the repository root:
   - `index.html`
   - `styles.css`
   - `app.js`
   - `README.md`
   - `.github/workflows/deploy-pages.yml`
3. Push to the `main` branch.
4. In GitHub:
   - Open `Settings`
   - Open `Pages`
   - Under `Build and deployment`, choose `GitHub Actions`
5. After the workflow runs, GitHub Pages will publish the app.

Your site URL will usually look like:

```text
https://YOUR-USERNAME.github.io/YOUR-REPOSITORY-NAME/
```

## Important Note

The dashboard opens Google Drive files directly. Other users will only be able to open those files if the files or folders are shared with them in Google Drive.

## Suggested Repo Name

`up-election-2027`
