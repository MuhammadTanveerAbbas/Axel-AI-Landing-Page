/**
 * The editorial section header: a mono eyebrow over a big quiet title,
 * with the lead and an optional action in a second column on wide screens.
 */
const SectionHeading = ({ eyebrow, title, lead, action, id, className }) => (
  <div
    className={
      "grid gap-6 lg:grid-cols-2 lg:items-end lg:gap-16 " + (className ?? "")
    }
  >
    <div>
      {eyebrow && <p className="label-mono mb-5">{eyebrow}</p>}
      <h2 id={id} className="section-title max-w-[16ch] text-balance">
        {title}
      </h2>
    </div>
    {(lead || action) && (
      <div className="flex flex-col items-start gap-6">
        {lead && <p className="lead max-w-xl text-pretty">{lead}</p>}
        {action}
      </div>
    )}
  </div>
);

export default SectionHeading;
