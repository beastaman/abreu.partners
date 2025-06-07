<script lang="ts">
  import Icon from "$lib/components/Icon.svelte";
  import Nav from "$lib/components/Nav.svelte";
  import Label from "$lib/components/ui/label.svelte";
  import Select from "$lib/components/ui/select.svelte";
  import SelectItem from "$lib/components/ui/select-item.svelte";
  import { enhance } from "$app/forms";
  import type { ActionData } from "./$types";

  const form = $props<{ form?: ActionData }>();

  // Form state
  let formData = $state({
    firstName: "",
    lastName: "",
    email: "",
    phone: "",
    company: "",
    revenue: "",
    fundingType: "",
    message: "",
    creditScore: "",
    negativeMarks: "",
    creditLimits: "",
    creditUtilization: "",
  });

  // Quiz state
  let currentQuestion = $state(0);
  let isSubmitting = $state(false);
  let submissionId = $state<string | null>(null);
  
  // UI state for success/error messages
  let showSuccessMessage = $state(false);
  let showErrorMessage = $state(false);
  let errorMessage = $state('');
  
  // Request state management
  let pendingRequest = $state(false);
  let retryCount = $state(0);
  const maxRetries = 3;

  // Define questions structure
  const questions = [
    {
      id: 'application',
      title: "Request a Consultation",
      subtitle: "Fill out the form below and we'll get back to you within 24 hours to discuss your funding options.",
      type: 'form',
      fields: [
        {
          id: 'firstName',
          label: 'First Name',
          type: 'text',
          required: true,
          placeholder: 'Enter your first name'
        },
        {
          id: 'lastName',
          label: 'Last Name',
          type: 'text',
          required: true,
          placeholder: 'Enter your last name'
        },
        {
          id: 'email',
          label: 'Email',
          type: 'email',
          required: true,
          placeholder: 'Enter your email address'
        },
        {
          id: 'phone',
          label: 'Phone Number',
          type: 'tel',
          required: false,
          placeholder: 'Enter your phone number (optional)'
        },
        {
          id: 'company',
          label: 'Company Name',
          type: 'text',
          required: true,
          placeholder: 'Enter your company name'
        },
        {
          id: 'revenue',
          label: 'Annual Revenue',
          type: 'select',
          required: false,
          placeholder: 'Select revenue range',
          options: [
            { value: '150k-500k', label: '$150K - $500K' },
            { value: '500k-1m', label: '$500K - $1M' },
            { value: '1m-5m', label: '$1M - $5M' },
            { value: '5m-10m', label: '$5M - $10M' },
            { value: '10m+', label: '$10M+' }
          ]
        },
        {
          id: 'fundingType',
          label: 'Funding Type Needed',
          type: 'select',
          required: false,
          placeholder: 'Select funding type',
          options: [
            { value: 'credit-cards', label: 'Business Credit Cards' },
            { value: 'line-of-credit', label: 'Line of Credit' },
            { value: 'equipment', label: 'Equipment Financing' },
            { value: 'working-capital', label: 'Working Capital' },
            { value: 'growth-capital', label: 'Growth Capital' },
            { value: 'not-sure', label: 'Not Sure' }
          ]
        },
        {
          id: 'message',
          label: 'Tell us about your funding needs',
          type: 'textarea',
          required: false,
          placeholder: 'Describe your business goals and funding requirements...'
        }
      ]
    },
    {
      id: 'creditScore',
      title: "What's your current credit score?",
      subtitle: "This helps us find the best funding options for your situation.",
      type: 'single-choice',
      field: {
        id: 'creditScore',
        label: 'Credit Score Range',
        type: 'radio',
        required: true,
        options: [
          { value: 'excellent', label: 'Excellent (750+)', description: 'Outstanding credit history' },
          { value: 'very-good', label: 'Very Good (700-749)', description: 'Above average credit' },
          { value: 'good', label: 'Good (650-699)', description: 'Near or slightly above average' },
          { value: 'fair', label: 'Fair (600-649)', description: 'Below average credit' },
          { value: 'poor', label: 'Poor (Below 600)', description: 'Well below average credit' }
        ]
      }
    },
    {
      id: 'negativeMarks',
      title: "Do you have any negative marks on your credit report?",
      subtitle: "This information helps us match you with the most suitable lenders.",
      type: 'single-choice',
      field: {
        id: 'negativeMarks',
        label: 'Negative Credit Marks',
        type: 'radio',
        required: true,
        options: [
          { value: 'none', label: 'No negative marks', description: 'Clean credit history' },
          { value: 'collections', label: 'Collections', description: 'Accounts sent to collection agencies' },
          { value: 'bankruptcy', label: 'Bankruptcy', description: 'Chapter 7 or Chapter 13 bankruptcy' },
          { value: 'repossession', label: 'Repossession', description: 'Vehicle or property repossession' },
          { value: 'foreclosure', label: 'Foreclosure', description: 'Home foreclosure' },
          { value: 'multiple', label: 'Multiple issues', description: 'More than one type of negative mark' }
        ]
      }
    },
    {
      id: 'creditLimits',
      title: "What are your total personal credit limits?",
      subtitle: "This includes all credit cards and personal lines of credit combined.",
      type: 'single-choice',
      field: {
        id: 'creditLimits',
        label: 'Total Credit Limits',
        type: 'radio',
        required: true,
        options: [
          { value: 'under-10k', label: 'Under $10,000', description: 'Limited available credit' },
          { value: '10k-25k', label: '$10,000 - $25,000', description: 'Low to moderate credit limits' },
          { value: '25k-50k', label: '$25,000 - $50,000', description: 'Moderate credit limits' },
          { value: '50k-100k', label: '$50,000 - $100,000', description: 'Good credit limits' },
          { value: '100k-250k', label: '$100,000 - $250,000', description: 'High credit limits' },
          { value: 'over-250k', label: 'Over $250,000', description: 'Very high credit limits' }
        ]
      }
    },
    {
      id: 'creditUtilization',
      title: "What is your personal credit utilization?",
      subtitle: "Credit utilization is the percentage of your available credit that you're using.",
      type: 'single-choice',
      field: {
        id: 'creditUtilization',
        label: 'Credit Utilization Range',
        type: 'radio',
        required: true,
        options: [
          { value: '0-5', label: '0% - 5%', description: 'Excellent utilization ratio' },
          { value: '5-25', label: '5% - 25%', description: 'Good utilization ratio' },
          { value: '25-49', label: '25% - 49%', description: 'Fair utilization ratio' },
          { value: '50-74', label: '50% - 74%', description: 'High utilization ratio' },
          { value: '75-100', label: '75% - 100%', description: 'Very high utilization ratio' }
        ]
      }
    }
  ];

  // Handle input changes
  function handleInputChange(field: string, value: string) {
    formData = { ...formData, [field]: value };
  }

  // Handle form submission with enhance
  function handleEnhanceSubmit() {
    return async ({ result, update }: { result: any, update: any }) => {
      pendingRequest = false;
      
      if (result.type === 'success' && result.data) {
        // Reset retry count on success
        retryCount = 0;
        
        // Store the submission ID from the response
        if (result.data.submissionId) {
          submissionId = result.data.submissionId;
          console.log('Submission ID received:', submissionId);
        }
        
        // If not the final step, advance to next question
        if (currentQuestion < questions.length - 1) {
          currentQuestion++;
          console.log('Advanced to question:', currentQuestion);
        } else {
          // Final submission complete - show success state
          console.log('Final submission completed!');
          showSuccessMessage = true;
        }
      } else if (result.type === 'failure') {
        console.error('Submission failed:', result.data);
        
        // Check if server says to reset form (submission not found)
        if (result.data?.resetForm) {
          console.log('Server requested form reset - clearing submission state');
          submissionId = null;
          currentQuestion = 0;
          showErrorMessage = true;
          errorMessage = result.data.error || 'Please restart your application.';
        } else {
          // Regular error - show message and allow retry
          showErrorMessage = true;
          errorMessage = result.data?.error || 'An error occurred during submission';
          
          // Auto-retry for network errors (but not validation errors)
          if (result.status >= 500 && retryCount < maxRetries) {
            retryCount++;
            console.log(`Auto-retrying submission (attempt ${retryCount}/${maxRetries})`);
            setTimeout(() => {
              if (!pendingRequest) {
                handleContinue();
              }
            }, 2000 * retryCount); // Exponential backoff
            return;
          }
        }
      }
      
      // Always update the form state
      await update();
      isSubmitting = false;
    };
  }

  // Handle continue button click - triggers form submission
  function handleContinue() {
    // Prevent concurrent requests
    if (pendingRequest || isSubmitting) {
      console.log('Request already in progress, ignoring click');
      return;
    }
    
    // Clear any previous error messages
    showErrorMessage = false;
    errorMessage = '';
    
    const currentQ = questions[currentQuestion];
    
    // Validate required fields for current question
    let isValid = true;
    
    if (currentQ.type === 'form' && currentQ.fields) {
      const requiredFields = currentQ.fields.filter(field => field.required);
      isValid = requiredFields.every(field => {
        const value = formData[field.id as keyof typeof formData];
        return value && value.toString().trim() !== '';
      });
      
      console.log('Form validation:', { requiredFields: requiredFields.map(f => f.id), isValid, formData });
    } else if (currentQ.type === 'single-choice' && currentQ.field) {
      if (currentQ.field.required) {
        const value = formData[currentQ.field.id as keyof typeof formData];
        isValid = !!(value && value.toString().trim() !== '');
      }
      
      console.log('Single choice validation:', { fieldId: currentQ.field.id, isValid, value: formData[currentQ.field.id as keyof typeof formData] });
    }
    
    if (!isValid) {
      console.log('Validation failed, not proceeding');
      return;
    }

    // Set submitting and pending state
    isSubmitting = true;
    pendingRequest = true;
    console.log('Triggering form submission...');
    
    // Submit the form programmatically
    const form = document.querySelector('form') as HTMLFormElement;
    if (form) {
      form.requestSubmit();
    }
  }

  // Get current question data
  const currentQuestionData = $derived(questions[currentQuestion]);
