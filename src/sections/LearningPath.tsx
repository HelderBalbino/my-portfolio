import { Card } from '@/components/card';
import { CheckCircleIcon } from '@/components/icons';
import { SectionHeader } from '@/components/SectionHeader';
import { StatusPill } from '@/components/StatusPill';
import { courses } from '@/data/learning';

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
					description='From IT support foundations through to networking, security and cloud.'
				/>
				<ul className='mt-12 grid gap-6 md:mt-16 md:grid-cols-2 lg:grid-cols-3'>
					{courses.map((course) => (
						<li key={course.examCode}>
							<Card className='h-full'>
								<div className='flex items-start justify-between gap-4'>
									<p className='text-sm font-semibold text-emerald-300'>
										{course.vendor}
									</p>
									<StatusPill
										status={
											course.certified
												? 'certified'
												: course.status
										}
									/>
								</div>
								<h3 className='mt-3 font-serif text-2xl'>
									{course.title}
								</h3>
								<p className='mt-1 text-sm text-white/70'>
									Exam {course.examCode}
								</p>
								{course.provider && (
									<p className='mt-3 text-sm text-white/80'>
										<span className='font-semibold'>
											{course.provider}
										</span>
										<span className='block text-white/70'>
											{course.status === 'completed'
												? ''
												: 'Course includes '}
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
											{course.status === 'completed' ? (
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
							</Card>
						</li>
					))}
				</ul>
			</div>
		</section>
	);
};
