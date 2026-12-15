import SectionHeading from "../components/SectionHeading.jsx";
import { Bolt, Pen, Users } from "../components/Icons.jsx";
import { useCases } from "../constants/index.jsx";

const icons = { pen: Pen, users: Users, bolt: Bolt };

const UseCases = () => (
  <section id="who" className="section border-t border-line">
    <div className="container-page">
      <SectionHeading
        eyebrow="Who it's for"
        title="Built for people who make things"
        lead="Creators, teams and builders use the same assistant, with the same account, on every platform."
      />

      <ul className="mt-12 grid gap-px border border-line bg-line sm:grid-cols-3">
        {useCases.map((item) => {
          const Icon = icons[item.icon];
          return (
            <li
              key={item.id}
              className="flex flex-col gap-5 bg-page p-6 md:p-8"
            >
              <span className="grid size-11 place-items-center rounded-full border-[1.5px] border-ink/30">
                <Icon className="size-5" />
              </span>
              <div>
                <h3 className="text-[20px] font-medium leading-tight tracking-[-0.02em]">
                  {item.title}
                </h3>
                <p className="mt-2 max-w-[30ch] text-[15px] leading-snug text-ink-2">
                  {item.text}
                </p>
              </div>
            </li>
          );
        })}
      </ul>
    </div>
  </section>
);

export default UseCases;
