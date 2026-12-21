import { Card } from '@/components/card';
import { SectionHeader } from '@/components/SectionHeader';
import { explanations } from '@/data/explanations';

export const ExplainItSimplySection = () => {
	return (
		<section
			id='explain'
			aria-labelledby='explain-title'
			className='py-16 lg:py-24'
		>
			<div className='container'>
				<SectionHeader
					id='explain-title'
					eyebrow='Explain it simply'
					title='Tech without the jargon'
					description='Good support means explaining things so they make sense. Here’s how I’d describe some common terms.'
				/>
				<ul className='mt-12 grid items-start gap-6 md:mt-16 md:grid-cols-2 lg:grid-cols-3'>
					{explanations.map((item) => (
						<li key={item.term}>
							<Card>
								<h3 className='font-serif text-xl'>
									{item.term}
								</h3>
								<p className='mt-3 text-white/80'>
									{item.analogy}
								</p>
								{/* Native disclosure: works with a keyboard, a
								    screen reader and without JavaScript */}
								<details className='group mt-4 border-t border-white/10 pt-4'>
									<summary className='flex cursor-pointer list-none items-center justify-between gap-2 rounded text-sm font-semibold text-emerald-300 [&::-webkit-details-marker]:hidden'>
										<span>
											How it works
											<span className='sr-only'>
												: {item.term}
											</span>
										</span>
										<span
											aria-hidden='true'
											className='text-lg leading-none transition-transform group-open:rotate-45'
										>
											+
										</span>
									</summary>
									<p className='mt-3 text-sm text-white/70'>
										{item.howItWorks}
									</p>
								</details>
							</Card>
						</li>
					))}
				</ul>
			</div>
		</section>
	);
};
