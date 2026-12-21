import memojiAvatar1 from '@/assets/images/memoji-avatar-1.png';
import memojiAvatar2 from '@/assets/images/memoji-avatar-2.png';
import memojiAvatar3 from '@/assets/images/memoji-avatar-3.png';
import memojiAvatar4 from '@/assets/images/memoji-avatar-4.png';
import { Card } from '@/components/card';
import { SectionHeader } from '@/components/SectionHeader';
import Image from 'next/image';

const testimonials = [
	{
		name: 'Natalie Porter',
		position: 'Director of Employee Experience at NTT DATA.',
		text: 'Over the past year, I’ve had the opportunity to watch Helder commit himself fully to learning and growing his skills set. His dedication has been nothing short of impressive. Balancing a full-time job while attending a demanding boot camp is no small feat. What stands out even more is that his drive didn’t stop when the boot camp ended. Helder has continued to study and develop his abilities on his own, showing a level of persistence and self-motivation that’s truly admirable. It’s been inspiring to witness his journey and progress. I’m confident he will be a valuable asset to any team I’m excited to see where Helder takes his skills next. With his focus and determination, I have no doubt he’ll make a valuable impact wherever he goes.',
		avatar: memojiAvatar1,
	},
	{
		name: 'Kamila Wilczynska',
		position: 'Web Developer at GB News.',
		text: 'I had the pleasure of working with Helder during the Tech Native Digital Web Development Bootcamp. He is easy-going, communicative, and a great team player. Working with him was always smooth and productive, brings a positive attitude and collaborates well with others. I’m confident he will be a valuable asset to any team.',
		avatar: memojiAvatar2,
	},
	{
		name: 'Pete Goodman',
		position: '',
		text: 'Helder has been a pleasure to work with. He recently completed an intensive 16-week software development bootcamp, during which he consistently demonstrated his development skills, particularly in HTML, CSS, JavaScript, and React. He worked on several excellent projects during the course and was a consistently positive presence in the cohort. He’s personable, collaborative, and easy to get on with.',
		avatar: memojiAvatar3,
	},
	{
		name: 'Elyas Faiq',
		position: 'Software Engineering at Certn.',
		text: 'I had the pleasure of working with Helder during the TechNative Digital bootcamp, and I’m grateful for the experience. His positivity is infectious, his curiosity for learning is inspiring, and he fits seamlessly into any team. Beyond that, he’s a strong coder with a genuine interest in exploring different solutions to problems.',
		avatar: memojiAvatar4,
	},
];

export const TestimonialsSection = () => {
	return (
		<section
			aria-labelledby='testimonials-title'
			className='py-16 lg:py-24'
		>
			<div className='container'>
				<SectionHeader
					id='testimonials-title'
					eyebrow='Testimonials'
					title='What people say about me'
					description='From people I’ve worked and studied with.'
				/>
				<div className='mt-12 gap-6 md:mt-16 md:columns-2'>
					{testimonials.map((testimonial) => (
						<Card
							key={testimonial.name}
							className='mb-6 break-inside-avoid md:p-8'
						>
							<figure>
								<blockquote className='text-white/80'>
									<p>{testimonial.text}</p>
								</blockquote>
								<figcaption className='mt-6 flex items-center gap-4'>
									<Image
										className='size-12 rounded-full bg-gray-100'
										src={testimonial.avatar}
										alt=''
									/>
									<div>
										<div className='font-semibold'>
											{testimonial.name}
										</div>
										{testimonial.position && (
											<div className='text-sm text-white/70'>
												{testimonial.position}
											</div>
										)}
									</div>
								</figcaption>
							</figure>
						</Card>
					))}
				</div>
			</div>
		</section>
	);
};
