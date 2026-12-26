
export type NotificationType =
  | "medicine"
  | "camp"
  | "resident"
  | "warning"
  | "followup";

export interface Notification {
  id: string;
  title: string;
  description: string;
  type: NotificationType;
  createdAt: string;
  scheduledTime?: string;
  residentName?: string;
  isRead: boolean;
}

const STORAGE_KEY = "abhayacare_notifications";

export function getNotifications(): Notification[] {
  try {
    const saved = localStorage.getItem(STORAGE_KEY);

    return saved ? JSON.parse(saved) : [];
  } catch {
    return [];
  }
}

export function saveNotifications(
  notifications: Notification[]
): void {
  localStorage.setItem(
    STORAGE_KEY,
    JSON.stringify(notifications)
  );
}

export function addNotification(
  notification: Notification
): void {
  const notifications = getNotifications();

  saveNotifications([notification, ...notifications]);
}

export function markNotificationAsRead(
  id: string
): void {
  const notifications = getNotifications();

  const updated = notifications.map((notification) =>
    notification.id === id
      ? { ...notification, isRead: true }
      : notification
  );

  saveNotifications(updated);
}

export function markAllNotificationsAsRead(): void {
  const notifications = getNotifications();

  const updated = notifications.map((notification) => ({
    ...notification,
    isRead: true,
  }));

  saveNotifications(updated);
}

export function addSampleMedicineReminder(): void {
  addNotification({
    id: "MED-REMINDER-" + Date.now(),
    title: "Medicine Reminder",
    description:
      "Paracetamol 500mg — 1 tablet should be given to the resident.",
    type: "medicine",
    createdAt: new Date().toISOString(),
    scheduledTime: "7:30 AM",
    residentName: "Sample Resident",
    isRead: false,
  });
}