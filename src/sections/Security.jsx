import { Lock, Shield, Check } from "../components/Icons.jsx";
import { securityPoints } from "../constants/index.jsx";

const icons = [Lock, Shield, Check];

const Security = () => (
  <section id="security" className="section border-t border-line">
    <div className="container-page">
      <div className="grid gap-6 lg:grid-cols-2 lg:items-end lg:gap-16">
        <div>
          <p className="label-mono mb-5 text-ink-3">Security</p>
          <h2 className="section-title max-w-[14ch] text-balance">
            Private by default
          </h2>
        </div>
        <p className="lead max-w-xl text-pretty">
          Your work is encrypted end to end, your data stays yours and nothing
          is deleted without your say. Enterprise controls are there when you
          need them.
        </p>
      </div>

      <ul className="mt-12 grid gap-px border border-line bg-line sm:grid-cols-3">
        {securityPoints.map((point, index) => {
          const Icon = icons[index] ?? Shield;
          return (
            <li
              key={point.id}
              className="flex flex-col gap-4 bg-page p-6 md:p-8"
            >
              <span className="grid size-10 place-items-center rounded-full border-[1.5px] border-ink/30">
                <Icon className="size-5" />
              </span>
              <div>
                <h3 className="text-[18px] font-medium leading-tight tracking-[-0.01em]">
                  {point.title}
                </h3>
                <p className="mt-2 text-[15px] leading-snug text-ink-2">
                  {point.text}
                </p>
              </div>
            </li>
          );
        })}
      </ul>
    </div>
  </section>
);

export default Security;
