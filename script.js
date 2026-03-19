const fallbackContent = {
  siteSettings: {
    heroTag: "Elite coaching for busy professionals",
    heroTitle: "Train harder, recover smarter, and build a body that performs.",
    heroText:
      "PulseForge is a complete gym experience for strength, conditioning, mobility, and accountability. Built for local gyms, personal training studios, and fitness brands that want a premium online presence.",
    primaryCtaLabel: "Explore Memberships",
    aboutTitle: "A fitness space built for consistency, not quick fixes.",
    aboutText:
      "The template combines a bold landing page, strong conversion sections, and a CMS-ready content structure. Your client can update classes, trainers, pricing, and testimonials from Sanity without touching code.",
  },
  stats: [
    { value: "4.9/5", label: "Average member rating" },
    { value: "1,200+", label: "Monthly class check-ins" },
    { value: "7 Days", label: "Free trial availability" },
  ],
  schedule: [
    { name: "Forge Strength", time: "6:00 AM" },
    { name: "HIIT Engine", time: "7:30 AM" },
    { name: "Mobility Reset", time: "6:30 PM" },
  ],
  trustItems: [
    { title: "Strength Zone", detail: "Olympic bars, racks, and progressive training stations." },
    { title: "Group Energy", detail: "High-conversion classes with clear schedules and easy updates." },
    { title: "Expert Coaches", detail: "Showcase specialties, credentials, and transformation results." },
    { title: "Lead Capture", detail: "Netlify forms make trial bookings simple and server-free." },
  ],
  programs: [
    {
      badge: "Most Popular",
      title: "Strength Lab",
      description: "Structured progressive overload sessions for muscle gain, posture, and confidence.",
      duration: "60 min",
      level: "All Levels",
    },
    {
      badge: "Fat Loss",
      title: "HIIT Engine",
      description: "Fast-paced metabolic conditioning designed for busy members who want real momentum.",
      duration: "45 min",
      level: "Intermediate",
    },
    {
      badge: "Recovery",
      title: "Mobility Reset",
      description: "Joint-friendly mobility, stretching, and recovery circuits to improve performance.",
      duration: "50 min",
      level: "Beginner Friendly",
    },
  ],
  trainers: [
    {
      name: "Aarav Mehta",
      role: "Head Strength Coach",
      bio: "Specializes in body recomposition, barbell strength, and sustainable programming for working professionals.",
      image:
        "https://images.unsplash.com/photo-1567013127542-490d757e51fc?auto=format&fit=crop&w=900&q=80",
    },
    {
      name: "Riya Soni",
      role: "Conditioning Coach",
      bio: "Leads high-energy HIIT and endurance sessions with a focus on athletic conditioning and motivation.",
      image:
        "https://images.unsplash.com/photo-1517836357463-d25dfeac3438?auto=format&fit=crop&w=900&q=80",
    },
    {
      name: "Kabir Shah",
      role: "Mobility Specialist",
      bio: "Helps members move better, recover faster, and stay consistent through smart mobility coaching.",
      image:
        "https://images.unsplash.com/photo-1594737625785-a6cbdabd333c?auto=format&fit=crop&w=900&q=80",
    },
  ],
  features: [
    {
      title: "Fast static hosting",
      text: "Deploy to Netlify once and let their cloud infrastructure handle uptime, SSL, and CDN delivery.",
    },
    {
      title: "Client-editable content",
      text: "Sanity lets your client change text, plans, classes, and testimonials without editing files.",
    },
    {
      title: "Lower maintenance",
      text: "No need to keep your laptop or local server running because the website is fully hosted remotely.",
    },
    {
      title: "Easy scaling",
      text: "Add more landing pages, blogs, coaches, or promotions later without rebuilding the whole project.",
    },
  ],
  plans: [
    {
      badge: "Starter",
      name: "Flex Access",
      price: "INR 2,499/mo",
      description: "Great for members who want gym floor access and a simple routine.",
      featured: false,
      features: ["Unlimited gym access", "1 fitness assessment", "Locker room access"],
    },
    {
      badge: "Best Value",
      name: "Forge Plus",
      price: "INR 4,499/mo",
      description: "Ideal for members who want classes, accountability, and better results.",
      featured: true,
      features: ["Unlimited gym access", "8 group classes / month", "Nutrition starter guide", "Priority trial support"],
    },
    {
      badge: "Coaching",
      name: "Elite PT",
      price: "INR 9,999/mo",
      description: "For clients seeking focused transformations with expert support.",
      featured: false,
      features: ["12 PT sessions", "Custom program", "Habit check-ins", "Progress reviews"],
    },
  ],
  testimonials: [
    {
      name: "Neha R.",
      result: "Lost 11 kg in 5 months",
      quote: "The structure, coaches, and consistency made this the first gym routine I actually stuck with.",
    },
    {
      name: "Rohit P.",
      result: "Deadlift PR +40 kg",
      quote: "I joined for strength and stayed for the quality of coaching. Everything feels premium and well managed.",
    },
    {
      name: "Simran K.",
      result: "Regular member for 2 years",
      quote: "The classes are energetic, the gym is clean, and the coaches make you feel seen from day one.",
    },
  ],
};

const sanityConfig = window.SANITY_CONFIG || {
  projectId: "",
  dataset: "",
  apiVersion: "2025-01-01",
};

