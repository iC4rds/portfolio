import type { Handle } from '@sveltejs/kit';

export const runtime = 'nodejs';

export const handle: Handle = async ({ event, resolve }) => {
	const session = event.cookies.get('session');
	event.locals.authenticated = session === 'authenticated';
	return resolve(event);
};
