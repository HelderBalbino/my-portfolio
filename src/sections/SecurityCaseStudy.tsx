import { Card } from '@/components/card';
import { ArrowUpRightIcon } from '@/components/icons';
import { SectionHeader } from '@/components/SectionHeader';

const steps = [
	{
		title: 'Patch management',
		text: 'I audited the packages behind this site and found 30 known vulnerabilities, 2 of them critical. I upgraded Next.js from 14 to 16 and updated the rest, which brought that to 0.',
	},
	{
		title: 'Content Security Policy',
		text: 'I set up a policy that works like a one-time wristband. Each visit gets a new code, and the browser turns away any script that isn’t wearing it. I tested it by injecting a script into the page, and it was blocked.',
	},
	{
		title: 'Secrets check',
		text: 'Passwords and keys can stay in old versions of code long after they’re deleted. I searched the site’s full git history for them and found none.',
	},
	{
		title: 'Staying secure',
		text: 'I configured Dependabot to check for package updates every week, and added a security.txt file that tells researchers how to report a problem.',
	},
];

const headers = [
	{
		name: 'Strict-Transport-Security',
		purpose: 'Always use an encrypted connection',
	},
	{
		name: 'X-Content-Type-Options',
		purpose: 'Don’t guess file types',
	},
	{
		name: 'Referrer-Policy',
		purpose: 'Don’t share full page addresses with other sites',
	},
	{
		name: 'Permissions-Policy',
		purpose: 'No access to camera, microphone or location',
	},
	{
		name: 'Cross-Origin-Opener-Policy',
		purpose: 'Keep other sites’ windows separate',
	},
];

export const SecurityCaseStudySection = () => {
	return (
		<section
			id='security'
			aria-labelledby='security-title'
			className='py-16 lg:py-24'
		>
			<div className='container'>
				<SectionHeader
					id='security-title'
					eyebrow='Case study'
					title='How I secured this site'
					description='I used my own portfolio to put security ideas into practice. Here’s what I did and why.'
				/>
				<ul className='mt-12 grid gap-6 md:mt-16 md:grid-cols-2'>
					{steps.map((step) => (
						<li key={step.title}>
							<Card className='h-full md:p-8'>
								<h3 className='font-serif text-xl md:text-2xl'>
									{step.title}
								</h3>
								<p className='mt-3 text-white/70'>
									{step.text}
								</p>
							</Card>
						</li>
					))}
				</ul>
				<Card className='mt-6 md:p-8'>
					<h3 className='font-serif text-xl md:text-2xl'>
						Security headers
					</h3>
					<p className='mt-3 text-white/70'>
						I configured the site to send these instructions to
						every visitor’s browser.
					</p>
					<dl className='mt-5 divide-y divide-white/10 border-y border-white/10'>
						{headers.map((header) => (
							<div
								key={header.name}
								className='py-3 md:grid md:grid-cols-2 md:gap-6'
							>
								<dt className='break-words font-mono text-sm text-emerald-300'>
									{header.name}
								</dt>
								<dd className='mt-1 text-sm text-white/80 md:mt-0'>
									{header.purpose}
								</dd>
							</div>
						))}
					</dl>
					<a
						href='https://securityheaders.com/?q=helderbalbino.com&followRedirects=on'
						target='_blank'
						rel='noopener noreferrer'
						className='btn btn-outline mt-6'
					>
						Check it yourself
						<span className='sr-only'>
							on securityheaders.com (opens in a new tab)
						</span>
						<ArrowUpRightIcon className='size-4' />
					</a>
				</Card>
			</div>
		</section>
	);
};
