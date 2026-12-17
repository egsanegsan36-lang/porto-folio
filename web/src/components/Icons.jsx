/**
 * A single, dependency-free icon set. All icons are 24×24 stroke drawings so
 * they inherit `currentColor` and the interface's optical weight.
 */
const base = {
  width: 20,
  height: 20,
  viewBox: '0 0 24 24',
  fill: 'none',
  stroke: 'currentColor',
  strokeWidth: 1.6,
  strokeLinecap: 'round',
  strokeLinejoin: 'round',
  'aria-hidden': 'true',
  focusable: 'false'
};

export const ArrowUpRight = (props) => (
  <svg {...base} {...props}>
    <path d="M7 17 17 7M8 7h9v9" />
  </svg>
);

export const ArrowLeft = (props) => (
  <svg {...base} {...props}>
    <path d="M19 12H5M11 6l-6 6 6 6" />
  </svg>
);

export const ArrowUp = (props) => (
  <svg {...base} {...props}>
    <path d="M12 19V5M6 11l6-6 6 6" />
  </svg>
);

export const ArrowDown = (props) => (
  <svg {...base} {...props}>
    <path d="M12 5v14M6 13l6 6 6-6" />
  </svg>
);

export const Sun = (props) => (
  <svg {...base} {...props}>
    <circle cx="12" cy="12" r="4" />
    <path d="M12 2v2M12 20v2M2 12h2M20 12h2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M19.1 4.9l-1.4 1.4M6.3 17.7l-1.4 1.4" />
  </svg>
);

export const Moon = (props) => (
  <svg {...base} {...props}>
    <path d="M20 14.5A8 8 0 0 1 9.5 4a8 8 0 1 0 10.5 10.5Z" />
  </svg>
);

export const Menu = (props) => (
  <svg {...base} {...props}>
    <path d="M4 8h16M4 16h16" />
  </svg>
);

export const Close = (props) => (
  <svg {...base} {...props}>
    <path d="M6 6l12 12M18 6 6 18" />
  </svg>
);

export const Search = (props) => (
  <svg {...base} {...props}>
    <circle cx="11" cy="11" r="6.5" />
    <path d="m16 16 4 4" />
  </svg>
);

export const Download = (props) => (
  <svg {...base} {...props}>
    <path d="M12 4v11M7.5 10.5 12 15l4.5-4.5M5 19h14" />
  </svg>
);

export const Printer = (props) => (
  <svg {...base} {...props}>
    <path d="M7 8V4h10v4M7 18H5a1 1 0 0 1-1-1v-6a1 1 0 0 1 1-1h14a1 1 0 0 1 1 1v6a1 1 0 0 1-1 1h-2" />
    <path d="M7 14h10v6H7z" />
  </svg>
);

export const Check = (props) => (
  <svg {...base} {...props}>
    <path d="m5 13 4 4L19 7" />
  </svg>
);

export const Plus = (props) => (
  <svg {...base} {...props}>
    <path d="M12 5v14M5 12h14" />
  </svg>
);

export const Trash = (props) => (
  <svg {...base} {...props}>
    <path d="M4 7h16M9 7V5h6v2M6 7l1 13h10l1-13M10 11v5M14 11v5" />
  </svg>
);

export const Pencil = (props) => (
  <svg {...base} {...props}>
    <path d="M4 20h4L20 8l-4-4L4 16v4Z" />
  </svg>
);

export const Mail = (props) => (
  <svg {...base} {...props}>
    <rect x="3" y="5" width="18" height="14" rx="2" />
    <path d="m3.5 7 8.5 6 8.5-6" />
  </svg>
);

export const Phone = (props) => (
  <svg {...base} {...props}>
    <path d="M6 3h3l2 5-2.5 1.5a12 12 0 0 0 6 6L16 13l5 2v3a2 2 0 0 1-2.2 2A17 17 0 0 1 4 5.2 2 2 0 0 1 6 3Z" />
  </svg>
);