</script>

<div class="flex flex-col min-h-screen">
  <!-- Hero Section -->
  <section class="relative bg-gradient-to-br from-slate-50 to-blue-50 py-20">
    <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div class="text-center">
        <h1 class="text-4xl font-bold text-slate-900 sm:text-5xl lg:text-6xl">
          Get <span class="text-blue-600">Started Today</span>
        </h1>
        <p class="mt-6 text-xl text-slate-600 max-w-3xl mx-auto">
          Ready to unlock your business's financial potential? Let's discuss your funding needs and find the perfect
          solution for your growth.
        </p>
      </div>
    </div>
  </section>

  <!-- Contact Form and Info -->
  <section class="py-20 bg-white">
    <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div class="grid grid-cols-1 lg:grid-cols-3 gap-12">
        <!-- Contact Form -->
        <div class="lg:col-span-2">
          <div class="border-0 shadow-lg bg-white rounded-lg">
            <div class="p-6">
              <div class="flex items-center justify-between mb-4">
                <div>
                  <h2 class="text-2xl font-semibold">{currentQuestionData.title}</h2>
                  <p class="text-slate-600">{currentQuestionData.subtitle}</p>
                </div>
                {#if currentQuestion > 0}
                  <div class="text-sm text-slate-500">
                    {currentQuestion + 1} of {questions.length}
                  </div>
                {/if}
              </div>
              
              <!-- Progress bar - only show after first question -->
              {#if currentQuestion > 0}
                <div class="w-full bg-slate-200 rounded-full h-2 mb-6">
                  <div 
                    class="bg-blue-600 h-2 rounded-full transition-all duration-300 ease-out"
                    style="width: {((currentQuestion + 1) / questions.length) * 100}%"
                  ></div>
                </div>
              {/if}
            </div>
            
            <div class="px-6 pb-6">
              {#if showErrorMessage}
                <div class="p-3 bg-red-100 text-red-700 rounded-md mb-6">
                  {errorMessage}
                </div>
              {/if}
              
              {#if form?.error}
                <div class="p-3 bg-red-100 text-red-700 rounded-md mb-6">
                  {form.error}
                </div>
              {/if}
              
              {#if form?.success}
                <div class="p-3 bg-green-100 text-green-700 rounded-md mb-6">
                  {form.message}
                </div>
              {/if}

              {#if showSuccessMessage}
                <!-- Success Message UI -->
                <div class="text-center py-12">
                  <div class="mx-auto flex items-center justify-center h-16 w-16 rounded-full bg-green-100 mb-6">
                    <svg class="h-8 w-8 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 13l4 4L19 7"></path>
                    </svg>
                  </div>
                  <h3 class="text-2xl font-semibold text-slate-900 mb-4">Application Submitted Successfully!</h3>
                  <p class="text-slate-600 mb-6 max-w-md mx-auto">
                    Thank you for your submission. Our team will review your application and get back to you within 24 hours.
                  </p>
                  <div class="space-y-2 text-sm text-slate-500">
                    <p>Submission ID: <span class="font-mono font-medium">{submissionId}</span></p>
                    <p>We've sent a confirmation email to <span class="font-medium">{formData.email}</span></p>
                  </div>
                  <div class="mt-8">
                    <button
                      type="button"
                      on:click={() => { 
                        showSuccessMessage = false; 
                        currentQuestion = 0; 
                        submissionId = null; 
                        retryCount = 0;
                        pendingRequest = false;
                        showErrorMessage = false;
                        errorMessage = '';
                        Object.keys(formData).forEach(key => formData[key as keyof typeof formData] = ''); 
                      }}
                      class="inline-flex items-center px-6 py-3 border border-slate-300 text-base font-medium rounded-md text-slate-700 bg-white hover:bg-slate-50 transition-colors"
                    >
                      Submit Another Application
                    </button>
                  </div>
                </div>
              {:else}
                <!-- Question Content with Key Block for Transitions -->
               {#key currentQuestion}
                 <form method="POST" use:enhance={handleEnhanceSubmit} class="space-y-6 animate-fade-in">
                   <!-- Hidden fields for tracking submission -->
                   {#if submissionId}
                     <input type="hidden" name="submissionId" value={submissionId} />
                   {/if}
                   <input type="hidden" name="stepType" value={currentQuestionData.id} />
                   
                   {#if currentQuestionData.type === 'form' && currentQuestionData.fields}
                     <!-- Multi-field form layout -->
                     <div class="space-y-6">
                       <div class="grid grid-cols-1 sm:grid-cols-2 gap-4">
                         {#each currentQuestionData.fields.slice(0, 4) as field}
                           <div>
                             <Label for={field.id}>{field.label}{field.required ? ' *' : ''}</Label>
                             <input
                               id={field.id}
                               name={field.id}
                               type={field.type}
                               value={formData[field.id as keyof typeof formData]}
                               required={field.required}
                               placeholder={field.placeholder}
                               class="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background file:border-0 file:bg-transparent file:text-sm file:font-medium placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50"
                               on:input={(e) => handleInputChange(field.id, e.currentTarget.value)}
                             />
                           </div>
                         {/each}
                       </div>
                       
                       {#each currentQuestionData.fields.slice(4) as field}
                         <div>
                           <Label for={field.id}>{field.label}{field.required ? ' *' : ''}</Label>
                           {#if field.type === 'select'}
                             <Select 
                               id={field.id}
                               name={field.id}
                               value={formData[field.id as keyof typeof formData]}
                               placeholder={field.placeholder}
                               onValueChange={(value: string) => handleInputChange(field.id, value)}
                             >
                               {#each field.options || [] as option}
                                 <SelectItem value={option.value}>{option.label}</SelectItem>
                               {/each}
                             </Select>
                           {:else if field.type === 'textarea'}
                             <textarea
                               id={field.id}
                               name={field.id}
                               rows={4}
                               value={formData[field.id as keyof typeof formData]}
                               placeholder={field.placeholder}
                               class="flex min-h-[80px] w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50"
                               on:input={(e) => handleInputChange(field.id, e.currentTarget.value)}
                             ></textarea>
                           {:else}
                             <input
                               id={field.id}
                               name={field.id}
                               type={field.type}
                               value={formData[field.id as keyof typeof formData]}
                               required={field.required}
                               placeholder={field.placeholder}
                               class="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background file:border-0 file:bg-transparent file:text-sm file:font-medium placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50"
                               on:input={(e) => handleInputChange(field.id, e.currentTarget.value)}
                             />
                           {/if}
                         </div>
                       {/each}
                     </div>
                   {:else if currentQuestionData.type === 'single-choice' && currentQuestionData.field}
                     <!-- Single choice radio button layout -->
                     <div class="space-y-4">
                       {#each currentQuestionData.field.options || [] as option}
                         <label class="flex items-start space-x-4 p-4 border border-slate-200 rounded-lg hover:border-blue-300 hover:bg-blue-50 cursor-pointer transition-all duration-200 group">
                           <input
                             type="radio"
                             name={currentQuestionData.field.id}
                             value={option.value}
                             bind:group={formData[currentQuestionData.field.id as keyof typeof formData]}
                             on:change={() => handleInputChange(currentQuestionData.field.id, option.value)}
                             class="mt-1 h-4 w-4 text-blue-600 focus:ring-blue-500 border-gray-300"
                           />
                           <div class="flex-1">
                             <div class="font-medium text-slate-900 group-hover:text-blue-900">{option.label}</div>
                             {#if option.description}
                               <div class="text-sm text-slate-500 group-hover:text-blue-700">{option.description}</div>
                             {/if}
                           </div>
                         </label>
                       {/each}
                     </div>
                   {/if}

                                     <div class="pt-4">
                     {#if currentQuestion > 0}
                       <div class="flex justify-start mb-4">
                         <button
                           type="button"
                           on:click={() => currentQuestion--}
                           class="inline-flex items-center px-4 py-2 text-sm font-medium text-slate-600 hover:text-slate-800 transition-colors"
                         >
                           <svg class="w-4 h-4 mr-2 rotate-180" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                             <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 5l7 7-7 7"></path>
                           </svg>
                           Back
                         </button>
                       </div>
                     {/if}

                     <button
                       type="button"
                       on:click={handleContinue}
                       disabled={isSubmitting}
                       class="inline-flex w-full justify-center items-center rounded-md text-lg font-medium ring-offset-background transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50 bg-slate-900 text-white hover:bg-slate-800 hover:scale-105 h-11 px-8 py-3 group"
                     >
                       {#if isSubmitting}
                         <svg class="animate-spin -ml-1 mr-3 h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                           <circle class="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" stroke-width="4"></circle>
                           <path class="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                         </svg>
                         {#if retryCount > 0}
                           Retrying... ({retryCount}/{maxRetries})
                         {:else}
                           Submitting...
                         {/if}
                       {:else if currentQuestion < questions.length - 1}
                         Continue
                         <svg class="w-5 h-5 ml-2 transition-transform group-hover:translate-x-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                           <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 5l7 7-7 7"></path>
                         </svg>
                       {:else}
                         Submit Application
                         <svg class="w-5 h-5 ml-2 transition-transform group-hover:translate-x-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                           <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 13l4 4L19 7"></path>
                         </svg>
                       {/if}
                     </button>
                   </div>
                </form>
              {/key}
              {/if}
            </div>
          </div>
        </div>

        <!-- Contact Information -->
        <div class="space-y-8">
          <div class="border-0 shadow-lg bg-white rounded-lg">
            <div class="p-6">
              <h3 class="text-xl font-semibold">Contact Information</h3>
            </div>
            <div class="px-6 pb-6 space-y-6">
              <div class="flex items-start space-x-4">
                <div class="w-10 h-10 bg-blue-100 rounded-lg flex items-center justify-center flex-shrink-0">
                  <Icon name="Phone" class="h-5 w-5 text-blue-600" />
                </div>
                <div>
                  <h4 class="font-semibold text-slate-900">Phone</h4>
                  <p class="text-slate-600">Call us for immediate assistance</p>
                  <p class="text-blue-600 font-medium">(781) 874-4380</p>
                </div>
              </div>

              <div class="flex items-start space-x-4">
                <div class="w-10 h-10 bg-green-100 rounded-lg flex items-center justify-center flex-shrink-0">
                  <Icon name="Mail" class="h-5 w-5 text-green-600" />
                </div>
                <div>
                  <h4 class="font-semibold text-slate-900">Email</h4>
                  <p class="text-slate-600">Send us your questions</p>
                  <p class="text-green-600 font-medium">info@peconsulting.com</p>
                </div>
              </div>

              <div class="flex items-start space-x-4">
                <div class="w-10 h-10 bg-purple-100 rounded-lg flex items-center justify-center flex-shrink-0">
                  <Icon name="Clock" class="h-5 w-5 text-purple-600" />
                </div>
                <div>
                  <h4 class="font-semibold text-slate-900">Business Hours</h4>
                  <p class="text-slate-600">Monday - Friday</p>
                  <p class="text-purple-600 font-medium">9:00 AM - 6:00 PM EST</p>
                </div>
              </div>
            </div>
          </div>

          <div class="border-0 shadow-lg bg-gradient-to-br from-blue-50 to-blue-100 rounded-lg">
            <div class="p-6">
              <h3 class="text-lg font-semibold text-slate-900 mb-4">Why Choose PE Consulting?</h3>
              <ul class="space-y-3 text-sm text-slate-700">
                <li class="flex items-center">
                  <div class="w-2 h-2 bg-blue-600 rounded-full mr-3"></div>
                  162+ successful client placements
                </li>
                <li class="flex items-center">
                  <div class="w-2 h-2 bg-blue-600 rounded-full mr-3"></div>
                  0% interest options available
                </li>
                <li class="flex items-center">
                  <div class="w-2 h-2 bg-blue-600 rounded-full mr-3"></div>
                  Support for high-risk industries
                </li>
                <li class="flex items-center">
                  <div class="w-2 h-2 bg-blue-600 rounded-full mr-3"></div>
                  $150K to $10M revenue range
                </li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </div>
  </section>

  <!-- Footer -->
  <footer class="bg-slate-900 text-white">
    <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <div class="grid grid-cols-1 md:grid-cols-4 gap-8">
        <div class="col-span-1 md:col-span-2">
          <h3 class="text-2xl font-bold mb-4">PE Consulting</h3>
          <p class="text-slate-300 mb-4">
            Empowering businesses with strategic funding solutions. From launch to scale, we're your partner in
            financial success.
          </p>
        </div>
        <div>
          <h4 class="text-lg font-semibold mb-4">Quick Links</h4>
          <ul class="space-y-2">
            <li>
              <a href="/about" class="text-slate-300 hover:text-white transition-colors">
                About Us
              </a>
            </li>
            <li>
              <a href="/services" class="text-slate-300 hover:text-white transition-colors">
                Services
              </a>
            </li>
            <li>
              <a href="/contact" class="text-slate-300 hover:text-white transition-colors">
                Contact
              </a>
            </li>
          </ul>
        </div>
        <div>
          <h4 class="text-lg font-semibold mb-4">Contact Info</h4>
          <p class="text-slate-300">
            Ready to discuss your funding needs?
            <br />
            <a href="/contact" class="text-blue-400 hover:text-blue-300 transition-colors">
              Get in touch today
            </a>
          </p>
        </div>
      </div>
      <div class="border-t border-slate-800 mt-8 pt-8 text-center">
        <p class="text-slate-400">© 2024 PE Consulting. All rights reserved.</p>
      </div>
    </div>
  </footer>
</div>

<style>
  .animate-fade-in {
    animation: fadeIn 0.3s ease-in-out;
  }
  
  @keyframes fadeIn {
    from {
      opacity: 0;
      transform: translateY(10px);
    }
    to {
      opacity: 1;
      transform: translateY(0);
    }
  }
</style>
