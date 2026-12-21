import { CheckCircleIcon } from '@/components/icons';
import { SectionHeader } from '@/components/SectionHeader';
import { courses } from '@/data/learning';
import { roadmap } from '@/data/roadmap';
import { twMerge } from 'tailwind-merge';

const currentCourse = courses.find((course) => course.status === 'studying');

export const RoadmapSection = () => {
	return (
		<section
			id='roadmap'
			aria-labelledby='roadmap-title'
			className='py-16 lg:py-24'
		>
			<div className='container'>
				<SectionHeader
					id='roadmap-title'
					eyebrow='Roadmap'
					title='Where I am and where I’m heading'
					description='The stages of my Cyber Security Traineeship with IT CareerSwitch.'
				/>
				<ol className='mt-12 md:mt-16 lg:grid lg:grid-cols-[1.6fr_repeat(6,1fr)]'>
					{roadmap.map((stage, index) => {
						const isCurrent = Boolean(
							stage.showCourses && currentCourse,
						);
						return (
							<li
								key={stage.title}
								className='relative pb-8 pl-8 last:pb-0 lg:pb-0 lg:pl-0 lg:pr-4 lg:pt-8'
							>
								{index < roadmap.length - 1 && (
									<span
										aria-hidden='true'
										className='absolute bottom-0 left-[7px] top-2 w-0.5 bg-white/15 lg:bottom-auto lg:left-2 lg:right-0 lg:top-[7px] lg:h-0.5 lg:w-auto'
									/>
								)}
								<span
									aria-hidden='true'
									className={twMerge(
										'absolute left-0 top-1 size-4 rounded-full border-2 border-white/40 bg-gray-900 lg:top-0',
										isCurrent &&
											'border-sky-400 bg-sky-400',
									)}
								/>
								<p className='text-sm font-semibold text-emerald-300'>
									{stage.label}
								</p>
								<h3 className='mt-1 font-serif text-lg leading-snug'>
									{stage.title}
								</h3>
								<p className='mt-1 text-sm text-white/70'>
									{stage.description}
								</p>
								{stage.showCourses && <CourseSteps />}
							</li>
						);
					})}
				</ol>
				<p className='mx-auto mt-12 max-w-xl text-center font-semibold md:text-lg'>
					My plan: start on the service desk, then grow into security
					analysis.
				</p>
			</div>
		</section>
	);
};

const CourseSteps = () => (
	<ul className='mt-4 space-y-2 text-sm'>
		{courses.map((course) => {
			const isCurrent = course === currentCourse;
			const isDone = !['planned', 'studying'].includes(course.status);
			return (
				<li key={course.examCode} className='flex items-center gap-2'>
					<span
						aria-hidden='true'
						className='flex size-4 shrink-0 items-center justify-center'
					>
						{isDone ? (
							<CheckCircleIcon className='size-4 text-emerald-300' />
						) : isCurrent ? (
							<span className='relative size-2.5 rounded-full bg-sky-400'>
								<span className='absolute inset-0 animate-ping-large rounded-full bg-sky-400' />
							</span>
						) : (
							<span className='size-2 rounded-full bg-white/30' />
						)}
					</span>
					<span
						className={
							isCurrent ? 'font-semibold' : 'text-white/80'
						}
					>
						{course.title}
						{isDone && <span className='sr-only'>, completed</span>}
					</span>
					{isCurrent && (
						<span className='whitespace-nowrap rounded-full bg-sky-400 px-2 py-0.5 text-xs font-semibold text-gray-950'>
							You are here
						</span>
					)}
				</li>
			);
		})}
	</ul>
);
