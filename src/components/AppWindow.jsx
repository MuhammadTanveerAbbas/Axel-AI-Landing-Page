import clsx from "clsx";

/**
 * A quiet paper frame for app views and screenshots.
 * `barLabel` adds a small mono title bar, like a window chrome.
 */
const AppWindow = ({ children, className, barLabel, tone = "paper" }) => (
  <div
    className={clsx(
      "overflow-hidden rounded-panel border border-line",
      tone === "paper" ? "bg-panel" : "bg-panel-2",
      className,
    )}
  >
    {barLabel && (
      <div className="flex items-center justify-between gap-3 border-b border-line px-5 py-3">
        <span className="label-mono">{barLabel}</span>
        <span className="flex gap-1.5" aria-hidden="true">
          <span className="size-2 rounded-full bg-line-2" />
          <span className="size-2 rounded-full bg-line-2" />
          <span className="size-2 rounded-full bg-line-2" />
        </span>
      </div>
    )}
    {children}
  </div>
);

export default AppWindow;
