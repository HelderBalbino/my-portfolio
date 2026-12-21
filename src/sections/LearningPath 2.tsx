import { Card } from '@/components/card';
import { ArrowUpRightIcon, CheckCircleIcon } from '@/components/icons';
import { SectionHeader } from '@/components/SectionHeader';
import { StatusLadder } from '@/components/StatusLadder';
import { StatusPill } from '@/components/StatusPill';
import { courses, type Course } from '@/data/learning';

export const LearningPathSection = () => {
	return (
		<section
			id='learning'
			aria-labelledby='learning-title'
			className='py-16 lg:py-24'
		>
			<div className='container'>
				<SectionHeader
					id='learning-title'
					eyebrow='Learning path'
					title='What I’ve studied and what’s next'
					description='From IT support foundations through to networking, security and cloud. The bars show how far along I am, from planned to certified.'
				/>
				<ul className='mt-12 grid gap-6 md:mt-16 md:grid-cols-2 lg:grid-cols-3'>
					{courses.map((course) => (
						<li key={course.examCode}>
							<CourseCard course={course} />
						</li>
					))}
				</ul>
			</div>
		</section>
	);
};

const CourseCard = ({ course }: { course: Course }) => {
	const isStarted = course.status !== 'planned';
	const isFinished = isStarted && course.status !== 'studying';
	return (
		<Card className='h-full'>
			<div className='flex items-start justify-between gap-4'>
				<p className='text-sm font-semibold text-emerald-300'>
					{course.vendor}
				</p>
				<StatusPill status={course.status} />
			</div>
			<h3 className='mt-3 font-serif text-2xl'>{course.title}</h3>
			<p className='mt-1 text-sm text-white/70'>Exam {course.examCode}</p>
			<StatusLadder status={course.status} />
			{course.status === 'studying' && course.progress && (
				<p className='mt-2 text-sm font-semibold text-sky-300'>
					{course.progress}
				</p>
			)}
			{course.provider && (
				<p className='mt-4 text-sm text-white/80'>
					<span className='font-semibold'>{course.provider}</span>
					<span className='block text-white/70'>
						{!isFinished && 'Course includes '}
						{course.courseContent}
					</span>
				</p>
			)}
			<ul className='mt-5 space-y-3 border-t border-white/10 pt-5'>
				{course.topics.map((topic) => (
					<li
						key={topic}
						className='flex gap-2 text-sm text-white/80'
					>
						{isFinished ? (
							<CheckCircleIcon className='size-5 shrink-0 text-emerald-300' />
						) : (
							<span
								aria-hidden='true'
								className='mx-1.5 mt-1.5 size-2 shrink-0 rounded-full bg-sky-400/60'
							/>
						)}
						{topic}
					</li>
				))}
			</ul>
			{isFinished && course.canDo && (
				<div className='mt-5 border-t border-white/10 pt-5 text-sm'>
					<h4 className='font-semibold'>What I can do now</h4>
					<ul className='mt-2 list-disc space-y-1 pl-4 text-white/80'>
						{course.canDo.map((item) => (
							<li key={item}>{item}</li>
						))}
					</ul>
				</div>
			)}
			{course.status === 'certified' && course.verifyUrl && (
				<a
					href={course.verifyUrl}
					target='_blank'
					rel='noopener noreferrer'
					className='mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-emerald-300 hover:underline'
				>
					Verify on Credly
					<span className='sr-only'>
						{course.title} (opens in a new tab)
					</span>
					<ArrowUpRightIcon className='size-4' />
				</a>
			)}
		</Card>
	);
};
