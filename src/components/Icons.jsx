const base = {
  width: 24,
  height: 24,
  viewBox: "0 0 24 24",
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 1.5,
  strokeLinecap: "round",
  strokeLinejoin: "round",
  "aria-hidden": "true",
  focusable: "false",
};

export const Pen = ({ className }) => (
  <svg {...base} className={className}>
    <path d="M4 20l4.2-1 10.3-10.3a2.1 2.1 0 0 0-3-3L5.2 16 4 20z" />
    <path d="M13.5 5.5l3 3" />
  </svg>
);

export const Users = ({ className }) => (
  <svg {...base} className={className}>
    <circle cx="9" cy="8" r="3.2" />
    <path d="M3.5 20c0-3.2 2.5-5.8 5.5-5.8s5.5 2.6 5.5 5.8" />
    <path d="M16 5.4a3.2 3.2 0 0 1 0 5.2" />
    <path d="M17.5 14.6c1.8.7 3 2.7 3 5.4" />
  </svg>
);

export const Bolt = ({ className }) => (
  <svg {...base} className={className}>
    <path d="M13 2.5L4.5 14H10l-1 7.5L17.5 10H12l1-7.5z" />
  </svg>
);

export const Shield = ({ className }) => (
  <svg {...base} className={className}>
    <path d="M12 3l7 2.7v5.5c0 4.6-3.2 7.8-7 9.8-3.8-2-7-5.2-7-9.8V5.7L12 3z" />
    <path d="M9 12l2.2 2.2L15.5 10" />
  </svg>
);

export const Check = ({ className }) => (
  <svg {...base} className={className}>
    <path d="M4 12.5l5 5L20 6.5" />
  </svg>
);

export const Lock = ({ className }) => (
  <svg {...base} className={className}>
    <rect x="5" y="10.5" width="14" height="9.5" rx="2" />
    <path d="M8.5 10.5V7a3.5 3.5 0 0 1 7 0v3.5" />
  </svg>
);

export const Plus = ({ className }) => (
  <svg {...base} className={className}>
    <path d="M12 5v14M5 12h14" />
  </svg>
);

export const Minus = ({ className }) => (
  <svg {...base} className={className}>
    <path d="M5 12h14" />
  </svg>
);

/* The Axel mark: a rounded A with a soft notch. Same path as favicon.svg. */
export const LogoMark = ({ className }) => (
  <svg
    viewBox="0 0 48 48"
    fill="currentColor"
    aria-hidden="true"
    focusable="false"
    className={className}
  >
    <path d="M24 5C28.6 5 31.2 8 32.8 12.4L40.2 32.6C41.9 37.2 40 41.6 35.8 41.6C31.8 41.6 28 38.6 24 34.4C20 38.6 16.2 41.6 12.2 41.6C8 41.6 6.1 37.2 7.8 32.6L15.2 12.4C16.8 8 19.4 5 24 5Z" />
  </svg>
);
