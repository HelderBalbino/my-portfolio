const links = [
	{ href: '#learning', label: 'Learning' },
	{ href: '#labs', label: 'Labs' },
	{ href: '#skills', label: 'Skills' },
	{ href: '#projects', label: 'Work' },
	{ href: '#about', label: 'About' },
	{ href: '#contact', label: 'Contact' },
];

export const Header = () => {
	return (
		<header className='fixed top-3 z-20 flex w-full justify-center px-2'>
			<a
				href='#main'
				className='sr-only rounded-full bg-white px-4 py-2 text-sm font-semibold text-gray-950 focus:not-sr-only focus:absolute focus:left-3 focus:top-0 focus:z-10 focus:px-4 focus:py-2'
			>
				Skip to content
			</a>
			<nav
				aria-label='Main'
				className='flex rounded-full border border-white/15 bg-gray-900/80 p-0.5 backdrop-blur md:gap-1'
			>
				{links.map((link) => (
					<a key={link.href} href={link.href} className='nav-item'>
						{link.label}
					</a>
				))}
			</nav>
		</header>
	);
};
