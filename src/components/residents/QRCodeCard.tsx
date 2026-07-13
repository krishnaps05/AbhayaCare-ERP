import QRCode from "react-qr-code";

interface QRCodeCardProps {
  residentId?: string;
  residentName?: string;
}

export default function QRCodeCard({
  residentId = "",
  residentName = "",
}: QRCodeCardProps) {
  const qrValue =
    residentId && residentName
      ? JSON.stringify({
          id: residentId,
          name: residentName,
        })
      : "Resident QR Code";

  return (
    <div className="bg-white rounded-2xl shadow-md p-6">

      <h2 className="text-2xl font-bold mb-6">
        Resident QR Code
      </h2>

      <div className="flex flex-col items-center">

        <div className="bg-white p-4 rounded-xl border">
          <QRCode
            value={qrValue}
            size={180}
          />
        </div>

        <p className="mt-5 font-semibold text-lg">
          {residentName || "No Resident Selected"}
        </p>

        <p className="text-gray-500">
          {residentId || "Resident ID"}
        </p>

        <button
          className="mt-6 bg-blue-600 hover:bg-blue-700 text-white px-6 py-2 rounded-lg transition"
          disabled={!residentId}
        >
          Download QR
        </button>

      </div>
    </div>
  );
}