const query = encodeURIComponent(`{
  "siteSettings": *[_type == "siteSettings"][0]{
    heroTag,
    heroTitle,
    heroText,
    primaryCtaLabel,
    aboutTitle,
    aboutText
  },
  "stats": *[_type == "stat"] | order(orderRank asc){
    "value": value,
    "label": label
  },
  "schedule": *[_type == "scheduleItem"] | order(orderRank asc){
    name,
    time
  },
  "trustItems": *[_type == "trustItem"] | order(orderRank asc){
    "title": title,
    "detail": detail
  },
  "programs": *[_type == "program"] | order(orderRank asc){
    badge,
    title,
    "description": description,
    duration,
    level
  },
  "trainers": *[_type == "trainer"] | order(orderRank asc){
    name,
    role,
    "bio": bio,
    "image": image.asset->url
  },
  "features": *[_type == "feature"] | order(orderRank asc){
    title,
    "text": text
  },
  "plans": *[_type == "plan"] | order(orderRank asc){
    badge,
    "name": name,
    price,
    "description": description,
    featured,
    features
  },
  "testimonials": *[_type == "testimonial"] | order(orderRank asc){
    name,
    result,
    "quote": quote
  }
}`);

function setTextFields(siteSettings = {}) {
  document.querySelectorAll("[data-field]").forEach((element) => {
    const key = element.dataset.field;
    if (siteSettings[key]) {
      element.textContent = siteSettings[key];
    }
  });
}

function renderStats(items = []) {
  const target = document.querySelector('[data-list="stats"]');
  target.innerHTML = items.map((item) => `
    <article class="metric">
      <strong>${item.value}</strong>
      <span>${item.label}</span>
    </article>
  `).join("");
}

function renderSchedule(items = []) {
  const target = document.querySelector('[data-list="schedule"]');
  target.innerHTML = items.map((item) => `
    <article class="schedule-item">
      <div><strong>${item.name}</strong></div>
      <span class="schedule-time">${item.time}</span>
    </article>
  `).join("");
}

function renderTrust(items = []) {
  const target = document.querySelector('[data-list="trustItems"]');
  target.innerHTML = items.map((item) => `
    <article class="trust-item">
      <strong>${item.title}</strong>
      <span>${item.detail}</span>
    </article>
  `).join("");
}

function renderPrograms(items = []) {
  const target = document.querySelector('[data-list="programs"]');
  target.innerHTML = items.map((item) => `
    <article class="program-card">
      <span class="badge">${item.badge || "Program"}</span>
      <h3>${item.title}</h3>
      <p>${item.description}</p>
      <div class="program-meta">
        <span>${item.duration}</span>
        <span>${item.level}</span>
      </div>
    </article>
  `).join("");
}

function renderTrainers(items = []) {
  const target = document.querySelector('[data-list="trainers"]');
  target.innerHTML = items.map((item) => `
    <article class="trainer-card">
      <div class="trainer-photo" style="background-image:url('${item.image}')"></div>
      <div class="trainer-body">
        <h3>${item.name}</h3>
        <span class="trainer-role">${item.role}</span>
        <p>${item.bio}</p>
      </div>
    </article>
  `).join("");
}

function renderFeatures(items = []) {
  const target = document.querySelector('[data-list="features"]');
  target.innerHTML = items.map((item) => `
    <article class="transformation-item">
      <h3>${item.title}</h3>
      <p>${item.text}</p>
    </article>
  `).join("");
}

function renderPlans(items = []) {
  const target = document.querySelector('[data-list="plans"]');
  target.innerHTML = items.map((item) => `
    <article class="pricing-card ${item.featured ? "featured" : ""}">
      <span class="pricing-badge">${item.badge || "Plan"}</span>
      <h3>${item.name}</h3>
      <div class="pricing-price">${item.price}</div>
      <p>${item.description}</p>
      <ul>${(item.features || []).map((feature) => `<li>${feature}</li>`).join("")}</ul>
    </article>
  `).join("");
}

function renderTestimonials(items = []) {
  const target = document.querySelector('[data-list="testimonials"]');
  target.innerHTML = items.map((item) => `
    <article class="testimonial-card">
      <h3>${item.result}</h3>
      <p>"${item.quote}"</p>
      <strong>${item.name}</strong>
    </article>
  `).join("");
}

function renderPage(data) {
  setTextFields(data.siteSettings);
  renderStats(data.stats);
  renderSchedule(data.schedule);
  renderTrust(data.trustItems);
  renderPrograms(data.programs);
  renderTrainers(data.trainers);
  renderFeatures(data.features);
  renderPlans(data.plans);
  renderTestimonials(data.testimonials);
}

async function loadSanityContent() {
  if (!sanityConfig.projectId || sanityConfig.projectId === "your_project_id" || !sanityConfig.dataset) {
    renderPage(fallbackContent);
    return;
  }

  const url = `https://${sanityConfig.projectId}.api.sanity.io/v${sanityConfig.apiVersion}/data/query/${sanityConfig.dataset}?query=${query}`;

  try {
    const response = await fetch(url);
    if (!response.ok) {
      throw new Error(`Sanity request failed with status ${response.status}`);
    }

    const payload = await response.json();
    const result = payload.result || {};
    renderPage({
      ...fallbackContent,
      ...result,
      siteSettings: {
        ...fallbackContent.siteSettings,
        ...(result.siteSettings || {}),
      },
    });
  } catch (error) {
    console.warn("Using fallback content because Sanity could not be loaded.", error);
    renderPage(fallbackContent);
  }
}

function setupNav() {
  const toggle = document.querySelector("[data-nav-toggle]");
  const nav = document.querySelector("[data-nav]");

  toggle.addEventListener("click", () => {
    const isOpen = nav.classList.toggle("is-open");
    toggle.setAttribute("aria-expanded", String(isOpen));
  });

  nav.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => {
      nav.classList.remove("is-open");
      toggle.setAttribute("aria-expanded", "false");
    });
  });
}

setupNav();
loadSanityContent();
