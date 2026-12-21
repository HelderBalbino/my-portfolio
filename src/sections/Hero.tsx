import grainImage from '@/assets/images/grain.jpg';
import memojiImage from '@/assets/images/memoji-computer.png';
import { HeroOrbit } from '@/components/HeroOrbit';
import {
	ArrowDownIcon,
	CloudIcon,
	LockIcon,
	NetworkIcon,
	ShieldIcon,
	SparkleIcon,
	StarIcon,
	TerminalIcon,
} from '@/components/icons';
import Image from 'next/image';
import type { ReactNode } from 'react';

type OrbitItem = {
	size: number;
	rotation: number;
	duration: string;
	spin?: boolean;
	content: ReactNode;
};

const badge =
	'flex size-12 items-center justify-center rounded-2xl border border-emerald-300/30 bg-gray-900 text-emerald-300';
const dot = 'animate-ping-star rounded-full bg-emerald-300/20';

const orbitItems: OrbitItem[] = [
	// Security icons
	{
		size: 640,
		rotation: -14,
		duration: '70s',
		content: (
			<div className={badge}>
				<ShieldIcon className='size-7' />
			</div>
		),
	},
	{
		size: 640,
		rotation: 160,
		duration: '70s',
		content: (
			<div className={badge}>
				<LockIcon className='size-7' />
			</div>
		),
	},
	{
		size: 820,
		rotation: 80,
		duration: '110s',
		content: (
			<div className={badge}>
				<TerminalIcon className='size-7' />
			</div>
		),
	},
	{
		size: 820,
		rotation: -100,
		duration: '110s',
		content: (
			<div className={badge}>
				<NetworkIcon className='size-7' />
			</div>
		),
	},
	{
		size: 960,
		rotation: 20,
		duration: '160s',
		content: (
			<div className={badge}>
				<CloudIcon className='size-7' />
			</div>
		),
	},
	// Background stars
	{
		size: 700,
		rotation: -134,
		duration: '50s',
		spin: true,
		content: <SparkleIcon className='size-11 text-emerald-300/20' />,
	},
	{
		size: 530,
		rotation: 178,
		duration: '46s',
		spin: true,
		content: (
			<SparkleIcon className='size-10 animate-ping-star text-emerald-300/20' />
		),
	},
	{
		size: 590,
		rotation: 98,
		duration: '50s',
		spin: true,
		content: (
			<StarIcon className='size-8 animate-ping-star text-emerald-300' />
		),
	},
	{
		size: 800,
		rotation: -200,
		duration: '60s',
		spin: true,
		content: (
			<StarIcon className='size-14 animate-ping-star text-emerald-300' />
		),
	},
	{
		size: 520,
		rotation: -41,
		duration: '44s',
		content: <div className={`size-2 ${dot}`} />,
	},
	{
		size: 720,
		rotation: 85,
		duration: '56s',
		content: <div className={`size-3 ${dot}`} />,
	},
];

export const HeroSection = () => {
	return (
		<section
			id='home'
			aria-labelledby='hero-title'
			className='relative z-0 overflow-x-clip pb-24 pt-32 md:pb-36 md:pt-44 lg:pb-44 lg:pt-52'
		>
			{/* Decorative background: hidden from screen readers and clicks */}
			<div
				aria-hidden='true'
				className='pointer-events-none absolute inset-0 -z-10 overflow-hidden [mask-image:linear-gradient(to_bottom,transparent,black_10%,black_70%,transparent)]'
			>
				<div
					className='absolute inset-0 -z-30 opacity-5'
					style={{ backgroundImage: `url(${grainImage.src})` }}
				></div>
				<div className='hero-ring size-[620px]'></div>
				<div className='hero-ring size-[820px]'></div>
				<div className='hero-ring size-[1020px]'></div>
				<div className='hero-ring size-[1220px]'></div>
				{orbitItems.map((item, index) => (
					<HeroOrbit
						key={index}
						size={item.size}
						rotation={item.rotation}
						shouldOrbit
						orbitDuration={item.duration}
						shouldSpin={item.spin}
						spinDuration='15s'
					>
						{item.content}
					</HeroOrbit>
				))}
			</div>

			<div className='container'>
				<div className='flex flex-col items-center'>
					<Image
						src={memojiImage}
						className='size-[120px]'
						alt='Cartoon of Helder as an astronaut holding a flag'
						priority
					/>
					<p className='inline-flex items-center gap-3 rounded-lg border-2 border-gray-800 bg-gray-950 px-4 py-1.5 text-sm font-medium'>
						<span
							aria-hidden='true'
							className='relative size-2.5 shrink-0 rounded-full bg-green-500'
						>
							<span className='absolute inset-0 animate-ping-large rounded-full bg-green-500'></span>
						</span>
						Open to service desk &amp; IT support roles
					</p>
				</div>
				<div className='mx-auto max-w-3xl text-center'>
					<p className='mt-8 font-semibold text-emerald-300'>
						Hi, I’m Helder Balbino
					</p>
					<h1
						id='hero-title'
						className='mt-3 font-serif text-3xl tracking-wide md:text-5xl md:leading-tight'
					>
						Aspiring Service Desk Technician
						<span className='sr-only'> and </span>
						<span className='block bg-gradient-to-r from-emerald-300 to-sky-400 bg-clip-text text-transparent'>
							Cyber Security Trainee
						</span>
					</h1>
					<p className='mx-auto mt-5 max-w-lg text-white/70 md:text-lg'>
						I trained as a web developer with TechNative Digital in
						2025. Now I’m on a Cyber Security Traineeship: I’ve
						completed the CompTIA Tech+ course and I’m studying for
						A+.
					</p>
				</div>
				<div className='mt-8 flex flex-col items-center justify-center gap-4 md:flex-row'>
					<a href='#learning' className='btn btn-primary'>
						View my learning path
						<ArrowDownIcon className='size-4' />
					</a>
					<a
						href='https://www.linkedin.com/in/helder-balbino-18184a100/'
						target='_blank'
						rel='noopener noreferrer'
						className='btn btn-outline'
					>
						<span aria-hidden='true'>👋🏽</span>
						Let’s connect
						<span className='sr-only'>
							on LinkedIn (opens in a new tab)
						</span>
					</a>
				</div>
			</div>
		</section>
	);
};
