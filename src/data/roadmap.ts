// The stages of the traineeship. The courses inside step 1 and the
// "You are here" marker come from src/data/learning.ts.

export type RoadmapStage = {
	label: string;
	title: string;
	description: string;
	showCourses?: boolean;
};

export const roadmap: RoadmapStage[] = [
	{
		label: 'Step 1',
		title: 'Online courses',
		description: 'Six courses, from IT basics to cloud.',
		showCourses: true,
	},
	{
		label: 'Checkpoint',
		title: 'Internal exam',
		description: 'A short exam before moving on.',
	},
	{
		label: 'Step 2',
		title: 'Live-Lab',
		description: 'About 30 hours on real equipment.',
	},
	{
		label: 'Step 3',
		title: 'Official A+ exams',
		description: 'CompTIA A+, taken with Pearson VUE.',
	},
	{
		label: 'First role',
		title: 'IT support',
		description: 'IT Technician or service desk.',
	},
	{
		label: 'Step 4',
		title: 'Cyber track',
		description: 'Linux+, PenTest+ and CySA+.',
	},
	{
		label: 'Goal',
		title: 'Cyber Security Analyst',
		description: 'Helping to defend systems and people.',
	},
];
