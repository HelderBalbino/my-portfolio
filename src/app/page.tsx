import { AboutSection } from '@/sections/About';
import { ContactSection } from '@/sections/Contact';
import { ExplainItSimplySection } from '@/sections/ExplainItSimply';
import { Footer } from '@/sections/Footer';
import { Header } from '@/sections/Header';
import { HeroSection } from '@/sections/Hero';
import { LabsSection } from '@/sections/Labs';
import { LearningPathSection } from '@/sections/LearningPath';
import { ProjectsSection } from '@/sections/Projects';
import { RoadmapSection } from '@/sections/Roadmap';
import { SecurityCaseStudySection } from '@/sections/SecurityCaseStudy';
import { SkillsSection } from '@/sections/Skills';
import { TapeSection } from '@/sections/Tape';
import { TestimonialsSection } from '@/sections/Testimonials';

export default function Home() {
	return (
		<>
			<Header />
			<main id='main' tabIndex={-1} className='outline-none'>
				<HeroSection />
				<RoadmapSection />
				<LearningPathSection />
				<LabsSection />
				<SkillsSection />
				<ExplainItSimplySection />
				<TapeSection />
				<SecurityCaseStudySection />
				<ProjectsSection />
				<TestimonialsSection />
				<AboutSection />
				<ContactSection />
			</main>
			<Footer />
		</>
	);
}
