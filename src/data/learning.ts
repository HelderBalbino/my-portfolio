// Edit this file to update your courses and labs.
//
// Passed an exam?   Change status: 'in-progress'  ->  status: 'passed'
// Finished a lab?   Change status: 'planned'      ->  status: 'done'

export type CourseStatus = 'in-progress' | 'passed';
export type LabStatus = 'planned' | 'in-progress' | 'done';

export type Course = {
	vendor: string;
	title: string;
	examCode: string;
	topics: string[];
	status: CourseStatus;
};

export type Lab = {
	title: string;
	description: string;
	skills: string[];
	status: LabStatus;
	/** Optional link to a write-up, for example a GitHub repo. */
	link?: string;
};

export const courses: Course[] = [
	{
		vendor: 'CompTIA',
		title: 'Tech+',
		examCode: 'FC0-U71',
		topics: [
			'IT concepts and terminology',
			'Hardware and infrastructure',
			'Security basics',
		],
		status: 'in-progress',
	},
	{
		vendor: 'CompTIA',
		title: 'A+',
		examCode: '220-1201 & 220-1202',
		topics: [
			'Hardware and mobile devices',
			'Operating systems',
			'Software troubleshooting',
		],
		status: 'in-progress',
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
		status: 'in-progress',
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
		status: 'in-progress',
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
		status: 'in-progress',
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
		status: 'in-progress',
	},
];

export const labs: Lab[] = [
	{
		title: 'Helpdesk with Active Directory',
		description:
			'Set up a Windows domain, create users and groups, then handle common requests such as password resets and locked accounts.',
		skills: ['Active Directory', 'User accounts', 'Group Policy'],
		status: 'planned',
	},
	{
		title: 'Ticket workflow in osTicket',
		description:
			'Log, prioritise, escalate and close support tickets, with clear notes and response-time targets.',
		skills: ['Ticketing', 'SLAs', 'Documentation'],
		status: 'planned',
	},
	{
		title: 'Windows 11 install and troubleshooting',
		description:
			'Install Windows 11 from scratch, then break and repair it: drivers, startup problems and slow performance.',
		skills: ['Windows 11', 'Drivers', 'Recovery tools'],
		status: 'planned',
	},
	{
		title: 'Small office network',
		description:
			'Design an office network in Cisco Packet Tracer with separate VLANs and automatic IP addresses.',
		skills: ['Packet Tracer', 'VLANs', 'DHCP'],
		status: 'planned',
	},
	{
		title: 'Reading traffic with Wireshark',
		description:
			'Capture network traffic, follow a DNS lookup and a TCP connection, and see why unencrypted traffic is a risk.',
		skills: ['Wireshark', 'DNS', 'TCP/IP'],
		status: 'planned',
	},
	{
		title: 'Locked-down virtual machine in Azure',
		description:
			'Create a virtual machine in Azure and use network security groups to allow only the traffic it needs.',
		skills: ['Azure', 'Virtual machines', 'Firewall rules'],
		status: 'planned',
	},
];
