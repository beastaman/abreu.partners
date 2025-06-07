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
          About <span class="text-blue-600">Abreu & Partners</span>
        </h1>
        <p class="mt-6 text-xl text-slate-600 max-w-3xl mx-auto">
          Empowering entrepreneurs and business owners with strategic funding solutions since our inception. Your
          partner in financial success.
        </p>
      </div>
    </div>
  </section>

  <!-- Main Content -->
  <section class="py-20 bg-white">
    <div class="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
      <div class="prose prose-lg max-w-none">
        <p class="text-xl text-slate-700 leading-8 mb-8">
          At Abreu & Partners, we specialize in helping entrepreneurs and business owners access the capital they need
          to launch, grow, and scale their companies. Since our inception, we've proudly serviced 
          <strong class="text-blue-600">162 clients</strong>, securing critical funding for both new ventures
          and expanding businesses across a wide range of industries.
        </p>

        <h2 class="text-3xl font-bold text-slate-900 mt-12 mb-6">What Sets Us Apart</h2>
        <p class="text-lg text-slate-700 leading-8 mb-8">
          What sets us apart is our strategic approach to funding. We work with a diverse network of public and
          private financial institutions, ensuring that each client is matched with the best-fit products for their
          unique financial needs. From business credit cards and lines of credit, to equipment financing, advised
          lines of credit, and working capital, we offer tailored solutions that fuel business success.
        </p>

        <h2 class="text-3xl font-bold text-slate-900 mt-12 mb-6">Who We Serve</h2>
        <p class="text-lg text-slate-700 leading-8 mb-8">
          We proudly support businesses generating 
          <strong class="text-blue-600">$150,000 to $10 million</strong> in annual revenue, whether they fall
          into low-risk or high-risk categories. Even for industries often overlooked by traditional lenders, our
          team consistently delivers results—including 
          <strong class="text-green-600">0% interest financing for the first 12 months</strong> and low-interest
          capital essential for growth and day-to-day operations.
        </p>

        <h2 class="text-3xl font-bold text-slate-900 mt-12 mb-6">Our Mission</h2>
        <p class="text-lg text-slate-700 leading-8 mb-8">
          At Abreu & Partners, our mission is clear: position businesses for long-term financial success by navigating
          the funding landscape on their behalf. With experience, tenacity, and a deep understanding of the
          financial market, we empower business owners to unlock their next level of potential—no matter the
          challenge.
        </p>

        <div class="bg-blue-50 rounded-lg p-8 mt-12">
          <h3 class="text-2xl font-bold text-slate-900 mb-4">Let us be the partner in your progress.</h3>
          <p class="text-lg text-slate-700 mb-6">
            Ready to unlock your business's financial potential? Our team is here to guide you through every step of
            the funding process.
          </p>
          <a 
            href="/contact"
            class="inline-flex items-center justify-center rounded-md text-lg font-medium ring-offset-background transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50 bg-slate-900 text-white hover:bg-slate-800 h-11 px-8 py-3"
          >
            Start Your Journey Today
          </a>
        </div>
      </div>
    </div>
  </section>

  <!-- Stats Section -->
  <section class="py-20 bg-slate-50">
    <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div class="text-center mb-16">
        <h2 class="text-3xl font-bold text-slate-900 sm:text-4xl">Our Track Record</h2>
        <p class="mt-4 text-xl text-slate-600">Numbers that speak to our commitment and success</p>
      </div>
      <div class="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-4">
        <div class="border-0 shadow-lg text-center bg-white rounded-lg">
          <div class="p-8">
            <div class="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center mx-auto mb-4">
              <Icon name="Users" class="h-6 w-6 text-blue-600" />
            </div>
            <div class="text-3xl font-bold text-slate-900">162+</div>
            <div class="text-sm text-slate-600 mt-2">Clients Served</div>
          </div>
        </div>
        <div class="border-0 shadow-lg text-center bg-white rounded-lg">
          <div class="p-8">
            <div class="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center mx-auto mb-4">
              <Icon name="Target" class="h-6 w-6 text-green-600" />
            </div>
            <div class="text-3xl font-bold text-slate-900">0%</div>
            <div class="text-sm text-slate-600 mt-2">Interest First 12 Months</div>
          </div>
        </div>
        <div class="border-0 shadow-lg text-center bg-white rounded-lg">
          <div class="p-8">
            <div class="w-12 h-12 bg-purple-100 rounded-lg flex items-center justify-center mx-auto mb-4">
              <Icon name="TrendingUp" class="h-6 w-6 text-purple-600" />
            </div>
            <div class="text-3xl font-bold text-slate-900">$10M</div>
            <div class="text-sm text-slate-600 mt-2">Max Revenue Supported</div>
          </div>
        </div>
        <div class="border-0 shadow-lg text-center bg-white rounded-lg">
          <div class="p-8">
            <div class="w-12 h-12 bg-orange-100 rounded-lg flex items-center justify-center mx-auto mb-4">
              <Icon name="Award" class="h-6 w-6 text-orange-600" />
            </div>
            <div class="text-3xl font-bold text-slate-900">100%</div>
            <div class="text-sm text-slate-600 mt-2">Commitment to Success</div>
          </div>
        </div>
      </div>
    </div>
  </section>
</div>
