import SectionHeading from "../components/SectionHeading.jsx";
import AppWindow from "../components/AppWindow.jsx";
import Meter from "../components/Meter.jsx";
import { demoClips, demoPrompts, testimonials } from "../constants/index.jsx";

const figures = [
  { label: "Clips ready", value: "5" },
  { label: "Decisions", value: "3" },
  { label: "Tasks", value: "4" },
  { label: "Runtime", value: "13:33" },
];

const inside = [
  "Clips with captions",
  "The written summary",
  "Action items",
  "The launch checklist",
  "What needs your review",
  "Where it was shared",
];

const done = 1;

const previewStats = [
  { value: String(demoClips.length), label: "Clips" },
  { value: String(demoPrompts[2].items.length), label: "Tasks" },
  { value: String(demoPrompts[0].items.length), label: "Decisions" },
];

/* A live app screen, built from the same demo data as the rest of the page.
   It replaces the old static screenshot and stays crisp at every width. */
const AppPreview = () => (
  <div className="p-4 md:p-5">
    <div className="flex flex-wrap items-center justify-between gap-2">
      <div className="flex items-center gap-2.5">
        <span className="text-[15px] font-medium tracking-[-0.02em]">
          Launch week
        </span>
        <span className="pill-label border-ink/40 text-[11px]">On track</span>
      </div>
      <span className="label-mono text-ink-3">This week</span>
    </div>

    <ul className="mt-4 grid grid-cols-3 gap-px border border-line bg-line">
      {previewStats.map((stat) => (
        <li key={stat.label} className="bg-panel px-3 py-2.5">
          <span className="num block text-[22px] leading-none tracking-[-0.03em]">
            {stat.value}
          </span>
          <span className="label-mono mt-1.5 block text-[11px] text-ink-3">
            {stat.label}
          </span>
        </li>
      ))}
    </ul>

    <div className="mt-3 rounded-item border border-line">
      <div className="flex items-center justify-between border-b border-line px-3.5 py-2">
        <span className="label-mono text-ink-3">Clips ready</span>
        <span className="label-mono text-ink-3">{demoClips.length}</span>
      </div>
      <ul>
        {demoClips.slice(0, 3).map((clip) => (
          <li
            key={clip.name}
            className="flex items-baseline justify-between gap-3 border-b border-line px-3.5 py-2 last:border-0"
          >
            <span className="truncate text-[13px]">{clip.name}</span>
            <span className="label-mono shrink-0 text-ink-3">
              {clip.duration}
            </span>
          </li>
        ))}
      </ul>
      <div className="border-t border-line px-3.5 py-2">
        <span className="label-mono text-ink-3">
          + {demoClips.length - 3} more in the app
        </span>
      </div>
    </div>

    <div className="mt-3 flex items-center justify-between gap-3 rounded-item border border-line px-3.5 py-2.5">
      <span className="text-[13px]">Launch checklist</span>
      <span className="flex items-center gap-2">
        <Meter
          className="w-20"
          value={Math.round((done / demoPrompts[2].items.length) * 100)}
          label="Checklist progress"
        />
        <span className="label-mono text-ink-3">
          {done}/{demoPrompts[2].items.length}
        </span>
      </span>
    </div>

    <div className="mt-4 flex items-center justify-between gap-3 border-t border-line pt-3">
      <span className="flex -space-x-2">
        {testimonials.map((person) => (
          <img
            key={person.id}
            src={person.avatarUrl}
            alt=""
            width="24"
            height="24"
            className="size-6 rounded-full border-2 border-panel object-cover"
          />
        ))}
      </span>
      <span className="label-mono text-ink-3">Shared with the team</span>
    </div>
  </div>
);

const Showcase = () => (
  <section id="showcase" className="section">
    <div className="container-page">
      <SectionHeading
        eyebrow="The result"
        title="What lands when the work is done"
        lead="Axel finishes with a written summary, the files and a short list of what needs you, ready to hand to a manager or a client."
      />

      <div className="mt-12 grid gap-6 lg:grid-cols-[minmax(0,1.25fr)_minmax(0,1fr)] lg:gap-10">
        <figure>
          <div className="rounded-panel border border-line bg-panel p-6 md:p-8">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <span className="label-mono text-ink-3">
                Project summary · Launch week
              </span>
              <span className="pill-label border-ink/40 text-[13px]">
                Ready to share
              </span>
            </div>

            <h3 className="mt-6 text-[clamp(26px,3vw,38px)] leading-[1.02] tracking-[-0.03em]">
              Five clips, three decisions, four tasks.
            </h3>

            <p className="mt-5 max-w-[56ch] text-[16px] leading-relaxed text-ink-2">
              Axel cut the 40-minute recording into five captioned clips, pulled
              three decisions out of the 14-page report and turned the launch
              note into four assignable tasks. Nothing was published without
              review.
            </p>

            <ul className="mt-8 grid grid-cols-2 gap-px border border-line bg-line sm:grid-cols-4">
              {figures.map((figure) => (
                <li
                  key={figure.label}
                  className="flex flex-col gap-1.5 bg-panel p-4"
                >
                  <span className="num text-[30px] leading-none tracking-[-0.03em]">
                    {figure.value}
                  </span>
                  <span className="label-mono text-[11px] text-ink-3">
                    {figure.label}
                  </span>
                </li>
              ))}
            </ul>

            <div className="mt-8 border-t border-line pt-6">
              <p className="label-mono text-ink-3">What's inside</p>
              <ol className="mt-4 grid gap-x-8 gap-y-2.5 sm:grid-cols-2">
                {inside.map((item, index) => (
                  <li
                    key={item}
                    className="flex items-baseline gap-3 text-[15px]"
                  >
                    <span className="label-mono text-ink-3">
                      {String(index + 1).padStart(2, "0")}
                    </span>
                    {item}
                  </li>
                ))}
              </ol>
            </div>
          </div>

          <figcaption className="mt-4 max-w-[80ch] text-[14px] leading-snug text-ink-3">
            Page one of a finished job: the written summary and the four
            headline figures. The project and the numbers are demo content.
          </figcaption>
        </figure>

        <figure className="flex flex-col">
          <AppWindow barLabel="Axel · Launch week" className="shadow-plate">
            <AppPreview />
          </AppWindow>
          <figcaption className="mt-4 text-[14px] leading-snug text-ink-3">
            The same job in the app: the clips, the checklist and the team, in
            one place.
          </figcaption>
        </figure>
      </div>
    </div>
  </section>
);

export default Showcase;
