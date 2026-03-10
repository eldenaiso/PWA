# TrailMate PWA Prototype

TrailMate is a small Progressive Web App prototype built for the assignment requirements. It includes a branded splash experience, a web app manifest, offline support through a service worker, a client-side rendered dashboard, and a separate server-side rendered comparison page.

## Features

- Splash screen overlay on launch and install-ready manifest metadata
- Offline support using `service-worker.js` and a cached fallback page
- Client-side rendering on the home page using hash-based navigation
- Server-side rendering on `/ssr` using a minimal Node.js HTTP server
- Responsive layout that works on desktop and mobile sizes

## Project Structure

- `index.html`: CSR entry point and app shell
- `offline.html`: Offline fallback view
- `styles/main.css`: Visual design and responsive layout
- `scripts/app.js`: CSR routing, splash behavior, network state, service worker registration
- `service-worker.js`: App shell caching and offline navigation fallback
- `server.js`: Static file server and SSR comparison route
- `manifest.webmanifest`: Install metadata for the PWA
- `images/`: SVG icon assets used for manifest and splash branding

## How to Run Locally

1. Make sure Node.js is installed.
2. Open the project folder in a terminal.
3. Start the local server:

```bash
npm start
```

4. Open `http://localhost:3000`.
5. Visit `http://localhost:3000/ssr` to view the SSR example.

## Testing the PWA

1. Load the app once while online so the service worker can cache the app shell.
2. Open browser DevTools and confirm the service worker is registered.
3. Disable the network connection or use offline mode in DevTools.
4. Refresh the home page and confirm cached content still loads.
5. Request a fresh page while offline and verify that `offline.html` is returned.
6. Run Lighthouse in Chrome to review installability, performance, and best-practice checks.

## CSR vs SSR Summary

### Client-Side Rendering

The home page uses JavaScript to swap content when the hash route changes. After the initial load, navigation feels fast because the browser updates only part of the page instead of requesting a full document each time.

### Server-Side Rendering

The `/ssr` route is assembled on the server and returned as HTML. This improves first paint because the browser receives ready-to-display markup immediately, but it requires server work on every request.

### Impact on Performance and User Experience

- CSR often produces smoother in-app transitions after the first load.
- SSR typically improves perceived load time on the initial request.
- CSR depends more heavily on JavaScript execution in the browser.
- SSR can be better for SEO and users on slower devices or connections.
- A hybrid approach is common in production because it balances first-load speed with rich interactivity.

## Challenges and Fixes

- Service workers only work over secure contexts or `localhost`, so the app is designed to run from a local Node server instead of opening the HTML file directly.
- Offline testing can be misleading if the first visit was not fully cached, so the documentation emphasizes loading the app online before disconnecting.
- The SSR example avoids external frameworks to keep the rendering differences easy to inspect in a small assignment repository.

## Repository Setup

Initialize Git and create the first commit with:

```bash
git init
git add .
git commit -m "Initial PWA prototype"
```

Then create a remote repository on GitHub or GitLab and push the project:

```bash
git remote add origin <your-repository-url>
git branch -M main
git push -u origin main
```
