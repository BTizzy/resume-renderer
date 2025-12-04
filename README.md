# resume-renderer

Small CLI helper for turning an HTML resume into a polished PDF using [Puppeteer](https://pptr.dev/).

## Requirements

- Node.js 18 or newer (project tested with Node 20 via Homebrew)
- npm

## Installation

```bash
# from the project directory
npm install
```

Optionally, link the CLI locally so you can call `resume-render` from anywhere:

```bash
npm link
```

## Usage

```bash
resume-render <input.html> <output.pdf> [options]
```

### Options

- `--scale=<number>` &mdash; Shrink or enlarge the rendered output (default: `1`).
- `--margin=<value>` &mdash; Set a uniform margin (e.g. `0.4in`, `12mm`).
- `--margin-top=<value>` / `--margin-right=<value>` / `--margin-bottom=<value>` / `--margin-left=<value>` &mdash; Override individual margins.

Example:

```bash
resume-render resume.html resume.pdf --scale=0.96 --margin=0.4in
```

If you prefer not to link the CLI, you can invoke it directly with `npx`:

```bash
npx --yes ./bin/resume-render.mjs resume.html resume.pdf --margin=0.4in
```

## Development

- Source code lives under [`src/render-pdf.js`](src/render-pdf.js).
- CLI wrapper is [`bin/resume-render.mjs`](bin/resume-render.mjs).
- Puppeteer is the only runtime dependency.

## Preparing for GitHub

1. Initialise git in the project directory: `git init`.
2. Commit everything (node modules are ignored via `.gitignore`).
3. Create a GitHub repo and push: `git remote add origin git@github.com:<username>/<repo>.git`, then `git push -u origin main`.

No resume content is bundled&mdash;only the tooling needed to render one.
```