const http = require("http");
const fs = require("fs");
const path = require("path");

const PORT = process.env.PORT || 3000;
const root = __dirname;

const sections = [
  {
    title: "Faster First Paint",
    value: "SSR",
    body: "The server returns complete HTML so users can see meaningful content before the browser finishes running JavaScript."
  },
  {
    title: "Interactive Transitions",
    value: "CSR",
    body: "After the initial bundle loads, client-side navigation can update views without a full document reload."
  },
  {
    title: "Operational Tradeoff",
    value: "Depends",
    body: "SSR adds server-side rendering work, while CSR shifts more responsibility to the browser and initial JavaScript payload."
  }
];

const mimeTypes = {
  ".css": "text/css; charset=utf-8",
  ".html": "text/html; charset=utf-8",
  ".js": "text/javascript; charset=utf-8",
  ".json": "application/json; charset=utf-8",
  ".svg": "image/svg+xml",
  ".webmanifest": "application/manifest+json; charset=utf-8"
};

function sendFile(res, filePath) {
  fs.readFile(filePath, (error, data) => {
    if (error) {
      res.writeHead(404, { "Content-Type": "text/plain; charset=utf-8" });
      res.end("Not found");
      return;
    }

    const extension = path.extname(filePath);
    res.writeHead(200, { "Content-Type": mimeTypes[extension] || "application/octet-stream" });
    res.end(data);
  });
}

function renderSsrPage() {
  const cards = sections.map((section) => `
    <article class="card ${section.value === "SSR" ? "card--accent" : ""}">
      <h3>${section.title}</h3>
      <span class="card__value">${section.value}</span>
      <p>${section.body}</p>
    </article>
  `).join("");

  return `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <meta name="theme-color" content="#12355b">
  <title>TrailMate SSR Demo</title>
  <link rel="manifest" href="/manifest.webmanifest">
  <link rel="apple-touch-icon" href="/images/apple-touch-icon.svg">
  <link rel="stylesheet" href="/styles/main.css">
</head>
<body>
  <header class="hero">
    <div class="hero__content">
      <p class="eyebrow">Server-Side Rendering</p>
      <h1>TrailMate SSR View</h1>
      <p class="hero__lead">This page is assembled on the server and returned as ready-to-display HTML.</p>
      <div class="hero__actions">
        <a class="button button--primary" href="/">Back to CSR Demo</a>
      </div>
    </div>
    <div class="hero__card">
      <p class="hero__stat-label">Rendering path</p>
      <p class="hero__stat">Server</p>
      <p class="hero__stat-label">Generated at</p>
      <p class="hero__stat">${new Date().toLocaleTimeString()}</p>
    </div>
  </header>
  <main class="layout">
    <aside class="panel panel--nav">
      <h2>SSR Notes</h2>
      <p>The browser receives meaningful HTML immediately, which helps first paint and crawler visibility.</p>
      <p>Hydration is optional in this prototype because the assignment only requires a simple comparison.</p>
    </aside>
    <section class="panel panel--content">
      <div class="panel__header">
        <div>
          <p class="eyebrow">Server Response</p>
          <h2>SSR Comparison Cards</h2>
        </div>
        <p class="timestamp">Rendered on the server</p>
      </div>
      <div class="content-grid">${cards}</div>
    </section>
  </main>
</body>
</html>`;
}

const server = http.createServer((req, res) => {
  const requestPath = req.url === "/" ? "/index.html" : req.url;

  if (req.url === "/ssr") {
    res.writeHead(200, { "Content-Type": "text/html; charset=utf-8" });
    res.end(renderSsrPage());
    return;
  }

  const filePath = path.join(root, decodeURIComponent(requestPath.split("?")[0]));
  if (!filePath.startsWith(root)) {
    res.writeHead(403, { "Content-Type": "text/plain; charset=utf-8" });
    res.end("Forbidden");
    return;
  }

  sendFile(res, filePath);
});

server.listen(PORT, () => {
  console.log(`TrailMate server running at http://localhost:${PORT}`);
});
