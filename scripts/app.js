const routes = {
  dashboard: {
    title: "Dashboard",
    mode: "Rendered on the client",
    cards: [
      {
        title: "Saved Trails",
        value: "12",
        body: "Static app shell loads first, then JavaScript injects this content without a full page refresh."
      },
      {
        title: "Next Hike",
        value: "6:30 AM",
        body: "CSR keeps navigation fast after the first visit because the browser reuses the already-loaded assets."
      },
      {
        title: "Weather Snapshot",
        value: "18 C",
        body: "This demo keeps content local so it still renders while offline after the first successful visit."
      }
    ]
  },
  offline: {
    title: "Offline Mode",
    mode: "Rendered on the client",
    cards: [
      {
        title: "Cache Strategy",
        value: "App shell",
        body: "HTML, CSS, JavaScript, icons, and the offline page are stored by the service worker for repeat visits."
      },
      {
        title: "Fallback Page",
        value: "offline.html",
        body: "If a fresh navigation request fails, the service worker responds with a branded offline screen instead."
      },
      {
        title: "Install Support",
        value: "Manifest",
        body: "The web app manifest exposes name, theme colors, start URL, and icons for installation prompts."
      }
    ]
  },
  compare: {
    title: "CSR vs SSR",
    mode: "Rendered on the client",
    cards: [
      {
        title: "CSR Strength",
        value: "Fluid nav",
        body: "Once JavaScript is loaded, route changes can feel instantaneous because only the changing section is updated."
      },
      {
        title: "SSR Strength",
        value: "Fast first paint",
        body: "The server can send meaningful HTML immediately, which helps perceived performance and search crawlers."
      },
      {
        title: "Tradeoff",
        value: "Context matters",
        body: "CSR can reduce server work for interactive apps, while SSR improves first-load experience on slower devices."
      }
    ]
  }
};

const app = document.querySelector("#app");
const title = document.querySelector("#view-title");
const mode = document.querySelector("#render-mode");
const splash = document.querySelector("#splash");
const swStatus = document.querySelector("#sw-status");
const networkStatus = document.querySelector("#network-status");

function renderRoute(routeName) {
  const route = routes[routeName] || routes.dashboard;
  title.textContent = route.title;
  mode.textContent = route.mode;
  app.innerHTML = route.cards.map((card, index) => `
    <article class="card ${index === 0 ? "card--accent" : ""}">
      <h3>${card.title}</h3>
      <span class="card__value">${card.value}</span>
      <p>${card.body}</p>
    </article>
  `).join("");
}

function updateNetworkStatus() {
  networkStatus.textContent = navigator.onLine ? "Online" : "Offline";
  networkStatus.style.color = navigator.onLine ? "var(--success)" : "var(--accent)";
}

function registerServiceWorker() {
  if (!("serviceWorker" in navigator)) {
    swStatus.textContent = "Not supported";
    return;
  }

  window.addEventListener("load", async () => {
    try {
      const registration = await navigator.serviceWorker.register("/service-worker.js");
      swStatus.textContent = registration.active ? "Active" : "Installing";
    } catch (error) {
      swStatus.textContent = "Registration failed";
      console.error("Service worker registration failed:", error);
    }
  });
}

window.addEventListener("hashchange", () => {
  renderRoute(location.hash.replace("#", ""));
});

window.addEventListener("online", updateNetworkStatus);
window.addEventListener("offline", updateNetworkStatus);

document.addEventListener("DOMContentLoaded", () => {
  renderRoute(location.hash.replace("#", ""));
  updateNetworkStatus();
  registerServiceWorker();
  setTimeout(() => splash.classList.add("is-hidden"), 900);
});
