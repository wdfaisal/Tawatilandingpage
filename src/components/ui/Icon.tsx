import type { ReactNode, SVGProps } from "react";

type IconProps = SVGProps<SVGSVGElement>;

function Stroke({ children, ...props }: IconProps & { children: ReactNode }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.7}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      focusable="false"
      {...props}
    >
      {children}
    </svg>
  );
}

function Fill({ children, ...props }: IconProps & { children: ReactNode }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" focusable="false" {...props}>
      {children}
    </svg>
  );
}

export const ArrowRightIcon = (p: IconProps) => (
  <Stroke {...p}>
    <path d="M4.5 12h15" />
    <path d="m13.5 6 6 6-6 6" />
  </Stroke>
);

export const ArrowUpIcon = (p: IconProps) => (
  <Stroke {...p}>
    <path d="M12 19V5" />
    <path d="m6 11 6-6 6 6" />
  </Stroke>
);

export const ExternalIcon = (p: IconProps) => (
  <Stroke {...p}>
    <path d="M14 4h6v6" />
    <path d="M20 4l-9 9" />
    <path d="M18 14v4.5a1.5 1.5 0 0 1-1.5 1.5h-11A1.5 1.5 0 0 1 4 18.5v-11A1.5 1.5 0 0 1 5.5 6H10" />
  </Stroke>
);

export const CheckIcon = (p: IconProps) => (
  <Stroke {...p}>
    <path d="m5 12.5 4.2 4.2L19 7" />
  </Stroke>
);

export const MenuIcon = (p: IconProps) => (
  <Stroke {...p}>
    <path d="M4 7h16" />
    <path d="M4 12h16" />
    <path d="M4 17h10" />
  </Stroke>
);

export const CloseIcon = (p: IconProps) => (
  <Stroke {...p}>
    <path d="M6 6l12 12" />
    <path d="M18 6 6 18" />
  </Stroke>
);

export const GlobeIcon = (p: IconProps) => (
  <Stroke {...p}>
    <circle cx="12" cy="12" r="9" />
    <path d="M3 12h18" />
    <path d="M12 3c2.5 2.5 3.8 5.6 3.8 9s-1.3 6.5-3.8 9c-2.5-2.5-3.8-5.6-3.8-9S9.5 5.5 12 3Z" />
  </Stroke>
);

export const ChevronLeftIcon = (p: IconProps) => (
  <Stroke {...p}>
    <path d="m14.5 6-6 6 6 6" />
  </Stroke>
);

export const ChevronDownIcon = (p: IconProps) => (
  <Stroke {...p}>
    <path d="m6 9.5 6 6 6-6" />
  </Stroke>
);

export const MailIcon = (p: IconProps) => (
  <Stroke {...p}>
    <rect x="3" y="5.5" width="18" height="13" rx="2.5" />
    <path d="m4 7.5 8 6 8-6" />
  </Stroke>
);

export const PlayIcon = (p: IconProps) => (
  <Fill {...p}>
    <path d="M8 5.3c0-.9 1-1.5 1.8-1L19 11c.8.5.8 1.6 0 2.1L9.8 19.7c-.8.5-1.8-.1-1.8-1V5.3Z" />
  </Fill>
);

export const PauseIcon = (p: IconProps) => (
  <Fill {...p}>
    <rect x="6.6" y="5" width="3.8" height="14" rx="1.2" />
    <rect x="13.6" y="5" width="3.8" height="14" rx="1.2" />
  </Fill>
);

export const ReplayIcon = (p: IconProps) => (
  <Stroke {...p}>
    <path d="M4.5 12a7.5 7.5 0 1 0 2.4-5.5" />
    <path d="M4 4.5V9h4.5" />
  </Stroke>
);

