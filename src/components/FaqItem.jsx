import { useState } from "react";
import { Plus, Minus } from "./Icons.jsx";

/**
 * One question in the FAQ list. A real button toggles the answer,
 * and the answer stays in the DOM only while open.
 */
const FaqItem = ({ question, answer, defaultOpen = false }) => {
  const [open, setOpen] = useState(defaultOpen);
  const id = question.replace(/\W+/g, "-").toLowerCase();

  return (
    <div className="border-t border-line">
      <h3>
        <button
          type="button"
          aria-expanded={open}
          aria-controls={`faq-${id}`}
          onClick={() => setOpen((v) => !v)}
          className="group flex w-full items-start justify-between gap-6 py-6 text-left transition-colors duration-200 hover:text-ink-2"
        >
          <span className="text-[17px] leading-snug tracking-[-0.01em] md:text-[19px]">
            {question}
          </span>
          <span
            className="mt-1 grid size-7 shrink-0 place-items-center rounded-full border-[1.5px] border-current"
            aria-hidden="true"
          >
            {open ? (
              <Minus className="size-3.5" />
            ) : (
              <Plus className="size-3.5" />
            )}
          </span>
        </button>
      </h3>
      <div id={`faq-${id}`} hidden={!open} className="max-w-[68ch] pb-7">
        <p className="text-[16px] leading-relaxed text-ink-2">{answer}</p>
      </div>
    </div>
  );
};

export default FaqItem;
