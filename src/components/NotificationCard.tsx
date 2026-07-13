interface NotificationCardProps {
  title: string;
  time: string;
}

export default function NotificationCard({
  title,
  time,
}: NotificationCardProps) {
  return (
    <div className="flex items-start justify-between border-b last:border-b-0 py-4">
      <div>
        <h3 className="font-semibold text-gray-800">
          {title}
        </h3>

        <p className="text-sm text-gray-500 mt-1">
          {time}
        </p>
      </div>

      <span className="bg-blue-100 text-blue-700 text-xs px-3 py-1 rounded-full">
        New
      </span>
    </div>
  );
}