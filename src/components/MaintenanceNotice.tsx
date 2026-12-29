import { FiAlertTriangle } from "react-icons/fi";

export default function MaintenanceNotice() {
  return (
    <>
      <div
        aria-hidden="true"
        className="fixed inset-0 z-40 grid grid-cols-2 grid-rows-6 overflow-hidden pointer-events-none place-items-center sm:grid-cols-3 sm:grid-rows-4 lg:grid-cols-4 lg:grid-rows-3"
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
        className="fixed inset-x-0 bottom-0 z-40 flex flex-wrap items-center justify-center gap-x-2 gap-y-1 bg-amber-100/95 px-4 py-2 text-center text-xs font-medium text-amber-950 shadow-[0_-4px_16px_rgba(15,23,42,0.08)] sm:text-sm"
      >
        <FiAlertTriangle aria-hidden="true" className="w-5 h-5 shrink-0 text-amber-700" />
        <span>
          Maintenance notice: This site is under maintenance. Some features are coming soon.
        </span>
        <span className="text-amber-900/60" aria-hidden="true">|</span>
        <span>
          Maintained by 3DHDesigns (
          <a
            href="https://3dhdesign.com"
            target="_blank"
            rel="noopener noreferrer"
            className="underline underline-offset-2 hover:text-amber-700"
          >
            3dhdesign.com
          </a>
          )
        </span>
      </div>
    </>
  );
}
