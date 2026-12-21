import { CardHeader } from '@/components/CardHeader';
import { HobbyCloud } from '@/components/HobbyCloud';
import { SectionHeader } from '@/components/SectionHeader';
import { Card } from '@/components/card';

export const AboutSection = () => {
	return (
		<section
			id='about'
			aria-labelledby='about-title'
			className='py-16 lg:py-24'
		>
			<div className='container'>
				<SectionHeader
					id='about-title'
					eyebrow='About me'
					title='The person behind the screen'
					description='Where I’m coming from, and what I do away from the keyboard.'
				/>
				<div className='mt-12 grid gap-6 md:mt-16 md:grid-cols-2'>
					<Card className='md:p-8'>
						<CardHeader
							title='My story'
							description='From building websites to protecting systems'
						/>
						<div className='mt-6 space-y-4 text-white/70'>
							<p>
								In 2025 I completed TechNative Digital’s 16-week
								web development bootcamp while working full
								time, building projects on my own and as part of
								a team.
							</p>
							<p>
								Now I’m on a Cyber Security Traineeship. I’ve
								finished the CompTIA Tech+ course and I’m
								studying for A+, with networking, security and
								cloud to follow. My next step is a first service
								desk role.
							</p>
						</div>
					</Card>
					<Card className='md:p-8'>
						<CardHeader
							title='My hobbies'
							description='What I get up to outside of tech. Try dragging them around.'
						/>
						<HobbyCloud />
					</Card>
				</div>
			</div>
		</section>
	);
};
