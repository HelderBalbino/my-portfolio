// "Explain it simply" cards. To add one, copy a block and change the text.

export type Explanation = {
	term: string;
	analogy: string;
	/** Shown when the card is opened. */
	howItWorks: string;
};

export const explanations: Explanation[] = [
	{
		term: 'DNS',
		analogy:
			'The internet’s phone book. You look up a name to get the number.',
		howItWorks:
			'When you type a website name, your device asks a DNS server for its IP address, then uses that address to connect.',
	},
	{
		term: 'DHCP',
		analogy:
			'A hotel front desk, handing each guest a room number when they arrive.',
		howItWorks:
			'When a device joins a network, a DHCP server lends it an IP address and tells it which gateway and DNS server to use.',
	},
	{
		term: 'NTFS and share permissions',
		analogy:
			'Share permissions are the key to the building. NTFS permissions are the key to each office. You need both.',
		howItWorks:
			'When you open a shared folder over the network, Windows checks both sets of permissions, and the stricter one wins.',
	},
	{
		term: 'Firewall',
		analogy:
			'A bouncer, checking every guest against the rules at the door.',
		howItWorks:
			'A firewall compares network traffic with a list of rules, then allows it or blocks it.',
	},
	{
		term: 'Phishing',
		analogy: 'A fake delivery driver, asking you to “just sign here”.',
		howItWorks:
			'An attacker pretends to be someone you trust, so that you click a link, open a file or share a password. If in doubt, check using contact details you already have.',
	},
	{
		term: 'Least privilege',
		analogy: 'A cleaner gets keys to the corridors, not the safe.',
		howItWorks:
			'People and programs get only the access they need for their job, so a mistake or a stolen account does less damage.',
	},
];
