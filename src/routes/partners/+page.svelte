<script lang="ts">
  import Icon from "$lib/components/Icon.svelte";
  import Nav from "$lib/components/Nav.svelte";

  let referralCodeCopied = false;
  const referralCode = "CRTF168424";

  async function copyReferralCode() {
    try {
      await navigator.clipboard.writeText(referralCode);
      referralCodeCopied = true;
      setTimeout(() => {
        referralCodeCopied = false;
      }, 3000); // Show for 3 seconds
    } catch (err) {
      console.error('Failed to copy referral code:', err);
    }
  }

  const testimonials = [
    {
      review: "Dimov Tax has been an incredible resource for 3+ years now. I trust them with critical questions and tasks, and am always satisfied with their work. Highly recommend!",
      platform: "Trustpilot",
      link: "https://www.trustpilot.com/review/dimovtax.com",
      gradient: "from-blue-50 to-blue-100"
    },
    {
      review: "George and his team have prepared my personal taxes for the past 7 years...organized, thorough, and quick, despite my fairly complex tax situation. Would definitely recommend!",
      platform: "Trustpilot", 
      link: "https://www.trustpilot.com/review/dimovtax.com",
      gradient: "from-green-50 to-green-100"
    },
    {
      review: "The whole team is super responsive, hardworking, and really care about their clients and what they do.",
      platform: "Yelp",
      link: "https://www.yelp.com/biz/dimov-tax-specialists-boston-2",
      gradient: "from-purple-50 to-purple-100"
    },
    {
      review: "Excellent income tax preparation… Impressed with questions format specific to individual customer needs… The cost…is most worthwhile.",
      platform: "Yelp",
      link: "https://www.yelp.com/biz/dimov-tax-seattle",
      gradient: "from-orange-50 to-orange-100"
    },
    {
      review: "Quick, organized, and thorough service, especially with complex tax files and expat needs. Professional expertise you can trust.",
      platform: "Yelp",
      link: "https://www.yelp.com/biz/dimov-tax-specialists-boston-2", 
      gradient: "from-teal-50 to-teal-100"
    }
  ];

  const instagramPosts = [
    {
      url: "https://www.instagram.com/p/DP_zVcGjxrn/?img_index=1",
      title: "Team Post 1"
    },
    {
      url: "https://www.instagram.com/p/DNoOHyzNGtB/?img_index=1", 
      title: "Team Post 2"
    }
  ];

  const socialLinks = [
    {
      name: "Instagram",
      url: "https://www.instagram.com/georgedimovcpa/",
      icon: "/instagram.png",
      gradient: "from-pink-500 to-purple-600"
    },
    {
      name: "X (Twitter)",
      url: "https://x.com/GeorgeDimovCPA",
      icon: "/twitter.png",
      gradient: "from-gray-800 to-black"
    },
    {
      name: "YouTube",
      url: "https://www.youtube.com/@GeorgeDimovTax",
      icon: "/youtube.png",
      gradient: "from-red-500 to-red-600"
    },
    {
      name: "Spotify",
      url: "https://open.spotify.com/show/6eH5V74O0tfE7Sgr8kVwr6",
      icon: "/spotify.png",
      gradient: "from-green-500 to-green-600"
    },
    {
      name: "LinkedIn",
      url: "https://www.linkedin.com/company/george-dimov-cpa",
      icon: "/linkedin.png",
      gradient: "from-blue-600 to-blue-700"
    },
    {
      name: "TikTok",
      url: "https://www.tiktok.com/@georgedimovcpa",
      icon: "/tik-tok.png",
      gradient: "from-purple-600 to-pink-500"
    }
  ];
</script>