export const Globe = (props) => (
  <svg {...base} {...props}>
    <circle cx="12" cy="12" r="8.5" />
    <path d="M3.5 12h17M12 3.5c2.5 2.6 2.5 14.4 0 17-2.5-2.6-2.5-14.4 0-17Z" />
  </svg>
);

export const Instagram = (props) => (
  <svg {...base} {...props}>
    <rect x="4" y="4" width="16" height="16" rx="4.5" />
    <circle cx="12" cy="12" r="3.6" />
    <circle cx="17" cy="7" r="0.9" fill="currentColor" stroke="none" />
  </svg>
);

export const GitHub = (props) => (
  <svg {...base} {...props}>
    <path d="M9 20c-4 1.2-4-2.2-5.5-2.8M15 21v-3.4c0-1 .1-1.5-.5-2.1 2.4-.3 4.5-1.2 4.5-5.2a4 4 0 0 0-1.1-2.8 3.7 3.7 0 0 0-.1-2.8s-1.2-.3-3.6 1.3a9 9 0 0 0-4.6 0C7 4.4 5.8 4.7 5.8 4.7a3.7 3.7 0 0 0-.1 2.8A4 4 0 0 0 4.6 10.4c0 3.9 2.1 4.9 4.5 5.2-.6.6-.6 1.2-.5 2.1V21" />
  </svg>
);

export const LinkedIn = (props) => (
  <svg {...base} {...props}>
    <rect x="4" y="4" width="16" height="16" rx="3" />
    <path d="M8 10.5V17M8 7.6v.1M12 17v-3.6a2 2 0 0 1 4 0V17" />
  </svg>
);

export const Layers = (props) => (
  <svg {...base} {...props}>
    <path d="m12 3 8 4.5-8 4.5-8-4.5L12 3Z" />
    <path d="m4 12 8 4.5 8-4.5M4 16.5 12 21l8-4.5" />
  </svg>
);

export const Code = (props) => (
  <svg {...base} {...props}>
    <path d="m9 8-4 4 4 4M15 8l4 4-4 4" />
  </svg>
);

export const Pen = (props) => (
  <svg {...base} {...props}>
    <path d="M4 20s.6-3.5 2-5L17 4l3 3L9 18c-1.5 1.4-5 2-5 2Z" />
    <path d="m14 7 3 3" />
  </svg>
);

export const Sparkles = (props) => (
  <svg {...base} {...props}>
    <path d="M12 3.5 13.7 9l5.5 1.7-5.5 1.7L12 18l-1.7-5.6L4.8 10.7 10.3 9 12 3.5Z" />
    <path d="M18.5 16.5l.7 2 2 .7-2 .7-.7 2-.7-2-2-.7 2-.7.7-2Z" />
  </svg>
);

export const WordPress = (props) => (
  <svg {...base} {...props}>
    <circle cx="12" cy="12" r="8.5" />
    <path d="M4.4 9.5h3.2l2.6 7.6 1.5-4.2-1.2-3.4h2.9M14 9.5h2.7l1.4 4.3 1.5-4.3h1.5" />
  </svg>
);

export const Layout = (props) => (
  <svg {...base} {...props}>
    <rect x="4" y="4" width="16" height="16" rx="2.5" />
    <path d="M4 9.5h16M9.5 9.5V20" />
  </svg>
);

export const Bolt = (props) => (
  <svg {...base} {...props}>
    <path d="M13 3 5 14h5l-1 7 8-11h-5l1-7Z" />
  </svg>
);

export const socialIcon = (id) => {
  switch (id) {
    case 'instagram':
      return Instagram;
    case 'github':
      return GitHub;
    case 'linkedin':
      return LinkedIn;
    case 'email':
    case 'mail':
      return Mail;
    case 'phone':
      return Phone;
    default:
      return Globe;
  }
};

export const serviceIcon = (id) => {
  switch (id) {
    case 'layout':
      return Layout;
    case 'wordpress':
      return WordPress;
    case 'code':
      return Code;
    case 'pen':
      return Pen;
    case 'spark':
      return Sparkles;
    case 'ai':
      return Bolt;
    default:
      return Layers;
  }
};
