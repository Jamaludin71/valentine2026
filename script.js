// ===================================
// FLOATING HEARTS ANIMATION
// ===================================
function createFloatingHearts() {
  const container = document.getElementById("heartsContainer");
  const heartSymbols = ["❤️", "💕", "💖", "💝", "💗", "💓"];
  const numberOfHearts = 15;

  for (let i = 0; i < numberOfHearts; i++) {
    const heart = document.createElement("div");
    heart.className = "floating-heart";
    heart.textContent =
      heartSymbols[Math.floor(Math.random() * heartSymbols.length)];

    // Random positioning
    heart.style.left = Math.random() * 100 + "%";
    heart.style.animationDuration = Math.random() * 10 + 10 + "s";
    heart.style.animationDelay = Math.random() * 5 + "s";
    heart.style.fontSize = Math.random() * 20 + 15 + "px";

    container.appendChild(heart);
  }
}

// ===================================
// SCROLL ANIMATIONS (AOS Alternative)
// ===================================
function handleScrollAnimations() {
  const observerOptions = {
    threshold: 0.15,
    rootMargin: "0px 0px -100px 0px",
  };

  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("aos-animate");
      }
    });
  }, observerOptions);

  // Observe all memory items
  const memoryItems = document.querySelectorAll(".memory-item");
  memoryItems.forEach((item) => observer.observe(item));
}

// ===================================
// SMOOTH SCROLL FOR SCROLL INDICATOR
// ===================================
function setupSmoothScroll() {
  const scrollIndicator = document.querySelector(".scroll-indicator");
  if (scrollIndicator) {
    scrollIndicator.addEventListener("click", () => {
      const firstMemory = document.querySelector(".memory-item");
      if (firstMemory) {
        firstMemory.scrollIntoView({
          behavior: "smooth",
          block: "center",
        });
      }
    });
  }
}

// ===================================
// PARALLAX EFFECT ON HERO
// ===================================
function setupParallax() {
  window.addEventListener("scroll", () => {
    const scrolled = window.pageYOffset;
    const hero = document.querySelector(".hero");
    const heroContent = document.querySelector(".hero-content");

    if (hero && scrolled < window.innerHeight) {
      hero.style.transform = `translateY(${scrolled * 0.5}px)`;
      if (heroContent) {
        heroContent.style.opacity = 1 - scrolled / window.innerHeight;
      }
    }
  });
}

// ===================================
// IMAGE LAZY LOADING WITH FADE
// ===================================
function setupImageLoading() {
  const images = document.querySelectorAll(".memory-image img");

  images.forEach((img) => {
    img.style.opacity = "0";
    img.style.transition = "opacity 0.6s ease-in";

    if (img.complete) {
      img.style.opacity = "1";
    } else {
      img.addEventListener("load", () => {
        img.style.opacity = "1";
      });
    }
  });
}

// ===================================
// MEMORY CARD HOVER SOUND (Optional)
// ===================================
function setupCardInteractions() {
  const cards = document.querySelectorAll(".memory-card");

  cards.forEach((card) => {
    card.addEventListener("mouseenter", function () {
      this.style.transition = "all 0.4s cubic-bezier(0.4, 0, 0.2, 1)";
    });

    // Add click event to expand/focus (optional enhancement)
    card.addEventListener("click", function () {
      const wasActive = this.classList.contains("card-active");

      // Remove active from all cards
      cards.forEach((c) => c.classList.remove("card-active"));

      // Toggle current card
      if (!wasActive) {
        this.classList.add("card-active");
      }
    });
  });
}

// ===================================
// TIMELINE DOT ANIMATION ON SCROLL
// ===================================
function setupTimelineDots() {
  const memoryItems = document.querySelectorAll(".memory-item");

  const observerOptions = {
    threshold: 0.5,
  };

  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        // Add a special class when dot is in view
        entry.target.style.setProperty("--dot-scale", "1.3");
        setTimeout(() => {
          entry.target.style.setProperty("--dot-scale", "1");
        }, 300);
      }
    });
  }, observerOptions);

  memoryItems.forEach((item) => observer.observe(item));
}

// ===================================
// INITIALIZE ALL FEATURES
// ===================================
function init() {
  // Wait for DOM to be fully loaded
  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", runInit);
  } else {
    runInit();
  }
}

function runInit() {
  console.log("💝 Memory Timeline Loaded");

  // Initialize all features
  createFloatingHearts();
  handleScrollAnimations();
  setupSmoothScroll();
  setupParallax();
  setupImageLoading();
  setupCardInteractions();
  setupTimelineDots();

  // Add loaded class to body for any CSS transitions
  document.body.classList.add("loaded");
}

// Start the initialization
init();

// ===================================
// EASTER EGG: Secret Message
// ===================================
console.log(`
    ╔═══════════════════════════════════╗
    ║                                   ║
    ║   💝 Happy Valentine's Day! 💝    ║
    ║                                   ║
    ║   Every moment with you is a      ║
    ║   treasure worth remembering      ║
    ║                                   ║
    ╚═══════════════════════════════════╝
`);
