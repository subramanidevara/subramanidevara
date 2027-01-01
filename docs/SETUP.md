# Setup

## Requirements

- Node.js 18 or newer
- npm
- Internet access for the initial npm install
- Playwright Chromium browser binaries

## Install

```bash
cd /workspaces/subramanidevara
npm install
npx playwright install chromium
```

If Chromium is already installed in the environment, `npx playwright install chromium` can be skipped.

## Start the application

```bash
npm run dev
```

Open `http://127.0.0.1:3000`. The server logs `App running on 0.0.0.0:3000` and listens on IPv4 wildcard address `0.0.0.0` so Codespaces forwarding can reach it.

## Codespaces browser access

1. Open the Codespaces Ports panel.
2. Find port `3000` and confirm its visibility is `Public` or `Private` as intended.
3. Click the globe/Open in Browser action for port 3000.
4. The URL is `https://<codespace-name>-3000.app.github.dev`.
5. If the browser shows DNS NXDOMAIN, use the Ports panel globe action again, try a private/incognito window, clear browser DNS/socket cache, and temporarily disable VPN/proxy. Host-browser DNS is outside the Codespace and cannot be verified by a server-side curl.

Public visibility allows unauthenticated access. Private visibility requires GitHub-authenticated access. `org` visibility restricts access to the organization. Visibility controls authentication, not DNS resolution.

## Verify health

```bash
curl -i http://127.0.0.1:3000/health
```

Expected status: `200 OK` and body: `{"status":"ok"}`.

## Run tests

```bash
npm test
```

`npm test` runs the complete Playwright suite. `npm run test:e2e` is an alias.

## Generate an HTML report

```bash
npm run test:report
```

The report is written to `playwright-report/index.html`. Generated reports and test artifacts are ignored by Git.

## Troubleshooting

- Port 3000 already in use: stop the existing process or change the server port in `server.js` and Playwright config.
- Chromium missing: run `npx playwright install chromium`.
- Browser launch failure in a container: run `npx playwright install --with-deps chromium` where the environment permits package installation.
- Health check fails: confirm `npm run dev` is running and `curl` reaches `127.0.0.1:3000`.