export const IdCardIcon = (p: IconProps) => (
  <Stroke {...p}>
    <rect x="3" y="5" width="18" height="14" rx="2.6" />
    <circle cx="9" cy="11" r="2" />
    <path d="M6.2 16c.4-1.4 1.5-2.2 2.8-2.2s2.4.8 2.8 2.2" />
    <path d="M14 10h4" />
    <path d="M14 13.5h3" />
  </Stroke>
);

export const TreeIcon = (p: IconProps) => (
  <Stroke {...p}>
    <path d="M12 21v-7" />
    <path d="M12 15c-2.7 0-4.4-1.6-4.4-3.7 0-1.3.7-2.4 1.9-3C9.8 5.6 10.8 4.5 12 4.5s2.2 1.1 2.5 3.8c1.2.6 1.9 1.7 1.9 3 0 2.1-1.7 3.7-4.4 3.7Z" />
    <path d="M9 21h6" />
    <path d="M12 18.5 9.8 20" />
    <path d="m12 18.5 2.2 1.5" />
  </Stroke>
);

export const ShieldIcon = (p: IconProps) => (
  <Stroke {...p}>
    <path d="M12 3.5 5 6.3v5.2c0 4.2 2.8 7.4 7 9 4.2-1.6 7-4.8 7-9V6.3L12 3.5Z" />
    <path d="m9.2 12.2 2 2 3.6-3.7" />
  </Stroke>
);

export const UsersIcon = (p: IconProps) => (
  <Stroke {...p}>
    <circle cx="9" cy="8.5" r="3" />
    <path d="M3.5 19c.5-3 2.7-4.8 5.5-4.8s5 1.8 5.5 4.8" />
    <circle cx="17" cy="9.5" r="2.3" />
    <path d="M16 14.6c2.3.2 3.9 1.7 4.4 4.1" />
  </Stroke>
);

export const MegaphoneIcon = (p: IconProps) => (
  <Stroke {...p}>
    <path d="M4 10v4a1 1 0 0 0 1 1h2l6 4V5L7 9H5a1 1 0 0 0-1 1Z" />
    <path d="M16.5 9a4 4 0 0 1 0 6" />
    <path d="M19 6.5a7.5 7.5 0 0 1 0 11" />
  </Stroke>
);

export const NewspaperIcon = (p: IconProps) => (
  <Stroke {...p}>
    <path d="M4 5h13a1 1 0 0 1 1 1v12.5a1.5 1.5 0 0 0 3 0V8" />
    <path d="M4 5v13.5A1.5 1.5 0 0 0 5.5 20H18" />
    <path d="M7.5 9h6" />
    <path d="M7.5 12.5h6" />
    <path d="M7.5 16h4" />
  </Stroke>
);

export const SparkIcon = (p: IconProps) => (
  <Stroke {...p}>
    <circle cx="12" cy="12" r="3.2" />
    <path d="M12 3v2.6" />
    <path d="M12 18.4V21" />
    <path d="m4.7 7.4 2.2 1.3" />
    <path d="m17.1 15.3 2.2 1.3" />
    <path d="m4.7 16.6 2.2-1.3" />
    <path d="m17.1 8.7 2.2-1.3" />
  </Stroke>
);

export const HeartIcon = (p: IconProps) => (
  <Stroke {...p}>
    <path d="M12 20.5s-7.5-4.4-7.5-9.8A4.2 4.2 0 0 1 12 8a4.2 4.2 0 0 1 7.5 2.7c0 5.4-7.5 9.8-7.5 9.8Z" />
  </Stroke>
);

export const PulseIcon = (p: IconProps) => (
  <Stroke {...p}>
    <path d="M12 20.5s-7.5-4.4-7.5-9.8A4.2 4.2 0 0 1 12 8a4.2 4.2 0 0 1 7.5 2.7c0 5.4-7.5 9.8-7.5 9.8Z" />
    <path d="M7 12.5h3l1.2-2.4 2 4.2 1.1-1.8H17" />
  </Stroke>
);

