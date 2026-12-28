# STRling website

The [canonical public website](https://strling-lang.github.io/), user documentation, learning hub, and package directory for [STRling](https://github.com/strling-lang)—The Universal Regular Expression Compiler.

This repository is the **user surface**. Website implementation, content,
accessibility, SEO/discoverability, browser behavior, deployment, and
user-facing site defects belong here. Compiler implementation, binding
development, formal specifications, and engineering governance belong in
[`strling-lang/strling`](https://github.com/strling-lang/strling).

The site is actively developed and describes ongoing STRling work within the
evidence boundaries defined below.

## Branch and deployment policy

`main` is the only long-lived and deployable website branch. Short-lived
contributor branches and forks are welcome for review; they must not be treated
as deployment or release authority. Do not create long-lived phase, release, or
architecture branches for website work. GitHub Actions publishes the tested build
from `main` to [GitHub Pages](https://strling-lang.github.io/).

## Prerequisites

- Node.js 22.23.5 (see `.nvmrc`)
- npm 10 or later

## Install and run

Clone the site alongside any local `regex-conformance`, `strling` or
`research-intelligence` checkouts so their relative paths resolve.

```bash
git clone https://github.com/strling-lang/strling-lang.github.io.git
cd strling-lang.github.io
```

```bash
npm ci
npm run dev
```

Astro prints the local development URL. The production origin uses `PUBLIC_SITE_URL` when set and otherwise falls back to `https://strling-lang.github.io`.

## Quality commands

```bash
npm run check          # Astro and TypeScript
npm run lint           # ESLint
npm run format:check   # Prettier verification
npm run build          # static production build
npm test               # build, content tests, and internal-link integrity
npm run test:e2e       # Playwright routes, responsive behavior, metadata, and axe
```

Install the Playwright Chromium runtime once on a new machine with `npx playwright install chromium`.

See the [Lab workbench architecture](docs/LAB_WORKBENCH.md) for browser-local
compilation and execution, and the [acceptance record](docs/LAB_ACCEPTANCE.md)
for qualification status.

## Structure

```text
src/
  components/       shared shell, code, package, status, and docs UI
  content/docs/     canonical user reference topics
  content/learn/    guided learning material
  data/             site, release, navigation, binding, and source facts
  layouts/          global, documentation, and learning layouts
  pages/            static hubs, dynamic content/package routes, SEO/AI endpoints
  styles/           centralized semantic tokens and global CSS
docs/               editorial source, SEO, and AI discoverability policies
scripts/            build-output integrity checks
tests/              Node content gates and Playwright browser tests
```

## Content source-of-truth policy

User-facing claims must be supported by public STRling source or live package records. Start with:

- [`strling-lang/strling`](https://github.com/strling-lang/strling) for current binding source, Simply APIs, manifests, grammar, semantics, fixtures, and the Apache License 2.0;
- [`strling-lang/regex-conformance/semantic-corpus`](https://github.com/strling-lang/regex-conformance/tree/main/semantic-corpus) for canonical generic regex feature semantics;
- [`strling-lang/.github`](https://github.com/strling-lang/.github) for organization identity and the shared remote logo;
- package registries for current public availability.

Do not infer install commands, registry publication, compatibility guarantees, release dates, versions, or user-visible behavior from plans. See [`docs/CONTENT_SOURCES.md`](docs/CONTENT_SOURCES.md).

## Fourth Edition content rules

The product release and evidence links live in `src/data/release.ts`. Binding
coordinates, installation routes and support scopes live in `src/data/bindings.ts`.
Follow the [release synchronization procedure](docs/CONTENT_SOURCES.md#fourth-edition)
when auditing a new release.

## Logo policy

Do not commit or re-host the full-resolution silver bell logo. `src/data/site.ts` references the organization-owned image directly from `strling-lang/.github` with explicit dimensions and meaningful alt text at each use. The optimized `public/favicon.ico` and `public/favicon-32x32.png` browser icons are the only local derivatives.

## Publishing and verifying GitHub Pages

Keep the repository public with **Settings → Pages → Source** set to
**GitHub Actions** and HTTPS enforced. Pushing to `main` or dispatching
[Publish GitHub Pages](.github/workflows/pages.yml) on `main` installs the
locked dependencies, runs `npm test` and uploads only `dist/`. Only the
deploy job receives Pages and OIDC write permissions. No deployment token,
custom domain, Jekyll build or publishing branch is needed.

A clean build needs public npm and GitHub access. The compiler adapter and
evidence come from the immutable release pinned in
[`scripts/lab-compiler-release.json`](scripts/lab-compiler-release.json).
Investigate acquisition or digest failures before publishing. Never replace
the compiler with a private candidate or omit its checks.

Use `npm run preview` after a build for a local check. By default
`npm run test:e2e` starts its own local preview. To repeat the public checks
in a fresh shell after the deployment succeeds, use the following commands.

```sh
npx playwright install chromium firefox webkit
STRLING_WEBSITE_LIVE=1 STRLING_WEBSITE_EXTRA_BROWSERS=1 npm run test:e2e
```

In PowerShell set `$env:STRLING_WEBSITE_LIVE = '1'` and
`$env:STRLING_WEBSITE_EXTRA_BROWSERS = '1'` before running
`npm run test:e2e`. Close that shell or unset the variables for local tests.
The live suite requires valid HTTPS. It exercises the Labs, accessibility,
navigation, filtering, redirects, metadata and error pages in isolated
profiles. The extra projects cover desktop Firefox and WebKit, narrow Firefox
and mobile WebKit. To recover from a bad release, revert the affected commit
on `main`, confirm the new deployment and repeat the checks.

### Hosting differences

- Pages serves the root path and real directories with trailing slashes.
  Keep `_astro/` and `_strling-lab/` intact. The two moved match-boundary
  [routes](src/pages/regex/docs/anchors-and-boundaries/) use HTML redirects
  with canonical destinations, a link and a no-script fallback. JavaScript
  preserves the query and fragment. They return 200 instead of HTTP 301.
- [BaseLayout](src/layouts/BaseLayout.astro) sets document CSP and referrer
  policy before page scripts. Pages controls cache and response headers.
  See the [security policy](SECURITY.md) for differences from Netlify.
- Drafts and archives are origin-local. Use **Sessions → Download session**
  on the originating site and **Sessions → Import session** on the destination
  to transfer a file. Existing exported files remain usable. A settings link
  does not carry a full session or its private sample text.
- Track size with `du -sb dist` on Linux. Compare typical cold visits,
  including any on-demand runtime downloads, with the
  [Pages limits](https://docs.github.com/en/pages/getting-started-with-github-pages/github-pages-limits).
  The migration build is about 49 MB, well below 1 GB. The monthly
  bandwidth limit is a soft 100 GB. Full Python sessions cost more than
  visits to static documentation.

## Contributing, security, and support

- Read [`CONTRIBUTING.md`](CONTRIBUTING.md) for website development, content,
  accessibility, browser, SEO, and review requirements.
- Report suspected vulnerabilities privately according to
  [`SECURITY.md`](SECURITY.md).
- Follow the organization
  [Code of Conduct](https://github.com/strling-lang/.github/blob/main/CODE_OF_CONDUCT.md).
- Use the organization [support and issue-routing guide](https://github.com/strling-lang/.github/blob/main/SUPPORT.md)
  for compiler, conformance, research, and general organization questions.

Website source and content are licensed under the
[Apache License 2.0](LICENSE). Copyright 2026 STRling Team.
