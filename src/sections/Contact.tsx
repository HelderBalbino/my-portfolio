import grainImage from '@/assets/images/grain.jpg';
import { ArrowUpRightIcon } from '@/components/icons';

const mailto = `mailto:helderbalbino@googlemail.com?subject=${encodeURIComponent(
	'Service desk / IT support opportunity',
)}&body=${encodeURIComponent(
	'Hello Helder,\n\nI’d like to talk to you about a role.\n\n',
)}`;

export const ContactSection = () => {
	return (
		<section
			id='contact'
			aria-labelledby='contact-title'
			className='py-16 lg:py-24'
		>
			<div className='container'>
				<div className='relative z-0 overflow-hidden rounded-3xl bg-gradient-to-r from-emerald-300 to-sky-400 px-6 py-8 text-center text-gray-900 md:px-10 md:text-left'>
					<div
						aria-hidden='true'
						className='absolute inset-0 -z-10 opacity-5'
						style={{ backgroundImage: `url(${grainImage.src})` }}
					></div>
					<div className='flex flex-col items-center gap-8 md:flex-row md:justify-between md:gap-16'>
						<div>
							<h2
								id='contact-title'
								className='font-serif text-2xl md:text-3xl'
							>
								Hiring for service desk or IT support?
							</h2>
							<p className='mt-4 max-w-xl'>
								I’m looking for my first service desk role and
								I’d love to hear from you. Email me and I’ll
								happily talk through my studies and experience.
							</p>
						</div>
						<a
							href={mailto}
							className='btn shrink-0 border-gray-900 bg-gray-900 text-white hover:bg-gray-700 focus-visible:outline-gray-900'
						>
							Email me
							<ArrowUpRightIcon className='size-4' />
						</a>
					</div>
				</div>
			</div>
		</section>
	);
};