export const BoxIcon = (p: IconProps) => (
  <Stroke {...p}>
    <path d="m12 3 8 4.5v9L12 21l-8-4.5v-9L12 3Z" />
    <path d="m4 7.5 8 4.5 8-4.5" />
    <path d="M12 12v9" />
  </Stroke>
);

export const EyeIcon = (p: IconProps) => (
  <Stroke {...p}>
    <path d="M2.5 12S6 5.5 12 5.5 21.5 12 21.5 12 18 18.5 12 18.5 2.5 12 2.5 12Z" />
    <circle cx="12" cy="12" r="3" />
  </Stroke>
);

export const AwardIcon = (p: IconProps) => (
  <Stroke {...p}>
    <circle cx="12" cy="9" r="5.2" />
    <path d="m8.6 13.4-1.6 7.1 5-2.6 5 2.6-1.6-7.1" />
  </Stroke>
);

export const DropIcon = (p: IconProps) => (
  <Stroke {...p}>
    <path d="M12 3.5c3.2 3.9 5.8 6.8 5.8 10.2a5.8 5.8 0 0 1-11.6 0c0-3.4 2.6-6.3 5.8-10.2Z" />
  </Stroke>
);

export const BookIcon = (p: IconProps) => (
  <Stroke {...p}>
    <path d="M4 5.5A1.5 1.5 0 0 1 5.5 4H11v16H5.5A1.5 1.5 0 0 1 4 18.5v-13Z" />
    <path d="M20 5.5A1.5 1.5 0 0 0 18.5 4H13v16h5.5a1.5 1.5 0 0 0 1.5-1.5v-13Z" />
  </Stroke>
);

export const BowlIcon = (p: IconProps) => (
  <Stroke {...p}>
    <path d="M4 11.5h16a8 8 0 0 1-16 0Z" />
    <path d="M8.5 8.5c0-1.3 1-1.8 1-3" />
    <path d="M12 8.5c0-1.3 1-1.8 1-3" />
    <path d="M15.5 8.5c0-1.3 1-1.8 1-3" />
  </Stroke>
);

export const PinIcon = (p: IconProps) => (
  <Stroke {...p}>
    <path d="M12 21s7-5.6 7-11a7 7 0 1 0-14 0c0 5.4 7 11 7 11Z" />
    <circle cx="12" cy="10" r="2.5" />
  </Stroke>
);

export const ClockIcon = (p: IconProps) => (
  <Stroke {...p}>
    <circle cx="12" cy="12" r="9" />
    <path d="M12 7v5.2l3.4 2" />
  </Stroke>
);

export const HomeIcon = (p: IconProps) => (
  <Stroke {...p}>
    <path d="m4 10.5 8-6.5 8 6.5V19a1.5 1.5 0 0 1-1.5 1.5h-13A1.5 1.5 0 0 1 4 19v-8.5Z" />
    <path d="M9.5 20.5V14h5v6.5" />
  </Stroke>
);

export const BellIcon = (p: IconProps) => (
  <Stroke {...p}>
    <path d="M6 16.5V11a6 6 0 1 1 12 0v5.5l1.5 2h-15l1.5-2Z" />
    <path d="M10 20.5a2.2 2.2 0 0 0 4 0" />
  </Stroke>
);

export const UserIcon = (p: IconProps) => (
  <Stroke {...p}>
    <circle cx="12" cy="8.5" r="3.6" />
    <path d="M4.5 20c.7-3.7 3.6-5.8 7.5-5.8s6.8 2.1 7.5 5.8" />
  </Stroke>
);

export const WalletIcon = (p: IconProps) => (
  <Stroke {...p}>
    <path d="M4 7.5A2.5 2.5 0 0 1 6.5 5H18a1.5 1.5 0 0 1 1.5 1.5v2H6.5A2.5 2.5 0 0 0 4 11V7.5Z" />
    <path d="M4 11v5.5A2.5 2.5 0 0 0 6.5 19H19a1 1 0 0 0 1-1v-6a1 1 0 0 0-1-1H6.5A2.5 2.5 0 0 1 4 11Z" />
    <circle cx="16.5" cy="14.5" r="1" fill="currentColor" stroke="none" />
  </Stroke>
);

