<script lang="ts">
  import type { PageData } from './$types';
  import { goto } from '$app/navigation';

  const { data }: { data: PageData } = $props();

  let searchTerm = $state('');
  let statusFilter = $state('all');
  let sortBy = $state('submittedAt');
  let sortOrder = $state('desc');

  // Reactive filtered and sorted submissions
  const filteredSubmissions = $derived(data.submissions
    .filter((submission: any) => {
      const matchesSearch = searchTerm === '' || 
        submission.firstName.toLowerCase().includes(searchTerm.toLowerCase()) ||
        submission.lastName.toLowerCase().includes(searchTerm.toLowerCase()) ||
        submission.email.toLowerCase().includes(searchTerm.toLowerCase()) ||
        submission.company.toLowerCase().includes(searchTerm.toLowerCase());
      
      const matchesStatus = statusFilter === 'all' || submission.status === statusFilter;
      
      return matchesSearch && matchesStatus;
    })
    .sort((a: any, b: any) => {
      let aValue = a[sortBy];
      let bValue = b[sortBy];
      
      if (sortBy === 'submittedAt' || sortBy === 'updatedAt') {
        aValue = new Date(aValue).getTime();
        bValue = new Date(bValue).getTime();
      }
      
      if (typeof aValue === 'string') {
        aValue = aValue.toLowerCase();
        bValue = bValue.toLowerCase();
      }
      
      if (sortOrder === 'asc') {
        return aValue < bValue ? -1 : aValue > bValue ? 1 : 0;
      } else {
        return aValue > bValue ? -1 : aValue < bValue ? 1 : 0;
      }
    }));

  // Status color mapping
  const statusColors: Record<string, string> = {
    pending: 'bg-yellow-100 text-yellow-800 border-yellow-200',
    reviewing: 'bg-blue-100 text-blue-800 border-blue-200',
    contacted: 'bg-purple-100 text-purple-800 border-purple-200',
    qualified: 'bg-green-100 text-green-800 border-green-200',
    disqualified: 'bg-red-100 text-red-800 border-red-200',
    closed: 'bg-gray-100 text-gray-800 border-gray-200'
  };

  function formatDate(dateString: string): string {
    return new Date(dateString).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'short',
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

  function getRevenueDisplay(revenue: string): string {
    const revenueLabels: Record<string, string> = {
      '150k-500k': '$150K - $500K',
      '500k-1m': '$500K - $1M',
      '1m-5m': '$1M - $5M',
      '5m-10m': '$5M - $10M',
      '10m+': '$10M+'
    };
    return revenueLabels[revenue] || 'Not provided';
  }

  function getCreditScoreDisplay(score: string): string {
    const scoreLabels: Record<string, string> = {
      'excellent': 'Excellent (750+)',
      'very-good': 'Very Good (700-749)',
      'good': 'Good (650-699)',
      'fair': 'Fair (600-649)',
      'poor': 'Poor (Below 600)'
    };
    return scoreLabels[score] || 'Not provided';
  }

  function getFundingTypeDisplay(type: string): string {
    const typeLabels: Record<string, string> = {
      'credit-cards': 'Credit Cards',
      'line-of-credit': 'Line of Credit',
      'equipment': 'Equipment Financing',
      'working-capital': 'Working Capital',
      'growth-capital': 'Growth Capital',
      'not-sure': 'Not Sure'
    };
    return typeLabels[type] || 'Not specified';
  }

  // Action handlers
  let isLoading = $state(false);
  let selectedSubmission = $state<any>(null);
  let showDeleteConfirm = $state(false);
  let showEditModal = $state(false);
  let showChangePassword = $state(false);
  let notification = $state({ show: false, message: '', type: 'success' });

  // Password change form state
  let passwordForm = $state({
    currentPassword: '',
    newPassword: '',
    confirmPassword: ''
  });
  let passwordError = $state('');
  let isChangingPassword = $state(false);

  function showNotification(message: string, type: 'success' | 'error' = 'success') {
    notification = { show: true, message, type };
    setTimeout(() => {
      notification = { show: false, message: '', type: 'success' };
    }, 3000);
  }

  function handleView(submission: any) {
    goto(`/admin/submissions/${submission._id}`);
  }

  function handleEdit(submission: any) {
    selectedSubmission = submission;
    showEditModal = true;
  }

  async function handleDelete(submission: any) {
    selectedSubmission = submission;
    showDeleteConfirm = true;
  }

  async function confirmDelete() {
    if (!selectedSubmission) return;
    
    isLoading = true;
    try {
      const response = await fetch(`/admin/api/submissions/${selectedSubmission._id}`, {
        method: 'DELETE'
      });
      
      const result = await response.json();
      
      if (result.success) {
        showNotification('Submission deleted successfully');
        // Refresh the page data
        location.reload();
      } else {
        showNotification('Failed to delete submission', 'error');
      }
    } catch (error) {
      console.error('Delete error:', error);
      showNotification('Failed to delete submission', 'error');
    } finally {
      isLoading = false;
      showDeleteConfirm = false;
      selectedSubmission = null;
    }
  }

  async function updateSubmissionStatus(submissionId: string, newStatus: string) {
    isLoading = true;
    try {
      const response = await fetch(`/admin/api/submissions/${submissionId}`, {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({ status: newStatus })
      });
      
      const result = await response.json();
      
      if (result.success) {
        showNotification('Status updated successfully');
        // Refresh the page data
        location.reload();
      } else {
        showNotification('Failed to update status', 'error');
      }
    } catch (error) {
      console.error('Update error:', error);
      showNotification('Failed to update status', 'error');
    } finally {
      isLoading = false;
    }
  }

  async function handleChangePassword() {
    if (!passwordForm.currentPassword || !passwordForm.newPassword || !passwordForm.confirmPassword) {
      passwordError = 'All fields are required';
      return;
    }

    if (passwordForm.newPassword !== passwordForm.confirmPassword) {
      passwordError = 'New passwords do not match';
      return;
    }

    if (passwordForm.newPassword.length < 6) {
      passwordError = 'New password must be at least 6 characters long';
      return;
    }

    isChangingPassword = true;
    passwordError = '';

    try {
      const response = await fetch('/admin/api/auth/change-password', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify(passwordForm)
      });

      const result = await response.json();

      if (result.success) {
        showNotification('Password changed successfully');
        showChangePassword = false;
        passwordForm = { currentPassword: '', newPassword: '', confirmPassword: '' };
      } else {
        passwordError = result.error || 'Failed to change password';
      }
    } catch (error) {
      console.error('Password change error:', error);
      passwordError = 'Failed to change password';
    } finally {
      isChangingPassword = false;
    }
  }

  function closePasswordModal() {
    showChangePassword = false;
    passwordForm = { currentPassword: '', newPassword: '', confirmPassword: '' };
    passwordError = '';
  }
