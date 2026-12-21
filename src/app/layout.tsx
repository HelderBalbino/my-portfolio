import type { Metadata } from 'next';
import { Inter, Calistoga } from 'next/font/google';
import { connection } from 'next/server';
import './globals.css';
import { twMerge } from 'tailwind-merge';

// We can use the `twMerge` function to merge Tailwind classes together
const inter = Inter({ subsets: ['latin'], variable: '--font-sans' });
const calistoga = Calistoga({
	subsets: ['latin'],
	variable: '--font-serif',
	weight: ['400'],
});

const title = 'Helder Balbino | Aspiring Service Desk Technician';
const description =
	'Helder Balbino is a Cyber Security Trainee studying CompTIA, Cisco and Microsoft certifications, and is open to service desk and IT support roles.';

export const metadata: Metadata = {
	metadataBase: new URL('https://www.helderbalbino.com'),
	title,
	description,
	alternates: { canonical: '/' },
	openGraph: {
		title,
		description,
		url: '/',
		siteName: 'Helder Balbino',
		locale: 'en_GB',
		type: 'website',
	},
	twitter: { card: 'summary', title, description },
};

export default async function RootLayout({
	children,
}: Readonly<{
	children: React.ReactNode;
}>) {
	// Render per request, so each page gets its own security nonce (src/proxy.ts)
	await connection();

	return (
		<html lang='en-GB' data-scroll-behavior='smooth'>
			<body
				className={twMerge(
					inter.variable,
					calistoga.variable,
					'bg-gray-900 font-sans text-white antialiased',
				)}
			>
				{children}
			</body>
		</html>
	);
}
