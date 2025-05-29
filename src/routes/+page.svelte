<script>
  import Icon from "$lib/components/Icon.svelte";
  import Nav from "$lib/components/Nav.svelte";
</script>

<div class="flex flex-col min-h-screen">
  <!-- Hero Section -->
  <section class="relative bg-gradient-to-br from-slate-50 to-blue-50 py-20 lg:py-32">
    <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div class="lg:grid lg:grid-cols-12 lg:gap-8">
        <div class="sm:text-center md:max-w-2xl md:mx-auto lg:col-span-6 lg:text-left">
          <h1 class="text-4xl font-bold text-slate-900 sm:text-5xl lg:text-6xl">
            Unlock Your Business's
            <span class="text-blue-600"> Financial Potential</span>
          </h1>
          <p class="mt-6 text-xl text-slate-600 leading-8">
            Strategic funding solutions for entrepreneurs and business owners. From $150K to $10M in annual revenue,
            we connect you with the capital you need to launch, grow, and scale.
          </p>
          <div class="mt-8 sm:max-w-lg sm:mx-auto sm:text-center lg:text-left lg:mx-0">
            <div class="flex flex-col sm:flex-row gap-4">
              <a 
                href="/contact"
                class="inline-flex items-center justify-center rounded-md text-lg font-medium ring-offset-background transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50 bg-slate-900 text-white hover:bg-slate-800 h-11 px-8 py-3"
              >
                Get Funding Now <Icon name="ArrowRight" class="ml-2 h-5 w-5" />
              </a>
              <a 
                href="/about"
                class="inline-flex items-center justify-center rounded-md text-lg font-medium ring-offset-background transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50 border border-slate-300 bg-white text-slate-900 hover:bg-slate-50 h-11 px-8 py-3"
              >
                Learn More
              </a>
            </div>
          </div>
        </div>
        <div class="mt-12 relative sm:max-w-lg sm:mx-auto lg:mt-0 lg:max-w-none lg:mx-0 lg:col-span-6 lg:flex lg:items-center">
          <div class="relative mx-auto w-full rounded-lg shadow-lg lg:max-w-md">
            <div class="bg-white rounded-lg p-8 shadow-xl">
              <div class="text-center">
                <div class="text-3xl font-bold text-blue-600">162+</div>
                <div class="text-sm text-slate-600 mt-1">Clients Served</div>
              </div>
              <div class="grid grid-cols-2 gap-4 mt-6">
                <div class="text-center">
                  <div class="text-xl font-semibold text-slate-900">0%</div>
                  <div class="text-xs text-slate-600">Interest First 12 Months</div>
                </div>
                <div class="text-center">
                  <div class="text-xl font-semibold text-slate-900">$10M</div>
                  <div class="text-xs text-slate-600">Max Revenue Supported</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </section>

  <!-- Features Section -->
  <section class="py-20 bg-white">
    <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div class="text-center">
        <h2 class="text-3xl font-bold text-slate-900 sm:text-4xl">Why Choose PE Consulting?</h2>
        <p class="mt-4 text-xl text-slate-600">Strategic funding solutions tailored to your business needs</p>
      </div>
      <div class="mt-16 grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-3">
        <div class="border-0 shadow-lg hover:shadow-xl transition-shadow bg-white rounded-lg">
          <div class="p-8 text-center">
            <div class="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center mx-auto">
              <Icon name="Users" class="h-6 w-6 text-blue-600" />
            </div>
            <h3 class="mt-6 text-xl font-semibold text-slate-900">162+ Clients Served</h3>
            <p class="mt-4 text-slate-600">
              Proven track record of securing critical funding for businesses across diverse industries.
            </p>
          </div>
        </div>
        <div class="border-0 shadow-lg hover:shadow-xl transition-shadow bg-white rounded-lg">
          <div class="p-8 text-center">
            <div class="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center mx-auto">
              <Icon name="DollarSign" class="h-6 w-6 text-green-600" />
            </div>
            <h3 class="mt-6 text-xl font-semibold text-slate-900">0% Interest Options</h3>
            <p class="mt-4 text-slate-600">
              Access 0% interest financing for the first 12 months to maximize your cash flow.
            </p>
          </div>
        </div>
        <div class="border-0 shadow-lg hover:shadow-xl transition-shadow bg-white rounded-lg">
          <div class="p-8 text-center">
            <div class="w-12 h-12 bg-purple-100 rounded-lg flex items-center justify-center mx-auto">
              <Icon name="Shield" class="h-6 w-6 text-purple-600" />
            </div>
            <h3 class="mt-6 text-xl font-semibold text-slate-900">High-Risk Support</h3>
            <p class="mt-4 text-slate-600">
              We support industries often overlooked by traditional lenders with consistent results.
            </p>
          </div>
        </div>
      </div>
    </div>
  </section>

  <!-- Services Section -->
  <section class="py-20 bg-slate-50">
    <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div class="text-center">
        <h2 class="text-3xl font-bold text-slate-900 sm:text-4xl">Our Funding Solutions</h2>
        <p class="mt-4 text-xl text-slate-600">
          Comprehensive financial products for every stage of business growth
        </p>
      </div>
      <div class="mt-16 grid grid-cols-1 gap-8 lg:grid-cols-2">
        <div class="bg-white rounded-lg shadow-lg p-8">
          <h3 class="text-2xl font-bold text-slate-900 mb-6">Business Credit Solutions</h3>
          <ul class="space-y-4">
            <li class="flex items-start">
              <Icon name="CheckCircle" class="h-6 w-6 text-green-500 mt-0.5 mr-3 flex-shrink-0" />
              <span class="text-slate-700">Business credit cards with competitive rates</span>
            </li>
            <li class="flex items-start">
              <Icon name="CheckCircle" class="h-6 w-6 text-green-500 mt-0.5 mr-3 flex-shrink-0" />
              <span class="text-slate-700">Lines of credit for flexible access to capital</span>
            </li>
            <li class="flex items-start">
              <Icon name="CheckCircle" class="h-6 w-6 text-green-500 mt-0.5 mr-3 flex-shrink-0" />
              <span class="text-slate-700">Advised lines of credit with expert guidance</span>
            </li>
          </ul>
        </div>
        <div class="bg-white rounded-lg shadow-lg p-8">
          <h3 class="text-2xl font-bold text-slate-900 mb-6">Specialized Financing</h3>
          <ul class="space-y-4">
            <li class="flex items-start">
              <Icon name="CheckCircle" class="h-6 w-6 text-green-500 mt-0.5 mr-3 flex-shrink-0" />
              <span class="text-slate-700">Equipment financing for operational needs</span>
            </li>
            <li class="flex items-start">
              <Icon name="CheckCircle" class="h-6 w-6 text-green-500 mt-0.5 mr-3 flex-shrink-0" />
              <span class="text-slate-700">Working capital for day-to-day operations</span>
            </li>
            <li class="flex items-start">
              <Icon name="CheckCircle" class="h-6 w-6 text-green-500 mt-0.5 mr-3 flex-shrink-0" />
              <span class="text-slate-700">Growth capital for scaling businesses</span>
            </li>
          </ul>
        </div>
      </div>
    </div>
  </section>

  <!-- CTA Section -->
  <section class="py-20 bg-blue-600">
    <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
      <h2 class="text-3xl font-bold text-white sm:text-4xl">Ready to Unlock Your Business Potential?</h2>
      <p class="mt-4 text-xl text-blue-100">
        Let us be the partner in your progress. Get started with a consultation today.
      </p>
      <div class="mt-8">
        <a 
          href="/contact"
          class="inline-flex items-center justify-center rounded-md text-lg font-medium ring-offset-background transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50 bg-white text-slate-900 hover:bg-slate-100 h-11 px-8 py-3"
        >
          Schedule Consultation <Icon name="ArrowRight" class="ml-2 h-5 w-5" />
        </a>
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
