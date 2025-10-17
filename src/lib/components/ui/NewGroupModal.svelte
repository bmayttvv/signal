<script lang="ts">
	import { createEventDispatcher } from 'svelte';
	import { fly } from 'svelte/transition';
	import * as Dialog from './dialog';
	import * as Avatar from './avatar';
	import * as Input from './input';
	import * as ScrollArea from './scroll-area';
	import { Search } from 'lucide-svelte';

	interface Contact {
		id: string;
		name: string;
		avatar: string;
	}

	export let open = false;

	const dispatch = createEventDispatcher<{
		openChange: boolean;
		selectContact: Contact;
	}>();

	const CONTACTS: Contact[] = [
		{
			id: 'c1',
			name: 'Alice Johnson',
			avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Alice'
		},
		{ id: 'c2', name: 'Bob Smith', avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Bob' },
		{
			id: 'c3',
			name: 'Carol Williams',
			avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Carol'
		},
		{
			id: 'c4',
			name: 'David Brown',
			avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=David'
		},
		{
			id: 'c5',
			name: 'Emma Davis',
			avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Emma'
		},
		{
			id: 'c6',
			name: 'Frank Miller',
			avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Frank'
		},
		{ id: 'c7', name: 'Grace Lee', avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Grace' }
	];

	let searchQuery = '';

	$: filteredContacts = CONTACTS.filter((contact) =>
		contact.name.toLowerCase().includes(searchQuery.toLowerCase())
	);

	function handleSelectContact(contact: Contact) {
		dispatch('selectContact', contact);
		open = false;
	}
</script>

<Dialog.Root bind:open>
	<Dialog.Content class="max-w-md border-[#2D2D2F] bg-[#1B1B1D] text-white">
		<Dialog.Header>
			<Dialog.Title class="text-white">Start New Conversation</Dialog.Title>
		</Dialog.Header>

		<div class="space-y-4">
			<div class="relative">
				<Search class="absolute top-1/2 left-3 h-4 w-4 -translate-y-1/2 transform text-gray-500" />
				<Input.Root
					bind:value={searchQuery}
					placeholder="Search contacts..."
					class="border-none bg-[#2D2D2F] pl-10 text-white placeholder:text-gray-500 focus-visible:ring-[#2C6BED]"
				/>
			</div>

			<ScrollArea.Root class="h-[400px]">
				<div class="space-y-1">
					{#each filteredContacts as contact, index}
						<button
							in:fly={{ x: -20, delay: index * 50 }}
							on:click={() => handleSelectContact(contact)}
							class="flex w-full items-center gap-3 rounded-lg p-3 transition-colors hover:scale-[1.02] hover:bg-[#2D2D2F] active:scale-[0.98]"
						>
							<Avatar.Root
								class="h-12 w-12"
								src={contact.avatar}
								alt={contact.name}
								fallback={contact.name.charAt(0)}
							/>
							<span class="text-white">{contact.name}</span>
						</button>
					{/each}
				</div>
			</ScrollArea.Root>
		</div>
	</Dialog.Content>
</Dialog.Root>
