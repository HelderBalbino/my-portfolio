import type { SVGProps } from 'react';

type IconProps = SVGProps<SVGSVGElement>;

// Every icon here is decorative (the text next to it carries the meaning),
// so they are hidden from screen readers by default.
const StrokeIcon = ({ children, ...props }: IconProps) => (
	<svg
		xmlns='http://www.w3.org/2000/svg'
		viewBox='0 0 24 24'
		fill='none'
		stroke='currentColor'
		strokeWidth={1.75}
		strokeLinecap='round'
		strokeLinejoin='round'
		aria-hidden='true'
		focusable='false'
		{...props}
	>
		{children}
	</svg>
);

const SolidIcon = ({ children, ...props }: IconProps) => (
	<svg
		xmlns='http://www.w3.org/2000/svg'
		viewBox='0 0 24 24'
		fill='currentColor'
		aria-hidden='true'
		focusable='false'
		{...props}
	>
		{children}
	</svg>
);

export const ArrowDownIcon = (props: IconProps) => (
	<StrokeIcon {...props}>
		<path d='M19.5 13.5 12 21m0 0-7.5-7.5M12 21V3' />
	</StrokeIcon>
);

export const ArrowUpRightIcon = (props: IconProps) => (
	<StrokeIcon {...props}>
		<path d='M7 17 17 7M7 7h10v10' />
	</StrokeIcon>
);

export const CheckCircleIcon = (props: IconProps) => (
	<StrokeIcon {...props}>
		<path d='M9 12.75 11.25 15 15 9.75M21 12a9 9 0 1 1-18 0 9 9 0 0 1 18 0Z' />
	</StrokeIcon>
);

export const SparkleIcon = (props: IconProps) => (
	<SolidIcon {...props}>
		<path d='M1 12L10.1667 10.1667L12 1L13.8333 10.1667L23 12L13.8333 13.8333L12 23L10.1667 13.8333L1 12Z' />
	</SolidIcon>
);

export const StarIcon = (props: IconProps) => (
	<SolidIcon {...props}>
		<path d='M12 1C12 1 12 8 10 10C8 12 1 12 1 12C1 12 8 12 10 14C12 16 12 23 12 23C12 23 12 16 14 14C16 12 23 12 23 12C23 12 16 12 14 10C12 8 12 1 12 1Z' />
	</SolidIcon>
);

export const ShieldIcon = (props: IconProps) => (
	<StrokeIcon {...props}>
		<path d='M12 3 4.5 6v5.5c0 4.6 3.1 8 7.5 9.5 4.4-1.5 7.5-4.9 7.5-9.5V6L12 3Z' />
		<path d='m9 12 2.2 2.2L15.2 10' />
	</StrokeIcon>
);

export const LockIcon = (props: IconProps) => (
	<StrokeIcon {...props}>
		<rect x='4.5' y='10.5' width='15' height='10' rx='2' />
		<path d='M8 10.5V7a4 4 0 0 1 8 0v3.5M12 14.5v2' />
	</StrokeIcon>
);

export const TerminalIcon = (props: IconProps) => (
	<StrokeIcon {...props}>
		<rect x='3' y='4' width='18' height='16' rx='2' />
		<path d='m7 9 3 3-3 3M13 15h4' />
	</StrokeIcon>
);

export const NetworkIcon = (props: IconProps) => (
	<StrokeIcon {...props}>
		<rect x='9' y='3' width='6' height='5' rx='1' />
		<rect x='3' y='16' width='6' height='5' rx='1' />
		<rect x='15' y='16' width='6' height='5' rx='1' />
		<path d='M12 8v4M6 16v-4h12v4' />
	</StrokeIcon>
);

export const CloudIcon = (props: IconProps) => (
	<StrokeIcon {...props}>
		<path d='M7 19a4.5 4.5 0 0 1-.6-8.96 6 6 0 0 1 11.5 1.02A4 4 0 0 1 17.5 19H7Z' />
	</StrokeIcon>
);

export const HeadsetIcon = (props: IconProps) => (
	<StrokeIcon {...props}>
		<path d='M4 14v-2a8 8 0 0 1 16 0v2M20 17v.5a3 3 0 0 1-3 3h-3' />
		<rect x='3' y='13' width='4' height='6' rx='1.5' />
		<rect x='17' y='13' width='4' height='6' rx='1.5' />
	</StrokeIcon>
);

export const MonitorIcon = (props: IconProps) => (
	<StrokeIcon {...props}>
		<rect x='3' y='4' width='18' height='12' rx='2' />
		<path d='M8 20h8M12 16v4' />
	</StrokeIcon>
);

export const WrenchIcon = (props: IconProps) => (
	<StrokeIcon {...props}>
		<path d='M14.7 6.3a4.5 4.5 0 0 0-5.9 5.9L3.5 17.5a2.1 2.1 0 0 0 3 3l5.3-5.3a4.5 4.5 0 0 0 5.9-5.9l-2.9 2.9-2.6-.4-.4-2.6 2.9-2.9Z' />
	</StrokeIcon>
);
