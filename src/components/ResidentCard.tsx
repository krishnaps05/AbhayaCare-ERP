interface ResidentCardProps {
  name?: string;
  age?: number;
  gender?: string;
  medicalCondition?: string;
}

export default function ResidentCard({
  name = "No Resident",
  age,
  gender,
  medicalCondition,
}: ResidentCardProps) {
  return (
    <div className="bg-white rounded-2xl shadow-md hover:shadow-lg transition-all duration-300 p-5 border">

      <div className="flex justify-between items-start">

        <div>
          <h2 className="text-xl font-bold text-gray-800">
            {name}
          </h2>

          <p className="text-gray-500 mt-1">
            Resident Profile
          </p>
        </div>

        <div className="w-14 h-14 rounded-full bg-blue-600 text-white flex items-center justify-center text-xl font-bold">
          {name.charAt(0).toUpperCase()}
        </div>

      </div>

      <div className="mt-6 space-y-3">

        <div className="flex justify-between">
          <span className="text-gray-500">Age</span>
          <span className="font-semibold">
            {age ?? "--"}
          </span>
        </div>

        <div className="flex justify-between">
          <span className="text-gray-500">Gender</span>
          <span className="font-semibold">
            {gender ?? "--"}
          </span>
        </div>

        <div className="flex justify-between">
          <span className="text-gray-500">
            Medical Status
          </span>

          <span className="text-green-600 font-semibold">
            {medicalCondition || "Not Available"}
          </span>
        </div>

      </div>

      <div className="mt-6 flex gap-3">

        <button className="flex-1 bg-blue-600 hover:bg-blue-700 text-white py-2 rounded-lg transition">
          View
        </button>

        <button className="flex-1 border border-blue-600 text-blue-600 hover:bg-blue-50 py-2 rounded-lg transition">
          Edit
        </button>

      </div>

    </div>
  );
}