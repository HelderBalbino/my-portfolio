import { twMerge } from 'tailwind-merge';

const styles = {
	// Course ladder, in order
	planned: {
		label: 'Planned',
		className: 'border-white/20 bg-white/5 text-white/80',
	},
	studying: {
		label: 'Studying',
		className: 'border-sky-400/40 bg-sky-400/10 text-sky-300',
	},
	completed: {
		label: 'Course completed',
		className: 'border-emerald-300/40 bg-emerald-300/10 text-emerald-300',
	},
	'exam-booked': {
		label: 'Exam booked',
		className: 'border-amber-300/40 bg-amber-300/10 text-amber-200',
	},
	certified: {
		label: 'Certified',
		className: 'border-emerald-300 bg-emerald-300 text-gray-950',
	},
	// Labs and projects
	'in-progress': {
		label: 'In progress',
		className: 'border-sky-400/40 bg-sky-400/10 text-sky-300',
	},
	'labs-completed': {
		label: 'Completed',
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
