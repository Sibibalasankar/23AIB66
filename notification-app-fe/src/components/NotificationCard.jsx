export function NotificationCard({ notify }) {
  return (
    <div className="w-full rounded-xl border border-gray-200 bg-white p-5 shadow-sm hover:shadow-md transition-shadow duration-200">
      <div className="flex items-center justify-between mb-4">
        <span
          className={`px-3 py-1 rounded-full text-xs font-semibold text-white
            ${
              notify.Type === "Event"
                ? "bg-blue-500"
                : notify.Type === "Placement"
                ? "bg-green-500"
                : "bg-purple-500"
            }`}
        >
          {notify.Type}
        </span>

        <span className="text-sm text-gray-500">
          {notify.Timestamp}
        </span>
      </div>

      <div>
        <p className="text-sm font-semibold text-gray-700 mb-1">
          Message
        </p>

        <p className="text-gray-800 leading-relaxed">
          {notify.Message}
        </p>
      </div>
    </div>
  );
}