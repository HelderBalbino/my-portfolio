import aiStartupLandingPage from '@/assets/images/ai-startup-landing-page.png';
import bartendersHubLandingPage from '@/assets/images/bartendersHubLandingPage.png';
import mixtapeMagic from '@/assets/images/dark-saas-landing-page.png';
import movieSearchApp from '@/assets/images/light-saas-landing-page.png';
import { ArrowUpRightIcon } from '@/components/icons';
import { SectionHeader } from '@/components/SectionHeader';
import { StatusPill } from '@/components/StatusPill';
import { Card } from '@/components/card';
import Image, { type StaticImageData } from 'next/image';

type Project = {
	company: string;
	year: string;
	title: string;
	results: string[];
	inProgress?: boolean;
	link?: string;
	github?: string;
	image: StaticImageData;
	alt: string;
};

const projects: Project[] = [
	{
		company: 'TechNative',
		year: '2025',
		title: 'Mixtapemagic',
		results: [
			'Dynamic UI components',
			'User authentication',
			'Fully responsive',
		],
		link: 'https://mixtapemagic.netlify.app/',
		github: 'https://github.com/technative-academy/Mixtape-Magic',
		image: mixtapeMagic,
		alt: 'Mixtapemagic home page showing a grid of music playlists',
	},
	{
		company: 'TechNative',
		year: '2025',
		title: 'Movie Search App',
		results: ['Dynamic content', 'API integration', 'Fully responsive'],
		link: 'https://helderbalbino.github.io/Movie-search-app/',
		github: 'https://github.com/helderbalbino/Movie-search-app',
		image: movieSearchApp,
		alt: 'Movie Search App showing film posters and ratings for a search',
	},
	{
		company: 'TechNative',
		year: '2025',
		title: 'AI Startup Landing Page',
		results: [],
		inProgress: true,
		image: aiStartupLandingPage,
		alt: 'Landing page for an AI SEO product with a purple planet design',
	},
	{
		company: 'Personal project',
		year: '2025',
		title: 'Bartenders’ Hub',
		results: [],
		inProgress: true,
		link: 'https://bartendershub.vercel.app/',
		github: 'https://github.com/HelderBalbino/BartendersHub',
		image: bartendersHubLandingPage,
		alt: 'Bartenders’ Hub home page with a glass of whisky above the title',
	},
];

export const ProjectsSection = () => {
	return (
		<section
			id='projects'
			aria-labelledby='projects-title'
			className='py-16 lg:py-24'
		>
			<div className='container'>
				<SectionHeader
					id='projects-title'
					eyebrow='Previous work'
					title='Web development projects'
					description='Built during and after my bootcamp. They taught me to break problems down, work in a team and see things through.'
				/>
				<ul className='mt-12 grid gap-6 md:mt-16 md:grid-cols-2'>
					{projects.map((project) => (
						<li key={project.title}>
							<Card className='flex h-full flex-col p-0'>
								<Image
									src={project.image}
									alt={project.alt}
									sizes='(min-width: 1200px) 480px, (min-width: 768px) 50vw, 100vw'
									className='aspect-video w-full object-cover object-top'
								/>
								<div className='flex flex-1 flex-col p-6'>
									<div className='flex items-start justify-between gap-4'>
										<p className='text-sm font-semibold text-emerald-300'>
											{project.company}, {project.year}
										</p>
										{project.inProgress && (
											<StatusPill status='in-progress' />
										)}
									</div>
									<h3 className='mt-2 font-serif text-2xl'>
										{project.title}
									</h3>
									{project.results.length > 0 && (
										<ul className='mt-4 flex flex-wrap gap-2'>
											{project.results.map((result) => (
												<li
													key={result}
													className='rounded-lg bg-white/5 px-3 py-1 text-sm text-white/80'
												>
													{result}
												</li>
											))}
										</ul>
									)}
									{(project.link || project.github) && (
										<div className='mt-auto flex flex-wrap gap-x-6 gap-y-2 pt-6'>
											{project.link && (
												<ProjectLink
													href={project.link}
													label='Live site'
													project={project.title}
												/>
											)}
											{project.github && (
												<ProjectLink
													href={project.github}
													label='View on GitHub'
													project={project.title}
												/>
											)}
										</div>
									)}
								</div>
							</Card>
						</li>
					))}
				</ul>
			</div>
		</section>
	);
};

const ProjectLink = ({
	href,
	label,
	project,
}: {
	href: string;
	label: string;
	project: string;
}) => (
	<a
		href={href}
		target='_blank'
		rel='noopener noreferrer'
		className='inline-flex items-center gap-1.5 py-1 font-semibold underline-offset-4 hover:text-emerald-300 hover:underline'
	>
		{label}
		<span className='sr-only'>for {project} (opens in a new tab)</span>
		<ArrowUpRightIcon className='size-4' />
	</a>
);
