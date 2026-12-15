const TestimonialItem = ({ name, role, avatarUrl, comment }) => (
  <figure className="flex h-full flex-col justify-between gap-6 border-t border-ink/25 pt-6">
    <blockquote className="text-[17px] leading-snug tracking-[-0.01em] text-ink">
      “{comment}”
    </blockquote>
    <figcaption className="flex items-center gap-3">
      <img
        src={avatarUrl}
        alt=""
        width="36"
        height="36"
        className="size-9 rounded-full border border-ink/20 object-cover"
      />
      <span className="flex flex-col gap-0.5">
        <span className="text-[14px] font-medium leading-none">{name}</span>
        <span className="label-mono normal-case tracking-normal text-ink-3">
          {role}
        </span>
      </span>
    </figcaption>
  </figure>
);

export default TestimonialItem;
