import { platforms } from "../constants/index.jsx";

const Download = () => (
  <section id="download" className="section px-2.5 pb-2.5">
    <div className="overflow-hidden rounded-[32px] bg-hero px-6 py-20 text-hero-ink md:px-10 md:py-28">
      <div className="mx-auto flex max-w-[820px] flex-col items-center text-center">
        <p className="label-mono mb-6 rounded-full border-[1.5px] border-current px-3.5 py-2 text-hero-ink/75">
          Your first task
        </p>

        <h2 className="statement max-w-[20ch] text-balance">
          Find out what Axel does for you, today.
        </h2>

        <p className="lead mt-6 max-w-[46ch] text-pretty text-hero-ink/80">
          Add your first project and run one task. It takes a minute, and you
          keep the result either way.
        </p>

        <a href="#top" className="btn-light mt-9">
          Get started
          <span aria-hidden="true">→</span>
        </a>

        <p className="label-mono mt-6 text-hero-ink/60">
          Free to start · 14-day money-back guarantee
        </p>

        <ul
          className="mt-10 flex flex-wrap items-center justify-center gap-2"
          aria-label="Available on"
        >
          {platforms.map((platform) => (
            <li
              key={platform.id}
              className="rounded-full border-[1.5px] border-panel/40 px-4 py-2 text-[14px] leading-none"
            >
              {platform.title}
            </li>
          ))}
        </ul>
      </div>
    </div>
  </section>
);

export default Download;
