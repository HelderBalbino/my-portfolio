import { courseStages, type CourseStatus } from '@/data/learning';
import { twMerge } from 'tailwind-merge';

const colours: Record<CourseStatus, string> = {
	planned: 'bg-white/40',
	studying: 'bg-sky-400',
	completed: 'bg-emerald-300',
	'exam-booked': 'bg-amber-300',
	certified: 'bg-emerald-300',
};

/** Five small bars showing how far along the ladder a course is. */
export const StatusLadder = ({ status }: { status: CourseStatus }) => {
	const stage = courseStages.indexOf(status);
	return (
		<div className='mt-4'>
			<div aria-hidden='true' className='flex gap-1.5'>
				{courseStages.map((name, index) => (
					<span
						key={name}
						className={twMerge(
							'h-1.5 flex-1 rounded-full bg-white/10',
							index <= stage && colours[status],
						)}
					/>
				))}
			</div>
			<p className='sr-only'>
				Stage {stage + 1} of {courseStages.length}
			</p>
		</div>
	);
};
