/**
 * A bold meter: hairline baseline with a solid fill, as in the Axel app.
 */
const Meter = ({ value, label, className }) => (
  <div
    className={"meter-bold " + (className ?? "")}
    role="img"
    aria-label={`${label}: ${value} out of 100`}
  >
    <i style={{ width: `${value}%` }} />
  </div>
);

export default Meter;
