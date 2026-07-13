import type { Resident } from "../../data/residents";
import { Link } from "react-router-dom";

interface ResidentTableProps {
  residents: Resident[];
  onDelete: (id: string) => void;
}

export default function ResidentTable({
  residents,
  onDelete,
}: ResidentTableProps) {
  return (
    <div className="bg-white rounded-2xl shadow-md overflow-hidden">

      <table className="w-full">

        <thead className="bg-blue-700 text-white">

          <tr>
            <th className="p-4 text-left">Resident ID</th>
            <th className="p-4 text-left">Name</th>
            <th className="p-4 text-left">Age</th>
            <th className="p-4 text-left">Gender</th>
            <th className="p-4 text-left">Blood Group</th>
            <th className="p-4 text-left">Medical Condition</th>
            <th className="p-4 text-center">Actions</th>
          </tr>

        </thead>

        <tbody>

          {residents.length === 0 ? (

            <tr>

              <td
                colSpan={7}
                className="text-center py-16 text-gray-500"
              >
                <div>

                  <h2 className="text-xl font-semibold">
                    No Residents Found
                  </h2>

                  <p className="mt-2">
                    Click <b>+ Add Resident</b> to register a resident.
                  </p>

                </div>
              </td>

            </tr>

          ) : (

            residents.map((resident) => (

              <tr
                key={resident.id}
                className="border-b hover:bg-gray-50 transition"
              >

                <td className="p-4">
                  {resident.id}
                </td>

                <td className="p-4 font-semibold">
                  {resident.name}
                </td>

                <td className="p-4">
                  {resident.age}
                </td>

                <td className="p-4">
                  {resident.gender}
                </td>

                <td className="p-4">
                  {resident.bloodGroup}
                </td>

                <td className="p-4">
                  {resident.medicalCondition}
                </td>

                <td className="p-4">

                  <div className="flex justify-center gap-2">

                    <Link
                      to={`/resident/${resident.id}`}
                      className="bg-blue-600 hover:bg-blue-700 text-white px-3 py-1 rounded-lg"
                    >
                      View
                    </Link>

                    <button
                      className="bg-yellow-500 hover:bg-yellow-600 text-white px-3 py-1 rounded-lg"
                    >
                      Edit
                    </button>

                    <button
                      onClick={() => {
                        if (
                          window.confirm(
                            "Are you sure you want to delete this resident?"
                          )
                        ) {
                          onDelete(resident.id);
                        }
                      }}
                      className="bg-red-600 hover:bg-red-700 text-white px-3 py-1 rounded-lg"
                    >
                      Delete
                    </button>

                  </div>

                </td>

              </tr>

            ))

          )}

        </tbody>

      </table>

    </div>
  );
}