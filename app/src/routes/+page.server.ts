import { redirect } from '@sveltejs/kit';

export function load() {
	// redirect to encounters page
	redirect(302, '/encounters');
}
