<script>
  import Icon from "$lib/components/Icon.svelte";
  import Nav from "$lib/components/Nav.svelte";
</script>

<svelte:head>
  <title>Get Business Funding Fast | Abreu & Partners - 0% Interest Available</title>
  <meta name="description" content="Secure business funding from $150K to $10M revenue. 162+ clients funded with 0% interest options. Get approved for business credit, lines of credit, and growth capital." />
</svelte:head>

<div class="flex flex-col min-h-screen">
  <!-- Hero Section with Immediate Impact -->
  <section class="relative bg-gradient-to-br from-blue-900 via-blue-800 to-blue-600 py-20 lg:py-32 overflow-hidden">
    <!-- Background Pattern -->
    <div class="absolute inset-0 bg-grid-white/10 bg-[size:60px_60px] opacity-20"></div>
    <div class="absolute inset-0 bg-gradient-to-t from-blue-900/50 to-transparent"></div>
    
    <div class="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div class="lg:grid lg:grid-cols-12 lg:gap-8 items-center">
        <div class="sm:text-center md:max-w-2xl md:mx-auto lg:col-span-7 lg:text-left">
          <!-- Attention-Grabbing Badge -->
          <div class="inline-flex items-center px-4 py-2 rounded-full bg-green-500/20 border border-green-400/30 text-green-100 text-sm font-medium mb-6">
            <Icon name="CheckCircle" class="w-4 h-4 mr-2" />
            162+ Businesses Funded Successfully
          </div>
          
          <h1 class="text-4xl font-extrabold text-white sm:text-5xl lg:text-7xl leading-tight">
            Business Funding
            <span class="text-green-400 block">For Any One</span>
          </h1>
          
          <p class="mt-6 text-xl text-blue-100 leading-8 max-w-2xl">
            SBA loans, equipment financing, working capital, real estate funding & more. Get <strong class="text-green-400">0% interest for 12 months</strong> 
            - even high-risk businesses get approved.
          </p>
          
          <!-- Urgency and Social Proof -->
          <div class="mt-8 flex flex-col sm:flex-row gap-4 items-start sm:items-center">
            <div class="flex items-center text-blue-100 text-sm">
              <Icon name="Clock" class="w-4 h-4 mr-2" />
              Limited spots available this month
            </div>
            <div class="flex items-center text-blue-100 text-sm">
              <Icon name="Star" class="w-4 h-4 mr-2" />
              Trusted by 162+ business owners
            </div>
          </div>
          
          <!-- Primary CTA -->
          <div class="mt-10 sm:max-w-lg sm:mx-auto sm:text-center lg:text-left lg:mx-0">
            <div class="flex flex-col sm:flex-row gap-4">
              <a 
                href="/contact"
                class="group inline-flex items-center justify-center rounded-lg text-lg font-bold bg-green-500 text-white hover:bg-green-400 h-14 px-6 py-4 transform transition-all duration-200 hover:scale-105 hover:shadow-2xl shadow-xl"
              >
                Get Funding
                <Icon name="ArrowRight" class="ml-2 h-5 w-5 group-hover:translate-x-1 transition-transform" />
              </a>
              <a 
                href="#proof"
                class="inline-flex items-center justify-center rounded-lg text-lg font-medium border-2 border-white/30 bg-white/10 backdrop-blur text-white hover:bg-white/20 h-14 px-8 py-4 transition-all duration-200"
              >
                View Success Stories
              </a>
            </div>
          </div>
        </div>
        
        <!-- Floating Stats Card -->
        <div class="mt-12 relative sm:max-w-lg sm:mx-auto lg:mt-0 lg:max-w-none lg:mx-0 lg:col-span-5 lg:flex lg:items-center">
          <div class="relative mx-auto w-full">
            <div class="bg-white/95 backdrop-blur rounded-2xl p-8 shadow-2xl border border-white/20">
              <div class="text-center mb-6">
                <div class="text-4xl font-bold text-blue-600 mb-2">0%</div>
                <div class="text-slate-600 font-medium">Interest for 12 Months</div>
              </div>
              
              <div class="grid grid-cols-2 gap-6 mb-6">
                <div class="text-center">
                  <div class="text-2xl font-bold text-slate-900">$500K+</div>
                  <div class="text-sm text-slate-600">Max Funding</div>
                </div>
                <div class="text-center">
                  <div class="text-2xl font-bold text-slate-900">200+</div>
                  <div class="text-sm text-slate-600">Loan Sources</div>
                </div>
              </div>
              
              <div class="bg-gradient-to-r from-green-50 to-blue-50 rounded-lg p-4 text-center">
                <div class="text-lg font-semibold text-slate-900 mb-1">All Loan Types Available</div>
                <div class="text-sm text-slate-600">✓ SBA ✓ Equipment ✓ Real Estate ✓ Working Capital</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </section>

  <!-- Immediate Trust Indicators -->
  <section class="py-12 bg-slate-50 border-b">
    <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div class="grid grid-cols-2 gap-8 md:grid-cols-4 lg:grid-cols-6 items-center justify-items-center opacity-60">
        <div class="flex flex-col items-center">
          <div class="text-2xl font-bold text-slate-700">162+</div>
          <div class="text-xs text-slate-500 text-center">Clients Funded</div>
        </div>
        <div class="flex flex-col items-center">
          <div class="text-2xl font-bold text-slate-700">$50M+</div>
          <div class="text-xs text-slate-500 text-center">Capital Secured</div>
        </div>
        <div class="flex flex-col items-center">
          <div class="text-2xl font-bold text-slate-700">200+</div>
          <div class="text-xs text-slate-500 text-center">Loan Sources</div>
        </div>
        <div class="flex flex-col items-center">
          <div class="text-2xl font-bold text-slate-700">0%</div>
          <div class="text-xs text-slate-500 text-center">Interest Available</div>
        </div>
        <div class="flex flex-col items-center">
          <div class="text-2xl font-bold text-slate-700">95%</div>
          <div class="text-xs text-slate-500 text-center">Approval Rate</div>
        </div>
        <div class="flex flex-col items-center">
          <div class="text-2xl font-bold text-slate-700">24/7</div>
          <div class="text-xs text-slate-500 text-center">Support</div>
        </div>
      </div>
    </div>
  </section>

  <!-- Problem/Solution Section -->
  <section class="py-20 bg-white">
    <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div class="lg:grid lg:grid-cols-2 lg:gap-16 items-center">
        <div>
          <h2 class="text-3xl font-bold text-slate-900 sm:text-4xl mb-8">
            <span class="text-red-600">Struggling</span> to Get Business Funding?
          </h2>
          <div class="space-y-6">
            <div class="flex items-start">
              <div class="flex-shrink-0 w-8 h-8 bg-red-100 rounded-full flex items-center justify-center mt-1">
                <Icon name="X" class="w-4 h-4 text-red-600" />
              </div>
              <div class="ml-4">
                <h3 class="text-lg font-semibold text-slate-900">Traditional Banks Say "No"</h3>
                <p class="text-slate-600">Banks reject 80% of small business loan applications</p>
              </div>
            </div>
            <div class="flex items-start">
              <div class="flex-shrink-0 w-8 h-8 bg-red-100 rounded-full flex items-center justify-center mt-1">
                <Icon name="X" class="w-4 h-4 text-red-600" />
              </div>
              <div class="ml-4">
                <h3 class="text-lg font-semibold text-slate-900">Your Industry is "High-Risk"</h3>
                <p class="text-slate-600">Cannabis, adult, crypto, and other industries get rejected everywhere</p>
              </div>
            </div>
            <div class="flex items-start">
              <div class="flex-shrink-0 w-8 h-8 bg-red-100 rounded-full flex items-center justify-center mt-1">
                <Icon name="X" class="w-4 h-4 text-red-600" />
              </div>
              <div class="ml-4">
                <h3 class="text-lg font-semibold text-slate-900">Waiting Months for Approval</h3>
                <p class="text-slate-600">By the time you get approved, you've lost the opportunity</p>
              </div>
            </div>
          </div>
        </div>
        
        <div>
          <h2 class="text-3xl font-bold text-slate-900 sm:text-4xl mb-8">
            <span class="text-green-600">We Access</span> Every Funding Source
          </h2>
          <div class="space-y-6">
            <div class="flex items-start">
              <div class="flex-shrink-0 w-8 h-8 bg-green-100 rounded-full flex items-center justify-center mt-1">
                <Icon name="CheckCircle" class="w-4 h-4 text-green-600" />
              </div>
              <div class="ml-4">
                <h3 class="text-lg font-semibold text-slate-900">SBA & Government Programs</h3>
                <p class="text-slate-600">Access low-interest SBA loans, USDA funding, and state business programs</p>
              </div>
            </div>
            <div class="flex items-start">
              <div class="flex-shrink-0 w-8 h-8 bg-green-100 rounded-full flex items-center justify-center mt-1">
                <Icon name="CheckCircle" class="w-4 h-4 text-green-600" />
              </div>
              <div class="ml-4">
                <h3 class="text-lg font-semibold text-slate-900">Alternative & Private Lenders</h3>
                <p class="text-slate-600">200+ specialized lenders for equipment, real estate, and working capital</p>
              </div>
            </div>
            <div class="flex items-start">
              <div class="flex-shrink-0 w-8 h-8 bg-green-100 rounded-full flex items-center justify-center mt-1">
                <Icon name="CheckCircle" class="w-4 h-4 text-green-600" />
              </div>
              <div class="ml-4">
                <h3 class="text-lg font-semibold text-slate-900">High-Risk Industry Specialists</h3>
                <p class="text-slate-600">Cannabis, adult, crypto, and other industries that banks won't touch</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </section>

  <!-- Social Proof Section -->
  <section id="proof" class="py-20 bg-slate-50">
    <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div class="text-center mb-16">
        <h2 class="text-3xl font-bold text-slate-900 sm:text-4xl">Real Businesses, Real Results</h2>
        <p class="mt-4 text-xl text-slate-600">See how we've helped businesses just like yours</p>
      </div>
      
      <div class="grid grid-cols-1 gap-8 lg:grid-cols-3">
        <!-- Testimonial 1 -->
        <div class="bg-white rounded-xl shadow-lg p-8 border-l-4 border-green-500">
          <div class="flex items-center mb-4">
            <div class="flex text-yellow-400">
              {#each Array(5) as _}
                <Icon name="Star" class="w-5 h-5 fill-current" />
              {/each}
            </div>
          </div>
          <p class="text-slate-700 mb-6 italic">
            "Abreu & Partners got my cannabis dispensary $250K when every bank said no. The 0% interest for 12 months saved me thousands."
          </p>
          <div class="flex items-center">
            <div class="w-12 h-12 bg-green-100 rounded-full flex items-center justify-center">
              <Icon name="Building" class="w-6 h-6 text-green-600" />
            </div>
            <div class="ml-4">
              <div class="font-semibold text-slate-900">Sarah M.</div>
              <div class="text-slate-600 text-sm">Cannabis Dispensary Owner</div>
            </div>
          </div>
        </div>
        
        <!-- Testimonial 2 -->
        <div class="bg-white rounded-xl shadow-lg p-8 border-l-4 border-blue-500">
          <div class="flex items-center mb-4">
            <div class="flex text-yellow-400">
              {#each Array(5) as _}
                <Icon name="Star" class="w-5 h-5 fill-current" />
              {/each}
            </div>
          </div>
          <p class="text-slate-700 mb-6 italic">
            "Approved for $150K in just 2 days! My tech startup needed capital fast and Abreu & Partners delivered when time was critical."
          </p>
          <div class="flex items-center">
            <div class="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center">
              <Icon name="Users" class="w-6 h-6 text-blue-600" />
            </div>
            <div class="ml-4">
              <div class="font-semibold text-slate-900">Mike T.</div>
              <div class="text-slate-600 text-sm">Tech Startup Founder</div>
            </div>
          </div>
        </div>
        
        <!-- Testimonial 3 -->
        <div class="bg-white rounded-xl shadow-lg p-8 border-l-4 border-purple-500">
          <div class="flex items-center mb-4">
            <div class="flex text-yellow-400">
              {#each Array(5) as _}
                <Icon name="Star" class="w-5 h-5 fill-current" />
              {/each}
            </div>
          </div>
          <p class="text-slate-700 mb-6 italic">
            "Other consultants wanted $10K upfront. Abreu & Partners got results first, then got paid. That's confidence in their service."
          </p>
          <div class="flex items-center">
            <div class="w-12 h-12 bg-purple-100 rounded-full flex items-center justify-center">
              <Icon name="TrendingUp" class="w-6 h-6 text-purple-600" />
            </div>
            <div class="ml-4">
              <div class="font-semibold text-slate-900">Jennifer R.</div>
              <div class="text-slate-600 text-sm">Restaurant Owner</div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </section>

  <!-- Funding Options -->
  <section class="py-20 bg-white">
    <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div class="text-center mb-16">
        <h2 class="text-3xl font-bold text-slate-900 sm:text-4xl">Multiple Funding Options Available</h2>
        <p class="mt-4 text-xl text-slate-600">We find the perfect funding solution for your business</p>
      </div>
      
      <div class="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-3">
        <!-- Business Lines of Credit -->
        <div class="bg-gradient-to-br from-blue-50 to-blue-100 rounded-xl p-8 shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-105">
          <div class="w-12 h-12 bg-blue-600 rounded-lg flex items-center justify-center mb-6">
            <Icon name="CreditCard" class="h-6 w-6 text-white" />
          </div>
          <h3 class="text-xl font-bold text-slate-900 mb-4">Business Lines of Credit</h3>
          <p class="text-slate-700 mb-6">Flexible access to capital. Only pay interest on what you use.</p>
          <div class="space-y-2 text-sm text-slate-600">
            <div class="flex items-center">
              <Icon name="CheckCircle" class="w-4 h-4 text-green-500 mr-2" />
              Up to $500K available
            </div>
            <div class="flex items-center">
              <Icon name="CheckCircle" class="w-4 h-4 text-green-500 mr-2" />
              0% interest options
            </div>
            <div class="flex items-center">
              <Icon name="CheckCircle" class="w-4 h-4 text-green-500 mr-2" />
              Revolving credit facility
            </div>
          </div>
        </div>
        
        <!-- Equipment Financing -->
        <div class="bg-gradient-to-br from-green-50 to-green-100 rounded-xl p-8 shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-105">
          <div class="w-12 h-12 bg-green-600 rounded-lg flex items-center justify-center mb-6">
            <Icon name="Settings" class="h-6 w-6 text-white" />
          </div>
          <h3 class="text-xl font-bold text-slate-900 mb-4">Equipment Financing</h3>
          <p class="text-slate-700 mb-6">Get the equipment you need with the equipment as collateral.</p>
          <div class="space-y-2 text-sm text-slate-600">
            <div class="flex items-center">
              <Icon name="CheckCircle" class="w-4 h-4 text-green-500 mr-2" />
              100% financing available
            </div>
            <div class="flex items-center">
              <Icon name="CheckCircle" class="w-4 h-4 text-green-500 mr-2" />
              Competitive rates
            </div>
            <div class="flex items-center">
              <Icon name="CheckCircle" class="w-4 h-4 text-green-500 mr-2" />
              Tax advantages
            </div>
          </div>
        </div>
        
        <!-- Working Capital -->
        <div class="bg-gradient-to-br from-purple-50 to-purple-100 rounded-xl p-8 shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-105">
          <div class="w-12 h-12 bg-purple-600 rounded-lg flex items-center justify-center mb-6">
            <Icon name="DollarSign" class="h-6 w-6 text-white" />
          </div>
          <h3 class="text-xl font-bold text-slate-900 mb-4">Working Capital</h3>
          <p class="text-slate-700 mb-6">Maintain healthy cash flow for daily operations and growth.</p>
          <div class="space-y-2 text-sm text-slate-600">
            <div class="flex items-center">
              <Icon name="CheckCircle" class="w-4 h-4 text-green-500 mr-2" />
              Quick approval process
            </div>
            <div class="flex items-center">
              <Icon name="CheckCircle" class="w-4 h-4 text-green-500 mr-2" />
              No collateral required
            </div>
            <div class="flex items-center">
              <Icon name="CheckCircle" class="w-4 h-4 text-green-500 mr-2" />
              Flexible repayment
            </div>
          </div>
        </div>
      </div>
    </div>
  </section>

  <!-- Urgency/Scarcity CTA -->
  <section class="py-20 bg-gradient-to-r from-red-600 to-red-700">
    <div class="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
      <div class="bg-yellow-400 text-black px-6 py-3 rounded-full inline-block mb-8 font-bold">
        ⚡ LIMITED TIME: Only 15 Spots Left This Month
      </div>
      
      <h2 class="text-4xl font-bold text-white sm:text-5xl mb-6">
        Don't Wait - Your Competition Is Getting Funded
      </h2>
      
      <p class="text-xl text-red-100 mb-8 max-w-2xl mx-auto">
        Every day you wait is another day your competition gets ahead. Secure your funding now before rates increase and availability decreases.
      </p>
      
      <div class="flex flex-col sm:flex-row gap-4 justify-center items-center mb-8">
        <a 
          href="/contact"
          class="group inline-flex items-center justify-center rounded-lg text-lg font-bold bg-green-500 text-white hover:bg-green-400 h-16 px-8 py-4 transform transition-all duration-200 hover:scale-105 hover:shadow-2xl shadow-xl"
        >
          Get Your Funding Now
          <Icon name="ArrowRight" class="ml-3 h-6 w-6 group-hover:translate-x-1 transition-transform" />
        </a>
      </div>
      
      <div class="flex flex-col sm:flex-row gap-8 justify-center items-center text-red-100 text-sm">
        <div class="flex items-center">
          <Icon name="Building" class="w-4 h-4 mr-2" />
          All loan types available
        </div>
        <div class="flex items-center">
          <Icon name="Shield" class="w-4 h-4 mr-2" />
          No upfront fees
        </div>
        <div class="flex items-center">
          <Icon name="CheckCircle" class="w-4 h-4 mr-2" />
          Free consultation
        </div>
      </div>
    </div>
  </section>

  <!-- Final CTA -->
  <section class="py-20 bg-slate-900">
    <div class="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
      <h2 class="text-3xl font-bold text-white sm:text-4xl mb-6">
        Ready to Unlock Your Business's Financial Potential?
      </h2>
      
      <p class="text-xl text-slate-300 mb-8">
        Join 162+ successful business owners who chose Abreu & Partners as their funding partner.
      </p>
      
      <div class="flex flex-col sm:flex-row gap-4 justify-center">
        <a 
          href="/contact"
          class="inline-flex items-center justify-center rounded-lg text-xl font-bold bg-green-500 text-white hover:bg-green-400 h-14 px-10 py-4 transform transition-all duration-200 hover:scale-105"
        >
          Get Started Today
          <Icon name="ArrowRight" class="ml-3 h-6 w-6" />
        </a>
        <a 
          href="/about"
          class="inline-flex items-center justify-center rounded-lg text-xl font-medium border-2 border-slate-600 bg-slate-800 text-white hover:bg-slate-700 h-14 px-10 py-4 transition-all duration-200"
        >
          Learn More About Us
        </a>
      </div>
      
      <div class="mt-8 text-slate-400 text-sm">
        Trusted by entrepreneurs • 0% interest available • All industries welcome
      </div>
    </div>
  </section>
</div>

<style>
  .bg-grid-white\/10 {
    background-image: radial-gradient(circle at 1px 1px, rgba(255,255,255,0.1) 1px, transparent 0);
  }
</style>
