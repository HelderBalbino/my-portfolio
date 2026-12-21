import { twMerge } from 'tailwind-merge';

const styles = {
	planned: {
		label: 'Planned',
		className: 'border-white/20 bg-white/5 text-white/80',
	},
	'in-progress': {
		label: 'In progress',
		className: 'border-sky-400/40 bg-sky-400/10 text-sky-300',
	},
	passed: {
		label: 'Passed',
		className: 'border-emerald-300/40 bg-emerald-300/10 text-emerald-300',
	},
	done: {
		label: 'Done',
		className: 'border-emerald-300/40 bg-emerald-300/10 text-emerald-300',
	},
};

export const StatusPill = ({ status }: { status: keyof typeof styles }) => (
	<span
		className={twMerge(
			'inline-flex shrink-0 items-center whitespace-nowrap rounded-full border px-3 py-1 text-xs font-semibold',
			styles[status].className,
		)}
	>
		{styles[status].label}
	</span>
);
