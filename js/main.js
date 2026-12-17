/**
 * Write Wise Studio — Global Interactive Behavior & UI Helpers
 */

(function () {
  const CURRENCY_KEY = "wws_currency_v2";

  window.WWS_STATE = {
    currency: localStorage.getItem(CURRENCY_KEY) || "LKR",
  };

  window.formatPrice = function (lkrAmount) {
    const num = Number(lkrAmount) || 0;
    if (window.WWS_STATE.currency === "USD") {
      const usd = num / window.WWS_CONFIG.lkrRate;
      const formatted = usd.toFixed(2).replace(/\.00$/, "");
      return "$" + formatted;
    }
    return "Rs. " + Math.round(num).toLocaleString("en-US");
  };

  window.calculateServiceQuoteLkr = function (svc, units, levelMultiplier, urgencyMultiplier) {
    const unitFactor = svc.unitType === "words" ? units / 1000 : units;
    return Math.round((svc.basePriceLkr * unitFactor * levelMultiplier * urgencyMultiplier) / 50) * 50;
  };

  window.formatServiceVolume = function (svc, units) {
    if (svc.unitType === "words") {
      return `${units.toLocaleString("en-US")} words`;
    }
    if (svc.unitType === "slide") {
      return `${units} slides`;
    }
    return `${units} ${units === 1 ? "package" : "packages"}`;
  };

  window.setCurrency = function (currency) {
    window.WWS_STATE.currency = currency === "LKR" ? "LKR" : "USD";
    localStorage.setItem(CURRENCY_KEY, window.WWS_STATE.currency);
    updateCurrencyButtons();
    document.dispatchEvent(new CustomEvent("wws:currencyChanged", { detail: window.WWS_STATE.currency }));
  };

  function updateCurrencyButtons() {
    document.querySelectorAll("[data-currency-btn]").forEach((btn) => {
      const target = btn.getAttribute("data-currency-btn");
      const active = target === window.WWS_STATE.currency;
      btn.classList.toggle("bg-slate-900", active);
      btn.classList.toggle("text-white", active);
      btn.classList.toggle("text-slate-600", !active);
      btn.classList.toggle("hover:text-slate-900", !active);
    });

    document.querySelectorAll("[data-lkr-price]").forEach((el) => {
      const lkr = parseFloat(el.getAttribute("data-lkr-price"));
      const prefix = el.getAttribute("data-price-prefix") || "";
      const suffix = el.getAttribute("data-price-suffix") || "";
      if (!isNaN(lkr)) {
        el.textContent = prefix + window.formatPrice(lkr) + suffix;
      }
    });
  }

  window.showToast = function (message, type = "success") {
    let container = document.getElementById("wws-toast-container");
    if (!container) {
      container = document.createElement("div");
      container.id = "wws-toast-container";
      container.className = "fixed bottom-6 right-6 z-50 flex flex-col gap-2 max-w-sm";
      document.body.appendChild(container);
    }

    const toast = document.createElement("div");
    const bgClass =
      type === "error"
        ? "bg-red-900 text-white border-red-700"
        : "bg-slate-900 text-white border-amber-500/40";
    toast.className = `wws-toast flex items-center gap-3 px-4 py-3 rounded-xl border shadow-xl text-sm font-medium opacity-0 translate-y-3 ${bgClass}`;
    toast.innerHTML = `
      <span class="inline-flex h-2 w-2 rounded-full ${type === "error" ? "bg-red-400" : "bg-amber-400"} shrink-0"></span>
      <span>${message}</span>
    `;
    container.appendChild(toast);

    requestAnimationFrame(() => {
      toast.classList.remove("opacity-0", "translate-y-3");
    });

    setTimeout(() => {
      toast.classList.add("opacity-0", "translate-y-3");
      setTimeout(() => toast.remove(), 300);
    }, 3600);
  };

  window.buildWhatsAppUrl = function (text) {
    const phone = window.WWS_CONFIG.whatsappNumber;
    return `https://wa.me/${phone}?text=${encodeURIComponent(text)}`;
  };

  window.buildMailtoUrl = function (subject, body) {
    return `mailto:${window.WWS_CONFIG.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
  };

  function initHeaderScroll() {
    const header = document.querySelector(".site-header");
    if (!header) return;
    const onScroll = () => {
      if (window.scrollY > 18) {
        header.classList.add("scrolled");
      } else {
        header.classList.remove("scrolled");
      }
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
  }

  function initMobileMenu() {
    const toggle = document.getElementById("mobile-menu-toggle");
    const menu = document.getElementById("mobile-menu");
    if (!toggle || !menu) return;

    toggle.addEventListener("click", () => {
      const isHidden = menu.classList.contains("hidden");
      menu.classList.toggle("hidden", !isHidden);
      toggle.setAttribute("aria-expanded", isHidden ? "true" : "false");
    });
  }

  function initCurrencySwitcher() {
    document.querySelectorAll("[data-currency-btn]").forEach((btn) => {
      btn.addEventListener("click", () => {
        window.setCurrency(btn.getAttribute("data-currency-btn"));
      });
    });
    updateCurrencyButtons();
  }

  function initFaqAccordions() {
    document.querySelectorAll(".faq-trigger").forEach((btn) => {
      btn.addEventListener("click", () => {
        const item = btn.closest(".faq-item");
        if (!item) return;
        const wasOpen = item.classList.contains("open");
        const container = item.parentElement;
        if (container) {
          container.querySelectorAll(".faq-item.open").forEach((openItem) => {
            openItem.classList.remove("open");
          });
        }
        if (!wasOpen) {
          item.classList.add("open");
        }
      });
    });
  }

  function initQuickEstimator() {
    const form = document.getElementById("quick-estimator-form");
    if (!form || !window.WWS_SERVICES) return;

    const serviceSelect = form.querySelector("#qe-service");
    const levelSelect = form.querySelector("#qe-level");
    const urgencySelect = form.querySelector("#qe-urgency");
    const unitsInput = form.querySelector("#qe-units");
    const unitsLabel = form.querySelector("#qe-units-label");
    const unitsValue = form.querySelector("#qe-units-value");
    const priceDisplay = form.querySelector("#qe-price");
    const ctaLink = form.querySelector("#qe-order-link");

    function populateOptions() {
      serviceSelect.innerHTML = window.WWS_SERVICES.map(
        (s) => `<option value="${s.id}">${s.name}</option>`
      ).join("");
      levelSelect.innerHTML = window.WWS_LEVELS.map(
        (l) => `<option value="${l.id}" ${l.id === "undergrad" ? "selected" : ""}>${l.label}</option>`
      ).join("");
      urgencySelect.innerHTML = window.WWS_URGENCY.map(
        (u) => `<option value="${u.id}" ${u.id === "3days" ? "selected" : ""}>${u.label}</option>`
      ).join("");
    }

    function syncUnitBounds() {
      const svc = window.WWS_SERVICES.find((s) => s.id === serviceSelect.value) || window.WWS_SERVICES[0];
      unitsInput.min = svc.minUnits;
      unitsInput.max = svc.maxUnits;
      unitsInput.step = svc.stepUnits || 1;
      unitsInput.value = svc.defaultUnits;
      unitsLabel.textContent = svc.unitLabel;
    }

    function computeQuote() {
      const svc = window.WWS_SERVICES.find((s) => s.id === serviceSelect.value) || window.WWS_SERVICES[0];
      const lvl = window.WWS_LEVELS.find((l) => l.id === levelSelect.value) || window.WWS_LEVELS[1];
      const urg = window.WWS_URGENCY.find((u) => u.id === urgencySelect.value) || window.WWS_URGENCY[0];
      const units = Math.max(svc.minUnits, parseInt(unitsInput.value || svc.defaultUnits, 10));

      unitsValue.textContent = window.formatServiceVolume(svc, units);

      const totalLkr = window.calculateServiceQuoteLkr(svc, units, lvl.multiplier, urg.multiplier);
      priceDisplay.textContent = window.formatPrice(totalLkr);

      const params = new URLSearchParams({
        service: svc.id,
        level: lvl.id,
        urgency: urg.id,
        units: String(units),
      });
      ctaLink.href = `order.html?${params.toString()}`;
    }

    populateOptions();
    syncUnitBounds();
    computeQuote();

    serviceSelect.addEventListener("change", () => {
      syncUnitBounds();
      computeQuote();
    });
    levelSelect.addEventListener("change", computeQuote);
    urgencySelect.addEventListener("change", computeQuote);
    unitsInput.addEventListener("input", computeQuote);
    document.addEventListener("wws:currencyChanged", computeQuote);
  }

  document.addEventListener("DOMContentLoaded", () => {
    initHeaderScroll();
    initMobileMenu();
    initCurrencySwitcher();
    initFaqAccordions();
    initQuickEstimator();

    // Update year in footer if present
    document.querySelectorAll("[data-current-year]").forEach((el) => {
      el.textContent = new Date().getFullYear();
    });
  });
})();
