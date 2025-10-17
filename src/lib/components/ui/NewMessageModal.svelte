<script lang="ts">
	import { createEventDispatcher } from 'svelte';
	import { fly, scale } from 'svelte/transition';
	import * as Dialog from './dialog';
	import * as Avatar from './avatar';
	import * as Input from './input';
	import * as Button from './button';
	import * as Label from './label';
	import * as ScrollArea from './scroll-area';
	import { Search, Check } from 'lucide-svelte';

	interface Contact {
		id: string;
		name: string;
		avatar: string;
	}

	export let open = false;

	const dispatch = createEventDispatcher<{
		openChange: boolean;
		createGroup: { groupName: string; members: Contact[] };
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
	let groupName = '';
	let selectedMembers: Contact[] = [];

	$: filteredContacts = CONTACTS.filter((contact) =>
		contact.name.toLowerCase().includes(searchQuery.toLowerCase())
	);

	function toggleMember(contact: Contact) {
		const memberIndex = selectedMembers.findIndex((m) => m.id === contact.id);
		if (memberIndex >= 0) {
			selectedMembers = selectedMembers.filter((m) => m.id !== contact.id);
		} else {
			selectedMembers = [...selectedMembers, contact];
		}
	}

	function handleCreate() {
		if (groupName.trim() && selectedMembers.length > 0) {
			dispatch('createGroup', { groupName, members: selectedMembers });
			groupName = '';
			selectedMembers = [];
			searchQuery = '';
			open = false;
		}
	}

	$: isSelected = (contact: Contact) => selectedMembers.some((m) => m.id === contact.id);
	$: canCreate = groupName.trim() && selectedMembers.length > 0;
</script>

<Dialog.Root bind:open>
	<Dialog.Content class="max-w-md border-[#2D2D2F] bg-[#1B1B1D] text-white">
		<Dialog.Header>
			<Dialog.Title class="text-white">New Group</Dialog.Title>
		</Dialog.Header>

		<div class="space-y-4">
			<div>
				<Label.Root for="groupName" class="text-gray-400">Group Name</Label.Root>
				<Input.Root
					id="groupName"
					bind:value={groupName}
					placeholder="Enter group name..."
					class="mt-1 border-none bg-[#2D2D2F] text-white placeholder:text-gray-500 focus-visible:ring-[#2C6BED]"
				/>
			</div>

			{#if selectedMembers.length > 0}
				<div>
					<Label.Root class="text-gray-400">Selected Members ({selectedMembers.length})</Label.Root>
					<div class="mt-2 flex flex-wrap gap-2">
						{#each selectedMembers as member (member.id)}
							<div
								in:scale={{ start: 0 }}
								class="rounded-full bg-[#2C6BED] px-3 py-1 text-xs text-white"
							>
								{member.name}
							</div>
						{/each}
					</div>
				</div>
			{/if}

			<div>
				<Label.Root class="text-gray-400">Add Members</Label.Root>
				<div class="relative mt-1">
					<Search
						class="absolute top-1/2 left-3 h-4 w-4 -translate-y-1/2 transform text-gray-500"
					/>
					<Input.Root
						bind:value={searchQuery}
						placeholder="Search contacts..."
						class="border-none bg-[#2D2D2F] pl-10 text-white placeholder:text-gray-500 focus-visible:ring-[#2C6BED]"
					/>
				</div>
			</div>

			<ScrollArea.Root class="h-[250px]">
				<div class="space-y-1">
					{#each filteredContacts as contact, index}
						<button
							in:fly={{ x: -20, delay: index * 50 }}
							on:click={() => toggleMember(contact)}
							class="flex w-full items-center gap-3 rounded-lg p-3 transition-colors hover:scale-[1.02] active:scale-[0.98] {isSelected(
								contact
							)
								? 'bg-[#2C6BED]'
								: 'hover:bg-[#2D2D2F]'}"
						>
							<Avatar.Root
								class="h-10 w-10"
								src={contact.avatar}
								alt={contact.name}
								fallback={contact.name.charAt(0)}
							/>
							<span class="flex-1 text-left text-white">{contact.name}</span>
							{#if isSelected(contact)}
								<Check class="h-5 w-5 text-white" />
							{/if}
						</button>
					{/each}
				</div>
			</ScrollArea.Root>

			<Button.Root
				onclick={handleCreate}
				disabled={!canCreate}
				class="w-full bg-[#2C6BED] text-white hover:bg-[#2558C7] disabled:cursor-not-allowed disabled:opacity-50"
			>
				Create Group
			</Button.Root>
		</div>
	</Dialog.Content>
</Dialog.Root>
