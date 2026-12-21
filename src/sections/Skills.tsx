import { Card } from '@/components/card';
import {
	CloudIcon,
	HeadsetIcon,
	MonitorIcon,
	NetworkIcon,
	ShieldIcon,
	WrenchIcon,
} from '@/components/icons';
import { SectionHeader } from '@/components/SectionHeader';

const skillGroups = [
	{
		title: 'Service desk',
		Icon: HeadsetIcon,
		skills: [
			'Troubleshooting method',
			'Ticketing and SLAs',
			'Customer communication',
			'Remote support',
		],
	},
	{
		title: 'Operating systems',
		Icon: MonitorIcon,
		skills: ['Windows', 'macOS', 'Linux basics'],
	},
	{
		title: 'Networking',
		Icon: NetworkIcon,
		skills: ['TCP/IP', 'DNS and DHCP', 'VLANs', 'Wi-Fi'],
	},
	{
		title: 'Security',
		Icon: ShieldIcon,
		skills: [
			'Phishing awareness',
			'Multi-factor authentication',
			'Least privilege',
			'Patching',
		],
	},
	{
		title: 'Cloud',
		Icon: CloudIcon,
		skills: ['Microsoft Azure', 'Microsoft 365', 'Entra ID'],
	},
	{
		title: 'Tools',
		Icon: WrenchIcon,
		skills: ['Git and GitHub', 'VS Code', 'Packet Tracer', 'Wireshark'],
	},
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
					description='The areas I’m developing through my traineeship and labs.'
				/>
				<ul className='mt-12 grid gap-6 md:mt-16 md:grid-cols-2 lg:grid-cols-3'>
					{skillGroups.map(({ title, Icon, skills }) => (
						<li key={title}>
							<Card className='h-full'>
								<div className='flex items-center gap-3'>
									<Icon className='size-7 text-emerald-300' />
									<h3 className='font-serif text-xl'>
										{title}
									</h3>
								</div>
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
							</Card>
						</li>
					))}
				</ul>
			</div>
		</section>
	);
};
