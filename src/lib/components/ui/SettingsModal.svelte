<script lang="ts">
	import { fly } from 'svelte/transition';
	import { Dialog, DialogContent, DialogHeader, DialogTitle } from './dialog';
	import { Avatar } from './avatar';
	import { Input } from './input';
	import { Label } from './label';
	import { Switch } from './switch';
	import { Separator } from './separator';
	import { Bell, Lock, Palette, Moon, Smartphone, LogOut } from 'lucide-svelte';
	import { Button } from './button';

	export let open: boolean = false;
	export let onOpenChange: (open: boolean) => void;
</script>

<Dialog {open} {onOpenChange}>
	<DialogContent
		class="max-h-[80vh] max-w-2xl overflow-y-auto border-[#2D2D2F] bg-[#1B1B1D] text-white"
	>
		<DialogHeader>
			<DialogTitle class="text-white">Settings</DialogTitle>
		</DialogHeader>

		<div class="space-y-6 py-4">
			<div class="space-y-4" in:fly={{ y: 20, duration: 300, delay: 100 }}>
				<h3 class="text-sm text-gray-400">Profile</h3>
				<div class="flex items-center gap-4">
					<Avatar
						class="h-20 w-20"
						src="https://api.dicebear.com/7.x/avataaars/svg?seed=You"
						alt="You"
						fallback="Y"
					/>
					<div class="flex-1 space-y-2">
						<div>
							<Label for="name" class="text-gray-400">Name</Label>
							<Input id="name" value="Your Name" class="mt-1 border-none bg-[#2D2D2F] text-white" />
						</div>
						<div>
							<Label for="about" class="text-gray-400">About</Label>
							<Input
								id="about"
								value="Hey there! I'm using Signal."
								class="mt-1 border-none bg-[#2D2D2F] text-white"
							/>
						</div>
					</div>
				</div>
			</div>

			<Separator class="bg-[#2D2D2F]" />

			<div class="space-y-4" in:fly={{ y: 20, duration: 300, delay: 200 }}>
				<h3 class="text-sm text-gray-400">Notifications</h3>
				<div class="space-y-3">
					<div class="flex items-center justify-between">
						<div class="flex items-center gap-3">
							<Bell class="h-5 w-5 text-gray-400" />
							<div>
								<div class="text-white">Message notifications</div>
								<div class="text-xs text-gray-500">Show notifications for new messages</div>
							</div>
						</div>
						<Switch checked />
					</div>
					<div class="flex items-center justify-between">
						<div class="flex items-center gap-3">
							<Smartphone class="h-5 w-5 text-gray-400" />
							<div>
								<div class="text-white">Preview in notifications</div>
								<div class="text-xs text-gray-500">Show message preview</div>
							</div>
						</div>
						<Switch checked />
					</div>
				</div>
			</div>

			<Separator class="bg-[#2D2D2F]" />

			<div class="space-y-4" in:fly={{ y: 20, duration: 300, delay: 300 }}>
				<h3 class="text-sm text-gray-400">Privacy & Security</h3>
				<div class="space-y-3">
					<div class="flex items-center justify-between">
						<div class="flex items-center gap-3">
							<Lock class="h-5 w-5 text-gray-400" />
							<div>
								<div class="text-white">Read receipts</div>
								<div class="text-xs text-gray-500">Let others know when you've read messages</div>
							</div>
						</div>
						<Switch checked />
					</div>
					<div class="flex items-center justify-between">
						<div class="flex items-center gap-3">
							<Lock class="h-5 w-5 text-gray-400" />
							<div>
								<div class="text-white">Typing indicators</div>
								<div class="text-xs text-gray-500">Show when you're typing</div>
							</div>
						</div>
						<Switch checked />
					</div>
				</div>
			</div>

			<Separator class="bg-[#2D2D2F]" />

			<div class="space-y-4" in:fly={{ y: 20, duration: 300, delay: 400 }}>
				<h3 class="text-sm text-gray-400">Appearance</h3>
				<div class="space-y-3">
					<div class="flex items-center justify-between">
						<div class="flex items-center gap-3">
							<Moon class="h-5 w-5 text-gray-400" />
							<div>
								<div class="text-white">Dark mode</div>
								<div class="text-xs text-gray-500">Always enabled for privacy</div>
							</div>
						</div>
						<Switch checked disabled />
					</div>
					<div class="flex items-center justify-between">
						<div class="flex items-center gap-3">
							<Palette class="h-5 w-5 text-gray-400" />
							<div>
								<div class="text-white">Chat wallpaper</div>
								<div class="text-xs text-gray-500">Solid dark background</div>
							</div>
						</div>
					</div>
				</div>
			</div>

			<Separator class="bg-[#2D2D2F]" />

			<div in:fly={{ y: 20, duration: 300, delay: 500 }}>
				<Button
					variant="ghost"
					class="w-full justify-start gap-3 text-red-500 hover:bg-[#2D2D2F] hover:text-red-400"
				>
					<LogOut class="h-5 w-5" />
					<span>Sign out</span>
				</Button>
			</div>
		</div>
	</DialogContent>
</Dialog>
