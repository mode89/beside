# AGENTS.md

A Chromium side-panel extension intended to host an in-browser AI assistant.

## Layout

- `extension/` — source code for the extension
  - `deps/` — vendored dependencies
- `scripts/` — helper scripts for development and testing

## Dependencies

No build system. Vendored under `extension/deps/` as non-minified `<package>-<version>.<ext>`; subpackage slashes flattened (e.g. `solid-js/web` → `solid-js-web-1.9.10.js`).

MV3 CSP (`script-src 'self'`, no `unsafe-eval`) imposes two rules:

- No inline `<script type="importmap">`. Rewrite bare specifiers in vendored files to relative siblings (e.g. `from 'solid-js'` → `from './solid-js-1.9.10.js'`).
- No runtime template compilation via `new Function`. Rules out `solid-js/html`; use `solid-js/h` (hyperscript).
