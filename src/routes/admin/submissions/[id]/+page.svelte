<script lang="ts">
  import type { PageData, ActionData } from './$types';
  import { enhance } from '$app/forms';
  import { goto } from '$app/navigation';
  import { page } from '$app/stores';

  const { data }: { data: PageData } = $props();
  let actionData: ActionData = $state(undefined);

  let isEditing = $state(false);
  let showDeleteConfirm = $state(false);
  let isSubmitting = $state(false);

  const submission = data.submission;

  function formatDate(dateString: string): string {
    return new Date(dateString).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'long',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    });
  }

  function formatCurrency(amount: number | undefined): string {
    if (!amount) return 'Not set';
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD',
      minimumFractionDigits: 0,
      maximumFractionDigits: 0
    }).format(amount);
  }

  function getDisplayValue(value: string, mappings: Record<string, string>): string {
    return mappings[value] || value || 'Not provided';
  }

  const statusColors: Record<string, string> = {
    pending: 'bg-yellow-100 text-yellow-800 border-yellow-200',
    reviewing: 'bg-blue-100 text-blue-800 border-blue-200',
    contacted: 'bg-purple-100 text-purple-800 border-purple-200',
    qualified: 'bg-green-100 text-green-800 border-green-200',
    disqualified: 'bg-red-100 text-red-800 border-red-200',
    closed: 'bg-gray-100 text-gray-800 border-gray-200'
  };

  const revenueLabels: Record<string, string> = {
    '150k-500k': '$150K - $500K',
    '500k-1m': '$500K - $1M',
    '1m-5m': '$1M - $5M',
    '5m-10m': '$5M - $10M',
    '10m+': '$10M+'
  };

  const creditScoreLabels: Record<string, string> = {
    'excellent': 'Excellent (750+)',
    'very-good': 'Very Good (700-749)',
    'good': 'Good (650-699)',
    'fair': 'Fair (600-649)',
    'poor': 'Poor (Below 600)'
  };

  const fundingTypeLabels: Record<string, string> = {
    'credit-cards': 'Credit Cards',
    'line-of-credit': 'Line of Credit',
    'equipment': 'Equipment Financing',
    'working-capital': 'Working Capital',
    'growth-capital': 'Growth Capital',
    'not-sure': 'Not Sure'
  };

  const negativeMarksLabels: Record<string, string> = {
    'none': 'No negative marks',
    'collections': 'Collections',
    'bankruptcy': 'Bankruptcy',
    'repossession': 'Repossession',
    'foreclosure': 'Foreclosure',
    'late-payments': 'Late Payments',
    'multiple': 'Multiple issues'
  };

  const creditLimitsLabels: Record<string, string> = {
    'under-10k': 'Under $10,000',
    '10k-25k': '$10,000 - $25,000',
    '25k-50k': '$25,000 - $50,000',
    '50k-100k': '$50,000 - $100,000',
    '100k-250k': '$100,000 - $250,000',
    'over-250k': 'Over $250,000'
  };

  const creditUtilizationLabels: Record<string, string> = {
    '0-5': '0% - 5%',
    '5-25': '5% - 25%',
    '25-49': '25% - 49%',
    '50-74': '50% - 74%',
    '75-100': '75% - 100%'
  };
</script>

<svelte:head>
  <title>Submission Detail - {submission.firstName} {submission.lastName}</title>
</svelte:head>

