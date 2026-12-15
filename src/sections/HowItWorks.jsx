import SectionHeading from "../components/SectionHeading.jsx";
import { steps } from "../constants/index.jsx";

const HowItWorks = () => (
  <section id="how-it-works" className="section border-t border-line">
    <div className="container-page">
      <SectionHeading
        eyebrow="How it works"
        title="Set it up once. Axel keeps going."
        lead="Connect the tools you already use, say what you want in plain words, and review the result before anything ships."
        action={
          <a href="#download" className="btn-main">
            Get started
            <span aria-hidden="true">→</span>
          </a>
        }
      />

      <ol className="mt-14 border-t border-line">
        {steps.map((step, index) => (
          <li
            key={step.id}
            className="grid gap-4 border-b border-line py-8 md:grid-cols-[120px_minmax(0,1fr)] md:gap-10"
          >
            <span className="label-mono text-ink-3">
              Step {String(index + 1).padStart(2, "0")}
            </span>
            <div className="max-w-[62ch]">
              <h3 className="text-[clamp(20px,2vw,26px)] leading-tight tracking-[-0.02em]">
                {step.title}
              </h3>
              <p className="mt-2 text-[16px] leading-relaxed text-ink-2">
                {step.text}
              </p>
            </div>
          </li>
        ))}
      </ol>
    </div>
  </section>
);

export default HowItWorks;
