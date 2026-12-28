import SectionHeading from "../components/SectionHeading.jsx";
import { metrics } from "../constants/index.jsx";

const definitions = {
  "Prompt templates":
    "Ready-made starting points for common jobs, from a summary to a launch checklist. Start from one, then change anything.",
  "Platforms, one account":
    "iOS, Android, Windows and Web. Sign in once and your projects are the same on every screen.",
  "Support that answers":
    "Real answers at any hour, on chat or email, from people who know the product.",
  "Money-back guarantee":
    "On every paid plan. If Axel is not for you, ask within 14 days and get your money back.",
};

const Metrics = () => (
  <section id="numbers" className="section border-t border-line">
    <div className="container-page">
      <SectionHeading
        eyebrow="The numbers"
        title="Every figure, explained"
        lead="Each number on this page means one thing. Here they are, with what each one is counting."
        action={
          <a href="#faq" className="btn-line">
            Read the FAQ
            <span aria-hidden="true">→</span>
          </a>
        }
      />

      <dl className="mt-14 border-t border-line">
        {metrics.map((metric) => (
          <div
            key={metric.id}
            className="grid gap-4 border-b border-line py-8 md:grid-cols-[220px_minmax(0,1fr)] md:gap-10"
          >
            <dt className="flex flex-col gap-2">
              <span className="text-[clamp(40px,4vw,56px)] leading-none tracking-[-0.04em]">
                {metric.value}
                {metric.suffix}
              </span>
              <span className="label-mono text-ink-3">{metric.label}</span>
            </dt>
            <dd className="max-w-[62ch] self-center text-[16px] leading-relaxed text-ink-2">
              {definitions[metric.label]}
            </dd>
          </div>
        ))}
      </dl>

      <p className="label-mono mt-6 text-ink-3">
        Product figures on this page are explained here or next to the claim.
      </p>
    </div>
  </section>
);

export default Metrics;
