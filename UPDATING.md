# Updating the upstream version

Upstream is [deepseek-ai/deepseek-harness](https://github.com/deepseek-ai/deepseek-harness), released
to npm as [`@deepseek-ai/dsh`](https://www.npmjs.com/package/@deepseek-ai/dsh). This package builds its
own image and installs that CLI globally into it, so "upstream" means the npm version, not a Docker tag.

## Determining the upstream version

```sh
npm view @deepseek-ai/dsh version
```

The current pin lives in the `npm install -g --engine-strict @deepseek-ai/dsh@<version>` line
in `Dockerfile`.

`dsh` publishes prereleases only, and `npm view` reports the `latest` tag, so the pin is normally a
release-candidate tag. A newer candidate can sit on `next` instead: check
`npm view @deepseek-ai/dsh dist-tags` as well (0.2.1-rc.3 was on `next` while `latest` was still
0.2.1-rc.2). The `alpha` tag (e.g. 0.2.3-alpha.4) is not tracked.

## Applying the bump

- Edit the `@deepseek-ai/dsh` pin in `Dockerfile`.
- Bump `version` in `startos/versions/current.ts` (it tracks the `dsh` version, e.g. `0.3.0-rc.3:0`).
- Re-check the `dsh` internals the relay depends on, because none is a public contract:
  - `dsh web` still prints `dsh web: http://…/?token=…` on startup, which the entrypoint parses
    (`packages/host/authentication-token/src/index.ts`; the sign-in exchange and its `dsh-auth-*` cookie
    are in `browser-auth.ts` beside it).
  - A visit to `/` with no session cookie still gets `401`, which the relay turns into a sign-in.
  - Top-level links from another site to `/` and `/index.html` still sign in. Frames, API requests,
    and WebSocket upgrades still go through `dsh`'s request trust checks
    (`packages/client/connection/src/api-request-trust.ts`).
  - The browser still honours `globalThis.__DSH_TRANSPORT__.ownsHost`
    (`packages/client/connection/src/client/index.ts`).
