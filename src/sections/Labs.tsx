import { Card } from '@/components/card';
import { ArrowUpRightIcon } from '@/components/icons';
import { SectionHeader } from '@/components/SectionHeader';
import { StatusPill } from '@/components/StatusPill';
import { labs } from '@/data/learning';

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
					description='Practical projects that turn course theory into the kind of work a service desk does every day.'
				/>
				<ul className='mt-12 grid gap-6 md:mt-16 md:grid-cols-2'>
					{labs.map((lab) => (
						<li key={lab.title}>
							<Card className='flex h-full flex-col md:p-8'>
								<div className='flex items-start justify-between gap-4'>
									<h3 className='font-serif text-xl md:text-2xl'>
										{lab.title}
									</h3>
									<StatusPill status={lab.status} />
								</div>
								<p className='mt-3 text-white/70'>
									{lab.description}
								</p>
								<ul className='mt-auto flex flex-wrap gap-2 pt-6'>
									{lab.skills.map((skill) => (
										<li
											key={skill}
											className='rounded-lg bg-white/5 px-3 py-1 text-sm text-white/80'
										>
											{skill}
										</li>
									))}
								</ul>
								{lab.link && (
									<a
										href={lab.link}
										target='_blank'
										rel='noopener noreferrer'
										className='mt-6 inline-flex items-center gap-2 font-semibold text-emerald-300 hover:underline'
									>
										Read the write-up
										<span className='sr-only'>
											for {lab.title} (opens in a new tab)
										</span>
										<ArrowUpRightIcon className='size-4' />
									</a>
								)}
							</Card>
						</li>
					))}
				</ul>
			</div>
		</section>
	);
};
