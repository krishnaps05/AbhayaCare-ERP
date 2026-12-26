self.addEventListener("push", function (event) {
  if (!event.data) return;

  const data = event.data.json();

  event.waitUntil(
    self.registration.showNotification(data.title || "AbhayaCare", {
      body: data.body || "You have a new notification.",
      icon: "/favicon.ico",
      badge: "/favicon.ico",
      data: {
        url: data.url || "/notifications",
      },
    })
  );
});

self.addEventListener("notificationclick", function (event) {
  event.notification.close();

  event.waitUntil(
    clients.matchAll({ type: "window", includeUncontrolled: true }).then(
      function (clientList) {
        for (const client of clientList) {
          if ("focus" in client) {
            client.navigate("/notifications");
            return client.focus();
          }
        }

        if (clients.openWindow) {
          return clients.openWindow("/notifications");
        }
      }
    )
  );
});