<script lang="ts">
	import type { PageData } from './$types';
	import encounterApi from '$lib/api/encounter';
	import TextInput from '$components/TextInput.svelte';
	import Button from '$components/Button.svelte';
	export let data: PageData;

	let encounterName = '';

	async function handleCreateEncounter() {
		if (!encounterName.length) {
			return;
		}

		const encounter = await encounterApi.create(encounterName);

		// append new encounter to the list
		data.encounters.push(encounter);
	}
</script>

<div class="flex flex-col items-center justify-between p-10">
	<h1 class="mb-5 text-2xl font-bold">Encounters</h1>

	<Button
		text="New Encounter"
		on:click={handleCreateEncounter}
	/>

	<TextInput
		placeholder="Encounter Name"
		bind:value={encounterName}
	/>

	<ul class="flex flex-col gap-2">
		{#each data.encounters as encounter}
			<li class="flex justify-between">
				<span>{encounter.name}</span>
				<span>{encounter.created_at}</span>
				<span>{encounter.updated_at}</span>
			</li>
		{/each}
	</ul>
</div>
