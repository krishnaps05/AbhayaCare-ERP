import {
  Bell,
  Pill,
  Stethoscope,
  Users,
  TriangleAlert,
  CalendarClock,
  CheckCheck,
} from "lucide-react";

import { useEffect, useState } from "react";

import { supabase } from "../../lib/supabase";

type NotificationType =
  | "medicine"
  | "camp"
  | "resident"
  | "warning"
  | "followup";

interface Notification {
  id: string;
  title: string;
  description: string;
  type: NotificationType;
  created_at: string;
  scheduled_at: string | null;
  resident_name: string | null;
  is_read: boolean;
}

function getIcon(type: NotificationType) {
  switch (type) {
    case "medicine":
      return <Pill className="text-orange-600" size={26} />;

    case "camp":
      return <Stethoscope className="text-green-600" size={26} />;

    case "resident":
      return <Users className="text-blue-600" size={26} />;

    case "warning":
      return <TriangleAlert className="text-red-600" size={26} />;

    case "followup":
      return <CalendarClock className="text-purple-600" size={26} />;

    default:
      return <Bell size={26} />;
  }
}

function getTimeText(notification: Notification): string {
  if (notification.scheduled_at) {
    return `Scheduled: ${new Date(
      notification.scheduled_at
    ).toLocaleString()}`;
  }

  return new Date(notification.created_at).toLocaleString();
}

export default function Notifications() {
  const [notifications, setNotifications] = useState<Notification[]>([]);
  const [loading, setLoading] = useState(true);

  async function loadNotifications() {
    const { data, error } = await supabase
      .from("notifications")
      .select("*")
      .order("created_at", { ascending: false });

    if (error) {
      console.error("Error loading notifications:", error);
      setLoading(false);
      return;
    }

    setNotifications(data || []);
    setLoading(false);
  }

  useEffect(() => {
    loadNotifications();

    const channel = supabase
      .channel("notifications-realtime")
      .on(
        "postgres_changes",
        {
          event: "*",
          schema: "public",
          table: "notifications",
        },
        () => {
          loadNotifications();
        }
      )
      .subscribe();

    return () => {
      supabase.removeChannel(channel);
    };
  }, []);

  async function handleMarkRead(id: string) {
    const { error } = await supabase
      .from("notifications")
      .update({ is_read: true })
      .eq("id", id);

    if (error) {
      console.error("Error marking notification as read:", error);
      return;
    }

    loadNotifications();
  }

  async function handleMarkAllRead() {
    const { error } = await supabase
      .from("notifications")
      .update({ is_read: true })
      .eq("is_read", false);

    if (error) {
      console.error("Error marking notifications as read:", error);
      return;
    }

    loadNotifications();
  }

  const unreadCount = notifications.filter(
    (notification) => !notification.is_read
  ).length;

  return (
    <div className="space-y-8">

      {/* Page heading */}
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">
            Notifications
          </h1>

          <p className="text-gray-500 mt-1">
            Latest alerts and healthcare reminders
          </p>
        </div>

        <button
          onClick={handleMarkAllRead}
          disabled={unreadCount === 0}
          className="flex items-center gap-2 bg-blue-600 hover:bg-blue-700 disabled:bg-gray-300 text-white px-4 py-2 rounded-xl"
        >
          <CheckCheck size={18} />
          Mark All Read
        </button>
      </div>

      {/* Unread count */}
      <div className="bg-blue-50 border border-blue-100 rounded-2xl p-5">
        <div className="flex items-center gap-3">
          <Bell className="text-blue-600" size={28} />

          <div>
            <p className="text-sm text-blue-600 font-medium">
              Unread Notifications
            </p>

            <p className="text-3xl font-bold text-blue-900">
              {unreadCount}
            </p>
          </div>
        </div>
      </div>

      {/* Loading */}
      {loading ? (
        <div className="bg-white rounded-2xl shadow-lg p-10 text-center">
          <p className="text-gray-500">
            Loading notifications...
          </p>
        </div>
      ) : notifications.length === 0 ? (
        <div className="bg-white rounded-2xl shadow-lg p-10 text-center">
          <Bell
            className="mx-auto text-gray-400"
            size={40}
          />

          <h2 className="text-xl font-semibold mt-4">
            No notifications yet
          </h2>

          <p className="text-gray-500 mt-2">
            New medicine reminders and healthcare updates
            will appear here.
          </p>
        </div>
      ) : (
        <div className="space-y-4">
          {notifications.map((notification) => (
            <div
              key={notification.id}
              className={`rounded-2xl shadow-md p-5 flex flex-wrap gap-4 items-start border ${
                notification.is_read
                  ? "bg-white border-gray-100"
                  : "bg-blue-50 border-blue-200"
              }`}
            >
              {/* Icon */}
              <div className="bg-white rounded-xl p-3">
                {getIcon(notification.type)}
              </div>

              {/* Information */}
              <div className="flex-1 min-w-[200px]">
                <div className="flex flex-wrap items-center gap-2">
                  <h2 className="text-lg font-bold text-gray-900">
                    {notification.title}
                  </h2>

                  {!notification.is_read && (
                    <span className="bg-blue-600 text-white text-xs px-2 py-1 rounded-full">
                      New
                    </span>
                  )}
                </div>

                <p className="text-gray-600 mt-2">
                  {notification.description}
                </p>

                {notification.resident_name && (
                  <p className="text-sm text-gray-700 mt-2">
                    Resident: {notification.resident_name}
                  </p>
                )}

                <p className="text-sm text-gray-400 mt-3">
                  {getTimeText(notification)}
                </p>
              </div>

              {/* Mark read */}
              {!notification.is_read && (
                <button
                  onClick={() =>
                    handleMarkRead(notification.id)
                  }
                  className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg"
                >
                  Mark Read
                </button>
              )}
            </div>
          ))}
        </div>
      )}
    </div>
  );
}