import type { SVGProps } from 'react';

type IconProps = SVGProps<SVGSVGElement> & { size?: number };

function base({ size = 24, ...props }: IconProps) {
  return {
    width: size,
    height: size,
    viewBox: '0 0 24 24',
    fill: 'none',
    xmlns: 'http://www.w3.org/2000/svg',
    'aria-hidden': true,
    focusable: false,
    ...props,
  } as const;
}

export function WhatsAppIcon({ size = 24, ...props }: IconProps) {
  return (
    <svg
      {...base({ size, ...props })}
      viewBox="0 0 24 24"
      fill="currentColor"
    >
      <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347M12.05 21.785h-.004a9.87 9.87 0 0 1-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 0 1-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 0 1 2.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0 0 12.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 0 0 5.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 0 0-3.48-8.413" />
    </svg>
  );
}

export function ArrowUpRight({ size = 24, ...props }: IconProps) {
  return (
    <svg {...base({ size, ...props })} stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M7 17 17 7M8 7h9v9" />
    </svg>
  );
}

export function ArrowRight({ size = 24, ...props }: IconProps) {
  return (
    <svg {...base({ size, ...props })} stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M4 12h16m-6-6 6 6-6 6" />
    </svg>
  );
}

export function ArrowDown({ size = 24, ...props }: IconProps) {
  return (
    <svg {...base({ size, ...props })} stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M12 4v16m-6-6 6 6 6-6" />
    </svg>
  );
}

export function SpeedIcon({ size = 24, ...props }: IconProps) {
  return (
    <svg {...base({ size, ...props })} stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round">
      <path d="M4.8 18.5a9 9 0 1 1 14.4 0" />
      <path d="m12 13 4-4" />
      <circle cx="12" cy="13.5" r="1.5" />
      <path d="M4 21h16" />
    </svg>
  );
}

export function PlayIcon({ size = 24, ...props }: IconProps) {
  return (
    <svg {...base({ size, ...props })} stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round">
      <rect x="3" y="6" width="18" height="13" rx="3" />
      <path d="m10.5 10 4 2.5-4 2.5v-5Z" fill="currentColor" stroke="none" />
      <path d="M8 3h8" />
    </svg>
  );
}

export function GamepadIcon({ size = 24, ...props }: IconProps) {
  return (
    <svg {...base({ size, ...props })} stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round">
      <path d="M7.2 7h9.6a5 5 0 0 1 4.9 4l.7 4.1a2.6 2.6 0 0 1-4.5 2.2l-1.5-1.8a2 2 0 0 0-1.6-.7H9.2a2 2 0 0 0-1.6.7l-1.5 1.8a2.6 2.6 0 0 1-4.5-2.2l.7-4.1a5 5 0 0 1 4.9-4Z" />
      <path d="M7 10v4M5 12h4" />
      <circle cx="16.5" cy="11" r=".9" fill="currentColor" stroke="none" />
      <circle cx="18.5" cy="13.5" r=".9" fill="currentColor" stroke="none" />
    </svg>
  );
}

export function DevicesIcon({ size = 24, ...props }: IconProps) {
  return (
    <svg {...base({ size, ...props })} stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round">
      <rect x="2.5" y="4.5" width="13" height="10" rx="2" />
      <path d="M6.5 19h7" />
      <path d="M9 14.5V19" />
      <rect x="16" y="9" width="5.5" height="11" rx="1.6" />
      <path d="M18 17.5h1.5" />
    </svg>
  );
}

export function CheckIcon({ size = 24, ...props }: IconProps) {
  return (
    <svg {...base({ size, ...props })} stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
      <path d="m4.5 12.5 5 5 10-11" />
    </svg>
  );
}

export function PinIcon({ size = 24, ...props }: IconProps) {
  return (
    <svg {...base({ size, ...props })} stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
      <path d="M20 10.5c0 5-8 11-8 11s-8-6-8-11a8 8 0 1 1 16 0Z" />
      <circle cx="12" cy="10.5" r="2.6" />
    </svg>
  );
}

export function SignalIcon({ size = 24, ...props }: IconProps) {
  return (
    <svg {...base({ size, ...props })} stroke="currentColor" strokeWidth="2" strokeLinecap="round">
      <path d="M4 20v-3M9.3 20v-6M14.7 20v-9M20 20V8" />
    </svg>
  );
}

export function OctagonGlyph({ size = 24, ...props }: IconProps) {
  return (
    <svg {...base({ size, ...props })} viewBox="0 0 32 32" fill="currentColor">
      <path d="M10.4 2h11.2L30 10.4v11.2L21.6 30H10.4L2 21.6V10.4L10.4 2Zm1.2 3.2L4.2 12v8l7.4 7.8h8.8l7.4-7.8v-8l-7.4-6.8h-8.8Z" />
    </svg>
  );
}
