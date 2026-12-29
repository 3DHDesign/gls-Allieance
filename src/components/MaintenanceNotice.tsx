import { FiAlertTriangle } from "react-icons/fi";

export default function MaintenanceNotice() {
  return (
    <>
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 z-40 grid grid-cols-2 grid-rows-6 place-items-center overflow-hidden sm:grid-cols-3 sm:grid-rows-4 lg:grid-cols-4 lg:grid-rows-3"
      >
        {Array.from({ length: 12 }, (_, index) => (
          <span
            key={index}
            className="-rotate-12 inline-flex items-center gap-2 whitespace-nowrap text-xl font-bold tracking-[0.14em] text-slate-900/[0.06] sm:gap-3 sm:text-3xl lg:text-4xl"
          >
            <FiAlertTriangle aria-hidden="true" className="shrink-0 text-amber-800/[0.12]" />
            COMING SOON
          </span>
        ))}
      </div>
      <div
        role="status"
        className="pointer-events-none fixed inset-x-0 bottom-0 z-40 flex items-center justify-center gap-2 bg-amber-100/95 px-4 py-2 text-center text-xs font-medium text-amber-950 shadow-[0_-4px_16px_rgba(15,23,42,0.08)] sm:text-sm"
      >
        <FiAlertTriangle aria-hidden="true" className="h-5 w-5 shrink-0 text-amber-700" />
        <span>
          Maintenance notice: This site is under maintenance. Some features are coming soon.
        </span>
      </div>
    </>
  );
}
