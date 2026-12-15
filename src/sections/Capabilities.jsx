import { useState } from "react";
import SectionHeading from "../components/SectionHeading.jsx";
import SegTabs from "../components/SegTabs.jsx";
import Meter from "../components/Meter.jsx";
import { demoClips, demoPrompts, tourViews } from "../constants/index.jsx";

const toSeconds = (stamp) => {
  const [m, s] = stamp.split(":").map(Number);
  return m * 60 + s;
};

const total = demoClips.reduce(
  (sum, clip) => sum + toSeconds(clip.duration),
  0,
);
const totalLabel = `${Math.floor(total / 60)}:${String(total % 60).padStart(2, "0")}`;

const Checklist = () => {
  const done = 1;
  const items = demoPrompts[2].items;

  return (
    <div className="rounded-panel tone-sand p-5 text-ink md:p-8">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <span className="pill-label text-[15px]">Plan</span>
        <span className="label-mono text-ink/70">
          {done} of {items.length} done
        </span>
      </div>

      <p className="mt-6 text-[clamp(24px,2.6vw,34px)] leading-[1.05] tracking-[-0.02em]">
        Launch checklist
      </p>

      <ul className="mt-5 border-t border-ink/20">
        {items.map((item, index) => (
          <li
            key={item}
            className="flex items-center gap-3 border-b border-ink/20 py-3 text-[15px]"
          >
            <span
              aria-hidden="true"
              className={
                "grid size-[18px] shrink-0 place-items-center rounded-[5px] border-[1.5px] border-ink/50 " +
                (index < done ? "bg-ink text-panel" : "")
              }
            >
              {index < done && (
                <svg
                  viewBox="0 0 24 24"
                  className="size-3"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="3.5"
                >
                  <path d="M4 12.5l5 5L20 6.5" />
                </svg>
              )}
            </span>
            <span className={index < done ? "text-ink/50 line-through" : ""}>
              {item}
            </span>
            <span className="label-mono ml-auto shrink-0 text-ink/60">
              {index < done ? "done" : "open"}
            </span>
          </li>
        ))}
      </ul>

      <div className="mt-6 grid items-center gap-3 sm:grid-cols-[1fr_auto]">
        <Meter
          value={Math.round((done / items.length) * 100)}
          label="Checklist progress"
        />
        <span className="label-mono text-ink/70">
          {Math.round((done / items.length) * 100)}%
        </span>
      </div>
      <p className="label-mono mt-4 text-ink/60">
        Axel keeps this list up to date as the work lands.
      </p>
    </div>
  );
};

const VideoPlate = () => (
  <div className="rounded-panel bg-panel p-5 text-ink md:p-8">
    <div className="flex flex-wrap items-center justify-between gap-3">
      <span className="pill-label text-[15px]">Video</span>
      <span className="label-mono text-ink-3">
        {demoClips.length} clips · {totalLabel} total
      </span>
    </div>

    <ul className="mt-6 border-t border-line">
      {demoClips.map((clip, index) => (
        <li
          key={clip.name}
          className="grid grid-cols-[auto_1fr_auto] items-baseline gap-4 border-b border-line py-3.5"
        >
          <span className="label-mono w-6 text-ink-3">
            {String(index + 1).padStart(2, "0")}
          </span>
          <span className="truncate text-[16px]">{clip.name}</span>
          <span className="flex items-baseline gap-4">
            <span className="label-mono text-ink-3">captioned</span>
            <span className="num w-12 text-right text-[16px]">
              {clip.duration}
            </span>
          </span>
        </li>
      ))}
    </ul>

    <p className="mt-5 max-w-[60ch] text-[14px] leading-snug text-ink-2">
      Each clip keeps the caption, the trimmed range and the export format you
      picked. Change one and the rest stay as they were.
    </p>
  </div>
);

const ChatPlate = () => (
  <div className="rounded-panel bg-ink p-5 text-panel md:p-8">
    <div className="flex flex-wrap items-center justify-between gap-3">
      <span className="pill-label text-[15px]">Chat</span>
      <span className="label-mono text-panel/60">{demoPrompts[0].label}</span>
    </div>

    <div className="mt-6 flex flex-col gap-5">
      <p className="ml-auto max-w-[85%] rounded-[22px] rounded-br-[6px] bg-panel px-5 py-3.5 text-[17px] leading-snug text-ink">
        {demoPrompts[0].user}
      </p>

      <div>
        <p className="label-mono text-panel/60">Axel</p>
        <p className="mt-2 text-[18px] leading-snug text-panel/90">
          {demoPrompts[0].reply}
        </p>
        <ol className="mt-4 border-t border-panel/20">
          {demoPrompts[0].items.map((item, index) => (
            <li
              key={item}
              className="flex items-baseline gap-4 border-b border-panel/20 py-3 text-[16px]"
            >
              <span className="label-mono text-panel/50">
                {String(index + 1).padStart(2, "0")}
              </span>
              {item}
            </li>
          ))}
        </ol>
      </div>

      <div className="flex flex-wrap items-center justify-between gap-2">
        <span className="label-mono text-panel/60">
          14 pages read · 3 decisions · nothing changed
        </span>
        <span className="menu-pill border-panel/40 text-[13px]">Read only</span>
      </div>
    </div>
  </div>
);

const Capabilities = () => {
  const [active, setActive] = useState(tourViews[0].id);
  const view = tourViews.find((item) => item.id === active);

  return (
    <section id="product" className="section">
      <div className="container-page">
        <SectionHeading
          eyebrow="What you get"
          title="See Axel from every side"
          lead="One assistant for the whole job: the conversation, the media and the plan. Here are three views of the same project."
          action={
            <a href="#showcase" className="btn-line">
              More on the product
              <span aria-hidden="true">→</span>
            </a>
          }
        />

        <div className="mt-12">
          <div className="scrollbar-none -mx-1 overflow-x-auto px-1 py-1">
            <SegTabs
              items={tourViews}
              active={active}
              onChange={setActive}
              label="Axel views"
            />
          </div>

          <div aria-live="polite" className="mt-10">
            <div className="grid gap-6 lg:grid-cols-2 lg:items-end lg:gap-16">
              <p className="statement max-w-[22ch] text-balance">
                {view.title}
              </p>
              <div className="flex flex-col gap-5">
                <p className="max-w-xl text-[17px] leading-snug text-ink-2 text-pretty">
                  {view.text}
                </p>
                <ul className="flex flex-wrap items-center gap-2">
                  <li className="label-mono mr-1 text-ink-3">Filter by</li>
                  {view.filters.map((filter) => (
                    <li
                      key={filter}
                      className="pill-label border-ink/40 text-[13px]"
                    >
                      {filter}
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            <figure className="mt-10">
              <div key={active} className="demo-rise">
                {active === "chat" && <ChatPlate />}
                {active === "video" && <VideoPlate />}
                {active === "plan" && <Checklist />}
              </div>
              <figcaption className="mt-4 max-w-[80ch] text-[14px] leading-snug text-ink-3">
                A sample project in the Axel app. Tasks, clips and names are
                demo content.
              </figcaption>
            </figure>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Capabilities;
