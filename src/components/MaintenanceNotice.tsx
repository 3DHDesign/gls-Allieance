import { FiAlertTriangle } from "react-icons/fi";

export default function MaintenanceNotice() {
  return (
    <>
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 z-40 grid place-items-center overflow-hidden"
      >
        <span className="-rotate-12 whitespace-nowrap text-5xl font-bold tracking-[0.18em] text-slate-900/[0.06] sm:text-7xl lg:text-8xl">
          COMING SOON
        </span>
      </div>
      <div
        role="status"
        className="pointer-events-none fixed inset-x-0 bottom-0 z-40 flex items-center justify-center gap-2 bg-amber-100/95 px-4 py-2 text-center text-xs font-medium text-amber-950 shadow-[0_-4px_16px_rgba(15,23,42,0.08)] sm:text-sm"
      >
        <FiAlertTriangle aria-hidden="true" className="shrink-0" />
        <span>
          Maintenance notice: This site is under maintenance. Some features are coming soon.
        </span>
      </div>
    </>
  );
}
