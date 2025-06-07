<script lang="ts">
  import Icon from "$lib/components/Icon.svelte";
  import { page } from '$app/stores';
  
  // Get error info from the page store
  const status = $derived($page.status || 404);
  const message = $derived($page.error?.message || 'Page not found');
  
  // Determine error type and messaging
  const errorType = $derived(getErrorType(status));
  const errorTitle = $derived(getErrorTitle(status));
  const errorDescription = $derived(getErrorDescription(status));
  
  function getErrorType(status: number): string {
    if (status >= 500) return 'server';
    if (status === 404) return 'notfound';
    if (status === 403) return 'forbidden';
    return 'client';
  }
  
  function getErrorTitle(status: number): string {
    switch (status) {
      case 404:
        return 'Page Not Found';
      case 403:
        return 'Access Forbidden';
      case 500:
        return 'Server Error';
      default:
        return 'Something Went Wrong';
    }
  }
  
  function getErrorDescription(status: number): string {
    switch (status) {
      case 404:
        return 'The page you\'re looking for doesn\'t exist or may have been moved.';
      case 403:
        return 'You don\'t have permission to access this resource.';
      case 500:
        return 'We\'re experiencing technical difficulties. Please try again later.';
      default:
        return 'An unexpected error occurred. Please try again or contact support.';
    }
  }
</script>

<svelte:head>
  <title>Error {status} - Abreu & Partners</title>
  <meta name="description" content="Page not found or error occurred. Return to Abreu & Partners for business funding solutions." />
</svelte:head>

