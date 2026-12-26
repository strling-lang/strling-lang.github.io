# STRling website security policy

## Reporting a vulnerability

Do not open a public issue for a suspected vulnerability, exposed secret,
private deployment detail, or incident that could put visitors or
infrastructure at risk. Use a private
[GitHub Security Advisory](https://github.com/strling-lang/strling-lang.github.io/security/advisories/new)
or email [strlinglang@gmail.com](mailto:strlinglang@gmail.com) if private
reporting is unavailable.

Include the affected revision and route, browser or client, reproduction
conditions, expected boundary, observed impact, and any known mitigation. Do
not send live credentials or unnecessarily sensitive personal data.

## Supported state

Security fixes target the current deployed site and maintained default branch.
The repository currently builds a static Astro site published on GitHub Pages.
It has no application authentication, serverless functions, analytics, or
backend data service. Reassess this policy if that architecture changes.

## Website threat boundaries

Security-relevant reports include:

- script, markup, URL, or structured-data injection;
- dependency, lockfile, build, or supply-chain compromise;
- exposed credentials, environment values, source maps, private content, or
  deployment metadata;
- incorrect security headers, redirects, canonical origins, or hosting rules;
- unsafe third-party resources, links, package data, or remote assets; and
- vulnerabilities in browser-facing functionality or deployment
  configuration.

The site is public. Pages enforces HTTPS and manages TLS and HTTP headers.
Use HTTPS for remote resources. The document policy
limits scripts, workers and network connections to the site, with inline code
and WebAssembly execution allowed for Astro and the Labs. Images may also
load from the organization's GitHub asset host. A meta policy cannot set
`frame-ancestors` or govern separately served worker scripts. Pages does not
provide the former custom X-Frame-Options, Permissions-Policy, nosniff and
immutable cache settings. Do not assume that embedding is blocked. Reassess
the host before adding privileged actions or handling sensitive data.

Use normal issue templates for content corrections without a security impact.
