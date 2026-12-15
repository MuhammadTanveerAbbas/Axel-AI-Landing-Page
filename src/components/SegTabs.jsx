/**
 * Segmented pill control. Each option is a real button with aria-pressed,
 * and the group is labelled for screen readers.
 */
const SegTabs = ({ items, active, onChange, label, className }) => (
  <div
    className={"seg-bold " + (className ?? "")}
    role="group"
    aria-label={label}
  >
    {items.map((item) => (
      <button
        key={item.id}
        type="button"
        aria-pressed={active === item.id}
        onClick={() => onChange(item.id)}
      >
        {item.label}
      </button>
    ))}
  </div>
);

export default SegTabs;
