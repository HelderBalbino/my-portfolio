import { StarIcon } from '@/components/icons';
import { Fragment } from 'react';

const words = [
	'Troubleshooting',
	'Networking',
	'Security',
	'Communication',
	'DNS and DHCP',
	'Windows',
	'Linux',
	'Cloud',
	'Ticketing',
	'Malware removal',
	'Permissions',
	'Backup and recovery',
];

export const TapeSection = () => {
	return (
		// Decorative: the same topics are covered as real text in other sections
		<div aria-hidden='true' className='overflow-x-clip py-16 lg:py-24'>
			<div className='-mx-1 -rotate-3 bg-gradient-to-r from-emerald-300 to-sky-400'>
				<div className='flex [mask-image:linear-gradient(to_right,transparent,black_10%,black_90%,transparent)]'>
					<div className='flex flex-none animate-move-left gap-4 py-3 pr-4 [animation-duration:45s]'>
						{[0, 1].map((copy) => (
							<Fragment key={copy}>
								{words.map((word) => (
									<div
										key={word}
										className='inline-flex items-center gap-4'
									>
										<span className='text-sm font-extrabold uppercase text-gray-900'>
											{word}
										</span>
										<StarIcon className='size-6 -rotate-12 text-gray-900' />
									</div>
								))}
							</Fragment>
						))}
					</div>
				</div>
			</div>
		</div>
	);
};
