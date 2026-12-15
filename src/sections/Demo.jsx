import { useState } from "react";
import SectionHeading from "../components/SectionHeading.jsx";
import { askAxel } from "../constants/index.jsx";

const Demo = () => {
  const [active, setActive] = useState(askAxel[0].id);
  const current = askAxel.find((item) => item.id === active);

  return (
    <section id="ask" className="section">
      <div className="container-page">
        <SectionHeading
          eyebrow="Ask Axel"
          title="Ask your work anything"
          lead="The questions you would send to a teammate, answered from your own project and the help centre, with links to what it read."
          action={
            <a href="#faq" className="btn-line">
              More questions
              <span aria-hidden="true">→</span>
            </a>
          }
        />

        <figure className="mt-12">
          <div className="flex flex-col overflow-hidden rounded-panel bg-ink text-panel">
            <div className="flex flex-wrap items-center justify-between gap-3 border-b border-panel/20 px-5 py-4 md:px-7">
              <div className="flex items-center gap-3">
                <span className="pill-label text-[15px]">Ask Axel</span>
                <span className="label-mono text-panel/60">Launch week</span>
              </div>
              <span className="label-mono text-panel/60">
                Reads your project · changes nothing
              </span>
            </div>

            <div
              className="flex min-h-[380px] flex-col gap-5 px-5 py-6 md:px-7 md:py-8"
              aria-live="polite"
            >
              <div key={current.id} className="demo-rise flex flex-col gap-5">
                <p className="ml-auto max-w-[85%] self-end rounded-[22px] rounded-br-[6px] bg-panel px-5 py-3.5 text-[17px] leading-snug text-ink">
                  {current.question}
                </p>

                <ol
                  className="flex flex-wrap items-center gap-2"
                  aria-label="What Axel reads"
                >
                  <li className="label-mono mr-1 text-panel/60">Axel reads</li>
                  <li className="flex items-center gap-2 rounded-full border-[1.5px] border-panel/40 px-3 py-1.5 text-[13px]">
                    <span
                      aria-hidden="true"
                      className="grid size-4 place-items-center rounded-full border-[1.5px] border-current text-[10px]"
                    >
                      ✓
                    </span>
                    Help centre
                  </li>
                  <li className="flex items-center gap-2 rounded-full border-[1.5px] border-panel/40 px-3 py-1.5 text-[13px]">
                    <span
                      aria-hidden="true"
                      className="grid size-4 place-items-center rounded-full border-[1.5px] border-current text-[10px]"
                    >
                      ✓
                    </span>
                    Your project
                  </li>
                </ol>

                <div className="rounded-[22px] bg-panel/10 p-5">
                  <p className="label-mono mb-3 text-panel/60">What it finds</p>
                  <p className="text-[17px] leading-snug text-panel/90">
                    {current.answer}
                  </p>
                </div>
              </div>
            </div>

            <div className="border-t border-panel/20 px-5 py-5 md:px-7">
              <p className="label-mono mb-3 text-panel/60" id="ask-try">
                Try a question
              </p>
              <ul className="flex flex-wrap gap-2" aria-labelledby="ask-try">
                {askAxel.map((item) => (
                  <li key={item.id}>
                    <button
                      type="button"
                      aria-pressed={item.id === active}
                      onClick={() => setActive(item.id)}
                      className={
                        "inline-flex items-center gap-2 rounded-full border-[1.5px] px-4 py-2 text-left text-[14px] leading-tight transition-colors duration-200 max-[767px]:min-h-11 " +
                        (item.id === active
                          ? "border-transparent bg-panel text-ink"
                          : "border-panel/40 text-panel hover:bg-panel/10")
                      }
                    >
                      {item.question}
                    </button>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <figcaption className="mt-4 max-w-[80ch] text-[14px] leading-snug text-ink-3">
            A sample of Ask Axel in the app. The answers come from the demo
            content shipped with this build.
          </figcaption>
        </figure>
      </div>
    </section>
  );
};

export default Demo;
