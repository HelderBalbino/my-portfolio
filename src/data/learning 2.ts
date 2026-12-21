// Edit this file to update your courses and labs.
//
// Each course sits on one step of this ladder. Move it up as you go:
//   'planned'      not started yet
//   'studying'     working through the course
//   'completed'    finished the course, exam not passed yet
//   'exam-booked'  official exam has a date
//   'certified'    official exam passed (add your Credly link as verifyUrl)
//
// Finishing a course is not the same as passing the exam, so only use
// 'certified' once you have. Recruiters may check.
//
// Finished some labs? Change that lab group's status to 'completed'.

export const courseStages = [
	'planned',
	'studying',
	'completed',
	'exam-booked',
	'certified',
] as const;

export type CourseStatus = (typeof courseStages)[number];

export type Course = {
	vendor: string;
	title: string;
	examCode: string;
	topics: string[];
	status: CourseStatus;
	/** Optional, shown while studying. For example 'Module 4 of 7'. */
	progress?: string;
	/** Optional: what you can do now, in plain words. */
	canDo?: string[];
	/** Optional Credly link. Only shown once status is 'certified'. */
	verifyUrl?: string;
	/** Who runs the course, and what it includes. */
	provider?: string;
	courseContent?: string;
};

export type LabGroup = {
	title: string;
	status: 'in-progress' | 'completed';
	labs: string[];
};

export const courses: Course[] = [
	{
		vendor: 'CompTIA',
		title: 'Tech+',
		examCode: 'FC0-U71',
		topics: [
			'IT concepts and troubleshooting',
			'Infrastructure and networking',
			'Security, data and software basics',
		],
		status: 'completed',
		provider: 'IT CareerSwitch',
		courseContent: '10 modules, 51 lessons',
		canDo: [
			'Explain core IT, networking and security ideas',
			'Work through a problem with a structured troubleshooting method',
			'Browse the web and handle data securely',
		],
	},
	{
		vendor: 'CompTIA',
		title: 'A+',
		examCode: '220-1201 & 220-1202',
		topics: [
			'Hardware, mobile devices and networking',
			'Windows, macOS and Linux',
			'Security and operational procedures',
		],
		status: 'studying',
		provider: 'IT CareerSwitch',
		courseContent: '7 modules, 96 lessons, 15 labs',
	},
	{
		vendor: 'CompTIA',
		title: 'Network+',
		examCode: 'N10-009',
		topics: [
			'IP addressing and protocols',
			'Switching, routing and wireless',
			'Network troubleshooting',
		],
		status: 'planned',
	},
	{
		vendor: 'CompTIA',
		title: 'Security+',
		examCode: 'SY0-701',
		topics: [
			'Threats and vulnerabilities',
			'Security architecture',
			'Security operations',
		],
		status: 'planned',
	},
	{
		vendor: 'Cisco',
		title: 'CCNA',
		examCode: '200-301 v1.1',
		topics: [
			'VLANs and network access',
			'IP connectivity and routing',
			'Security fundamentals',
		],
		status: 'planned',
	},
	{
		vendor: 'Microsoft',
		title: 'Azure Fundamentals',
		examCode: 'AZ-900',
		topics: [
			'Cloud concepts',
			'Azure architecture and services',
			'Management and governance',
		],
		status: 'planned',
	},
];

// The 15 hands-on labs in the A+ course.
export const courseLabs: LabGroup[] = [
	{
		title: 'Networking',
		status: 'in-progress',
		labs: [
			'Working with DNS and DHCP',
			'Configuring networking in Windows',
			'Working with networking commands',
		],
	},
	{
		title: 'Windows administration',
		status: 'in-progress',
		labs: [
			'Working with storage partitions',
			'Windows Task Manager',
			'MMC snap-ins',
			'Microsoft Command Prompt',
			'Windows power options',
			'File Explorer',
		],
	},
	{
		title: 'macOS, virtualisation and cloud',
		status: 'in-progress',
		labs: [
			'macOS features and tools',
			'Working with virtual machines',
			'Working with the cloud',
		],
	},
	{
		title: 'Security',
		status: 'in-progress',
		labs: [
			'Windows Firewall and antivirus',
			'NTFS and share permissions',
			'Security vulnerabilities',
		],
	},
];

export const nextLabs: string[] = [
	'Active Directory helpdesk',
	'osTicket ticket workflow',
	'Packet Tracer office network',
	'Wireshark traffic analysis',
	'Azure virtual machine security',
];
