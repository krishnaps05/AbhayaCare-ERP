interface StatCardProps {
  title: string;
  value: string | number;
  subtitle: string;
  color: string;
}

export default function StatCard({
  title,
  value,
  subtitle,
  color,
}: StatCardProps) {
  return (
    <div className="bg-white rounded-2xl shadow-md p-6 hover:shadow-xl transition duration-300">
      <div
        className={`w-14 h-14 rounded-xl flex items-center justify-center text-white text-2xl font-bold ${color}`}
      >
        {String(title).charAt(0)}
      </div>

      <h3 className="mt-5 text-gray-500 text-sm font-medium">
        {title}
      </h3>

      <h1 className="text-4xl font-bold text-gray-800 mt-2">
        {value}
      </h1>

      <p className="text-gray-400 text-sm mt-2">
        {subtitle}
      </p>
    </div>
  );
}