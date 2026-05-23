document.addEventListener('DOMContentLoaded', () => {
  /* ----------------------------------------------------
     THEME TOGGLER (DARK / LIGHT)
     ---------------------------------------------------- */
  const themeToggleBtn = document.getElementById('theme-toggle');
  const bodyElement = document.body;

  // Retrieve theme preference from LocalStorage
  const savedTheme = localStorage.getItem('theme');
  if (savedTheme) {
    bodyElement.className = savedTheme;
  } else {
    bodyElement.className = 'dark-theme'; // Default
  }

  themeToggleBtn.addEventListener('click', () => {
    if (bodyElement.classList.contains('dark-theme')) {
      bodyElement.classList.replace('dark-theme', 'light-theme');
      localStorage.setItem('theme', 'light-theme');
    } else {
      bodyElement.classList.replace('light-theme', 'dark-theme');
      localStorage.setItem('theme', 'dark-theme');
    }
  });

  /* ----------------------------------------------------
     MOBILE NAVIGATION MENU
     ---------------------------------------------------- */
  const mobileToggle = document.getElementById('mobile-menu-toggle');
  const mobileNav = document.getElementById('mobile-nav');
  const mobileLinks = document.querySelectorAll('.mobile-nav-link');

  mobileToggle.addEventListener('click', () => {
    mobileToggle.classList.toggle('open');
    mobileNav.classList.toggle('open');
  });

  mobileLinks.forEach(link => {
    link.addEventListener('click', () => {
      mobileToggle.classList.remove('open');
      mobileNav.classList.remove('open');
    });
  });

  /* ----------------------------------------------------
     SCROLL INDICATORS & STICKY HEADER
     ---------------------------------------------------- */
  const header = document.getElementById('header');
  const scrollTopBtn = document.getElementById('btn-scroll-top');
  const sections = document.querySelectorAll('section');
  const navLinks = document.querySelectorAll('.nav-link');

  window.addEventListener('scroll', () => {
    const scrollPos = window.scrollY;

    // Sticky navbar size on scroll
    if (scrollPos > 50) {
      header.classList.add('scrolled');
    } else {
      header.classList.remove('scrolled');
    }

    // Scroll-to-top button visibility
    if (scrollPos > 300) {
      scrollTopBtn.classList.add('visible');
    } else {
      scrollTopBtn.classList.remove('visible');
    }

    // Highlighting active section link in navigation
    sections.forEach(section => {
      const top = section.offsetTop - 120;
      const height = section.offsetHeight;
      const id = section.getAttribute('id');

      if (scrollPos >= top && scrollPos < top + height) {
        navLinks.forEach(link => {
          link.classList.remove('active');
          if (link.getAttribute('href') === `#${id}`) {
            link.classList.add('active');
          }
        });
      }
    });
  });

  // Scroll to top execution
  scrollTopBtn.addEventListener('click', () => {
    window.scrollTo({
      top: 0,
      behavior: 'smooth'
    });
  });

  /* ----------------------------------------------------
     DYNAMIC HERO TYPING EFFECT
     ---------------------------------------------------- */
  const typingTextElement = document.getElementById('typing-text');
  const roles = ["Healthcare", "Digital Tech", "Medical AI", "Patient Care"];
  let roleIndex = 0;
  let charIndex = 0;
  let isDeleting = false;
  let typingSpeed = 100;

  function typeEffect() {
    const currentRole = roles[roleIndex];
    
    if (isDeleting) {
      typingTextElement.textContent = currentRole.substring(0, charIndex - 1);
      charIndex--;
      typingSpeed = 50; // Deleting is faster
    } else {
      typingTextElement.textContent = currentRole.substring(0, charIndex + 1);
      charIndex++;
      typingSpeed = 120; // Natural writing speed
    }

    if (!isDeleting && charIndex === currentRole.length) {
      typingSpeed = 1500; // Pause at full word
      isDeleting = true;
    } else if (isDeleting && charIndex === 0) {
      isDeleting = false;
      roleIndex = (roleIndex + 1) % roles.length;
      typingSpeed = 500; // Pause before writing next word
    }

    setTimeout(typeEffect, typingSpeed);
  }

  typeEffect();

  /* ----------------------------------------------------
     SCROLL REVEAL EFFECT (IntersectionObserver)
     ---------------------------------------------------- */
  const revealElements = document.querySelectorAll('.scroll-reveal');
  const revealObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('revealed');
        observer.unobserve(entry.target); // Trigger only once
      }
    });
  }, {
    threshold: 0.15,
    rootMargin: "0px 0px -50px 0px"
  });

  revealElements.forEach(el => revealObserver.observe(el));

  /* ----------------------------------------------------
     INTERACTIVE BMI CALCULATOR WIDGET
     ---------------------------------------------------- */
  const heightInput = document.getElementById('bmi-height');
  const weightInput = document.getElementById('bmi-weight');
  const calcBtn = document.getElementById('btn-bmi-calc');
  const resultBox = document.getElementById('bmi-result');
  const scoreSpan = document.getElementById('bmi-score');
  const statusBadge = document.getElementById('bmi-status-badge');
  const barPointer = document.getElementById('bmi-bar-pointer');
  const feedbackText = document.getElementById('bmi-feedback');

  calcBtn.addEventListener('click', () => {
    const height = parseFloat(heightInput.value);
    const weight = parseFloat(weightInput.value);

    // Dynamic input validations
    if (!height || !weight || height <= 0 || weight <= 0) {
      alert("Please specify valid physical height and weight inputs.");
      return;
    }

    // Convert height to meters and calculate BMI score
    const heightMeters = height / 100;
    const bmi = (weight / (heightMeters * heightMeters)).toFixed(1);
    
    scoreSpan.textContent = bmi;
    resultBox.classList.remove('hidden');

    let status = '';
    let advice = '';
    let pointerPercent = 0;
    
    if (bmi < 18.5) {
      status = 'Underweight';
      advice = 'Your weight index is lower than the standard range. We suggest incorporating healthy caloric meals and light resistance training.';
      statusBadge.style.background = 'rgba(59, 130, 246, 0.15)';
      statusBadge.style.color = '#3b82f6';
      statusBadge.style.borderColor = 'rgba(59, 130, 246, 0.3)';
      // Map underweight to [0% - 35%]
      pointerPercent = Math.min(Math.max((bmi / 18.5) * 35, 5), 33);
    } else if (bmi >= 18.5 && bmi < 25) {
      status = 'Healthy Weight';
      advice = 'Excellent! Your weight sits in a highly healthy diagnostic category. Maintain physical activities and wholesome dietary routines!';
      statusBadge.style.background = 'rgba(16, 185, 129, 0.15)';
      statusBadge.style.color = '#10b981';
      statusBadge.style.borderColor = 'rgba(16, 185, 129, 0.3)';
      // Map normal to [35% - 60%]
      pointerPercent = 35 + ((bmi - 18.5) / 6.5) * 25;
    } else if (bmi >= 25 && bmi < 30) {
      status = 'Overweight';
      advice = 'Your BMI indicates mild overweight levels. Consider reviewing standard cardiovascular workouts and managing high-sugar dietary items.';
      statusBadge.style.background = 'rgba(245, 158, 11, 0.15)';
      statusBadge.style.color = '#f59e0b';
      statusBadge.style.borderColor = 'rgba(245, 158, 11, 0.3)';
      // Map overweight to [60% - 80%]
      pointerPercent = 60 + ((bmi - 25) / 5) * 20;
    } else {
      status = 'Obese';
      advice = 'Your score indicates health parameters classified as obesity. We recommend checking medical metabolic variables with your clinical physician.';
      statusBadge.style.background = 'rgba(239, 68, 68, 0.15)';
      statusBadge.style.color = '#ef4444';
      statusBadge.style.borderColor = 'rgba(239, 68, 68, 0.3)';
      // Map obese to [80% - 100%]
      pointerPercent = Math.min(80 + ((bmi - 30) / 10) * 20, 95);
    }

    statusBadge.textContent = status;
    feedbackText.textContent = advice;
    
    // Smoothly transition the slider pointer on the BMI bar
    setTimeout(() => {
      barPointer.style.left = `${pointerPercent}%`;
    }, 100);

    // Auto scroll down slightly to ensure results are visible
    resultBox.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
  });

  /* ----------------------------------------------------
     DAILY HYDRATION TRACKER WITH AUTO-RESET
     ---------------------------------------------------- */
  const cupsCountSpan = document.getElementById('cups-count');
  const waterFillElement = document.getElementById('water-fill');
  const hydrationLinearBar = document.getElementById('hydration-progress');
  const hydrationPercentageText = document.getElementById('hydration-percentage');
  const btnPlus = document.getElementById('btn-water-plus');
  const btnMinus = document.getElementById('btn-water-minus');

  const TARGET_CUPS = 8;
  let currentCups = 0;

  // Retrieve today's date format (YYYY-MM-DD)
  const getTodayString = () => {
    const today = new Date();
    return today.toISOString().split('T')[0];
  };

  // Synchronize data from LocalStorage with daily auto-reset
  const syncHydrationLogs = () => {
    const loggedDate = localStorage.getItem('hydration_date');
    const todayDate = getTodayString();

    if (loggedDate !== todayDate) {
      // New day, reset the hydration metrics count
      currentCups = 0;
      localStorage.setItem('hydration_date', todayDate);
      localStorage.setItem('hydration_count', '0');
    } else {
      const storedCount = localStorage.getItem('hydration_count');
      currentCups = storedCount ? parseInt(storedCount, 10) : 0;
    }
    updateHydrationUI();
  };

  // Re-render Cup and Linear Tracker progress
  const updateHydrationUI = () => {
    cupsCountSpan.textContent = currentCups;
    
    // Max cup filling height capped safely at 100%
    const heightPercent = Math.min((currentCups / TARGET_CUPS) * 100, 100);
    waterFillElement.style.height = `${heightPercent}%`;

    // Linear progress bar styling
    const progressPercent = Math.min((currentCups / TARGET_CUPS) * 100, 100);
    hydrationLinearBar.style.width = `${progressPercent}%`;

    // Percentage message
    const accomplishment = Math.round((currentCups / TARGET_CUPS) * 100);
    hydrationPercentageText.textContent = `${accomplishment}% Accomplished`;
  };

  // Increment logger
  btnPlus.addEventListener('click', () => {
    if (currentCups < 12) { // Allow overflow up to 12 cups but limit cup graphics
      currentCups++;
      localStorage.setItem('hydration_count', currentCups.toString());
      updateHydrationUI();
    }
  });

  // Decrement logger
  btnMinus.addEventListener('click', () => {
    if (currentCups > 0) {
      currentCups--;
      localStorage.setItem('hydration_count', currentCups.toString());
      updateHydrationUI();
    }
  });

  // Initialize hydration logger
  syncHydrationLogs();

  /* ----------------------------------------------------
     PROJECT TAB FILTER INTERACTION
     ---------------------------------------------------- */
  const tabBtns = document.querySelectorAll('.tab-btn');
  const projectGrid = document.getElementById('projects-grid');
  const projectCards = document.querySelectorAll('.project-card');

  tabBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      // Remove active states
      tabBtns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');

      const filterValue = btn.getAttribute('data-filter');

      projectCards.forEach(card => {
        const category = card.getAttribute('data-category');
        
        // Hide with smooth transition
        card.style.opacity = '0';
        card.style.transform = 'scale(0.9) translateY(10px)';
        
        setTimeout(() => {
          if (filterValue === 'all' || category === filterValue) {
            card.classList.remove('hidden');
            // Re-reveal matching cards beautifully
            setTimeout(() => {
              card.style.opacity = '1';
              card.style.transform = 'scale(1) translateY(0)';
            }, 50);
          } else {
            card.classList.add('hidden');
          }
        }, 300);
      });
    });
  });

  /* ----------------------------------------------------
     NEWSLETTER SIGNUP FORM HANDLING
     ---------------------------------------------------- */
  const newsletterForm = document.getElementById('newsletter-form');
  const successAlert = document.getElementById('newsletter-success');
  const subscribeBtn = document.getElementById('btn-subscribe');

  newsletterForm.addEventListener('submit', (e) => {
    e.preventDefault();

    // Visual button loading simulation
    const originalBtnHTML = subscribeBtn.innerHTML;
    subscribeBtn.disabled = true;
    subscribeBtn.innerHTML = `
      <span>Syncing subscription...</span>
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" class="btn-icon anim-spin">
        <circle cx="12" cy="12" r="10" stroke-opacity="0.25"></circle>
        <path d="M4 12a8 8 0 0 1 8-8"></path>
      </svg>
    `;

    setTimeout(() => {
      // Transition form visual elements out and reveal success box
      newsletterForm.classList.add('hidden');
      successAlert.classList.remove('hidden');
    }, 1800);
  });
});
