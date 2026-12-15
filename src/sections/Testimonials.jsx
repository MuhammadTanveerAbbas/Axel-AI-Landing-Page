import SectionHeading from "../components/SectionHeading.jsx";
import TestimonialItem from "../components/TestimonialItem.jsx";
import { testimonials } from "../constants/index.jsx";

const Testimonials = () => (
  <section id="stories" className="section border-t border-line">
    <div className="container-page">
      <SectionHeading
        eyebrow="Stories"
        title="What people say after a month"
        lead="Three notes from the people who use Axel every day."
      />

      <ul className="mt-12 grid gap-10 sm:grid-cols-2 lg:grid-cols-3">
        {testimonials.map((person) => (
          <li key={person.id}>
            <TestimonialItem {...person} />
          </li>
        ))}
      </ul>

      <p className="label-mono mt-10 text-ink-3">
        Sample quotes from the demo build.
      </p>
    </div>
  </section>
);

export default Testimonials;
