import { Card } from '@/components/card';
import { CheckCircleIcon } from '@/components/icons';
import { SectionHeader } from '@/components/SectionHeader';
import { StatusPill } from '@/components/StatusPill';
import { courseLabs, nextLabs } from '@/data/learning';

export const LabsSection = () => {
	return (
		<section
			id='labs'
			aria-labelledby='labs-title'
			className='py-16 lg:py-24'
		>
			<div className='container'>
				<SectionHeader
					id='labs-title'
					eyebrow='Hands-on labs'
					title='Putting it into practice'
					description='The 15 practical labs in the CompTIA A+ course I’m studying.'
				/>
				<ul className='mt-12 grid gap-6 md:mt-16 md:grid-cols-2'>
					{courseLabs.map((group) => (
						<li key={group.title}>
							<Card className='h-full md:p-8'>
								<div className='flex flex-wrap items-center justify-between gap-3'>
									<h3 className='font-serif text-xl md:text-2xl'>
										{group.title}
									</h3>
									<StatusPill
										status={
											group.status === 'completed'
												? 'labs-completed'
												: 'in-progress'
										}
									/>
								</div>
								<ul className='mt-5 space-y-3'>
									{group.labs.map((lab) => (
										<li
											key={lab}
											className='flex gap-2 text-white/80'
										>
											{group.status === 'completed' ? (
												<CheckCircleIcon className='mt-0.5 size-5 shrink-0 text-emerald-300' />
											) : (
												<span
													aria-hidden='true'
													className='mx-1.5 mt-2 size-2 shrink-0 rounded-full bg-sky-400/60'
												/>
											)}
											{lab}
										</li>
									))}
								</ul>
							</Card>
						</li>
					))}
				</ul>
				<div className='mt-6 rounded-3xl border-2 border-dashed border-white/15 p-6 md:p-8'>
					<div className='flex flex-wrap items-center gap-3'>
						<h3 className='font-serif text-xl'>Next labs</h3>
						<StatusPill status='planned' />
					</div>
					<ul className='mt-4 flex flex-wrap gap-2'>
						{nextLabs.map((lab) => (
							<li
								key={lab}
								className='rounded-lg bg-white/5 px-3 py-1 text-sm text-white/80'
							>
								{lab}
							</li>
						))}
					</ul>
				</div>
			</div>
		</section>
	);
};
