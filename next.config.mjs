// Sent with every response. The Content Security Policy is set in src/proxy.ts
// because it needs a fresh one-time code per request.
const securityHeaders = [
	// Always use HTTPS, for two years
	{
		key: 'Strict-Transport-Security',
		value: 'max-age=63072000',
	},
	// Don't let the browser guess file types
	{ key: 'X-Content-Type-Options', value: 'nosniff' },
	// Share only the site address, not the full page URL, with other sites
	{ key: 'Referrer-Policy', value: 'strict-origin-when-cross-origin' },
	// This site never needs these device features
	{
		key: 'Permissions-Policy',
		value: 'camera=(), microphone=(), geolocation=()',
	},
	// Keep other sites' windows separate from this one
	{ key: 'Cross-Origin-Opener-Policy', value: 'same-origin' },
];

/** @type {import('next').NextConfig} */
const nextConfig = {
	// Don't advertise which framework the site runs on
	poweredByHeader: false,
	// Stop Next 16 adding an extra AGENTS.md file to the repo
	agentRules: false,
	experimental: { agentUpgrade: false },
	async headers() {
		return [{ source: '/:path*', headers: securityHeaders }];
	},
};

export default nextConfig;
