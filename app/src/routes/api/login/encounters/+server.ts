import { json } from '@sveltejs/kit';
import db from '$database/db';
import { encounter as encountersTable } from '$database/schema/encounters';

export async function POST({ request }) {
	const { name } = await request.json();

	// validate the name
	if (!name) {
		return json({ error: 'Name is required' }, { status: 400 });
	}

	// create the encounter
	const encounter = await db.insert(encountersTable).values({ name });

	return json({ encounter });
}