<div class="flex flex-col min-h-screen">
  <!-- Hero Section -->
  <section class="relative bg-gradient-to-br from-slate-50 to-blue-50 py-20">
    <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div class="text-center">
        <h1 class="text-4xl font-bold text-slate-900 sm:text-5xl lg:text-6xl">
          Our Trusted <span class="text-blue-600">Partners</span>
        </h1>
        <p class="mt-6 text-xl text-slate-600 max-w-3xl mx-auto">
          We collaborate with industry-leading professionals to provide comprehensive financial solutions for your business success.
        </p>
      </div>
    </div>
  </section>

  <!-- Featured Partner Section -->
  <section class="py-20 bg-white">
    <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div class="text-center mb-16">
        <h2 class="text-3xl font-bold text-slate-900 sm:text-4xl">Featured Partner</h2>
        <p class="mt-4 text-xl text-slate-600">Trusted expertise in tax and accounting solutions</p>
      </div>

      <!-- Dimov Tax Partner Card -->
      <div class="border-0 shadow-xl bg-gradient-to-br from-white to-blue-50 rounded-2xl overflow-hidden">
        <div class="p-8 lg:p-12">
          <div class="grid grid-cols-1 lg:grid-cols-2 gap-8 items-center">
            <div>
              <div class="w-32 h-16 bg-white rounded-xl flex items-center justify-center mb-6 p-4">
                <img src="/dimovtax.png" alt="Dimov Tax Logo" class="max-w-full max-h-full object-contain" />
              </div>
              <h3 class="text-3xl font-bold text-slate-900 mb-4">Dimov Tax</h3>
              <p class="text-lg text-slate-700 mb-6">
                Comprehensive accounting and tax solutions for both individuals and businesses, including tax planning, preparation, and filing, multi-state and international tax, equity compensation consulting, payroll, bookkeeping, IRS and state issue resolution, forensic accounting, audits, and more.
              </p>
              <div class="mb-6">
                <h4 class="text-xl font-semibold text-slate-900 mb-3">Industry Focus</h4>
                <p class="text-slate-600">
                  Dimov Tax operates in the accounting and financial services industry, specializing as a CPA firm focused on tax compliance, business consulting, regulatory filings, and financial statement preparation for both individuals and companies.
                </p>
              </div>
            </div>
            <div>
              <div class="bg-white rounded-xl p-6 shadow-lg">
                <h4 class="text-xl font-semibold text-slate-900 mb-4">Service Offerings</h4>
                <ul class="space-y-3 text-slate-600">
                  <li class="flex items-center">
                    <span class="text-green-600 mr-3">✓</span>
                    Tax planning & preparation
                  </li>
                  <li class="flex items-center">
                    <span class="text-green-600 mr-3">✓</span>
                    Multi-state & international tax
                  </li>
                  <li class="flex items-center">
                    <span class="text-green-600 mr-3">✓</span>
                    Equity compensation consulting
                  </li>
                  <li class="flex items-center">
                    <span class="text-green-600 mr-3">✓</span>
                    Payroll & bookkeeping
                  </li>
                  <li class="flex items-center">
                    <span class="text-green-600 mr-3">✓</span>
                    IRS & state issue resolution
                  </li>
                  <li class="flex items-center">
                    <span class="text-green-600 mr-3">✓</span>
                    Forensic accounting & audits
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </section>

  <!-- Founder Section -->
  <section class="py-20 bg-slate-50">
    <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div class="text-center mb-16">
        <h2 class="text-3xl font-bold text-slate-900 sm:text-4xl">Meet the Founder</h2>
        <p class="mt-4 text-xl text-slate-600">Leading expertise in tax and financial services</p>
      </div>
      <div class="max-w-6xl mx-auto">
        <div class="bg-white rounded-2xl shadow-xl overflow-hidden">
          <div class="grid grid-cols-1 lg:grid-cols-2">
            <div class="p-8 lg:p-12 flex flex-col justify-center">
              <h3 class="text-3xl font-bold text-slate-900 mb-4">George Dimov, CPA</h3>
              <p class="text-lg text-slate-700 mb-6">
                Contact us for any tax preparation, bookkeeping, corporate audit, or payroll requirements at 
                <a href="tel:(833) 829-1120" class="text-blue-600 hover:underline">(833) 829-1120</a> or at 
                <a href="mailto:hello@dimovtax.com" class="text-blue-600 hover:underline">hello@dimovtax.com</a>
              </p>
              <div class="space-y-3 mb-6">
                <p class="text-slate-600 flex items-start">
                  <span class="text-blue-600 mr-2">✓</span>
                  Certified Public Accountant with IRS e-file
                </p>
                <p class="text-slate-600 flex items-start">
                  <span class="text-blue-600 mr-2">✓</span>
                  Expert in multi-state taxation
                </p>
                <p class="text-slate-600 flex items-start">
                  <span class="text-blue-600 mr-2">✓</span>
                  12+ years accounting experience
                </p>
                <p class="text-slate-600 flex items-start">
                  <span class="text-blue-600 mr-2">✓</span>
                  5 star verified reviews on Thumbtack, Yelp, Google, and Facebook
                </p>
                <p class="text-slate-600 flex items-start">
                  <span class="text-blue-600 mr-2">✓</span>
                  No tax situation too difficult
                </p>
                <p class="text-slate-600 flex items-start">
                  <span class="text-blue-600 mr-2">✓</span>
                  Hedge Fund/IB/M&A accounting & modeling
                </p>
                <p class="text-slate-600 flex items-start">
                  <span class="text-blue-600 mr-2">✓</span>
                  Insured (policy # UDC-179-0812-EO-16)
                </p>
              </div>
              <div class="bg-blue-50 p-4 rounded-lg">
                <p class="text-sm text-slate-700 mb-2">
                  <strong>Services include:</strong> 1040, 1065, 1120, 1120-S, state and local taxes, franchise taxes, 
                  business valuations, M&A advisory, strategic guidance, bookkeeping, payroll compliance, 
                  HR outsourcing, back office outsourcing, benefits administration, and more.
                </p>
              </div>
            </div>
            <div class="bg-gradient-to-br from-blue-100 to-purple-100 p-8 lg:p-12 flex items-center justify-center">
              <img 
                src="/dimov_founder.webp" 
                alt="George Dimov, CPA - Founder of Dimov Tax" 
                class="w-80 h-80 object-cover rounded-xl shadow-lg"
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  </section>

  <!-- Target Audience Section -->
  <section class="py-20 bg-white">
    <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div class="text-center mb-16">
        <h2 class="text-3xl font-bold text-slate-900 sm:text-4xl">Valuable Client Base</h2>
        <p class="mt-4 text-xl text-slate-600">Serving high-value clients with complex financial needs</p>
      </div>
      <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        <div class="bg-white rounded-lg p-6 shadow-lg border">
          <div class="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center mb-4">
            <span class="text-2xl">📈</span>
          </div>
          <h3 class="text-xl font-semibold mb-3">High-Net-Worth Individuals</h3>
          <p class="text-slate-600">Complex tax situations requiring specialized expertise and strategic planning.</p>
        </div>
        <div class="bg-white rounded-lg p-6 shadow-lg border">
          <div class="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center mb-4">
            <span class="text-2xl">🏢</span>
          </div>
          <h3 class="text-xl font-semibold mb-3">Business Owners</h3>
          <p class="text-slate-600">Multi-state and global tax needs, including complex business structures.</p>
        </div>
        <div class="bg-white rounded-lg p-6 shadow-lg border">
          <div class="w-12 h-12 bg-purple-100 rounded-lg flex items-center justify-center mb-4">
            <span class="text-2xl">⚡</span>
          </div>
          <h3 class="text-xl font-semibold mb-3">Startups & Entrepreneurs</h3>
          <p class="text-slate-600">Growth-focused businesses requiring strategic financial guidance.</p>
        </div>
        <div class="bg-white rounded-lg p-6 shadow-lg border">
          <div class="w-12 h-12 bg-orange-100 rounded-lg flex items-center justify-center mb-4">
            <span class="text-2xl">🌍</span>
          </div>
          <h3 class="text-xl font-semibold mb-3">Expats & International</h3>
          <p class="text-slate-600">Complex international tax compliance and cross-border financial planning.</p>
        </div>
        <div class="bg-white rounded-lg p-6 shadow-lg border">
          <div class="w-12 h-12 bg-red-100 rounded-lg flex items-center justify-center mb-4">
            <span class="text-2xl">🏆</span>
          </div>
          <h3 class="text-xl font-semibold mb-3">Equity Compensation</h3>
          <p class="text-slate-600">Specialized knowledge in stock options, RSUs, and complex compensation structures.</p>
        </div>
        <div class="bg-white rounded-lg p-6 shadow-lg border">
          <div class="w-12 h-12 bg-teal-100 rounded-lg flex items-center justify-center mb-4">
            <span class="text-2xl">🏠</span>
          </div>
          <h3 class="text-xl font-semibold mb-3">Real Estate Investors</h3>
          <p class="text-slate-600">Complex real estate tax strategies and investment structure optimization.</p>
        </div>
      </div>
    </div>
  </section>

  <!-- Team Instagram Posts Section -->
  <section class="py-20 bg-slate-50">
    <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div class="text-center mb-16">
        <h2 class="text-3xl font-bold text-slate-900 sm:text-4xl">Meet the Team</h2>
        <p class="mt-4 text-xl text-slate-600">Get to know the professionals behind Dimov Tax</p>
      </div>
      <div class="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl mx-auto">
        {#each instagramPosts as post, index}
          <div class="bg-gradient-to-br from-pink-50 to-purple-50 rounded-xl p-6 shadow-lg border">
            <div class="flex items-center justify-between mb-4">
              <h3 class="text-lg font-semibold text-slate-900">Team Spotlight {index + 1}</h3>
              <span class="text-2xl">📷</span>
            </div>
            <p class="text-slate-600 mb-4">
              Check out this inspiring post from the Dimov Tax team showcasing their expertise and dedication.
            </p>
            <a 
              href={post.url}
              target="_blank" 
              rel="noopener noreferrer"
              class="inline-flex items-center justify-center bg-gradient-to-r from-pink-500 to-purple-600 text-white px-4 py-2 rounded-lg hover:shadow-lg transition-all duration-300 transform hover:-translate-y-1"
            >
              <span class="mr-2">📷</span>
              View on Instagram
              <span class="ml-2">↗</span>
            </a>
          </div>
        {/each}
      </div>
    </div>
  </section>

  <!-- Testimonials Section -->
  <section class="py-20 bg-white">
    <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div class="text-center mb-16">
        <h2 class="text-3xl font-bold text-slate-900 sm:text-4xl">Client Testimonials</h2>
        <p class="mt-4 text-xl text-slate-600">What our clients say about Dimov Tax</p>
      </div>
      <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {#each testimonials as testimonial, index}
          <div class="bg-gradient-to-br {testimonial.gradient} rounded-xl p-8 relative border">
            <div class="flex items-center mb-4">
              <div class="flex text-yellow-400">
                {#each Array(5) as _}
                  <span class="text-xl">⭐</span>
                {/each}
              </div>
              <span class="ml-2 text-sm text-slate-600">{testimonial.platform}</span>
            </div>
            <blockquote class="text-lg text-slate-700 mb-6">
              "{testimonial.review}"
            </blockquote>
            <div class="flex items-center justify-between">
              <div class="text-sm text-slate-600">Verified {testimonial.platform} Review</div>
              <a 
                href={testimonial.link}
                target="_blank" 
                rel="noopener noreferrer"
                class="inline-flex items-center text-blue-600 hover:text-blue-800 transition-colors"
              >
                <span class="mr-1">↗</span>
                View Review
              </a>
            </div>
          </div>
        {/each}
      </div>
    </div>
  </section>

  <!-- Social Links Section -->
  <section class="py-20 bg-slate-50">
    <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div class="text-center mb-16">
        <h2 class="text-3xl font-bold text-slate-900 sm:text-4xl">Connect With Our Partner</h2>
        <p class="mt-4 text-xl text-slate-600">Follow Dimov Tax on social media and review platforms</p>
      </div>
      <div class="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-6 max-w-4xl mx-auto">
        {#each socialLinks as social}
          <a 
            href={social.url} 
            target="_blank" 
            rel="noopener noreferrer"
            class="flex flex-col items-center justify-center p-6 bg-white rounded-xl shadow-lg hover:shadow-xl transition-all duration-300 transform hover:-translate-y-2 border"
          >
            <div class="w-12 h-12 rounded-full flex items-center justify-center mb-3 overflow-hidden">
              <img src={social.icon} alt={social.name} class="w-10 h-10 object-contain" />
            </div>
            <span class="text-sm font-medium text-slate-700 text-center">{social.name}</span>
          </a>
        {/each}
      </div>
      
      <!-- Additional Review Platform Links -->
      <div class="mt-12 flex justify-center space-x-8">
        <a 
          href="https://www.trustpilot.com/review/dimovtax.com" 
          target="_blank" 
          rel="noopener noreferrer"
          class="flex items-center justify-center w-16 h-16 bg-white rounded-xl hover:shadow-lg transition-all duration-300 transform hover:-translate-y-1 border"
        >
          <img src="/trustpilot.png" alt="Trustpilot" class="w-12 h-12 object-contain" />
        </a>
        <a 
          href="https://www.yelp.com/biz/dimov-tax-specialists-boston-2" 
          target="_blank" 
          rel="noopener noreferrer"
          class="flex items-center justify-center w-16 h-16 bg-white rounded-xl hover:shadow-lg transition-all duration-300 transform hover:-translate-y-1 border"
        >
          <img src="/yelp.png" alt="Yelp" class="w-12 h-12 object-contain" />
        </a>
      </div>
    </div>
  </section>

  <!-- Referral Code Section -->
  <section class="py-20 bg-gradient-to-br from-blue-600 to-blue-800">
    <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
      <div class="bg-white rounded-2xl p-8 shadow-2xl max-w-2xl mx-auto">
        <h2 class="text-3xl font-bold text-slate-900 mb-4">Exclusive Referral Code</h2>
        <p class="text-lg text-slate-600 mb-8">
          Use our exclusive referral code when working with Dimov Tax to ensure you receive the best service and benefits.
        </p>
        <div class="bg-gradient-to-r from-blue-100 to-purple-100 rounded-xl p-6 mb-6">
          <div class="text-sm text-slate-600 mb-2">Referral Code</div>
          <div class="text-4xl font-bold text-blue-600 font-mono tracking-wider mb-4">{referralCode}</div>
          <button 
            on:click={copyReferralCode}
            class="inline-flex items-center justify-center rounded-lg text-lg font-medium bg-blue-600 text-white hover:bg-blue-700 transition-colors px-6 py-3 cursor-pointer"
          >
            {#if referralCodeCopied}
              <span class="mr-2">✅</span>
              Code Copied Successfully!
            {:else}
              <span class="mr-2">📋</span>
              Copy Code
            {/if}
          </button>
        </div>
        {#if referralCodeCopied}
          <div class="bg-green-100 border border-green-400 text-green-700 px-4 py-3 rounded-lg mb-4">
            ✅ Referral code {referralCode} has been copied to your clipboard!
          </div>
        {/if}
        <p class="text-sm text-slate-600">
          Click to copy the referral code to your clipboard. Present this code when contacting Dimov Tax for services.
        </p>
      </div>
    </div>
  </section>

  <!-- CTA Section -->
  <section class="py-20 bg-slate-900">
    <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
      <h2 class="text-3xl font-bold text-white sm:text-4xl">Ready to Get Started?</h2>
      <p class="mt-4 text-xl text-slate-300">
        Connect with our trusted partners for comprehensive business solutions.
      </p>
      <div class="mt-8 flex flex-col sm:flex-row gap-4 justify-center">
        <a 
          href="/contact"
          class="inline-flex items-center justify-center rounded-md text-lg font-medium bg-blue-600 text-white hover:bg-blue-700 transition-colors h-11 px-8 py-3"
        >
          Contact Us Today
        </a>
        <a 
          href="/services"
          class="inline-flex items-center justify-center rounded-md text-lg font-medium bg-white text-slate-900 hover:bg-slate-100 transition-colors h-11 px-8 py-3"
        >
          View Our Services
        </a>
      </div>
    </div>
  </section>
</div>