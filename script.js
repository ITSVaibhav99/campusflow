/* ==========================================================================
   CampusFlow - JavaScript Interactions
   ========================================================================== */

document.addEventListener('DOMContentLoaded', () => {
  initTheme();
  initMobileMenu();
  initDashboard();
  initScrollReveal();
  initEasterEgg();
});

/* ==========================================================================
   1. Theme Management (Dark / Light Mode)
   ========================================================================== */
function initTheme() {
  const themeToggle = document.getElementById('theme-toggle');
  
  // Check local storage or system preference
  const savedTheme = localStorage.getItem('theme');
  const systemPrefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
  
  if (savedTheme) {
    document.documentElement.setAttribute('data-theme', savedTheme);
  } else if (systemPrefersDark) {
    document.documentElement.setAttribute('data-theme', 'dark');
  } else {
    document.documentElement.setAttribute('data-theme', 'light');
  }

  // Toggle button event
  themeToggle.addEventListener('click', () => {
    const currentTheme = document.documentElement.getAttribute('data-theme');
    const newTheme = currentTheme === 'dark' ? 'light' : 'dark';
    
    document.documentElement.setAttribute('data-theme', newTheme);
    localStorage.setItem('theme', newTheme);
  });
}

/* ==========================================================================
   2. Mobile Hamburger Menu Drawer
   ========================================================================== */
function initMobileMenu() {
  const menuBtn = document.getElementById('menu-btn');
  const navLinks = document.getElementById('nav-links');
  
  menuBtn.addEventListener('click', () => {
    navLinks.classList.toggle('active');
    
    // Toggle mobile menu icon representation
    const isOpen = navLinks.classList.contains('active');
    menuBtn.innerHTML = isOpen 
      ? `<svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="2" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" d="M6 18L18 6M6 6l12 12" /></svg>`
      : `<svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="2" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" d="M4 6h16M4 12h16M4 18h16" /></svg>`;
  });

  // Close nav menu when clicking a link
  navLinks.querySelectorAll('a').forEach(link => {
    link.addEventListener('click', () => {
      navLinks.classList.remove('active');
      menuBtn.innerHTML = `<svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="2" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" d="M4 6h16M4 12h16M4 18h16" /></svg>`;
    });
  });
}

/* ==========================================================================
   3. Interactive Dashboard Task Management
   ========================================================================== */
function initDashboard() {
  const tasks = document.querySelectorAll('.task-item-card');
  const remainingValue = document.getElementById('stat-remaining');
  const completedValue = document.getElementById('stat-completed');
  const progressPercentText = document.getElementById('stat-progress-text');
  const progressBarFill = document.getElementById('dashboard-progress-fill');

  // Secondary Dashboard (Hero Product Preview) elements
  const heroPendingTasks = document.getElementById('hero-pending-tasks');
  const heroProgressFill = document.getElementById('hero-progress-fill');
  const heroPercentText = document.getElementById('hero-percent-text');
  const heroTaskCheckbox = document.getElementById('hero-task-checkbox');
  const heroTaskLabel = document.getElementById('hero-task-label');

  function updateDashboardMetrics() {
    const totalTasks = tasks.length;
    let completedTasks = 0;

    tasks.forEach(task => {
      if (task.classList.contains('completed')) {
        completedTasks++;
      }
    });

    const remainingTasks = totalTasks - completedTasks;
    const progressPercent = totalTasks > 0 ? Math.round((completedTasks / totalTasks) * 100) : 0;

    // Update Main Interactive Dashboard Metrics
    if (remainingValue) remainingValue.textContent = remainingTasks;
    if (completedValue) completedValue.textContent = completedTasks;
    if (progressPercentText) progressPercentText.textContent = `${progressPercent}%`;
    if (progressBarFill) progressBarFill.style.width = `${progressPercent}%`;

    // Synchronize Secondary / Hero Mock Dashboard Elements
    if (heroPendingTasks) {
      heroPendingTasks.textContent = `${remainingTasks} Task${remainingTasks === 1 ? '' : 's'} Pending`;
    }
    if (heroProgressFill) {
      heroProgressFill.style.width = `${progressPercent}%`;
    }
    if (heroPercentText) {
      heroPercentText.textContent = `${progressPercent}%`;
    }

    // Synchronize Hero DSA Assignment Task Item checkbox & label with Task 1 status
    if (tasks.length > 0) {
      const isFirstTaskCompleted = tasks[0].classList.contains('completed');
      if (heroTaskCheckbox) {
        heroTaskCheckbox.checked = isFirstTaskCompleted;
      }
      if (heroTaskLabel) {
        if (isFirstTaskCompleted) {
          heroTaskLabel.style.textDecoration = 'line-through';
          heroTaskLabel.style.opacity = '0.7';
        } else {
          heroTaskLabel.style.textDecoration = 'none';
          heroTaskLabel.style.opacity = '1';
        }
      }
    }
  }

  tasks.forEach(task => {
    const completeBtn = task.querySelector('.btn-complete');
    
    completeBtn.addEventListener('click', () => {
      if (!task.classList.contains('completed')) {
        task.classList.add('completed');
        completeBtn.textContent = 'Completed ✓';
        updateDashboardMetrics();
      }
    });
  });

  // Run initial update to set counters correctly from standard HTML structure
  updateDashboardMetrics();
}

/* ==========================================================================
   4. Tasteful Scroll Reveal Micro-interactions
   ========================================================================== */
function initScrollReveal() {
  const revealElements = document.querySelectorAll('.reveal');
  
  function checkReveal() {
    // Reveal elements when they are 85% visible from the top of viewport
    const triggerBottom = window.innerHeight * 0.85;
    
    revealElements.forEach(el => {
      const elementTop = el.getBoundingClientRect().top;
      
      if (elementTop < triggerBottom) {
        el.classList.add('active');
      }
    });
  }

  // Run on load and on scroll
  checkReveal();
  window.addEventListener('scroll', checkReveal);
}

/* ==========================================================================
   5. Konami Keyboard Easter Egg
   ========================================================================== */
function initEasterEgg() {
  // Arrow key codes mapping to prompt requirements: UP UP DOWN DOWN LEFT RIGHT LEFT RIGHT
  const targetCode = [
    'ArrowUp', 'ArrowUp', 
    'ArrowDown', 'ArrowDown', 
    'ArrowLeft', 'ArrowRight', 
    'ArrowLeft', 'ArrowRight'
  ];
  let inputSequence = [];

  document.addEventListener('keydown', (e) => {
    // Add typed key to sequence tracking
    inputSequence.push(e.key);
    
    // Maintain sequence length to match target
    if (inputSequence.length > targetCode.length) {
      inputSequence.shift();
    }

    // Check if input sequence matches target key sequence
    if (JSON.stringify(inputSequence) === JSON.stringify(targetCode)) {
      showSecretModal();
      inputSequence = []; // Reset sequence
    }
  });

  // Set up modal elements dynamically
  const modal = document.getElementById('egg-modal');
  const closeBtn = document.getElementById('close-egg-modal');

  function showSecretModal() {
    modal.classList.add('show');
  }

  closeBtn.addEventListener('click', () => {
    modal.classList.remove('show');
  });

  // Close when clicking outside content
  modal.addEventListener('click', (e) => {
    if (e.target === modal) {
      modal.classList.remove('show');
    }
  });
}