export const CompassIcon = (p: IconProps) => (
  <Stroke {...p}>
    <circle cx="12" cy="12" r="9" />
    <path d="m15.5 8.5-2 5-5 2 2-5 5-2Z" />
  </Stroke>
);

/* ── Store badges (simplified, original shapes) ─────────────────────── */

export const GooglePlayIcon = (p: IconProps) => (
  <Fill {...p}>
    <path d="M5.5 3.6c-.4.3-.7.8-.7 1.5v13.8c0 .7.3 1.2.7 1.5L14 12 5.5 3.6Z" />
    <path d="m15.2 10.9 2.8 2.4 2.3-1.3c1-.6 1-2 0-2.6l-2.3-1.3-2.8 2.8Z" />
    <path d="M6.8 2.7 13.6 9.5l1.9-1.7L6.8 2.7Z" />
    <path d="m6.8 21.3 8.7-5.1-1.9-1.7-6.8 6.8Z" />
  </Fill>
);

export const AppleIcon = (p: IconProps) => (
  <Fill {...p}>
    <path d="M16.4 12.9c0-2.3 1.9-3.4 2-3.5-1.1-1.6-2.8-1.8-3.4-1.8-1.4-.1-2.8.9-3.5.9-.7 0-1.8-.9-3-.8-1.5 0-2.9.9-3.7 2.3-1.6 2.7-.4 6.8 1.1 9 .8 1.1 1.7 2.3 2.9 2.3 1.2 0 1.6-.7 3-.7s1.8.7 3 .7 2-1.1 2.8-2.2c.9-1.3 1.2-2.5 1.3-2.6-.1 0-2.5-1-2.5-3.6ZM14.1 6.1c.6-.8 1.1-1.9 1-3-.9 0-2.1.6-2.8 1.4-.6.7-1.1 1.8-1 2.9 1 .1 2.1-.5 2.8-1.3Z" />
  </Fill>
);

/* ── Social icons ───────────────────────────────────────────────────── */

export const FacebookIcon = (p: IconProps) => (
  <Fill {...p}>
    <path d="M13.5 21v-7.2h2.5l.4-2.9h-2.9V9c0-.8.2-1.4 1.4-1.4h1.6V5c-.3 0-1.2-.1-2.3-.1-2.3 0-3.9 1.4-3.9 4v2H8v2.9h2.4V21h3.1Z" />
  </Fill>
);

export const InstagramIcon = (p: IconProps) => (
  <Stroke {...p}>
    <rect x="3.5" y="3.5" width="17" height="17" rx="5" />
    <circle cx="12" cy="12" r="4" />
    <circle cx="17.1" cy="6.9" r="1.1" fill="currentColor" stroke="none" />
  </Stroke>
);

export const XIcon = (p: IconProps) => (
  <Fill {...p}>
    <path d="M4.5 4h4.3l4.2 5.8L17.8 4H20l-5.9 7 6.4 9h-4.3l-4.6-6.3L6 20H3.8l6.4-7.5L4.5 4Z" />
  </Fill>
);

export const YoutubeIcon = (p: IconProps) => (
  <Fill {...p}>
    <path d="M21.3 8.2a2.6 2.6 0 0 0-1.8-1.9C17.8 5.8 12 5.8 12 5.8s-5.8 0-7.5.5a2.6 2.6 0 0 0-1.8 1.9A27 27 0 0 0 2.2 12a27 27 0 0 0 .5 3.8 2.6 2.6 0 0 0 1.8 1.9c1.7.5 7.5.5 7.5.5s5.8 0 7.5-.5a2.6 2.6 0 0 0 1.8-1.9 27 27 0 0 0 .5-3.8 27 27 0 0 0-.5-3.8ZM10 15.2V8.8l5.5 3.2L10 15.2Z" />
  </Fill>
);
