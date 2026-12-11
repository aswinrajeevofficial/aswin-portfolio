# Aswin Rajeev — Portfolio

Personal portfolio, writing, and resume site for [Aswin Rajeev](https://aswinrajeev.me), built with [Astro](https://astro.build).

The site is a statically generated Astro project, bundled with the [Tone](https://github.com/hanityx/astro-tone) theme (MIT). It includes:

- Posts generated from Markdown, plus a curated portfolio page
- Client-side search over posts, plus a Pagefind-backed `/search` page
- `Cmd`/`Ctrl` + `K` command palette
- Dark mode, RSS, sitemap, Open Graph metadata, and JSON-LD
- Optional giscus comments (disabled by default)

## Requirements

- Node.js `24.24.0` or newer (see `.nvmrc`)
- npm 10+

## Local development

```bash
npm ci
npm run dev
```

The dev server usually starts at `http://localhost:4321`.

Before opening a pull request or deploying, run:

```bash
npm run check
npm run lint
npm run lint:css
npm run build
```

## Commands

| Command            | Action                                         |
| ------------------ | ---------------------------------------------- |
| `npm run dev`      | Start the local dev server                     |
| `npm run build`    | Build the site and generate the Pagefind index |
| `npm run preview`  | Preview the production build                   |
| `npm run check`    | Run Astro type checks                          |
| `npm run lint`     | Run ESLint                                     |
| `npm run lint:css` | Run Stylelint                                  |
| `npm run format`   | Format source files with Prettier              |

## Content and configuration

- Site settings, navigation, social links, resume content, and testimonials live in `astro-theme-config.ts`.
- Blog posts live in `src/content/posts/`. Frontmatter is validated in `src/content.config.ts`.
- Portfolio cards live in `src/pages/portfolio.astro`; add an entry there to feature another article.
- Images live in `src/assets/` and are optimized by Astro at build time.
- Optional comments are configured through `PUBLIC_GISCUS_*` environment variables. See `.env.example`.

## Deployment

### Docker

```bash
docker build -t aswin-portfolio .
docker run --rm -p 8080:80 aswin-portfolio
```

The Docker image is a two-stage build: Node builds the static site, then Nginx serves `dist/` with compression, asset caching, and the generated `404.html`. See `Dockerfile` and `nginx.conf`.

Other static hosts work too — use `npm run build` and publish the `dist/` directory.

## License

The site content and personal assets are © Aswin Rajeev. Theme code is MIT licensed; see [LICENSE](./LICENSE) for the bundled theme, font, and third-party asset notices.
