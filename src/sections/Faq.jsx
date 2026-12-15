import SectionHeading from "../components/SectionHeading.jsx";
import FaqItem from "../components/FaqItem.jsx";
import { faq } from "../constants/index.jsx";

const Faq = () => (
  <section id="faq" className="section border-t border-line">
    <div className="container-page">
      <SectionHeading
        eyebrow="Questions"
        title="What people ask before they start"
        lead="Short answers to the things that come up most: plans, teams, storage and support."
        action={
          <a href="#download" className="btn-main">
            Get started
            <span aria-hidden="true">→</span>
          </a>
        }
      />

      <div className="mt-12 max-w-[820px] border-b border-line">
        {faq.map((item) => (
          <FaqItem
            key={item.id}
            question={item.question}
            answer={item.answer}
          />
        ))}
      </div>
    </div>
  </section>
);

export default Faq;
