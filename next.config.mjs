/** @type {import('next').NextConfig} */
const nextConfig = {
	// Stop Next 16 adding an extra AGENTS.md file to the repo
	agentRules: false,
	experimental: { agentUpgrade: false },
};

export default nextConfig;