</script>

<svelte:head>
  <title>Admin Dashboard - Submission Management</title>
</svelte:head>

<div class="min-h-screen bg-gray-50">
  <div class="max-w-8xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
    <!-- Header -->
    <div class="mb-8">
      <div class="flex items-center justify-between">
        <div>
          <h1 class="text-3xl font-bold text-gray-900">Submission Management</h1>
          <p class="mt-2 text-gray-600">Manage and track all funding applications</p>
        </div>
        <div class="flex items-center space-x-4">
          <span class="text-sm text-gray-500">Welcome back!</span>
          <button
            on:click={() => showChangePassword = true}
            class="inline-flex items-center px-3 py-2 border border-gray-300 text-sm font-medium rounded-md text-gray-700 bg-white hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500"
          >
            <svg class="w-4 h-4 mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 7a2 2 0 012 2m4 0a6 6 0 01-7.743 5.743L11 17H9v2H7v2H4a1 1 0 01-1-1v-3.586l8.414-8.414A6 6 0 0119 9z"/>
            </svg>
            Change Password
          </button>
          <a
            href="/admin/logout"
            class="inline-flex items-center px-4 py-2 border border-transparent text-sm font-medium rounded-md text-white bg-red-600 hover:bg-red-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-red-500"
          >
            <svg class="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1"/>
            </svg>
            Logout
          </a>
        </div>
      </div>
    </div>

    <!-- Stats Cards -->
    <div class="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-7 gap-4 mb-8">
      <div class="bg-white p-4 rounded-lg shadow border-l-4 border-blue-500">
        <div class="text-2xl font-bold text-gray-900">{data.stats.total}</div>
        <div class="text-sm text-gray-600">Total</div>
      </div>
      <div class="bg-white p-4 rounded-lg shadow border-l-4 border-yellow-500">
        <div class="text-2xl font-bold text-gray-900">{data.stats.pending}</div>
        <div class="text-sm text-gray-600">Pending</div>
      </div>
      <div class="bg-white p-4 rounded-lg shadow border-l-4 border-blue-500">
        <div class="text-2xl font-bold text-gray-900">{data.stats.reviewing}</div>
        <div class="text-sm text-gray-600">Reviewing</div>
      </div>
      <div class="bg-white p-4 rounded-lg shadow border-l-4 border-purple-500">
        <div class="text-2xl font-bold text-gray-900">{data.stats.contacted}</div>
        <div class="text-sm text-gray-600">Contacted</div>
      </div>
      <div class="bg-white p-4 rounded-lg shadow border-l-4 border-green-500">
        <div class="text-2xl font-bold text-gray-900">{data.stats.qualified}</div>
        <div class="text-sm text-gray-600">Qualified</div>
      </div>
      <div class="bg-white p-4 rounded-lg shadow border-l-4 border-red-500">
        <div class="text-2xl font-bold text-gray-900">{data.stats.disqualified}</div>
        <div class="text-sm text-gray-600">Disqualified</div>
      </div>
      <div class="bg-white p-4 rounded-lg shadow border-l-4 border-gray-500">
        <div class="text-2xl font-bold text-gray-900">{data.stats.closed}</div>
        <div class="text-sm text-gray-600">Closed</div>
      </div>
    </div>

    <!-- Filters and Search -->
    <div class="bg-white p-6 rounded-lg shadow mb-6">
      <div class="grid grid-cols-1 md:grid-cols-4 gap-4">
        <div>
          <label for="search" class="block text-sm font-medium text-gray-700 mb-1">Search</label>
          <input
            type="text"
            id="search"
            bind:value={searchTerm}
            placeholder="Search by name, email, or company..."
            class="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
          />
        </div>
        <div>
          <label for="status-filter" class="block text-sm font-medium text-gray-700 mb-1">Status</label>
          <select
            id="status-filter"
            bind:value={statusFilter}
            class="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
          >
            <option value="all">All Statuses</option>
            <option value="pending">Pending</option>
            <option value="reviewing">Reviewing</option>
            <option value="contacted">Contacted</option>
            <option value="qualified">Qualified</option>
            <option value="disqualified">Disqualified</option>
            <option value="closed">Closed</option>
          </select>
        </div>
        <div>
          <label for="sort-by" class="block text-sm font-medium text-gray-700 mb-1">Sort By</label>
          <select
            id="sort-by"
            bind:value={sortBy}
            class="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
          >
            <option value="submittedAt">Submitted Date</option>
            <option value="updatedAt">Updated Date</option>
            <option value="firstName">First Name</option>
            <option value="lastName">Last Name</option>
            <option value="company">Company</option>
            <option value="status">Status</option>
          </select>
        </div>
        <div>
          <label for="sort-order" class="block text-sm font-medium text-gray-700 mb-1">Order</label>
          <select
            id="sort-order"
            bind:value={sortOrder}
            class="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
          >
            <option value="desc">Newest First</option>
            <option value="asc">Oldest First</option>
          </select>
        </div>
      </div>
    </div>

    <!-- Results Info -->
    <div class="mb-4">
      <p class="text-gray-600">Showing {filteredSubmissions.length} of {data.submissions.length} submissions</p>
    </div>

    <!-- Submissions Table -->
    <div class="bg-white shadow rounded-lg overflow-hidden">
      <div class="overflow-x-auto">
        <table class="min-w-full divide-y divide-gray-200">
          <thead class="bg-gray-50">
            <tr>
              <th class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Contact</th>
              <th class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Company</th>
              <th class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Status</th>
              <th class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Funding</th>
              <th class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Credit Info</th>
              <th class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Submitted</th>
              <th class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Actions</th>
            </tr>
          </thead>
          <tbody class="bg-white divide-y divide-gray-200">
            {#each filteredSubmissions as submission}
              <tr class="hover:bg-gray-50">
                <td class="px-6 py-4 whitespace-nowrap">
                  <div class="flex flex-col">
                    <div class="text-sm font-medium text-gray-900">
                      {submission.firstName} {submission.lastName}
                    </div>
                    <div class="text-sm text-gray-500">{submission.email}</div>
                    {#if submission.phone}
                      <div class="text-sm text-gray-500">{submission.phone}</div>
                    {/if}
                  </div>
                </td>
                <td class="px-6 py-4 whitespace-nowrap">
                  <div class="flex flex-col">
                    <div class="text-sm font-medium text-gray-900">{submission.company}</div>
                    {#if submission.revenue}
                      <div class="text-sm text-gray-500">{getRevenueDisplay(submission.revenue)}</div>
                    {/if}
                  </div>
                </td>
                <td class="px-6 py-4 whitespace-nowrap">
                  <select 
                    value={submission.status}
                    on:change={(e) => updateSubmissionStatus(submission._id, (e.target as HTMLSelectElement).value)}
                    class="text-xs px-2 py-1 border rounded {statusColors[submission.status]} bg-transparent cursor-pointer hover:bg-opacity-80"
                    disabled={isLoading}
                  >
                    <option value="pending">Pending</option>
                    <option value="reviewing">Reviewing</option>
                    <option value="contacted">Contacted</option>
                    <option value="qualified">Qualified</option>
                    <option value="disqualified">Disqualified</option>
                    <option value="closed">Closed</option>
                  </select>
                  {#if submission.assignedTo}
                    <div class="text-xs text-gray-500 mt-1">Assigned: {submission.assignedTo}</div>
                  {/if}
                </td>
                <td class="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                  <div class="flex flex-col">
                    {#if submission.fundingType}
                      <div>{getFundingTypeDisplay(submission.fundingType)}</div>
                    {/if}
                    {#if submission.estimatedFundingAmount}
                      <div class="text-green-600 font-medium">{formatCurrency(submission.estimatedFundingAmount)}</div>
                    {/if}
                  </div>
                </td>
                <td class="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                  <div class="flex flex-col">
                    {#if submission.creditScore}
                      <div>{getCreditScoreDisplay(submission.creditScore)}</div>
                    {/if}
                    {#if submission.negativeMarks && submission.negativeMarks !== 'none'}
                      <div class="text-red-600 text-xs">Has negative marks</div>
                    {/if}
                  </div>
                </td>
                <td class="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                  <div class="flex flex-col">
                    <div>{formatDate(submission.submittedAt)}</div>
                    {#if submission.followUpDate}
                      <div class="text-xs text-blue-600">Follow-up: {formatDate(submission.followUpDate)}</div>
                    {/if}
                  </div>
                </td>
                <td class="px-6 py-4 whitespace-nowrap text-sm font-medium">
                  <div class="flex space-x-2">
                    <button 
                      on:click={() => handleView(submission)}
                      class="text-blue-600 hover:text-blue-900 transition-colors px-2 py-1 rounded hover:bg-blue-50"
                      disabled={isLoading}
                    >
                      View
                    </button>
                    <button 
                      on:click={() => handleEdit(submission)}
                      class="text-green-600 hover:text-green-900 transition-colors px-2 py-1 rounded hover:bg-green-50"
                      disabled={isLoading}
                    >
                      Edit
                    </button>
                    <button 
                      on:click={() => handleDelete(submission)}
                      class="text-red-600 hover:text-red-900 transition-colors px-2 py-1 rounded hover:bg-red-50"
                      disabled={isLoading}
                    >
                      Delete
                    </button>
                  </div>
                </td>
              </tr>
            {/each}
          </tbody>
        </table>
      </div>
      
      {#if filteredSubmissions.length === 0}
        <div class="text-center py-12">
          <div class="text-gray-500 text-lg">No submissions found</div>
          <div class="text-gray-400 text-sm mt-2">Try adjusting your search or filter criteria</div>
        </div>
      {/if}
    </div>
  </div>
</div>

<!-- Loading Overlay -->
{#if isLoading}
  <div class="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
    <div class="bg-white p-6 rounded-lg shadow-lg">
      <div class="flex items-center space-x-3">
        <div class="animate-spin rounded-full h-6 w-6 border-b-2 border-blue-600"></div>
        <span class="text-gray-700">Processing...</span>
      </div>
    </div>
  </div>
{/if}

<!-- Notification -->
{#if notification.show}
  <div class="fixed top-4 right-4 z-50 max-w-sm w-full">
    <div class="bg-white border-l-4 p-4 shadow-lg rounded-r-lg {notification.type === 'success' ? 'border-green-500' : 'border-red-500'}">
      <div class="flex">
        <div class="flex-shrink-0">
          {#if notification.type === 'success'}
            <svg class="h-5 w-5 text-green-400" fill="currentColor" viewBox="0 0 20 20">
              <path fill-rule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clip-rule="evenodd"/>
            </svg>
          {:else}
            <svg class="h-5 w-5 text-red-400" fill="currentColor" viewBox="0 0 20 20">
              <path fill-rule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zM8.707 7.293a1 1 0 00-1.414 1.414L8.586 10l-1.293 1.293a1 1 0 101.414 1.414L10 11.414l1.293 1.293a1 1 0 001.414-1.414L11.414 10l1.293-1.293a1 1 0 00-1.414-1.414L10 8.586 8.707 7.293z" clip-rule="evenodd"/>
            </svg>
          {/if}
        </div>
        <div class="ml-3">
          <p class="text-sm text-gray-700">{notification.message}</p>
        </div>
        <div class="ml-auto pl-3">
          <button 
            on:click={() => notification = { show: false, message: '', type: 'success' }}
            class="text-gray-400 hover:text-gray-600"
          >
            <svg class="h-4 w-4" fill="currentColor" viewBox="0 0 20 20">
              <path fill-rule="evenodd" d="M4.293 4.293a1 1 0 011.414 0L10 8.586l4.293-4.293a1 1 0 111.414 1.414L11.414 10l4.293 4.293a1 1 0 01-1.414 1.414L10 11.414l-4.293 4.293a1 1 0 01-1.414-1.414L8.586 10 4.293 5.707a1 1 0 010-1.414z" clip-rule="evenodd"/>
            </svg>
          </button>
        </div>
      </div>
    </div>
  </div>
{/if}

<!-- Delete Confirmation Modal -->
{#if showDeleteConfirm && selectedSubmission}
  <div class="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
    <div class="bg-white p-6 rounded-lg shadow-lg max-w-md w-full mx-4">
      <div class="flex items-center justify-center w-12 h-12 mx-auto bg-red-100 rounded-full mb-4">
        <svg class="w-6 h-6 text-red-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-2.5L13.732 4c-.77-.833-1.964-.833-2.732 0L4.082 16.5c-.77.833.192 2.5 1.732 2.5z"/>
        </svg>
      </div>
      
      <h3 class="text-lg font-medium text-gray-900 text-center mb-2">Delete Submission</h3>
      <p class="text-sm text-gray-500 text-center mb-6">
        Are you sure you want to delete the submission from <strong>{selectedSubmission.firstName} {selectedSubmission.lastName}</strong> 
        at <strong>{selectedSubmission.company}</strong>? This action cannot be undone.
      </p>
      
      <div class="flex space-x-3">
        <button
          on:click={() => { showDeleteConfirm = false; selectedSubmission = null; }}
          class="flex-1 px-4 py-2 text-sm font-medium text-gray-700 bg-white border border-gray-300 rounded-md hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-blue-500"
          disabled={isLoading}
        >
          Cancel
        </button>
        <button
          on:click={confirmDelete}
          class="flex-1 px-4 py-2 text-sm font-medium text-white bg-red-600 border border-transparent rounded-md hover:bg-red-700 focus:outline-none focus:ring-2 focus:ring-red-500"
          disabled={isLoading}
        >
          {isLoading ? 'Deleting...' : 'Delete'}
        </button>
      </div>
    </div>
  </div>
{/if}

<!-- Change Password Modal -->
{#if showChangePassword}
  <div class="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
    <div class="bg-white p-6 rounded-lg shadow-lg max-w-md w-full mx-4">
      <div class="flex items-center justify-center w-12 h-12 mx-auto bg-blue-100 rounded-full mb-4">
        <svg class="w-6 h-6 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 7a2 2 0 012 2m4 0a6 6 0 01-7.743 5.743L11 17H9v2H7v2H4a1 1 0 01-1-1v-3.586l8.414-8.414A6 6 0 0119 9z"/>
        </svg>
      </div>
      
      <h3 class="text-lg font-medium text-gray-900 text-center mb-4">Change Password</h3>
      
      {#if passwordError}
        <div class="mb-4 p-3 bg-red-50 border border-red-200 rounded-md">
          <p class="text-sm text-red-600">{passwordError}</p>
        </div>
      {/if}

      <div class="space-y-4">
        <div>
          <label for="currentPassword" class="block text-sm font-medium text-gray-700 mb-1">Current Password</label>
          <input
            type="password"
            id="currentPassword"
            bind:value={passwordForm.currentPassword}
            class="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            placeholder="Enter current password"
            disabled={isChangingPassword}
          />
        </div>

        <div>
          <label for="newPassword" class="block text-sm font-medium text-gray-700 mb-1">New Password</label>
          <input
            type="password"
            id="newPassword"
            bind:value={passwordForm.newPassword}
            class="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            placeholder="Enter new password (min 6 characters)"
            disabled={isChangingPassword}
          />
        </div>

        <div>
          <label for="confirmPassword" class="block text-sm font-medium text-gray-700 mb-1">Confirm New Password</label>
          <input
            type="password"
            id="confirmPassword"
            bind:value={passwordForm.confirmPassword}
            class="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            placeholder="Confirm new password"
            disabled={isChangingPassword}
          />
        </div>
      </div>
      
      <div class="flex space-x-3 mt-6">
        <button
          on:click={closePasswordModal}
          class="flex-1 px-4 py-2 text-sm font-medium text-gray-700 bg-white border border-gray-300 rounded-md hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-blue-500"
          disabled={isChangingPassword}
        >
          Cancel
        </button>
        <button
          on:click={handleChangePassword}
          class="flex-1 px-4 py-2 text-sm font-medium text-white bg-blue-600 border border-transparent rounded-md hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-500 disabled:opacity-50"
          disabled={isChangingPassword}
        >
          {isChangingPassword ? 'Changing...' : 'Change Password'}
        </button>
      </div>
    </div>
  </div>
{/if}

<style>
  /* Custom styles for better mobile responsiveness */
  @media (max-width: 768px) {
    .overflow-x-auto {
      scrollbar-width: thin;
      scrollbar-color: #cbd5e0 #f7fafc;
    }
    
    .overflow-x-auto::-webkit-scrollbar {
      height: 6px;
    }
    
    .overflow-x-auto::-webkit-scrollbar-track {
      background: #f7fafc;
    }
    
    .overflow-x-auto::-webkit-scrollbar-thumb {
      background: #cbd5e0;
      border-radius: 3px;
    }
  }
  
  /* Select dropdown styling */
  select option {
    background: white;
    color: black;
  }
</style>
