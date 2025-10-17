<script lang="ts">
	import { goto } from '$app/navigation';
	import { Button } from '$lib/components/ui/button';
	import { Input } from '$lib/components/ui/input';
	import { Label } from '$lib/components/ui/label';

	let name = '';
	let phone = '';
	let password = '';
	let confirmPassword = '';
	let showPassword = false;
	let error = '';

	function handleSubmit(e: Event) {
		e.preventDefault();
		error = '';

		if (!name.trim() || !phone.trim() || !password.trim()) {
			error = 'All fields are required';
			return;
		}

		if (password !== confirmPassword) {
			error = 'Passwords do not match';
			return;
		}

		if (password.length < 6) {
			error = 'Password must be at least 6 characters';
			return;
		}

		console.log('Creating account for:', name, phone, password);
		goto('/signin');
	}

	function switchToSignIn() {
		goto('/signin');
	}
</script>

<div class="flex min-h-screen items-center justify-center bg-[#18181A] p-4">
	<div class="w-full max-w-md">
		<div class="mb-8 text-center">
			<div class="inline-block">
				<div
					class="relative mx-auto mb-4 flex h-20 w-20 items-center justify-center overflow-hidden rounded-full bg-[#2C6BED]"
				>
					<svg viewBox="0 0 24 24" fill="white" class="h-12 w-12">
						<path
							d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-2 15l-5-5 1.41-1.41L10 14.17l7.59-7.59L19 8l-9 9z"
						/>
					</svg>
				</div>
			</div>
			<h1 class="mb-2 text-3xl text-white">Create Account</h1>
			<p class="text-gray-400">Join Signal for private messaging</p>
		</div>

		<div class="rounded-2xl border border-[#2D2D2F] bg-[#1B1B1D] p-8">
			<form on:submit|preventDefault={handleSubmit} class="space-y-5">
				<div>
					<Label for="name" class="text-gray-400">Full Name</Label>
					<Input
						id="name"
						type="text"
						bind:value={name}
						placeholder="Enter your name"
						class="autofill-dark mt-1 border-none bg-[#2D2D2F] text-white placeholder:text-gray-500 focus-visible:ring-[#2C6BED]"
						required
					/>
				</div>

				<div>
					<Label for="phone" class="text-gray-400">Phone Number</Label>
					<Input
						id="phone"
						type="tel"
						bind:value={phone}
						placeholder="+1 (555) 000-0000"
						class="autofill-dark mt-1 border-none bg-[#2D2D2F] text-white placeholder:text-gray-500 focus-visible:ring-[#2C6BED]"
						required
					/>
				</div>

				<div>
					<Label for="password" class="text-gray-400">Password</Label>
					<div class="relative mt-1">
						<Input
							id="password"
							type={showPassword ? 'text' : 'password'}
							bind:value={password}
							placeholder="Create a password"
							class="autofill-dark border-none bg-[#2D2D2F] pr-10 text-white placeholder:text-gray-500 focus-visible:ring-[#2C6BED]"
							required
						/>
						<button
							type="button"
							on:click={() => (showPassword = !showPassword)}
							class="absolute top-1/2 right-3 -translate-y-1/2 text-gray-400 hover:text-white"
						>
							{#if showPassword}
								<svg class="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
									<path
										stroke-linecap="round"
										stroke-linejoin="round"
										stroke-width="2"
										d="M13.875 18.825A10.05 10.05 0 0112 19c-4.478 0-8.268-2.943-9.543-7a9.97 9.97 0 011.563-3.029m5.858.908a3 3 0 114.243 4.243M9.878 9.878l4.242 4.242M9.878 9.878L3 3m6.878 6.878L21 21"
									/>
								</svg>
							{:else}
								<svg class="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
									<path
										stroke-linecap="round"
										stroke-linejoin="round"
										stroke-width="2"
										d="M15 12a3 3 0 11-6 0 3 3 0 016 0z"
									/>
									<path
										stroke-linecap="round"
										stroke-linejoin="round"
										stroke-width="2"
										d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z"
									/>
								</svg>
							{/if}
						</button>
					</div>
				</div>

				<div>
					<Label for="confirmPassword" class="text-gray-400">Confirm Password</Label>
					<Input
						id="confirmPassword"
						type={showPassword ? 'text' : 'password'}
						bind:value={confirmPassword}
						placeholder="Confirm your password"
						class="autofill-dark mt-1 border-none bg-[#2D2D2F] text-white placeholder:text-gray-500 focus-visible:ring-[#2C6BED]"
						required
					/>
				</div>

				{#if error}
					<div class="rounded-lg border border-red-500/50 bg-red-500/10 p-3 text-sm text-red-400">
						{error}
					</div>
				{/if}

				<Button type="submit" class="h-12 w-full bg-[#2C6BED] text-white hover:bg-[#2558C7]">
					Create Account
				</Button>
			</form>

			<div class="mt-6 text-center">
				<button
					on:click={switchToSignIn}
					class="text-[#2C6BED] transition-colors hover:text-[#2558C7]"
				>
					Already have an account? Sign in
				</button>
			</div>
		</div>

		<p class="mt-8 text-center text-sm text-gray-500">
			By creating an account, you agree to our Terms and Privacy Policy
		</p>
	</div>
</div>

<style>
	:global(.autofill-dark) {
		/* Override autofill styles for dark theme */
		-webkit-text-fill-color: white !important;
		-webkit-box-shadow: 0 0 0 1000px #2d2d2f inset !important;
		box-shadow: 0 0 0 1000px #2d2d2f inset !important;
		transition: background-color 5000s ease-in-out 0s;
	}

	:global(.autofill-dark:-webkit-autofill),
	:global(.autofill-dark:-webkit-autofill:hover),
	:global(.autofill-dark:-webkit-autofill:focus),
	:global(.autofill-dark:-webkit-autofill:active) {
		-webkit-text-fill-color: white !important;
		-webkit-box-shadow: 0 0 0 1000px #2d2d2f inset !important;
		box-shadow: 0 0 0 1000px #2d2d2f inset !important;
		transition: background-color 5000s ease-in-out 0s;
	}
</style>
