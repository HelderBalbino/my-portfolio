import { NextResponse, type NextRequest } from 'next/server';

// Content Security Policy: a guest list for the page. The browser only runs
// scripts that carry this request's one-time code (the nonce), so a script
// injected by an attacker is refused at the door.
export function proxy(request: NextRequest) {
	const nonce = Buffer.from(crypto.randomUUID()).toString('base64');
	const isDev = process.env.NODE_ENV === 'development';

	const csp = [
		"default-src 'self'",
		// React needs eval in development only, for better error messages
		`script-src 'self' 'nonce-${nonce}' 'strict-dynamic'${isDev ? " 'unsafe-eval'" : ''}`,
		// Inline styles are used by the hero orbit and the draggable hobbies
		"style-src 'self' 'unsafe-inline'",
		"img-src 'self' data: blob:",
		"font-src 'self'",
		// Live reload uses a WebSocket in development
		`connect-src 'self'${isDev ? ' ws:' : ''}`,
		"object-src 'none'",
		"base-uri 'self'",
		"form-action 'self'",
		"frame-ancestors 'none'",
		...(isDev ? [] : ['upgrade-insecure-requests']),
	].join('; ');

	// Next.js reads the nonce from the request header and adds it to its scripts
	const requestHeaders = new Headers(request.headers);
	requestHeaders.set('x-nonce', nonce);
	requestHeaders.set('Content-Security-Policy', csp);

	const response = NextResponse.next({
		request: { headers: requestHeaders },
	});
	response.headers.set('Content-Security-Policy', csp);
	return response;
}

export const config = {
	matcher: [
		{
			source: '/((?!_next/static|_next/image|favicon.ico).*)',
			missing: [
				{ type: 'header', key: 'next-router-prefetch' },
				{ type: 'header', key: 'purpose', value: 'prefetch' },
			],
		},
	],
};
