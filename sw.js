// Service worker : reçoit les notifications push et les affiche.
const ICON = "icon-192.png";

self.addEventListener("install", () => {
  self.skipWaiting();
});

self.addEventListener("activate", (event) => {
  event.waitUntil(self.clients.claim());
});

self.addEventListener("push", (event) => {
  let data = { title: "Learn English", body: "Nouvelle annonce !" };
  try {
    if (event.data) {
      const parsed = event.data.json();
      if (parsed && parsed.title) data = parsed;
      else if (event.data.text()) data.body = event.data.text();
    }
  } catch (e) {
    try { data.body = event.data.text(); } catch (e2) {}
  }
  event.waitUntil(
    self.registration.showNotification(data.title || "Learn English", {
      body: data.body || "",
      icon: ICON,
      badge: ICON,
      tag: "learn-english-annonce",
      data: { url: "./" },
    })
  );
});

self.addEventListener("notificationclick", (event) => {
  event.notification.close();
  event.waitUntil(
    self.clients.matchAll({ type: "window", includeUncontrolled: true }).then((list) => {
      for (const client of list) {
        if ("focus" in client) return client.focus();
      }
      return self.clients.openWindow("./");
    })
  );
});
