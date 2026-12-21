import { twMerge } from 'tailwind-merge';

const complete = 'border-emerald-300/40 bg-emerald-300/10 text-emerald-300';
const neutral = 'border-white/20 bg-white/5 text-white/80';

const styles = {
	planned: { label: 'Planned', className: neutral },
	'up-next': { label: 'Up next', className: neutral },
	'in-progress': {
		label: 'In progress',
		className: 'border-sky-400/40 bg-sky-400/10 text-sky-300',
	},
	completed: { label: 'Course completed', className: complete },
	'labs-completed': { label: 'Completed', className: complete },
	certified: {
		label: 'Certified',
		className: 'border-emerald-300 bg-emerald-300 text-gray-950',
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
