import { useState } from "react";
import { demoClips, demoPrompts, testimonials } from "../constants/index.jsx";

const nextUp = demoPrompts[2].items;

const Hero = () => {
  const [run, setRun] = useState(0);

  return (
    <section id="top" className="relative px-2.5 pt-2.5">
      <div className="relative overflow-hidden rounded-[32px] bg-hero text-hero-ink">
        <div className="container-page flex flex-col items-center pb-16 pt-40 text-center md:pb-20 md:pt-48 max-[767px]:items-start max-[767px]:text-left">
          <p className="label-mono mb-7 rounded-full border-[1.5px] border-current px-3.5 py-2 text-hero-ink/75">
            iOS · Android · Windows · Web
          </p>

          <h1 className="page-title max-w-[13ch] text-balance">
            The assistant that finishes the work
          </h1>

          <p className="lead mt-7 max-w-2xl text-pretty text-hero-ink/80">
            Axel automates the busywork, edits your media and keeps your team in
            sync, with end-to-end encryption by default.
          </p>

          <div className="mt-9 flex flex-col items-center gap-3.5 max-[767px]:items-start">
            <div className="flex flex-wrap items-center justify-center gap-3 max-[767px]:justify-start">
              <a href="#download" className="btn-light">
                Get started
                <span aria-hidden="true">→</span>
              </a>
              <a
                href="#product"
                className="btn-line text-hero-ink hover:bg-white/10"
              >
                See how it works
                <span aria-hidden="true">→</span>
              </a>
            </div>
            <span className="label-mono text-hero-ink/60">
              Free to start · 14-day money-back guarantee
            </span>
          </div>
        </div>

        <div className="relative px-4 pb-14 md:px-6 md:pb-20">
          <figure className="mx-auto max-w-5xl">
            <div className="rounded-[34px] bg-panel p-3 text-ink shadow-plate md:p-5">
              <div className="flex flex-wrap items-center justify-between gap-3 px-1 pt-1">
                <div className="flex items-center gap-3">
                  <span className="text-[16px] font-medium leading-none tracking-[-0.045em]">
                    Axel
                  </span>
                  <span className="pill-label text-[13px]">Launch week</span>
                </div>
                <div className="flex items-center gap-2">
                  <p className="label-mono flex min-h-5 items-center gap-2 text-ink-3">
                    Last run 2 min ago
                  </p>
                  <button
                    type="button"
                    className="menu-pill text-[13px]"
                    onClick={() => setRun((n) => n + 1)}
                  >
                    <span aria-hidden="true">↻</span> Replay
                  </button>
                </div>
              </div>

              <div
                key={run}
                className="mt-4 grid gap-3 md:grid-cols-[minmax(0,1.35fr)_minmax(0,1fr)]"
              >
                <div className="demo-rise rounded-panel tone-mint p-5">
                  <div className="flex items-center justify-between gap-3">
                    <span className="pill-label text-[15px]">This session</span>
                    <span className="label-mono text-ink/70">Video</span>
                  </div>

                  <p className="mt-4 ml-auto max-w-[85%] rounded-[18px] rounded-br-[6px] border border-ink/20 bg-panel px-4 py-3 text-[15px] leading-snug">
                    {demoPrompts[1].user}
                  </p>

                  <div className="mt-4">
                    <p className="label-mono text-ink/70">Axel</p>
                    <p className="mt-1.5 text-[16px] leading-snug">
                      {demoPrompts[1].reply}
                    </p>

                    <ul className="mt-4 border-t border-ink/15">
                      {demoClips.map((clip) => (
                        <li
                          key={clip.name}
                          className="flex items-baseline justify-between gap-4 border-b border-ink/15 py-2.5"
                        >
                          <span className="truncate text-[14px]">
                            {clip.name}
                          </span>
                          <span className="label-mono shrink-0 text-ink/70">
                            {clip.duration}
                          </span>
                        </li>
                      ))}
                    </ul>

                    <div className="mt-4 flex items-center justify-between gap-3">
                      <span className="label-mono text-ink/70">
                        5 clips · ready to export
                      </span>
                      <span className="menu-pill border-ink/40 text-[13px]">
                        Captioned
                      </span>
                    </div>
                  </div>
                </div>

                <div className="grid gap-3">
                  <div className="demo-rise rounded-panel tone-sand p-5 [--d:0.12s]">
                    <div className="flex items-center justify-between gap-2">
                      <span className="pill-label text-[15px]">Next up</span>
                      <span className="label-mono text-ink/70">
                        1 of 4 done
                      </span>
                    </div>
                    <ul className="mt-4 flex flex-col gap-3">
                      {nextUp.map((item, index) => (
                        <li
                          key={item}
                          className="flex items-start gap-3 text-[14px] leading-snug"
                        >
                          <span
                            aria-hidden="true"
                            className={
                              "mt-0.5 grid size-4 shrink-0 place-items-center rounded-[4px] border-[1.5px] border-ink/50 " +
                              (index === 0 ? "bg-ink text-panel" : "")
                            }
                          >
                            {index === 0 && (
                              <svg
                                viewBox="0 0 24 24"
                                className="size-2.5"
                                fill="none"
                                stroke="currentColor"
                                strokeWidth="3.5"
                              >
                                <path d="M4 12.5l5 5L20 6.5" />
                              </svg>
                            )}
                          </span>
                          <span
                            className={
                              index === 0 ? "text-ink/70 line-through" : ""
                            }
                          >
                            {item}
                          </span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="demo-rise rounded-panel border border-ink/20 p-5 [--d:0.24s]">
                    <div className="flex items-center justify-between gap-2">
                      <span className="pill-label text-[15px]">
                        Shared with
                      </span>
                      <span className="label-mono text-ink/70">Team</span>
                    </div>
                    <div className="mt-4 flex items-center gap-3">
                      <span className="flex -space-x-2">
                        {testimonials.map((person) => (
                          <img
                            key={person.id}
                            src={person.avatarUrl}
                            alt=""
                            width="32"
                            height="32"
                            className="size-8 rounded-full border-2 border-panel object-cover"
                          />
                        ))}
                      </span>
                      <span className="text-[14px] leading-snug text-ink-2">
                        Anyone on the team can pick this up.
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <figcaption className="label-mono mx-auto mt-4 max-w-[64ch] px-1 text-center text-hero-ink/60">
              A sample session: one recording cut into five captioned clips, a
              launch checklist and a shared project. Names and clips are demo
              content.
            </figcaption>
          </figure>
        </div>
      </div>
    </section>
  );
};

export default Hero;
