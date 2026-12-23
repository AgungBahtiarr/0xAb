# 0xAb

Portfolio and blog of Agung Bahtiar, live at [0xab.my.id](https://0xab.my.id). A static, bilingual (English and Indonesian) site built with Astro and Tailwind CSS, served by nginx in Docker.

## Development

Requires [Bun](https://bun.sh) and Node.js 22.12 or newer.

| Command           | Action                               |
| :---------------- | :----------------------------------- |
| `bun install`     | Install dependencies                 |
| `bun run dev`     | Start the dev server on port 4321    |
| `bun run check`   | Type-check the project               |
| `bun run build`   | Build the site to `./dist/`          |
| `bun run preview` | Preview the production build locally |

## Structure

- `src/content/{profile,projects,blog}/{en,id}/`: content, one folder per language
- `src/i18n/ui.ts`: interface translations
- `src/data/skills.ts`: skills shown in the Expertise section and the console
- `src/lib/content.ts`: content queries shared by pages and components
- `src/components/`: page sections and the shared blog views
- `src/pages/`: English routes, with Indonesian routes under `id/`

## Writing a post

Add `src/content/blog/en/<slug>.md`, and optionally `src/content/blog/id/<slug>.md` with the same slug. When a translation is missing, the language switch links to that language's blog index. Set `draft: true` to keep a post out of the build.

## Deployment

```sh
docker build -t 0xab .
docker run -p 8080:80 0xab
```

TLS is expected to be terminated by a reverse proxy in front of the container.
