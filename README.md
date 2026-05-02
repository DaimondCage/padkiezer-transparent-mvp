# Padkiezer Transparent MVP

Transparency-first study-path advisor for international students in Flanders.

## What this version does

- Uses local rule-based scoring instead of black-box AI ranking
- Shows why each path matched
- Shows why other paths ranked lower
- Links every recommendation back to official sources
- Keeps the scope intentionally smaller to protect trust

## Publish on GitHub Pages

1. Create a new public repository on GitHub.
2. Push this folder to the repository.
3. The included GitHub Actions workflow will deploy the site automatically.
4. In GitHub, open `Settings -> Pages` and confirm the source is `GitHub Actions`.

After the first workflow run succeeds, the site will be available at:

`https://YOUR-USERNAME.github.io/YOUR-REPOSITORY-NAME/`

## Project files

- `index.html` - page structure
- `styles.css` - visual design
- `app.js` - scoring logic, result rendering, and source library
- `.github/workflows/deploy-pages.yml` - GitHub Pages deployment
