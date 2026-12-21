// Edit this file to update your courses and labs.
//
// Started a course?   Change status: 'up-next'      ->  status: 'in-progress'
// Finished a course?  Change status: 'in-progress'  ->  status: 'completed'
// Finished some labs? Change that lab group's status the same way.
// Passed the exam?    Change certified: false       ->  certified: true
//
// These are separate on purpose: finishing a course is not the same as
// passing the exam, and recruiters may check.

export type CourseStatus = 'up-next' | 'in-progress' | 'completed';

export type Course = {
	vendor: string;
	title: string;
	examCode: string;
	topics: string[];
	status: CourseStatus;
	/** Only true once the official exam has been passed. */
	certified: boolean;
	/** Who ran the course, and what it included. */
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
		certified: false,
		provider: 'IT CareerSwitch',
		courseContent: '10 modules, 51 lessons',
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
		status: 'in-progress',
		certified: false,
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
		status: 'up-next',
		certified: false,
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
		status: 'up-next',
		certified: false,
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
		status: 'up-next',
		certified: false,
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
		status: 'up-next',
		certified: false,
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
