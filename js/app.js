/**
 * EcoSphere - Core Application Logic
 * Handles theme, navigation, modals, toasts, localStorage helpers
 */

(function () {
  'use strict';

  // ---------- Theme ----------
  const THEME_KEY = 'ecosphere_theme';

  function getPreferredTheme() {
    const stored = localStorage.getItem(THEME_KEY);
    if (stored) return stored;
    return window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
  }

  function applyTheme(theme) {
    const root = document.documentElement;
    if (theme === 'dark') {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
    localStorage.setItem(THEME_KEY, theme);
  }

  function toggleTheme() {
    const current = document.documentElement.classList.contains('dark') ? 'dark' : 'light';
    applyTheme(current === 'dark' ? 'light' : 'dark');
  }

  // ---------- Mobile Menu ----------
  function initMobileMenu() {
    const btn = document.getElementById('mobileMenuBtn');
    const menu = document.getElementById('mobileMenu');
    if (!btn || !menu) return;

    btn.addEventListener('click', () => {
      menu.classList.toggle('hidden');
    });

    // Close on outside click
    document.addEventListener('click', (e) => {
      if (!btn.contains(e.target) && !menu.contains(e.target)) {
        menu.classList.add('hidden');
        btn.setAttribute('aria-expanded', 'false');
      }
    });
  }

  // ---------- Toast System ----------
  function showToast(message, type = 'success', duration = 3200) {
    let container = document.getElementById('toastContainer');
    if (!container) {
      container = document.createElement('div');
      container.id = 'toastContainer';
      container.className = 'fixed top-20 right-4 z-[100] flex flex-col gap-2';
      document.body.appendChild(container);
    }

    const colors = {
      success: 'bg-emerald-600',
      error: 'bg-red-600',
      info: 'bg-blue-600',
      warning: 'bg-amber-500'
    };

    const toast = document.createElement('div');
    toast.className = `toast px-4 py-3 rounded-xl text-white text-sm font-medium shadow-lg ${colors[type] || colors.success} flex items-center gap-2 min-w-[240px]`;
    toast.innerHTML = `
      <span>${message}</span>
      <button class="ml-auto opacity-80 hover:opacity-100" aria-label="Close">&times;</button>
    `;
    container.appendChild(toast);

    const close = () => {
      toast.style.opacity = '0';
      toast.style.transform = 'translateX(20px)';
      setTimeout(() => toast.remove(), 250);
    };

    toast.querySelector('button').addEventListener('click', close);
    setTimeout(close, duration);
  }

  // ---------- Modal helpers ----------
  function openModal(id) {
    const modal = document.getElementById(id);
    if (!modal) return;
    modal.classList.remove('hidden');
    modal.classList.add('flex');
    document.body.style.overflow = 'hidden';
  }

  function closeModal(id) {
    const modal = document.getElementById(id);
    if (!modal) return;
    modal.classList.add('hidden');
    modal.classList.remove('flex');
    document.body.style.overflow = '';
  }

  // ---------- LocalStorage helpers ----------
  const Storage = {
    get(key, fallback = null) {
      try {
        const raw = localStorage.getItem(key);
        return raw ? JSON.parse(raw) : fallback;
      } catch {
        return fallback;
      }
    },
    set(key, value) {
      try {
        localStorage.setItem(key, JSON.stringify(value));
        return true;
      } catch (error) {
        console.warn("EcoSphere storage error:", error);
        return false;
      }
    },
    remove(key) {
      try {
        localStorage.removeItem(key);
        return true;
      } catch (error) {
        console.warn("EcoSphere storage error:", error);
        return false;
      }
    }
  };

  // ---------- Carbon data helpers ----------
  const EMISSION_FACTORS = {
    car_petrol: 0.192,      // kg CO2e per km
    car_diesel: 0.171,
    car_electric: 0.053,
    bus: 0.089,
    train: 0.041,
    flight_short: 0.255,
    flight_long: 0.195,
    electricity: 0.233,   // per kWh (avg grid)
    natural_gas: 0.184,   // per kWh
    meat: 27,             // per kg
    dairy: 3.2,
    vegetables: 0.4,
    electronics: 45       // rough per item
  };

  function calculateEmission(category, amount, unit = 'km') {
    const factor = EMISSION_FACTORS[category] || 0.1;
    return +(amount * factor).toFixed(2);
  }

  // ---------- Init ----------
  document.addEventListener('DOMContentLoaded', () => {
    applyTheme(getPreferredTheme());

    const themeBtn = document.getElementById('themeToggle');
    if (themeBtn) {
      themeBtn.addEventListener('click', toggleTheme);
    }

    initMobileMenu();

    // Expose useful functions globally
    window.EcoSphere = {
      showToast,
      openModal,
      closeModal,
      Storage,
      calculateEmission,
      EMISSION_FACTORS,
      toggleTheme
    };
  });
})();

// Reusable EcoSphere carbon value utilities.
(function (global) {
  "use strict";

  const utilities = {
    formatCarbonValue(value, decimals = 2) {
      const number = Number(value);
      if (!Number.isFinite(number)) return (0).toFixed(decimals);
      return number.toFixed(decimals);
    },

    isValidActivityAmount(value) {
      const number = Number(value);
      return Number.isFinite(number) && number > 0;
    },

    clampCarbonTarget(value, minimum = 0, maximum = 100000) {
      const number = Number(value);
      if (!Number.isFinite(number)) return minimum;
      return Math.min(maximum, Math.max(minimum, number));
    }
  };

  global.EcoSphereUtilities = utilities;
})(window);
