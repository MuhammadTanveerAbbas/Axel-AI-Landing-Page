import { useState } from "react";
import SectionHeading from "../components/SectionHeading.jsx";
import { plans } from "../constants/index.jsx";

const ordered = [...plans].sort((a, b) => a.priceMonthly - b.priceMonthly);

const Pricing = () => {
  const [yearly, setYearly] = useState(false);

  return (
    <section id="pricing" className="section">
      <div className="container-page">
        <SectionHeading
          eyebrow="Pricing"
          title="Plans for one creator or a whole team"
          lead="Every plan includes all four platforms and the same assistant. Pay monthly, or save up to 37% with annual billing."
          action={
            <div className="flex flex-col items-start gap-3">
              <div
                className="seg-bold"
                role="group"
                aria-label="Billing period"
              >
                <button
                  type="button"
                  aria-pressed={!yearly}
                  onClick={() => setYearly(false)}
                >
                  Monthly
                </button>
                <button
                  type="button"
                  aria-pressed={yearly}
                  onClick={() => setYearly(true)}
                >
                  Yearly
                </button>
              </div>
              <span className="label-mono text-ink-3">
                {yearly ? "Billed once a year" : "Billed every month"}
              </span>
            </div>
          }
        />

        <ul className="mt-14 grid gap-4 md:grid-cols-3">
          {ordered.map((plan) => (
            <li
              key={plan.id}
              className="flex flex-col rounded-panel border border-line bg-panel p-6 md:p-8"
            >
              <div className="flex items-center justify-between gap-3">
                <h3 className="text-[24px] leading-none tracking-[-0.03em]">
                  {plan.title}
                </h3>
                {plan.title === "Overdrive" && (
                  <span className="pill-label border-ink/40 text-[12px]">
                    Most popular
                  </span>
                )}
              </div>
              <p className="label-mono mt-3 text-ink-3">{plan.caption}</p>

              <p className="mt-8 flex items-baseline gap-1.5">
                <span className="num text-[clamp(44px,4.5vw,56px)] leading-none tracking-[-0.04em]">
                  ${yearly ? plan.priceYearly : plan.priceMonthly}
                </span>
                <span className="label-mono text-ink-3">/ month</span>
              </p>
              <p className="label-mono mt-2 text-ink-3">
                {yearly ? "Billed yearly" : "Billed monthly"}
              </p>

              <ul className="mt-8 flex flex-col gap-2.5 border-t border-line pt-6">
                {plan.features.map((feature) => (
                  <li
                    key={feature}
                    className="flex items-baseline gap-2.5 text-[15px] leading-snug"
                  >
                    <span aria-hidden="true" className="text-[13px]">
                      ✓
                    </span>
                    {feature}
                  </li>
                ))}
              </ul>

              <a
                href="#download"
                className={
                  "mt-8 " +
                  (plan.title === "Overdrive" ? "btn-main" : "btn-line")
                }
              >
                Start with {plan.title}
                <span aria-hidden="true">→</span>
              </a>
            </li>
          ))}
        </ul>

        <p className="label-mono mt-6 text-ink-3">
          Prices are per month in dollars. The 14-day money-back guarantee
          applies to every paid plan.
        </p>
      </div>
    </section>
  );
};

export default Pricing;