<div class="min-h-screen bg-gray-50">
  <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
    <!-- Header -->
    <div class="mb-8">
      <div class="flex items-center justify-between">
        <div>
          <button
            on:click={() => goto('/admin')}
            class="text-blue-600 hover:text-blue-800 flex items-center mb-2"
          >
            <svg class="w-4 h-4 mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 19l-7-7 7-7"/>
            </svg>
            Back to Admin Dashboard
          </button>
          <h1 class="text-3xl font-bold text-gray-900">
            {submission.firstName} {submission.lastName}
          </h1>
          <p class="mt-2 text-gray-600">{submission.company}</p>
        </div>
        <div class="flex space-x-3">
          <button
            on:click={() => isEditing = !isEditing}
            class="px-4 py-2 text-sm font-medium text-white bg-blue-600 border border-transparent rounded-md hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-500"
          >
            {isEditing ? 'Cancel Edit' : 'Edit'}
          </button>
          <button
            on:click={() => showDeleteConfirm = true}
            class="px-4 py-2 text-sm font-medium text-white bg-red-600 border border-transparent rounded-md hover:bg-red-700 focus:outline-none focus:ring-2 focus:ring-red-500"
          >
            Delete
          </button>
          <a
            href="/admin/logout"
            class="px-4 py-2 text-sm font-medium text-gray-700 bg-white border border-gray-300 rounded-md hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-blue-500"
          >
            Logout
          </a>
        </div>
      </div>
    </div>

    <!-- Status and Actions Messages -->
    {#if actionData?.success}
      <div class="mb-6 bg-green-50 border border-green-200 rounded-md p-4">
        <div class="flex">
          <svg class="h-5 w-5 text-green-400" fill="currentColor" viewBox="0 0 20 20">
            <path fill-rule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clip-rule="evenodd"/>
          </svg>
          <div class="ml-3">
            <p class="text-sm font-medium text-green-800">{actionData.message}</p>
          </div>
        </div>
      </div>
    {/if}

    {#if actionData?.error}
      <div class="mb-6 bg-red-50 border border-red-200 rounded-md p-4">
        <div class="flex">
          <svg class="h-5 w-5 text-red-400" fill="currentColor" viewBox="0 0 20 20">
            <path fill-rule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zM8.707 7.293a1 1 0 00-1.414 1.414L8.586 10l-1.293 1.293a1 1 0 101.414 1.414L10 11.414l1.293 1.293a1 1 0 001.414-1.414L11.414 10l1.293-1.293a1 1 0 00-1.414-1.414L10 8.586 8.707 7.293z" clip-rule="evenodd"/>
          </svg>
          <div class="ml-3">
            <p class="text-sm font-medium text-red-800">{actionData.error}</p>
          </div>
        </div>
      </div>
    {/if}

    <div class="grid grid-cols-1 lg:grid-cols-3 gap-6">
      <!-- Main Content -->
      <div class="lg:col-span-2 space-y-6">
        <!-- Contact Information -->
        <div class="bg-white shadow rounded-lg p-6">
          <h2 class="text-lg font-medium text-gray-900 mb-4">Contact Information</h2>
          <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label class="block text-sm font-medium text-gray-700">First Name</label>
              <p class="mt-1 text-sm text-gray-900">{submission.firstName}</p>
            </div>
            <div>
              <label class="block text-sm font-medium text-gray-700">Last Name</label>
              <p class="mt-1 text-sm text-gray-900">{submission.lastName}</p>
            </div>
            <div>
              <label class="block text-sm font-medium text-gray-700">Email</label>
              <p class="mt-1 text-sm text-gray-900">
                <a href="mailto:{submission.email}" class="text-blue-600 hover:text-blue-800">{submission.email}</a>
              </p>
            </div>
            <div>
              <label class="block text-sm font-medium text-gray-700">Phone</label>
              <p class="mt-1 text-sm text-gray-900">
                {#if submission.phone}
                  <a href="tel:{submission.phone}" class="text-blue-600 hover:text-blue-800">{submission.phone}</a>
                {:else}
                  Not provided
                {/if}
              </p>
            </div>
          </div>
        </div>

        <!-- Company Information -->
        <div class="bg-white shadow rounded-lg p-6">
          <h2 class="text-lg font-medium text-gray-900 mb-4">Company Information</h2>
          <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label class="block text-sm font-medium text-gray-700">Company Name</label>
              <p class="mt-1 text-sm text-gray-900">{submission.company}</p>
            </div>
            <div>
              <label class="block text-sm font-medium text-gray-700">Annual Revenue</label>
              <p class="mt-1 text-sm text-gray-900">{getDisplayValue(submission.revenue, revenueLabels)}</p>
            </div>
            <div class="md:col-span-2">
              <label class="block text-sm font-medium text-gray-700">Funding Type</label>
              <p class="mt-1 text-sm text-gray-900">{getDisplayValue(submission.fundingType, fundingTypeLabels)}</p>
            </div>
            {#if submission.message}
              <div class="md:col-span-2">
                <label class="block text-sm font-medium text-gray-700">Message</label>
                <p class="mt-1 text-sm text-gray-900 whitespace-pre-wrap">{submission.message}</p>
              </div>
            {/if}
          </div>
        </div>

        <!-- Credit Information -->
        <div class="bg-white shadow rounded-lg p-6">
          <h2 class="text-lg font-medium text-gray-900 mb-4">Credit Information</h2>
          <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label class="block text-sm font-medium text-gray-700">Credit Score</label>
              <p class="mt-1 text-sm text-gray-900">{getDisplayValue(submission.creditScore, creditScoreLabels)}</p>
            </div>
            <div>
              <label class="block text-sm font-medium text-gray-700">Negative Marks</label>
              <p class="mt-1 text-sm text-gray-900">{getDisplayValue(submission.negativeMarks, negativeMarksLabels)}</p>
            </div>
            <div>
              <label class="block text-sm font-medium text-gray-700">Credit Limits</label>
              <p class="mt-1 text-sm text-gray-900">{getDisplayValue(submission.creditLimits, creditLimitsLabels)}</p>
            </div>
            <div>
              <label class="block text-sm font-medium text-gray-700">Credit Utilization</label>
              <p class="mt-1 text-sm text-gray-900">{getDisplayValue(submission.creditUtilization, creditUtilizationLabels)}</p>
            </div>
          </div>
        </div>
      </div>

      <!-- Sidebar -->
      <div class="space-y-6">
        <!-- Status & Management -->
        <div class="bg-white shadow rounded-lg p-6">
          <h2 class="text-lg font-medium text-gray-900 mb-4">Status & Management</h2>
          
          {#if isEditing}
            <form method="POST" action="?/update" use:enhance={() => {
              isSubmitting = true;
              return async ({ result, update }) => {
                isSubmitting = false;
                if (result.type === 'success') {
                  isEditing = false;
                }
                await update({ reset: false });
              };
            }}>
              <div class="space-y-4">
                <div>
                  <label for="status" class="block text-sm font-medium text-gray-700">Status</label>
                  <select
                    id="status"
                    name="status"
                    value={submission.status}
                    class="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-blue-500 focus:ring-blue-500 sm:text-sm"
                  >
                    <option value="pending">Pending</option>
                    <option value="reviewing">Reviewing</option>
                    <option value="contacted">Contacted</option>
                    <option value="qualified">Qualified</option>
                    <option value="disqualified">Disqualified</option>
                    <option value="closed">Closed</option>
                  </select>
                </div>

                <div>
                  <label for="assignedTo" class="block text-sm font-medium text-gray-700">Assigned To</label>
                  <input
                    type="text"
                    id="assignedTo"
                    name="assignedTo"
                    value={submission.assignedTo || ''}
                    class="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-blue-500 focus:ring-blue-500 sm:text-sm"
                    placeholder="Enter name..."
                  />
                </div>

                <div>
                  <label for="estimatedFundingAmount" class="block text-sm font-medium text-gray-700">Estimated Funding Amount</label>
                  <input
                    type="number"
                    id="estimatedFundingAmount"
                    name="estimatedFundingAmount"
                    value={submission.estimatedFundingAmount || ''}
                    class="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-blue-500 focus:ring-blue-500 sm:text-sm"
                    placeholder="Enter amount..."
                    min="0"
                    step="1000"
                  />
                </div>

                <div>
                  <label for="followUpDate" class="block text-sm font-medium text-gray-700">Follow-up Date</label>
                  <input
                    type="datetime-local"
                    id="followUpDate"
                    name="followUpDate"
                    value={submission.followUpDate ? new Date(submission.followUpDate).toISOString().slice(0, 16) : ''}
                    class="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-blue-500 focus:ring-blue-500 sm:text-sm"
                  />
                </div>

                <div>
                  <label for="newNote" class="block text-sm font-medium text-gray-700">Add Note</label>
                  <textarea
                    id="newNote"
                    name="newNote"
                    rows="3"
                    class="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-blue-500 focus:ring-blue-500 sm:text-sm"
                    placeholder="Add a note..."
                  ></textarea>
                </div>

                <div class="flex space-x-3">
                  <button
                    type="submit"
                    disabled={isSubmitting}
                    class="flex-1 px-4 py-2 text-sm font-medium text-white bg-blue-600 border border-transparent rounded-md hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-500 disabled:opacity-50"
                  >
                    {isSubmitting ? 'Saving...' : 'Save Changes'}
                  </button>
                  <button
                    type="button"
                    on:click={() => isEditing = false}
                    class="px-4 py-2 text-sm font-medium text-gray-700 bg-white border border-gray-300 rounded-md hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-blue-500"
                  >
                    Cancel
                  </button>
                </div>
              </div>
            </form>
          {:else}
            <div class="space-y-4">
              <div>
                <label class="block text-sm font-medium text-gray-700">Status</label>
                <span class="mt-1 inline-flex px-2 py-1 text-xs font-semibold rounded-full border {statusColors[submission.status]}">
                  {submission.status.charAt(0).toUpperCase() + submission.status.slice(1)}
                </span>
              </div>

              <div>
                <label class="block text-sm font-medium text-gray-700">Assigned To</label>
                <p class="mt-1 text-sm text-gray-900">{submission.assignedTo || 'Unassigned'}</p>
              </div>

              <div>
                <label class="block text-sm font-medium text-gray-700">Estimated Funding</label>
                <p class="mt-1 text-sm text-gray-900">{formatCurrency(submission.estimatedFundingAmount)}</p>
              </div>

              {#if submission.followUpDate}
                <div>
                  <label class="block text-sm font-medium text-gray-700">Follow-up Date</label>
                  <p class="mt-1 text-sm text-gray-900">{formatDate(submission.followUpDate)}</p>
                </div>
              {/if}
            </div>
          {/if}
        </div>

        <!-- Timeline -->
        <div class="bg-white shadow rounded-lg p-6">
          <h2 class="text-lg font-medium text-gray-900 mb-4">Timeline</h2>
          <div class="space-y-3">
            <div class="flex items-start">
              <div class="flex-shrink-0 w-2 h-2 bg-blue-400 rounded-full mt-2"></div>
              <div class="ml-3">
                <p class="text-sm font-medium text-gray-900">Submitted</p>
                <p class="text-xs text-gray-500">{formatDate(submission.submittedAt)}</p>
              </div>
            </div>
            
            {#if submission.updatedAt !== submission.submittedAt}
              <div class="flex items-start">
                <div class="flex-shrink-0 w-2 h-2 bg-green-400 rounded-full mt-2"></div>
                <div class="ml-3">
                  <p class="text-sm font-medium text-gray-900">Last Updated</p>
                  <p class="text-xs text-gray-500">{formatDate(submission.updatedAt)}</p>
                </div>
              </div>
            {/if}
          </div>
        </div>

        <!-- Notes -->
        {#if submission.notes && submission.notes.length > 0}
          <div class="bg-white shadow rounded-lg p-6">
            <h2 class="text-lg font-medium text-gray-900 mb-4">Notes</h2>
            <div class="space-y-3">
              {#each submission.notes as note}
                <div class="border-l-4 border-blue-200 pl-4 py-2">
                  <p class="text-sm text-gray-700">{note}</p>
                </div>
              {/each}
            </div>
          </div>
        {/if}

        <!-- Metadata -->
        <div class="bg-white shadow rounded-lg p-6">
          <h2 class="text-lg font-medium text-gray-900 mb-4">Metadata</h2>
          <div class="space-y-2 text-sm">
            <div>
              <span class="font-medium text-gray-700">Source:</span>
              <span class="text-gray-900">{submission.source || 'Website'}</span>
            </div>
            {#if submission.ipAddress}
              <div>
                <span class="font-medium text-gray-700">IP Address:</span>
                <span class="text-gray-900">{submission.ipAddress}</span>
              </div>
            {/if}
            <div>
              <span class="font-medium text-gray-700">ID:</span>
              <span class="text-gray-900 font-mono text-xs">{submission._id}</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</div>

<!-- Delete Confirmation Modal -->
{#if showDeleteConfirm}
  <div class="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
    <div class="bg-white p-6 rounded-lg shadow-lg max-w-md w-full mx-4">
      <div class="flex items-center justify-center w-12 h-12 mx-auto bg-red-100 rounded-full mb-4">
        <svg class="w-6 h-6 text-red-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-2.5L13.732 4c-.77-.833-1.964-.833-2.732 0L4.082 16.5c-.77.833.192 2.5 1.732 2.5z"/>
        </svg>
      </div>
      
      <h3 class="text-lg font-medium text-gray-900 text-center mb-2">Delete Submission</h3>
      <p class="text-sm text-gray-500 text-center mb-6">
        Are you sure you want to delete this submission? This action cannot be undone.
      </p>
      
      <div class="flex space-x-3">
        <button
          on:click={() => showDeleteConfirm = false}
          class="flex-1 px-4 py-2 text-sm font-medium text-gray-700 bg-white border border-gray-300 rounded-md hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-blue-500"
        >
          Cancel
        </button>
        <form method="POST" action="?/delete" class="flex-1" use:enhance>
          <button
            type="submit"
            class="w-full px-4 py-2 text-sm font-medium text-white bg-red-600 border border-transparent rounded-md hover:bg-red-700 focus:outline-none focus:ring-2 focus:ring-red-500"
          >
            Delete
          </button>
        </form>
      </div>
    </div>
  </div>
{/if}

<style>
  /* Custom styles for form elements */
  input[type="datetime-local"]::-webkit-calendar-picker-indicator {
    cursor: pointer;
  }
</style> 