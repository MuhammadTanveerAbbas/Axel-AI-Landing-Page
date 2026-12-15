import { useEffect, useRef } from "react";

/**
 * A native modal dialog for the legal documents. The dialog element gives
 * us the focus trap, Escape to close and the backdrop for free; the parent
 * unmounts it in onClose.
 */
const LegalDialog = ({ doc, onClose }) => {
  const ref = useRef(null);

  useEffect(() => {
    const dialog = ref.current;
    if (dialog && !dialog.open) dialog.showModal();
  }, []);

  return (
    <dialog
      ref={ref}
      onClose={onClose}
      aria-labelledby={`legal-${doc.id}-title`}
      className="m-auto max-h-[min(85vh,780px)] w-[min(92vw,720px)] overflow-hidden rounded-panel border border-line bg-panel p-0 text-ink"
    >
      <div className="flex max-h-[min(85vh,780px)] flex-col">
        <div className="flex items-start justify-between gap-4 border-b border-line px-6 py-5">
          <div>
            <h2
              id={`legal-${doc.id}-title`}
              className="text-[24px] leading-tight tracking-[-0.02em]"
            >
              {doc.title}
            </h2>
            <p className="label-mono mt-2 text-ink-3">{doc.updated}</p>
          </div>
          <button
            type="button"
            className="menu-pill shrink-0"
            onClick={() => ref.current?.close()}
          >
            Close
          </button>
        </div>

        <div className="overflow-y-auto px-6 py-6">
          <p className="lead">{doc.intro}</p>
          <ol className="mt-6 flex flex-col gap-5">
            {doc.sections.map((section, index) => (
              <li key={section.heading} className="flex gap-4">
                <span className="label-mono mt-1 shrink-0 text-ink-3">
                  {String(index + 1).padStart(2, "0")}
                </span>
                <div>
                  <h3 className="text-[16px] font-medium leading-snug">
                    {section.heading}
                  </h3>
                  <p className="mt-1.5 text-[15px] leading-relaxed text-ink-2">
                    {section.text}
                  </p>
                </div>
              </li>
            ))}
          </ol>
          <p className="label-mono mt-8 border-t border-line pt-4 text-ink-3">
            Demo content for the Axel AI demo build. Not legal advice.
          </p>
        </div>
      </div>
    </dialog>
  );
};

export default LegalDialog;
