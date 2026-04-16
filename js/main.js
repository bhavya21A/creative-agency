const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

const menuToggle = document.getElementById("menu-toggle");
const navMenu = document.getElementById("nav-menu");

if (menuToggle && navMenu) {
  menuToggle.addEventListener("click", () => {
    navMenu.classList.toggle("active");
    menuToggle.classList.toggle("active");
  });

  navMenu.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => {
      navMenu.classList.remove("active");
      menuToggle.classList.remove("active");
    });
  });
}

const popup = document.getElementById("contact-popup");
const openForm = document.getElementById("open-form");
const closeForm = document.getElementById("close-form");

if (popup && openForm && closeForm) {
  openForm.addEventListener("click", () => popup.classList.add("active"));
  closeForm.addEventListener("click", () => popup.classList.remove("active"));
  popup.addEventListener("click", (event) => {
    if (event.target === popup) popup.classList.remove("active");
  });
}

document.querySelectorAll("form").forEach((form) => {
  form.addEventListener("submit", (event) => {
    event.preventDefault();
    const button = form.querySelector("button[type='submit'], .btn");
    if (!button) return;

    const originalText = button.textContent;
    button.textContent = "Request received";
    button.classList.add("is-submitted");

    window.setTimeout(() => {
      button.textContent = originalText;
      button.classList.remove("is-submitted");
      form.reset();
      if (popup) popup.classList.remove("active");
    }, 2200);
  });
});

if (window.gsap && window.ScrollTrigger && !prefersReducedMotion) {
  gsap.registerPlugin(ScrollTrigger);

  gsap.utils.toArray(".reveal-up").forEach((element) => {
    gsap.fromTo(
      element,
      { opacity: 0, y: 44 },
      {
        opacity: 1,
        y: 0,
        duration: 0.8,
        ease: "power3.out",
        scrollTrigger: {
          trigger: element,
          start: "top 84%",
          once: true
        }
      }
    );
  });
} else {
  document.querySelectorAll(".reveal-up").forEach((element) => {
    element.style.opacity = "1";
    element.style.transform = "none";
  });
}

const counters = document.querySelectorAll("[data-count]");

const animateCounter = (element) => {
  const target = Number(element.dataset.count);
  const suffix = element.dataset.suffix || "";
  const duration = 1200;
  const start = performance.now();

  const tick = (now) => {
    const progress = Math.min((now - start) / duration, 1);
    const eased = 1 - Math.pow(1 - progress, 3);
    const value = Math.round(target * eased);
    element.textContent = `${value}${suffix}`;
    if (progress < 1) requestAnimationFrame(tick);
  };

  requestAnimationFrame(tick);
};

if (counters.length) {
  const counterObserver = new IntersectionObserver(
    (entries, observer) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        animateCounter(entry.target);
        observer.unobserve(entry.target);
      });
    },
    { threshold: 0.35 }
  );

  counters.forEach((counter) => counterObserver.observe(counter));
}

const heroGraph = document.getElementById("heroGraph");

if (heroGraph && window.Chart) {
  new Chart(heroGraph, {
    type: "line",
    data: {
      labels: ["Jan", "Feb", "Mar", "Apr", "May", "Jun"],
      datasets: [
        {
          label: "Revenue",
          data: [24, 38, 46, 65, 82, 118],
          borderColor: "#5b7cff",
          backgroundColor: "rgba(91, 124, 255, 0.16)",
          fill: true,
          tension: 0.42,
          pointRadius: 0,
          borderWidth: 3
        },
        {
          label: "Leads",
          data: [18, 28, 40, 48, 68, 88],
          borderColor: "#24d6a3",
          backgroundColor: "rgba(36, 214, 163, 0.08)",
          fill: true,
          tension: 0.42,
          pointRadius: 0,
          borderWidth: 2
        }
      ]
    },
    options: {
      responsive: true,
      maintainAspectRatio: false,
      plugins: {
        legend: { display: false },
        tooltip: {
          backgroundColor: "#11151d",
          borderColor: "rgba(255,255,255,0.12)",
          borderWidth: 1,
          displayColors: false
        }
      },
      scales: {
        x: {
          grid: { display: false },
          ticks: { color: "rgba(245,247,251,0.55)" }
        },
        y: {
          grid: { color: "rgba(255,255,255,0.06)" },
          ticks: { display: false }
        }
      }
    }
  });
}

