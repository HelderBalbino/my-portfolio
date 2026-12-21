import { Card } from '@/components/card';
import {
	HeadsetIcon,
	MonitorIcon,
	NetworkIcon,
	ShieldIcon,
	WrenchIcon,
} from '@/components/icons';
import { SectionHeader } from '@/components/SectionHeader';
import { StatusPill } from '@/components/StatusPill';

// Covered in the completed Tech+ course.
const learnedSkills = [
	{
		title: 'IT support',
		Icon: HeadsetIcon,
		skills: [
			'Troubleshooting methodology',
			'Hardware and infrastructure',
			'Operating system basics',
		],
	},
	{
		title: 'Networking',
		Icon: NetworkIcon,
		skills: ['Networking fundamentals', 'Securing networks'],
	},
	{
		title: 'Security',
		Icon: ShieldIcon,
		skills: ['Common threats', 'Securing devices', 'Encryption basics'],
	},
	{
		title: 'Software and data',
		Icon: MonitorIcon,
		skills: [
			'Browser setup and security',
			'Version control',
			'Database fundamentals',
		],
	},
];

// Part of the A+ course. Move a skill up to learnedSkills once you know it.
const learningNow = [
	'Ticketing systems',
	'DNS and DHCP',
	'Windows tools and command line',
	'NTFS and share permissions',
	'Malware removal process',
	'Remote access',
	'Change management',
	'Backup and recovery',
	'Communication and professionalism',
];

export const SkillsSection = () => {
	return (
		<section
			id='skills'
			aria-labelledby='skills-title'
			className='py-16 lg:py-24'
		>
			<div className='container'>
				<SectionHeader
					id='skills-title'
					eyebrow='Skills'
					title='Skills I’m building'
					description='What I covered in my completed CompTIA Tech+ course, and what I’m learning now for A+.'
				/>
				<ul className='mt-12 grid gap-6 md:mt-16 md:grid-cols-2'>
					{learnedSkills.map(({ title, Icon, skills }) => (
						<li key={title}>
							<Card className='h-full'>
								<div className='flex items-center gap-3'>
									<Icon className='size-7 text-emerald-300' />
									<h3 className='font-serif text-xl'>
										{title}
									</h3>
								</div>
								<SkillList skills={skills} />
							</Card>
						</li>
					))}
				</ul>
				<Card className='mt-6'>
					<div className='flex flex-wrap items-center gap-3'>
						<WrenchIcon className='size-7 text-sky-300' />
						<h3 className='font-serif text-xl'>
							Learning now for A+
						</h3>
						<StatusPill status='in-progress' />
					</div>
					<SkillList skills={learningNow} />
				</Card>
			</div>
		</section>
	);
};

const SkillList = ({ skills }: { skills: string[] }) => (
	<ul className='mt-5 flex flex-wrap gap-2'>
		{skills.map((skill) => (
			<li
				key={skill}
				className='rounded-lg bg-white/5 px-3 py-1 text-sm text-white/80'
			>
				{skill}
			</li>
		))}
	</ul>
);
