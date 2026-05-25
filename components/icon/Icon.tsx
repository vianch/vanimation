import type { ReactElement } from "react";
import type { IconName, IconProps } from "@/types/icons";

const Paths: Readonly<Record<IconName, ReactElement>> = {
  check: <polyline points="4 12 10 18 20 6" />,
  "chevron-down": <polyline points="6 9 12 15 18 9" />,
  "chevron-up": <polyline points="6 15 12 9 18 15" />,
  copy: (
    <>
      <rect x="9" y="9" width="11" height="11" rx="2" />
      <path d="M5 15V5a2 2 0 0 1 2-2h10" />
    </>
  ),
  download: (
    <>
      <path d="M12 4v12" />
      <polyline points="7 11 12 16 17 11" />
      <path d="M5 20h14" />
    </>
  ),
  folder: <path d="M3 6a2 2 0 0 1 2-2h4l2 2h8a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V6z" />,
  grip: (
    <>
      <circle cx="9" cy="6" r="1" />
      <circle cx="9" cy="12" r="1" />
      <circle cx="9" cy="18" r="1" />
      <circle cx="15" cy="6" r="1" />
      <circle cx="15" cy="12" r="1" />
      <circle cx="15" cy="18" r="1" />
    </>
  ),
  moon: <path d="M21 13a8 8 0 1 1-10-10 7 7 0 0 0 10 10z" />,
  pause: (
    <>
      <rect x="6" y="5" width="4" height="14" />
      <rect x="14" y="5" width="4" height="14" />
    </>
  ),
  play: <polygon points="6 4 20 12 6 20" />,
  plus: (
    <>
      <line x1="12" y1="5" x2="12" y2="19" />
      <line x1="5" y1="12" x2="19" y2="12" />
    </>
  ),
  "skip-end": (
    <>
      <polygon points="5 4 17 12 5 20" />
      <line x1="19" y1="5" x2="19" y2="19" />
    </>
  ),
  "skip-start": (
    <>
      <line x1="5" y1="5" x2="5" y2="19" />
      <polygon points="19 4 7 12 19 20" />
    </>
  ),
  "step-back": (
    <>
      <line x1="6" y1="5" x2="6" y2="19" />
      <polygon points="19 5 9 12 19 19" />
    </>
  ),
  "step-forward": (
    <>
      <line x1="18" y1="5" x2="18" y2="19" />
      <polygon points="5 5 15 12 5 19" />
    </>
  ),
  sun: (
    <>
      <circle cx="12" cy="12" r="4" />
      <line x1="12" y1="2" x2="12" y2="5" />
      <line x1="12" y1="19" x2="12" y2="22" />
      <line x1="2" y1="12" x2="5" y2="12" />
      <line x1="19" y1="12" x2="22" y2="12" />
      <line x1="4.9" y1="4.9" x2="7" y2="7" />
      <line x1="17" y1="17" x2="19.1" y2="19.1" />
      <line x1="4.9" y1="19.1" x2="7" y2="17" />
      <line x1="17" y1="7" x2="19.1" y2="4.9" />
    </>
  ),
  trash: (
    <>
      <path d="M4 7h16" />
      <path d="M9 7V5a2 2 0 0 1 2-2h2a2 2 0 0 1 2 2v2" />
      <path d="M6 7l1 13a2 2 0 0 0 2 2h6a2 2 0 0 0 2-2l1-13" />
    </>
  ),
  upload: (
    <>
      <path d="M12 20V4" />
      <polyline points="7 9 12 4 17 9" />
      <path d="M5 20h14" />
    </>
  ),
  x: (
    <>
      <line x1="6" y1="6" x2="18" y2="18" />
      <line x1="18" y1="6" x2="6" y2="18" />
    </>
  ),
};

export const Icon = ({ name, size = 18, className, title }: IconProps): ReactElement => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth={2}
    strokeLinecap="round"
    strokeLinejoin="round"
    role={title ? "img" : "presentation"}
    aria-label={title}
    className={className}
  >
    {Paths[name]}
  </svg>
);
