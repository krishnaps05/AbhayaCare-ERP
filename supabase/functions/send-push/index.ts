import { createClient } from "npm:@supabase/supabase-js@2";
import { sendNotification } from "npm:web-push-neo@0.1.2";

const supabaseUrl = Deno.env.get("SUPABASE_URL")!;
const supabaseKey = Deno.env.get("SUPABASE_SERVICE_ROLE_KEY")!;

const vapidPublicKey = Deno.env.get("VAPID_PUBLIC_KEY")!;
const vapidPrivateKey = Deno.env.get("VAPID_PRIVATE_KEY")!;

const supabase = createClient(
  supabaseUrl,
  supabaseKey
);

interface NotificationRecord {
  id: string;
  title: string;
  description: string;
  scheduled_at: string | null;
  sent_at: string | null;
}

interface PushSubscription {
  endpoint: string;
  p256dh: string;
  auth: string;
}

export default {
  async fetch(req: Request) {
    try {
      if (req.method !== "POST") {
        return Response.json(
          { error: "POST method required" },
          { status: 405 }
        );
      }

      // Find notifications that are due and haven't been sent.
      const { data: notifications, error: notificationError } =
        await supabase
          .from("notifications")
          .select(
            "id, title, description, scheduled_at, sent_at"
          )
          .lte(
            "scheduled_at",
            new Date().toISOString()
          )
          .is("sent_at", null)
          .order("scheduled_at", {
            ascending: true,
          });

      if (notificationError) {
        console.error(notificationError);

        return Response.json(
          {
            error:
              "Could not load scheduled notifications.",
          },
          { status: 500 }
        );
      }

      if (!notifications || notifications.length === 0) {
        return Response.json({
          message: "No notifications are due.",
          sent: 0,
        });
      }

      // Get all browser push subscriptions.
      const {
        data: subscriptions,
        error: subscriptionError,
      } = await supabase
        .from("push_subscriptions")
        .select("endpoint, p256dh, auth");

      if (subscriptionError) {
        console.error(subscriptionError);

        return Response.json(
          {
            error:
              "Could not load push subscriptions.",
          },
          { status: 500 }
        );
      }

      if (!subscriptions || subscriptions.length === 0) {
        return Response.json({
          message:
            "No browser push subscriptions found.",
          sent: 0,
        });
      }

      let sentCount = 0;

      for (
        const notification of
          notifications as NotificationRecord[]
      ) {
        let notificationSent = false;

        for (
          const subscription of
            subscriptions as PushSubscription[]
        ) {
          try {
            await sendNotification(
              {
                endpoint: subscription.endpoint,
                keys: {
                  p256dh: subscription.p256dh,
                  auth: subscription.auth,
                },
              },
              JSON.stringify({
                title: notification.title,
                body: notification.description,
                url: "/notifications",
              }),
              {
                vapidDetails: {
                  subject:
                    "mailto:abhayacare@example.com",
                  publicKey: vapidPublicKey,
                  privateKey: vapidPrivateKey,
                },
                TTL: 60,
              }
            );

            notificationSent = true;
            sentCount++;
          } catch (error) {
            console.error(
              "Push notification failed:",
              error
            );
          }
        }

        // Mark notification as sent after
        // at least one push was successful.
        if (notificationSent) {
          const { error: updateError } =
            await supabase
              .from("notifications")
              .update({
                sent_at:
                  new Date().toISOString(),
              })
              .eq(
                "id",
                notification.id
              );

          if (updateError) {
            console.error(
              "Could not mark notification as sent:",
              updateError
            );
          }
        }
      }

      return Response.json({
        message:
          "Push notifications processed.",
        notificationsProcessed:
          notifications.length,
        pushesSent: sentCount,
      });
    } catch (error) {
      console.error(
        "send-push function error:",
        error
      );

      return Response.json(
        {
          error:
            "Internal server error.",
        },
        { status: 500 }
      );
    }
  },
};