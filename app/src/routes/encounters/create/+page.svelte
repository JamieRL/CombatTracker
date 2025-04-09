<script lang="ts">
	import { createEncounter } from '$lib/api/encounters';
	import TextInput from '$components/TextInput.svelte';
	let encounterName = '';

	async function handleCreateEncounter() {
		if (!encounterName.length) {
			return;
		}

		const encounter = await createEncounter(encounterName);
	}
</script>

<div class="flex flex-col items-center justify-between p-10">
	<h1 class="mb-5 text-2xl font-bold">Create Encounter</h1>

	<TextInput
		placeholder="Encounter Name"
		bind:value={encounterName}
	/>

	<button
		class="mb-10 rounded-sm bg-red-500 p-2 text-white"
		on:click={handleCreateEncounter}
	>
		Create Encounter
	</button>
</div>