<div class="flex flex-col min-h-screen">
  <!-- Error Hero Section -->
  <section class="flex-1 bg-gradient-to-br from-slate-50 to-blue-50 py-20 lg:py-32">
    <div class="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
      <!-- Error Icon -->
      <div class="mb-8">
        <div class="w-24 h-24 mx-auto bg-red-100 rounded-full flex items-center justify-center">
          {#if errorType === 'notfound'}
            <Icon name="Search" class="w-12 h-12 text-red-600" />
          {:else if errorType === 'forbidden'}
            <Icon name="Shield" class="w-12 h-12 text-red-600" />
          {:else if errorType === 'server'}
            <Icon name="AlertTriangle" class="w-12 h-12 text-red-600" />
          {:else}
            <Icon name="AlertTriangle" class="w-12 h-12 text-red-600" />
          {/if}
        </div>
      </div>
      
      <!-- Error Code -->
      <div class="mb-6">
        <span class="text-6xl font-bold text-slate-900 sm:text-8xl">{status}</span>
      </div>
      
      <!-- Error Title -->
      <h1 class="text-3xl font-bold text-slate-900 sm:text-4xl mb-4">
        {errorTitle}
      </h1>
      
      <!-- Error Description -->
      <p class="text-xl text-slate-600 mb-8 max-w-2xl mx-auto">
        {errorDescription}
      </p>
      
      {#if message && message !== 'Page not found'}
        <div class="bg-red-50 border border-red-200 rounded-lg p-4 mb-8 max-w-lg mx-auto">
          <p class="text-sm text-red-700">{message}</p>
        </div>
      {/if}
      
      <!-- Action Buttons -->
      <div class="flex flex-col sm:flex-row gap-4 justify-center items-center mb-12">
        <a 
          href="/"
          class="group inline-flex items-center justify-center rounded-lg text-lg font-bold bg-blue-600 text-white hover:bg-blue-700 h-14 px-8 py-4 transform transition-all duration-200 hover:scale-105 shadow-lg"
        >
          <Icon name="Building" class="w-5 h-5 mr-2" />
          Back to Home
        </a>
        
        <!-- <a 
          href="/contact"
          class="inline-flex items-center justify-center rounded-lg text-lg font-medium border-2 border-slate-300 bg-white text-slate-900 hover:bg-slate-50 h-14 px-8 py-4 transition-all duration-200"
        >
          <Icon name="Mail" class="w-5 h-5 mr-2" />
          Contact Support
        </a> -->
      </div>
      
      <!-- Helpful Links -->
      <div class="border-t border-slate-200 pt-8">
        <h2 class="text-lg font-semibold text-slate-900 mb-6">Looking for something specific?</h2>
        <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 max-w-3xl mx-auto">
          <a 
            href="/about"
            class="group bg-white rounded-lg p-6 shadow-sm hover:shadow-md transition-all duration-200 border border-slate-200"
          >
            <div class="w-10 h-10 bg-blue-100 rounded-lg flex items-center justify-center mb-3">
              <Icon name="Users" class="w-5 h-5 text-blue-600" />
            </div>
            <h3 class="font-semibold text-slate-900 mb-2">About Us</h3>
            <p class="text-sm text-slate-600">Learn about our company</p>
          </a>
          
          <a 
            href="/services"
            class="group bg-white rounded-lg p-6 shadow-sm hover:shadow-md transition-all duration-200 border border-slate-200"
          >
            <div class="w-10 h-10 bg-green-100 rounded-lg flex items-center justify-center mb-3">
              <Icon name="Settings" class="w-5 h-5 text-green-600" />
            </div>
            <h3 class="font-semibold text-slate-900 mb-2">Services</h3>
            <p class="text-sm text-slate-600">Our funding solutions</p>
          </a>
          
          <a 
            href="/landing"
            class="group bg-white rounded-lg p-6 shadow-sm hover:shadow-md transition-all duration-200 border border-slate-200"
          >
            <div class="w-10 h-10 bg-purple-100 rounded-lg flex items-center justify-center mb-3">
              <Icon name="TrendingUp" class="w-5 h-5 text-purple-600" />
            </div>
            <h3 class="font-semibold text-slate-900 mb-2">Get Funding</h3>
            <p class="text-sm text-slate-600">Start your application</p>
          </a>
          
          <a 
            href="/contact"
            class="group bg-white rounded-lg p-6 shadow-sm hover:shadow-md transition-all duration-200 border border-slate-200"
          >
            <div class="w-10 h-10 bg-orange-100 rounded-lg flex items-center justify-center mb-3">
              <Icon name="Phone" class="w-5 h-5 text-orange-600" />
            </div>
            <h3 class="font-semibold text-slate-900 mb-2">Contact</h3>
            <p class="text-sm text-slate-600">Get in touch</p>
          </a>
        </div>
      </div>
    </div>
  </section>
  
  <!-- Help Section -->
  <section class="py-16 bg-slate-900">
    <div class="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
      <h2 class="text-2xl font-bold text-white mb-4">
        Need Immediate Assistance?
      </h2>
      <p class="text-slate-300 mb-8">
        Our funding specialists are here to help you find the right business financing solution.
      </p>
      
      <div class="flex flex-col sm:flex-row gap-6 justify-center items-center">
        <div class="flex items-center text-slate-300">
          <Icon name="Phone" class="w-5 h-5 mr-3" />
          <span>Call us for immediate support</span>
        </div>
        <div class="flex items-center text-slate-300">
          <Icon name="Mail" class="w-5 h-5 mr-3" />
          <span>Email for detailed inquiries</span>
        </div>
        <div class="flex items-center text-slate-300">
          <Icon name="Clock" class="w-5 h-5 mr-3" />
          <span>24/7 support available for clients</span>
        </div>
      </div>
      
      <div class="mt-8">
        <a 
          href="/contact"
          class="inline-flex items-center justify-center rounded-lg text-lg font-bold bg-green-500 text-white hover:bg-green-400 h-12 px-8 py-3 transform transition-all duration-200 hover:scale-105"
        >
          Get Help Now
          <Icon name="ArrowRight" class="ml-2 h-5 w-5" />
        </a>
      </div>
    </div>
  </section>
</div>
