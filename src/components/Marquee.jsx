/**
 * Infinite text marquee. The list is rendered twice, the copy is hidden
 * from assistive tech, and the CSS track pauses on hover.
 * Under prefers-reduced-motion the animation collapses (see index.css).
 */
const Marquee = ({ items, label, className }) => {
  const row = (copy) => (
    <ul
      className="flex items-center"
      aria-hidden={copy ? "true" : undefined}
      aria-label={copy ? undefined : label}
    >
      {items.map((item) => (
        <li
          key={`${copy ? "copy-" : ""}${item}`}
          className="mr-16 flex-none text-[clamp(30px,3.4vw,46px)] leading-none tracking-[-0.03em] whitespace-nowrap md:mr-[70px]"
        >
          <span className="inline-flex items-center">
            {item}
            <span
              aria-hidden="true"
              className="ml-[1.4em] text-[0.5em] opacity-50"
            >
              ✳
            </span>
          </span>
        </li>
      ))}
    </ul>
  );

  return (
    <div
      className={
        "relative w-full overflow-x-hidden [mask-image:linear-gradient(to_right,transparent,black_10%,black_90%,transparent)] " +
        (className ?? "")
      }
    >
      <div className="marquee-track flex w-max select-none will-change-transform">
        {row(false)}
        {row(true)}
      </div>
    </div>
  );
};

export default Marquee;
