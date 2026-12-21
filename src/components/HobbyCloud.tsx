'use client';
import { MotionConfig, motion } from 'framer-motion';
import { useRef } from 'react';

const hobbies = [
	{ title: 'Reading', emoji: '📚' },
	{ title: 'Hiking', emoji: '🥾' },
	{ title: 'Swimming', emoji: '🏊🏼‍♂️' },
	{ title: 'Cycling', emoji: '🚴‍♂️' },
	{ title: 'Gardening', emoji: '🌱' },
	{ title: 'Podcasts', emoji: '🎙️' },
	{ title: 'Music', emoji: '🎵' },
	{ title: 'Sports', emoji: '⚽' },
	{ title: 'Mixology', emoji: '🍸' },
	{ title: 'Photography', emoji: '📷' },
	{ title: 'Eating', emoji: '🍔' },
	{ title: 'Movies', emoji: '🍿' },
	{ title: 'Traveling', emoji: '✈️' },
	{ title: 'Technology', emoji: '💻' },
	{ title: 'Writing', emoji: '✍️' },
	{ title: 'Art', emoji: '🎨' },
];

export const HobbyCloud = () => {
	const constraintRef = useRef<HTMLUListElement>(null);
	return (
		<MotionConfig reducedMotion='user'>
			<ul
				ref={constraintRef}
				className='mt-6 flex flex-wrap gap-3 hover:cursor-grab active:cursor-grabbing'
			>
				{hobbies.map((hobby) => (
					<motion.li
						key={hobby.title}
						className='inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-emerald-300 to-sky-400 px-3 py-1'
						drag
						dragConstraints={constraintRef}
						dragElastic={0.2}
						whileHover={{ scale: 1.1 }}
					>
						<span className='font-medium text-gray-950'>
							{hobby.title}
						</span>
						<span aria-hidden='true'>{hobby.emoji}</span>
					</motion.li>
				))}
			</ul>
		</MotionConfig>
	);
};