const plannerData = {
  fashion: {
    authority: {
      label: "Premium launch system",
      budget: "Rs. 1.5L+",
      title: "A campaign-ready fashion brand with a conversion website.",
      copy: "We would shape the offer story, design a premium visual system, build product-led landing pages, and prepare social launch assets that make the collection feel desirable.",
      deliverables: ["Brand direction", "Conversion homepage", "Launch content kit", "Campaign visuals"]
    },
    leads: {
      label: "Lead-ready retail funnel",
      budget: "Rs. 1.8L+",
      title: "A style-led website that turns attention into store visits and enquiries.",
      copy: "We would create collection pages, trust-led proof sections, WhatsApp enquiry paths, and campaign creatives for shoppers who need confidence before buying.",
      deliverables: ["Collection pages", "Lead CTAs", "Trust proof", "Ad creatives"]
    },
    launch: {
      label: "Product drop sprint",
      budget: "Rs. 1.2L+",
      title: "A launch moment for a new collection, event, or limited drop.",
      copy: "We would build a launch page, countdown content, offer messaging, email visuals, and social assets that make the drop feel urgent and premium.",
      deliverables: ["Launch page", "Countdown assets", "Email visuals", "Social rollout"]
    }
  },
  saas: {
    authority: {
      label: "Trust-building SaaS site",
      budget: "Rs. 2L+",
      title: "A sharper software website that makes the product easier to understand.",
      copy: "We would simplify the product story, design feature sections, add proof, create demo CTAs, and build a site that helps buyers trust the platform faster.",
      deliverables: ["Product narrative", "Feature pages", "Demo CTAs", "Proof system"]
    },
    leads: {
      label: "Demo conversion system",
      budget: "Rs. 2.4L+",
      title: "A lead-focused SaaS website built around demo requests.",
      copy: "We would structure pages around pain points, outcomes, comparison proof, pricing confidence, and demo forms that attract better-fit prospects.",
      deliverables: ["Demo funnel", "Use-case pages", "Comparison blocks", "Lead form"]
    },
    launch: {
      label: "SaaS launch sprint",
      budget: "Rs. 1.8L+",
      title: "A product launch website with investor-grade clarity.",
      copy: "We would create launch messaging, interface-led visuals, waitlist sections, email capture, and announcement assets for a strong market entry.",
      deliverables: ["Launch narrative", "Waitlist page", "UI visuals", "Announcement kit"]
    }
  },
  realestate: {
    authority: {
      label: "Luxury property presence",
      budget: "Rs. 2.2L+",
      title: "A high-trust real estate website for premium buyers.",
      copy: "We would build a visual system around trust, location value, property storytelling, enquiry flow, and credibility for high-ticket decisions.",
      deliverables: ["Property pages", "Location story", "Buyer proof", "Enquiry flow"]
    },
    leads: {
      label: "Site visit funnel",
      budget: "Rs. 2.5L+",
      title: "A conversion path designed to turn interest into booked visits.",
      copy: "We would clarify project value, show inventory and amenities, add lead magnets, and create contact points for WhatsApp, calls, and forms.",
      deliverables: ["Visit CTAs", "Amenity sections", "Lead magnets", "Sales handoff"]
    },
    launch: {
      label: "Project launch campaign",
      budget: "Rs. 2L+",
      title: "A premium launch page for a new property project.",
      copy: "We would create the launch story, brochure-style web sections, gated enquiry prompts, and social creatives for the first wave of demand.",
      deliverables: ["Launch page", "Brochure sections", "Gated enquiry", "Campaign kit"]
    }
  },
  clinic: {
    authority: {
      label: "Patient trust system",
      budget: "Rs. 1.4L+",
      title: "A calm, premium clinic website that builds confidence quickly.",
      copy: "We would clarify treatments, doctor credibility, patient journey, reviews, and booking prompts so visitors feel safe taking the next step.",
      deliverables: ["Treatment pages", "Doctor profile", "Review proof", "Booking CTAs"]
    },
    leads: {
      label: "Appointment funnel",
      budget: "Rs. 1.6L+",
      title: "A website structured to increase appointment enquiries.",
      copy: "We would design treatment funnels, FAQ sections, WhatsApp booking, before-after storytelling, and trust markers for hesitant patients.",
      deliverables: ["Treatment funnel", "Booking flow", "Patient FAQs", "Trust markers"]
    },
    launch: {
      label: "Clinic opening sprint",
      budget: "Rs. 1.2L+",
      title: "A launch-ready web presence for a new clinic or service.",
      copy: "We would create opening campaign pages, local trust content, service explanations, and social launch assets to support first-month demand.",
      deliverables: ["Opening page", "Local SEO basics", "Service copy", "Launch posts"]
    }
  }
};

const plannerIndustry = document.getElementById("planner-industry");
const plannerGoal = document.getElementById("planner-goal");
const plannerSpeed = document.getElementById("planner-speed");

const updatePlanner = () => {
  const label = document.getElementById("planner-label");
  const budget = document.getElementById("planner-budget");
  const title = document.getElementById("planner-title");
  const copy = document.getElementById("planner-copy");
  const deliverables = document.getElementById("planner-deliverables");

  if (!plannerIndustry || !plannerGoal || !label || !budget || !title || !copy || !deliverables) return;

  const plan = plannerData[plannerIndustry.value][plannerGoal.value];
  const speedMap = {
    focused: "Focused sprint",
    standard: "Standard build",
    partner: "Monthly partner"
  };

  label.textContent = `${plan.label} / ${speedMap[plannerSpeed.value]}`;
  budget.textContent = plan.budget;
  title.textContent = plan.title;
  copy.textContent = plan.copy;
  deliverables.innerHTML = plan.deliverables.map((item) => `<span>${item}</span>`).join("");
};

[plannerIndustry, plannerGoal, plannerSpeed].forEach((control) => {
  if (control) control.addEventListener("change", updatePlanner);
});

updatePlanner();

const workGrid = document.getElementById("work-grid");
const availableProjects = window.projects || (typeof projects !== "undefined" ? projects : []);

if (workGrid && Array.isArray(availableProjects)) {
  const portfolioProjects = availableProjects;

  const renderProjects = (filter = "all") => {
    workGrid.innerHTML = portfolioProjects
      .filter((project) => filter === "all" || project.category === filter)
      .map(
        (project) => `
          <article class="work-card" data-category="${project.category}">
            <img src="${project.image}" alt="${project.title} project preview">
            <div class="work-overlay">
              <div class="overlay-content">
                <span class="work-tag">${project.category}</span>
                <h3>${project.title}</h3>
                <p>${project.type}</p>
                <small>${project.result}</small>
              </div>
              <i class="ri-arrow-right-up-line work-arrow"></i>
            </div>
          </article>
        `
      )
      .join("");
  };

  renderProjects();

  document.querySelectorAll(".filter-btn").forEach((button) => {
    button.addEventListener("click", () => {
      document.querySelectorAll(".filter-btn").forEach((item) => item.classList.remove("active"));
      button.classList.add("active");
      renderProjects(button.dataset.filter);
    });
  });
}


