import { useNavigate } from "react-router-dom";
import type { Resident } from "../../data/residents";

interface ResidentTableProps {
  residents: Resident[];
  onDelete: (id: string) => void;
  onEdit: (resident: Resident) => void;
}

export default function ResidentTable({
  residents,
  onDelete,
  onEdit,
}: ResidentTableProps) {
  const navigate = useNavigate();

  const role = localStorage.getItem("role");

  return (
    <div className="bg-white rounded-2xl shadow-md overflow-hidden">
      <table className="w-full">
        <thead className="bg-blue-700 text-white">
          <tr>
            <th className="p-4 text-left">Resident ID</th>
            <th className="p-4 text-left">Name</th>
            <th className="p-4 text-left">Age</th>
            <th className="p-4 text-left">Gender</th>
            <th className="p-4 text-left">Medical Condition</th>
            <th className="p-4 text-left">QR Code</th>
            <th className="p-4 text-center">Actions</th>
          </tr>
        </thead>

        <tbody>
          {residents.length === 0 ? (
            <tr>
              <td
                colSpan={7}
                className="text-center py-12 text-gray-500"
              >
                No residents have been added.
              </td>
            </tr>
          ) : (
            residents.map((resident) => (
              <tr
                key={resident.id}
                className="border-b hover:bg-gray-50"
              >
                <td className="p-4">{resident.id}</td>

                <td className="p-4 font-semibold">
                  {resident.name}
                </td>

                <td className="p-4">{resident.age}</td>

                <td className="p-4">{resident.gender}</td>

                <td className="p-4">
                  {resident.medicalCondition}
                </td>

                <td className="p-4">
                  {resident.qrCode ? "Generated" : "Pending"}
                </td>

                <td className="p-4">
                  <div className="flex justify-center gap-2 flex-wrap">

                    {/* Everyone can view */}
                    <button
                      onClick={() =>
                        navigate(`/residents/${resident.id}`)
                      }
                      className="px-3 py-1 bg-blue-600 text-white rounded hover:bg-blue-700"
                    >
                      View
                    </button>

                    {/* Doctor */}
                    {role === "doctor" && (
                      <button
                        onClick={() =>
                          navigate(`/consultation/${resident.id}`)
                        }
                        className="px-3 py-1 bg-green-600 text-white rounded hover:bg-green-700"
                      >
                        Consult
                      </button>
                    )}

                    {/* Admin */}
                    {role === "admin" && (
                      <>
                        <button
                          onClick={() => onEdit(resident)}
                          className="px-3 py-1 bg-yellow-500 text-white rounded hover:bg-yellow-600"
                        >
                          Edit
                        </button>

                        <button
                          onClick={() =>
                            onDelete(resident.id)
                          }
                          className="px-3 py-1 bg-red-600 text-white rounded hover:bg-red-700"
                        >
                          Delete
                        </button>
                      </>
                    )}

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