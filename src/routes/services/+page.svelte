<script lang="ts">
  import Icon from "$lib/components/Icon.svelte";
  import Nav from "$lib/components/Nav.svelte";
</script>

<div class="flex flex-col min-h-screen">
  <!-- Hero Section -->
  <section class="relative bg-gradient-to-br from-slate-50 to-blue-50 py-20">
    <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div class="text-center">
        <h1 class="text-4xl font-bold text-slate-900 sm:text-5xl lg:text-6xl">
          Our <span class="text-blue-600">Services</span>
        </h1>
        <p class="mt-6 text-xl text-slate-600 max-w-3xl mx-auto">
          Comprehensive funding solutions tailored to your business needs. From startup capital to growth financing,
          we have you covered.
        </p>
      </div>
    </div>
  </section>

  <!-- Services Grid -->
  <section class="py-20 bg-white">
    <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div class="grid grid-cols-1 gap-8 lg:grid-cols-2 xl:grid-cols-3">
        <!-- Business Credit Cards -->
        <div class="border-0 shadow-lg hover:shadow-xl transition-shadow bg-white rounded-lg">
          <div class="p-6 pb-4">
            <div class="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center mb-4">
              <Icon name="CreditCard" class="h-6 w-6 text-blue-600" />
            </div>
            <h3 class="text-xl font-semibold">Business Credit Cards</h3>
          </div>
          <div class="px-6 pb-6">
            <p class="text-slate-600 mb-4">
              Access competitive business credit cards with favorable terms, rewards programs, and credit limits
              that grow with your business.
            </p>
            <ul class="text-sm text-slate-600 space-y-2">
              <li>• Competitive interest rates</li>
              <li>• Flexible credit limits</li>
              <li>• Business rewards programs</li>
              <li>• Build business credit history</li>
            </ul>
          </div>
        </div>

        <!-- Lines of Credit -->
        <div class="border-0 shadow-lg hover:shadow-xl transition-shadow bg-white rounded-lg">
          <div class="p-6 pb-4">
            <div class="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center mb-4">
              <Icon name="TrendingUp" class="h-6 w-6 text-green-600" />
            </div>
            <h3 class="text-xl font-semibold">Lines of Credit</h3>
          </div>
          <div class="px-6 pb-6">
            <p class="text-slate-600 mb-4">
              Flexible access to capital when you need it. Draw funds as needed and only pay interest on what you
              use.
            </p>
            <ul class="text-sm text-slate-600 space-y-2">
              <li>• Flexible draw periods</li>
              <li>• Interest-only payments</li>
              <li>• Revolving credit facility</li>
              <li>• Quick access to funds</li>
            </ul>
          </div>
        </div>

        <!-- Equipment Financing -->
        <div class="border-0 shadow-lg hover:shadow-xl transition-shadow bg-white rounded-lg">
          <div class="p-6 pb-4">
            <div class="w-12 h-12 bg-purple-100 rounded-lg flex items-center justify-center mb-4">
              <Icon name="Settings" class="h-6 w-6 text-purple-600" />
            </div>
            <h3 class="text-xl font-semibold">Equipment Financing</h3>
          </div>
          <div class="px-6 pb-6">
            <p class="text-slate-600 mb-4">
              Secure the equipment your business needs to operate and grow. Competitive rates with the equipment as
              collateral.
            </p>
            <ul class="text-sm text-slate-600 space-y-2">
              <li>• Equipment as collateral</li>
              <li>• Competitive interest rates</li>
              <li>• Preserve working capital</li>
              <li>• Tax advantages available</li>
            </ul>
          </div>
        </div>

        <!-- Advised Lines of Credit -->
        <div class="border-0 shadow-lg hover:shadow-xl transition-shadow bg-white rounded-lg">
          <div class="p-6 pb-4">
            <div class="w-12 h-12 bg-orange-100 rounded-lg flex items-center justify-center mb-4">
              <Icon name="Briefcase" class="h-6 w-6 text-orange-600" />
            </div>
            <h3 class="text-xl font-semibold">Advised Lines of Credit</h3>
          </div>
          <div class="px-6 pb-6">
            <p class="text-slate-600 mb-4">
              Get expert guidance along with your credit facility. Our advisors help you make strategic financial
              decisions.
            </p>
            <ul class="text-sm text-slate-600 space-y-2">
              <li>• Expert financial guidance</li>
              <li>• Strategic planning support</li>
              <li>• Ongoing consultation</li>
              <li>• Optimized credit utilization</li>
            </ul>
          </div>
        </div>

        <!-- Working Capital -->
        <div class="border-0 shadow-lg hover:shadow-xl transition-shadow bg-white rounded-lg">
          <div class="p-6 pb-4">
            <div class="w-12 h-12 bg-red-100 rounded-lg flex items-center justify-center mb-4">
              <Icon name="DollarSign" class="h-6 w-6 text-red-600" />
            </div>
            <h3 class="text-xl font-semibold">Working Capital</h3>
          </div>
          <div class="px-6 pb-6">
            <p class="text-slate-600 mb-4">
              Maintain healthy cash flow for day-to-day operations. Cover payroll, inventory, and operational
              expenses.
            </p>
            <ul class="text-sm text-slate-600 space-y-2">
              <li>• Smooth cash flow management</li>
              <li>• Cover operational expenses</li>
              <li>• Seasonal business support</li>
              <li>• Quick approval process</li>
            </ul>
          </div>
        </div>

        <!-- Growth Capital -->
        <div class="border-0 shadow-lg hover:shadow-xl transition-shadow bg-white rounded-lg">
          <div class="p-6 pb-4">
            <div class="w-12 h-12 bg-teal-100 rounded-lg flex items-center justify-center mb-4">
              <Icon name="Building" class="h-6 w-6 text-teal-600" />
            </div>
            <h3 class="text-xl font-semibold">Growth Capital</h3>
          </div>
          <div class="px-6 pb-6">
            <p class="text-slate-600 mb-4">
              Scale your business with strategic growth capital. Fund expansion, new locations, or market
              penetration.
            </p>
            <ul class="text-sm text-slate-600 space-y-2">
              <li>• Business expansion funding</li>
              <li>• Market penetration capital</li>
              <li>• Strategic growth planning</li>
              <li>• Flexible repayment terms</li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  </section>

  <!-- Special Offers Section -->
  <section class="py-20 bg-slate-50">
    <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div class="text-center mb-16">
        <h2 class="text-3xl font-bold text-slate-900 sm:text-4xl">Special Financing Options</h2>
        <p class="mt-4 text-xl text-slate-600">Exclusive benefits for qualifying businesses</p>
      </div>
      <div class="grid grid-cols-1 gap-8 lg:grid-cols-2">
        <div class="border-0 shadow-lg bg-gradient-to-br from-green-50 to-green-100 rounded-lg">
          <div class="p-8">
            <h3 class="text-2xl font-bold text-slate-900 mb-4">0% Interest Financing</h3>
            <p class="text-lg text-slate-700 mb-6">
              Qualify for 0% interest financing for the first 12 months. Maximize your cash flow and invest in
              growth without the burden of interest payments.
            </p>
            <div class="bg-white rounded-lg p-4">
              <div class="text-3xl font-bold text-green-600">0%</div>
              <div class="text-sm text-slate-600">Interest for 12 months</div>
            </div>
          </div>
        </div>
        <div class="border-0 shadow-lg bg-gradient-to-br from-blue-50 to-blue-100 rounded-lg">
          <div class="p-8">
            <h3 class="text-2xl font-bold text-slate-900 mb-4">High-Risk Industry Support</h3>
            <p class="text-lg text-slate-700 mb-6">
              We specialize in supporting industries often overlooked by traditional lenders. Our network includes
              specialized lenders for high-risk sectors.
            </p>
            <div class="bg-white rounded-lg p-4">
              <div class="text-3xl font-bold text-blue-600">162+</div>
              <div class="text-sm text-slate-600">Successful placements</div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </section>

  <!-- CTA Section -->
  <section class="py-20 bg-blue-600">
    <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
      <h2 class="text-3xl font-bold text-white sm:text-4xl">Ready to Secure Your Funding?</h2>
      <p class="mt-4 text-xl text-blue-100">
        Let our experts match you with the perfect financing solution for your business needs.
      </p>
      <div class="mt-8">
        <a 
          href="/contact"
          class="inline-flex items-center justify-center rounded-md text-lg font-medium ring-offset-background transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50 bg-white text-slate-900 hover:bg-slate-100 h-11 px-8 py-3"
        >
          Get Started Today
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
