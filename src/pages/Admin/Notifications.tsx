import { Bell, Pill, Stethoscope, Users, TriangleAlert } from "lucide-react";

interface Notification {
  id: number;
  title: string;
  description: string;
  time: string;
  type: string;
}

export default function Notifications() {
  const notifications: Notification[] = [
    {
      id: 1,
      title: "Medicine Stock Low",
      description: "Paracetamol stock is below 20 units.",
      time: "10 minutes ago",
      type: "warning",
    },
    {
      id: 2,
      title: "Medical Camp Tomorrow",
      description: "Free General Health Camp at Abhaya Kendram.",
      time: "Today",
      type: "camp",
    },
    {
      id: 3,
      title: "New Resident Added",
      description: "A new resident has been successfully registered.",
      time: "Yesterday",
      type: "resident",
    },
    {
      id: 4,
      title: "Medicine Expiry Alert",
      description: "Vitamin tablets expire in 15 days.",
      time: "Yesterday",
      type: "medicine",
    },
  ];

  const getIcon = (type: string) => {
    switch (type) {
      case "warning":
        return <TriangleAlert className="text-red-600" size={28} />;

      case "camp":
        return <Stethoscope className="text-green-600" size={28} />;

      case "resident":
        return <Users className="text-blue-600" size={28} />;

      case "medicine":
        return <Pill className="text-orange-600" size={28} />;

      default:
        return <Bell size={28} />;
    }
  };

  return (
    <div className="space-y-8">

      <div>

        <h1 className="text-3xl font-bold">
          Notifications
        </h1>

        <p className="text-gray-500">
          Latest alerts and updates
        </p>

      </div>

      <div className="space-y-5">

        {notifications.map((notification) => (

          <div
            key={notification.id}
            className="bg-white rounded-2xl shadow-lg p-6 flex gap-5 items-start"
          >

            <div>
              {getIcon(notification.type)}
            </div>

            <div className="flex-1">

              <h2 className="text-xl font-bold">
                {notification.title}
              </h2>

              <p className="text-gray-600 mt-2">
                {notification.description}
              </p>

              <p className="text-sm text-gray-400 mt-3">
                {notification.time}
              </p>

            </div>

            <button className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg">
              Mark Read
            </button>

          </div>

        ))}

      </div>

    </div>
  );
}