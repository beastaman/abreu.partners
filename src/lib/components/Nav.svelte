<script lang="ts">
  import { slide, fade } from 'svelte/transition';
  import { quintOut } from 'svelte/easing';
  
  let isMenuOpen = $state(false);
  
  function toggleMenu() {
    isMenuOpen = !isMenuOpen;
    console.log('Menu toggled:', isMenuOpen);
  }

  function closeMenu() {
    isMenuOpen = false;
  }

  // Close mobile menu when clicking outside or pressing escape
  function handleClickOutside(event: MouseEvent) {
    if (isMenuOpen && event.target instanceof HTMLElement) {
      const mobileMenu = document.getElementById('mobile-menu');
      const menuButton = document.getElementById('menu-button');
      
      if (mobileMenu && 
          !mobileMenu.contains(event.target) && 
          menuButton && 
          !menuButton.contains(event.target)) {
        isMenuOpen = false;
      }
    }
  }

  function handleKeydown(event: KeyboardEvent) {
    if (event.key === 'Escape' && isMenuOpen) {
      isMenuOpen = false;
    }
  }

  $effect(() => {
    if (isMenuOpen) {
      document.addEventListener('click', handleClickOutside);
      document.addEventListener('keydown', handleKeydown);
    } else {
      document.removeEventListener('click', handleClickOutside);
      document.removeEventListener('keydown', handleKeydown);
    }

    return () => {
      document.removeEventListener('click', handleClickOutside);
      document.removeEventListener('keydown', handleKeydown);
    };
  });
</script>

<svelte:window on:resize={() => { if (window.innerWidth >= 768 && isMenuOpen) isMenuOpen = false; }} />

<nav class="border-b bg-white/95 backdrop-blur supports-[backdrop-filter]:bg-white/60 sticky top-0 z-50">
  <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
    <div class="flex justify-between items-center h-16">
      <div class="flex items-center">
        <a href="/" class="text-2xl font-bold text-slate-900">
          Abreu & Partners
        </a>
      </div>
      <div class="hidden md:block">
        <div class="ml-10 flex items-baseline space-x-8">
          <a
            href="/"
            class="text-slate-900 hover:text-blue-600 px-3 py-2 text-sm font-medium transition-colors"
          >
            Home
          </a>
          <a
            href="/about"
            class="text-slate-600 hover:text-blue-600 px-3 py-2 text-sm font-medium transition-colors"
          >
            About
          </a>
          <a
            href="/services"
            class="text-slate-600 hover:text-blue-600 px-3 py-2 text-sm font-medium transition-colors"
          >
            Services
          </a>
                    <a
            href="/partners"
            class="text-slate-600 hover:text-blue-600 px-3 py-2 text-sm font-medium transition-colors"
          >
            Partners
          </a>
          <a
            href="/contact"
            class="text-slate-600 hover:text-blue-600 px-3 py-2 text-sm font-medium transition-colors"
          >
            Contact
          </a>
        </div>
      </div>
      <div class="flex items-center md:hidden">
        <a 
          href="/contact"
          class="mr-4 inline-flex items-center justify-center rounded-md text-sm font-medium ring-offset-background transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50 bg-primary text-primary-foreground hover:bg-primary/90 h-10 px-4 py-2 bg-slate-900 text-white hover:bg-slate-800"
        >
          Get Started
        </a>
        <button
          id="menu-button"
          type="button"
          aria-label="Toggle menu"
          aria-expanded={isMenuOpen}
          class="p-2 rounded-md text-slate-800 hover:bg-slate-100 focus:outline-none transition-colors"
          on:click={toggleMenu}
        >
          <div class="relative w-6 h-6">
            <div 
              class="absolute inset-0 transform transition-transform duration-300 ease-in-out"
              style={isMenuOpen ? "opacity: 0; transform: rotate(45deg)" : "opacity: 1; transform: rotate(0)"}
            >
              <svg
                xmlns="http://www.w3.org/2000/svg"
                class="h-6 w-6"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                <path
                  stroke-linecap="round"
                  stroke-linejoin="round"
                  stroke-width="2"
                  d="M4 6h16M4 12h16M4 18h16"
                />
              </svg>
            </div>
            <div 
              class="absolute inset-0 transform transition-transform duration-300 ease-in-out"
              style={isMenuOpen ? "opacity: 1; transform: rotate(0)" : "opacity: 0; transform: rotate(-45deg)"}
            >
              <svg
                xmlns="http://www.w3.org/2000/svg"
                class="h-6 w-6"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                <path
                  stroke-linecap="round"
                  stroke-linejoin="round"
                  stroke-width="2"
                  d="M6 18L18 6M6 6l12 12"
                />
              </svg>
            </div>
          </div>
        </button>
      </div>
      <div class="hidden md:block">
        <a 
          href="/contact"
          class="inline-flex items-center justify-center rounded-md text-sm font-medium ring-offset-background transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50 bg-primary text-primary-foreground hover:bg-primary/90 h-10 px-4 py-2 bg-slate-900 text-white hover:bg-slate-800"
        >
          Get Started
        </a>
      </div>
    </div>
  </div>
</nav>

<!-- Mobile menu with animation -->
{#if isMenuOpen}
  <div 
    id="mobile-menu"
    transition:slide={{ duration: 300, easing: quintOut }}
    class="fixed top-16 left-0 right-0 bg-white border-t shadow-lg z-50 md:hidden overflow-hidden"
  >
    <div class="max-w-7xl mx-auto px-4 py-3">
      <div class="flex flex-col space-y-1">
        {#each ['Home', 'About', 'Services', 'Contact'] as item, i}
          {@const href = item === 'Home' ? '/' : `/${item.toLowerCase()}`}
          {@const isActive = item === 'Home'}
          <a
            in:slide={{ delay: 50 * i, duration: 200, easing: quintOut }}
            href={href}
            on:click={closeMenu}
            class="flex items-center px-4 py-3 text-sm font-medium rounded-md {isActive ? 'text-blue-600 bg-blue-50' : 'text-slate-600 hover:text-blue-600 hover:bg-blue-50/50'} transition-all"
          >
            {item}
          </a>
        {/each}
      </div>
      <div class="mt-6 pb-2" >
        <a 
          href="/contact"
          on:click={closeMenu}
          class="block w-full text-center rounded-md py-3 px-4 text-sm font-medium bg-slate-900 text-white hover:bg-slate-800 transition-all duration-300 transform hover:translate-y-[-2px] hover:shadow-md"
        >
          Get Started
        </a>
      </div>
    </div>
  </div>
{/if}
