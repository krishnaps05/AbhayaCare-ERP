import React from "react";
import ReactDOM from "react-dom/client";
import { BrowserRouter } from "react-router-dom";
import App from "./App";
import "./index.css";

async function registerServiceWorker() {
  if (!("serviceWorker" in navigator)) {
    console.log("Service workers are not supported.");
    return;
  }

  try {
    // Register service worker
    const registration = await navigator.serviceWorker.register("/sw.js");

    console.log(
      "AbhayaCare service worker registered:",
      registration
    );

    // Ask for browser notification permission
    if ("Notification" in window) {
      const permission = await Notification.requestPermission();

      console.log("Notification permission:", permission);

      if (permission !== "granted") {
        console.log("Notification permission was not granted.");
        return;
      }
    }

    // Check Push API support
    if (!("PushManager" in window)) {
      console.log("Push notifications are not supported.");
      return;
    }

    // Get VAPID public key
    const publicKey = import.meta.env.VITE_VAPID_PUBLIC_KEY;

    if (!publicKey) {
      console.error("VITE_VAPID_PUBLIC_KEY is missing.");
      return;
    }

    // Check for existing subscription
    let subscription =
      await registration.pushManager.getSubscription();

    // Create subscription if one doesn't exist
    if (!subscription) {
      subscription =
        await registration.pushManager.subscribe({
          userVisibleOnly: true,
          applicationServerKey: publicKey,
        });

      console.log("New push subscription created.");
    } else {
      console.log("Existing push subscription found.");
    }

    // Convert subscription to JSON
    const subscriptionJson = subscription.toJSON();

    if (
      subscriptionJson.endpoint &&
      subscriptionJson.keys?.p256dh &&
      subscriptionJson.keys?.auth
    ) {
      const supabaseUrl =
        import.meta.env.VITE_SUPABASE_URL;

      const supabaseKey =
        import.meta.env.VITE_SUPABASE_PUBLISHABLE_KEY;

      // Save subscription to Supabase
      const response = await fetch(
        `${supabaseUrl}/rest/v1/push_subscriptions`,
        {
          method: "POST",

          headers: {
            "Content-Type": "application/json",
            apikey: supabaseKey,
            Authorization: `Bearer ${supabaseKey}`,
            Prefer: "return=minimal",
          },

          body: JSON.stringify({
            endpoint: subscriptionJson.endpoint,
            p256dh: subscriptionJson.keys.p256dh,
            auth: subscriptionJson.keys.auth,
          }),
        }
      );

      if (!response.ok) {
        const errorText = await response.text();

        console.error(
          "Failed to save push subscription:",
          errorText
        );

        return;
      }

      console.log(
        "Push subscription saved successfully."
      );
    } else {
      console.error(
        "Push subscription data is incomplete."
      );
    }
  } catch (error) {
    console.error(
      "AbhayaCare notification setup failed:",
      error
    );
  }
}

registerServiceWorker();

ReactDOM.createRoot(
  document.getElementById("root")!
).render(
  <React.StrictMode>
    <BrowserRouter>
      <App />
    </BrowserRouter>
  </React.StrictMode>
);