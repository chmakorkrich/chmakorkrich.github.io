# chmakorkrich.github.io

The source for [chmakorkrich.github.io](https://chmakorkrich.github.io), Yun Mony’s offensive-security blog and research notes.

The site is generated with [Hexo](https://hexo.io/) and the [Butterfly](https://butterfly.js.org/en/) theme, then deployed to GitHub Pages with GitHub Actions.

## Local development

```bash
npm install
npm run server
```

Open <http://localhost:4000>.

## Build and validate

```bash
npm test
```

Generated files are written to `public/`. The validation step checks the main routes and local links before deployment.

## Content

- Articles: `source/_posts/`
- Images: `source/assets/img/`
- Theme overrides: `_config.butterfly.yml`
- Custom styles: `source/css/custom.css`

Existing articles retain their `/posts/:slug/` URLs.

## Authorized use

The security material on this site is intended for authorized assessments, labs, education, and CTF environments.
