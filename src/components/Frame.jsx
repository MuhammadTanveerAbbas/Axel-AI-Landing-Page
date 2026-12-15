/**
 * The printed-page frame around the viewport: four paper bars and four
 * corner arcs, fixed above everything and click-through. Purely decorative.
 */
const Frame = () => {
  const corner = (
    <svg
      width="50"
      height="50"
      viewBox="0 0 50 50"
      fill="none"
      aria-hidden="true"
    >
      <path
        d="M5.50871e-06 0C-0.00788227 37.3001 8.99616 50.0116 50 50H5.50871e-06V0Z"
        fill="currentColor"
      />
    </svg>
  );

  return (
    <>
      <div
        className="pointer-events-none fixed inset-x-0 top-0 z-[9990] h-2.5 bg-page"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none fixed inset-x-0 bottom-0 z-[9990] h-2.5 bg-page"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none fixed inset-y-0 left-0 z-[9990] w-2.5 bg-page"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none fixed inset-y-0 right-0 z-[9990] w-2.5 bg-page"
        aria-hidden="true"
      />

      <div
        className="pointer-events-none fixed left-2.5 top-2.5 z-[9989] rotate-90 text-page"
        aria-hidden="true"
      >
        {corner}
      </div>
      <div
        className="pointer-events-none fixed right-2.5 top-2.5 z-[9989] rotate-180 text-page"
        aria-hidden="true"
      >
        {corner}
      </div>
      <div
        className="pointer-events-none fixed bottom-2.5 left-2.5 z-[9989] text-page"
        aria-hidden="true"
      >
        {corner}
      </div>
      <div
        className="pointer-events-none fixed bottom-2.5 right-2.5 z-[9989] -rotate-90 text-page"
        aria-hidden="true"
      >
        {corner}
      </div>
    </>
  );
};

export default Frame;
