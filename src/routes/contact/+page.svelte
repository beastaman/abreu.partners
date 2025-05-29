<script lang="ts">
  import Icon from "$lib/components/Icon.svelte";
  import Nav from "$lib/components/Nav.svelte";
  import Input from "$lib/components/ui/input.svelte";
  import Label from "$lib/components/ui/label.svelte";
  import Textarea from "$lib/components/ui/textarea.svelte";
  import Select from "$lib/components/ui/select.svelte";
  import SelectItem from "$lib/components/ui/select-item.svelte";
  import { enhance } from "$app/forms";
  import type { ActionData } from "./$types";

  const form = $props<{ form?: ActionData }>();

  // Form state
  let formData = {
    firstName: "",
    lastName: "",
    email: "",
    phone: "",
    company: "",
    revenue: "",
    fundingType: "",
    message: "",
  };

  // Handle input changes
  function handleInputChange(field: string, value: string) {
    formData = { ...formData, [field]: value };
  }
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
              <h2 class="text-2xl font-semibold">Request a Consultation</h2>
              <p class="text-slate-600">
                Fill out the form below and we'll get back to you within 24 hours to discuss your funding options.
              </p>
            </div>
            <div class="px-6 pb-6">
              <form method="POST" use:enhance class="space-y-6">
                {#if form?.error}
                  <div class="p-3 bg-red-100 text-red-700 rounded-md">
                    {form.error}
                  </div>
                {/if}
                
                {#if form?.success}
                  <div class="p-3 bg-green-100 text-green-700 rounded-md">
                    {form.message}
                  </div>
                {/if}

                <div class="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <Label for="firstName">First Name *</Label>
                    <Input
                      id="firstName"
                      name="firstName"
                      value={form?.data?.firstName || formData.firstName}
                      required
                      on:input={(e) => handleInputChange("firstName", e.currentTarget.value)}
                    />
                  </div>
                  <div>
                    <Label for="lastName">Last Name *</Label>
                    <Input
                      id="lastName"
                      name="lastName"
                      value={form?.data?.lastName || formData.lastName}
                      required
                      on:input={(e) => handleInputChange("lastName", e.currentTarget.value)}
                    />
                  </div>
                </div>

                <div class="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <Label for="email">Email *</Label>
                    <Input
                      id="email"
                      name="email"
                      type="email"
                      value={form?.data?.email || formData.email}
                      required
                      on:input={(e) => handleInputChange("email", e.currentTarget.value)}
                    />
                  </div>
                  <div>
                    <Label for="phone">Phone Number</Label>
                    <Input
                      id="phone"
                      name="phone"
                      type="tel"
                      value={form?.data?.phone || formData.phone}
                      on:input={(e) => handleInputChange("phone", e.currentTarget.value)}
                    />
                  </div>
                </div>

                <div>
                  <Label for="company">Company Name *</Label>
                  <Input
                    id="company"
                    name="company"
                    value={form?.data?.company || formData.company}
                    required
                    on:input={(e) => handleInputChange("company", e.currentTarget.value)}
                  />
                </div>

                <div class="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <Label for="revenue">Annual Revenue</Label>
                    <Select 
                      id="revenue" 
                      name="revenue"
                      value={form?.data?.revenue || formData.revenue}
                      placeholder="Select revenue range"
                      onValueChange={(value: string) => handleInputChange("revenue", value)}
                    >
                      <SelectItem value="150k-500k">$150K - $500K</SelectItem>
                      <SelectItem value="500k-1m">$500K - $1M</SelectItem>
                      <SelectItem value="1m-5m">$1M - $5M</SelectItem>
                      <SelectItem value="5m-10m">$5M - $10M</SelectItem>
                      <SelectItem value="10m+">$10M+</SelectItem>
                    </Select>
                  </div>
                  <div>
                    <Label for="fundingType">Funding Type Needed</Label>
                    <Select 
                      id="fundingType" 
                      name="fundingType"
                      value={form?.data?.fundingType || formData.fundingType}
                      placeholder="Select funding type"
                      onValueChange={(value: string) => handleInputChange("fundingType", value)}
                    >
                      <SelectItem value="credit-cards">Business Credit Cards</SelectItem>
                      <SelectItem value="line-of-credit">Line of Credit</SelectItem>
                      <SelectItem value="equipment">Equipment Financing</SelectItem>
                      <SelectItem value="working-capital">Working Capital</SelectItem>
                      <SelectItem value="growth-capital">Growth Capital</SelectItem>
                      <SelectItem value="not-sure">Not Sure</SelectItem>
                    </Select>
                  </div>
                </div>

                <div>
                  <Label for="message">Tell us about your funding needs</Label>
                  <Textarea
                    id="message"
                    name="message"
                    rows={4}
                    value={form?.data?.message || formData.message}
                    placeholder="Describe your business goals and funding requirements..."
                    on:input={(e) => handleInputChange("message", e.currentTarget.value)}
                  />
                </div>

                <button
                  type="submit"
                  class="inline-flex w-full justify-center items-center rounded-md text-lg font-medium ring-offset-background transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50 bg-slate-900 text-white hover:bg-slate-800 h-11 px-8 py-3"
                >
                  Submit Consultation Request
                </button>
              </form>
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
                  <p class="text-blue-600 font-medium">(555) 123-4567</p>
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
