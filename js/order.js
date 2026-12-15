/**
 * Write Wise Studio — Full Order & Conversion Engine (order.html & pricing.html)
 */

(function () {
  function generateRefId() {
    const rand = Math.floor(1000 + Math.random() * 9000);
    return `WWS-${new Date().getFullYear()}-${rand}`;
  }

  function initOrderPage() {
    const form = document.getElementById("full-order-form");
    if (!form || !window.WWS_SERVICES) return;

    const params = new URLSearchParams(window.location.search);

    const elService = document.getElementById("ord-service");
    const elLevel = document.getElementById("ord-level");
    const elUrgency = document.getElementById("ord-urgency");
    const elUnits = document.getElementById("ord-units");
    const elUnitsRange = document.getElementById("ord-units-range");
    const elUnitsLabel = document.getElementById("ord-units-label");
    const elUnitsMeta = document.getElementById("ord-units-meta");
    const elCitation = document.getElementById("ord-citation");
    const elSubject = document.getElementById("ord-subject");
    const elTopic = document.getElementById("ord-topic");
    const elInstructions = document.getElementById("ord-instructions");
    const elName = document.getElementById("ord-name");
    const elEmail = document.getElementById("ord-email");
    const elPhone = document.getElementById("ord-phone");
    const elDriveLink = document.getElementById("ord-drive-link");

    const sumService = document.getElementById("sum-service");
    const sumLevel = document.getElementById("sum-level");
    const sumVolume = document.getElementById("sum-volume");
    const sumDeadline = document.getElementById("sum-deadline");
    const sumBase = document.getElementById("sum-base");
    const sumAddons = document.getElementById("sum-addons");
    const sumTotal = document.getElementById("sum-total");
    const sumRef = document.getElementById("sum-ref");

    const btnWhatsapp = document.getElementById("btn-order-whatsapp");
    const btnEmail = document.getElementById("btn-order-email");
    const btnCopy = document.getElementById("btn-order-copy");

    const modal = document.getElementById("order-confirmation-modal");
    const modalRef = document.getElementById("modal-ref-id");
    const modalSummary = document.getElementById("modal-order-summary");
    const modalWhatsapp = document.getElementById("modal-whatsapp-link");
    const modalEmail = document.getElementById("modal-email-link");
    const modalClose = document.getElementById("modal-close-btn");
    const modalCopy = document.getElementById("modal-copy-btn");

    const refId = generateRefId();
    if (sumRef) sumRef.textContent = refId;

    // Populate dropdowns
    elService.innerHTML = window.WWS_SERVICES.map(
      (s) => `<option value="${s.id}">${s.name} — from ${window.formatPrice(s.basePriceUsd)}</option>`
    ).join("");

    elLevel.innerHTML = window.WWS_LEVELS.map(
      (l) => `<option value="${l.id}">${l.label}</option>`
    ).join("");

    elUrgency.innerHTML = window.WWS_URGENCY.map(
      (u) => `<option value="${u.id}">${u.label}</option>`
    ).join("");

    // Apply URL params if present
    const paramSvc = params.get("service");
    if (paramSvc && window.WWS_SERVICES.some((s) => s.id === paramSvc)) {
      elService.value = paramSvc;
    }
    const paramLevel = params.get("level");
    if (paramLevel && window.WWS_LEVELS.some((l) => l.id === paramLevel)) {
      elLevel.value = paramLevel;
    } else {
      elLevel.value = "undergrad";
    }
    const paramUrgency = params.get("urgency");
    if (paramUrgency && window.WWS_URGENCY.some((u) => u.id === paramUrgency)) {
      elUrgency.value = paramUrgency;
    } else {
      elUrgency.value = "3days";
    }

    function syncServiceUnits(keepParam) {
      const svc = window.WWS_SERVICES.find((s) => s.id === elService.value) || window.WWS_SERVICES[0];
      elUnits.min = svc.minUnits;
      elUnits.max = svc.maxUnits;
      elUnitsRange.min = svc.minUnits;
      elUnitsRange.max = svc.maxUnits;

      const paramUnits = keepParam ? parseInt(params.get("units"), 10) : NaN;
      const initialVal = !isNaN(paramUnits)
        ? Math.min(svc.maxUnits, Math.max(svc.minUnits, paramUnits))
        : svc.defaultUnits;

      elUnits.value = initialVal;
      elUnitsRange.value = initialVal;
      elUnitsLabel.textContent = svc.unitLabel;
    }

    function getOrderState() {
      const svc = window.WWS_SERVICES.find((s) => s.id === elService.value) || window.WWS_SERVICES[0];
      const lvl = window.WWS_LEVELS.find((l) => l.id === elLevel.value) || window.WWS_LEVELS[1];
      const urg = window.WWS_URGENCY.find((u) => u.id === elUrgency.value) || window.WWS_URGENCY[0];
      const units = Math.min(svc.maxUnits, Math.max(svc.minUnits, parseInt(elUnits.value || svc.defaultUnits, 10)));

      const baseUsd = Math.round(svc.basePriceUsd * units * lvl.multiplier * urg.multiplier);
      const selectedAddons = [];
      let addonsUsd = 0;

      document.querySelectorAll('input[name="addons"]:checked').forEach((cb) => {
        const addon = window.WWS_ADDONS.find((a) => a.id === cb.value);
        if (addon) {
          selectedAddons.push(addon.label);
          addonsUsd += addon.priceUsd;
        }
      });

      const totalUsd = baseUsd + addonsUsd;

      const unitWord =
        svc.unitType === "slide" ? "Slides" : svc.unitType === "package" ? "Package(s)" : "Pages";
      const approxWords = svc.unitType === "page" ? ` (~${(units * 275).toLocaleString()} words)` : "";

      return {
        refId,
        svc,
        lvl,
        urg,
        units,
        unitDisplay: `${units} ${unitWord}${approxWords}`,
        baseUsd,
        addonsUsd,
        totalUsd,
        selectedAddons,
        citation: elCitation ? elCitation.value : "APA 7th",
        subject: elSubject ? elSubject.value.trim() : "",
        topic: elTopic ? elTopic.value.trim() : "",
        instructions: elInstructions ? elInstructions.value.trim() : "",
        name: elName ? elName.value.trim() : "",
        email: elEmail ? elEmail.value.trim() : "",
        phone: elPhone ? elPhone.value.trim() : "",
        driveLink: elDriveLink ? elDriveLink.value.trim() : "",
      };
    }

    function updateSummary() {
      const state = getOrderState();

      if (elUnitsMeta) {
        elUnitsMeta.textContent =
          state.svc.unitType === "page"
            ? `Approx. ${(state.units * 275).toLocaleString()} words (double-spaced)`
            : state.svc.unitType === "slide"
            ? `${state.units} slides + speaker notes included`
            : `${state.units} tailored document package`;
      }

      if (sumService) sumService.textContent = state.svc.name;
      if (sumLevel) sumLevel.textContent = state.lvl.label;
      if (sumVolume) sumVolume.textContent = state.unitDisplay;
      if (sumDeadline) sumDeadline.textContent = state.urg.label;
      if (sumBase) sumBase.textContent = window.formatPrice(state.baseUsd);
      if (sumAddons) sumAddons.textContent = state.addonsUsd > 0 ? window.formatPrice(state.addonsUsd) : "None";
      if (sumTotal) sumTotal.textContent = window.formatPrice(state.totalUsd);
    }

    function formatOrderText(state) {
      return [
        `NEW ORDER BRIEF — WRITE WISE STUDIO`,
        `Reference ID: ${state.refId}`,
        `----------------------------------------`,
        `Service: ${state.svc.name}`,
        `Academic / Career Level: ${state.lvl.label}`,
        `Volume: ${state.unitDisplay}`,
        `Turnaround / Urgency: ${state.urg.label}`,
        `Citation / Format Style: ${state.citation}`,
        `Subject / Discipline: ${state.subject || "Not specified"}`,
        `Topic / Title: ${state.topic || "Not specified"}`,
        `Add-ons: ${state.selectedAddons.length ? state.selectedAddons.join(", ") : "None"}`,
        `Estimated Quote: ${window.formatPrice(state.totalUsd)} ($${state.totalUsd} USD)`,
        `----------------------------------------`,
        `Client Name: ${state.name || "Not provided"}`,
        `Client Email: ${state.email || "Not provided"}`,
        `WhatsApp / Phone: ${state.phone || "Not provided"}`,
        `Files / Brief Link: ${state.driveLink || "Will attach via WhatsApp / Email"}`,
        `Instructions:`,
        `${state.instructions || "Standard rubric requirements."}`,
      ].join("\n");
    }

    function validateRequired() {
      if (!elName.value.trim() || !elEmail.value.trim() || !elPhone.value.trim()) {
        window.showToast("Please enter your Name, Email, and WhatsApp/Phone to submit your order.", "error");
        if (!elName.value.trim()) elName.focus();
        else if (!elEmail.value.trim()) elEmail.focus();
        else elPhone.focus();
        return false;
      }
      return true;
    }

    syncServiceUnits(true);
    updateSummary();

    elService.addEventListener("change", () => {
      syncServiceUnits(false);
      // Refresh dropdown price labels on currency change or selection
      updateSummary();
    });

    [elLevel, elUrgency, elCitation].forEach((el) => {
      if (el) el.addEventListener("change", updateSummary);
    });

    elUnitsRange.addEventListener("input", () => {
      elUnits.value = elUnitsRange.value;
      updateSummary();
    });

    elUnits.addEventListener("input", () => {
      elUnitsRange.value = elUnits.value;
      updateSummary();
    });

    document.querySelectorAll('input[name="addons"]').forEach((cb) => {
      cb.addEventListener("change", updateSummary);
    });

    document.addEventListener("wws:currencyChanged", () => {
      const currentSvc = elService.value;
      elService.innerHTML = window.WWS_SERVICES.map(
        (s) => `<option value="${s.id}">${s.name} — from ${window.formatPrice(s.basePriceUsd)}</option>`
      ).join("");
      elService.value = currentSvc;
      updateSummary();
    });

    if (btnWhatsapp) {
      btnWhatsapp.addEventListener("click", () => {
        const state = getOrderState();
        const text = formatOrderText(state);
        window.open(window.buildWhatsAppUrl(text), "_blank", "noopener");
        window.showToast("Opening WhatsApp with your pre-filled order brief!");
      });
    }

    if (btnEmail) {
      btnEmail.addEventListener("click", () => {
        const state = getOrderState();
        const subject = `Order Brief [${state.refId}] — ${state.svc.name}`;
        const body = formatOrderText(state);
        window.location.href = window.buildMailtoUrl(subject, body);
        window.showToast("Opening your email client with your order brief!");
      });
    }

    if (btnCopy) {
      btnCopy.addEventListener("click", async () => {
        const state = getOrderState();
        const text = formatOrderText(state);
        try {
          await navigator.clipboard.writeText(text);
          window.showToast("Order brief copied to clipboard!");
        } catch {
          window.showToast("Could not access clipboard — please use Submit or WhatsApp.", "error");
        }
      });
    }

    form.addEventListener("submit", (e) => {
      e.preventDefault();
      if (!validateRequired()) return;

      const state = getOrderState();
      const briefText = formatOrderText(state);

      // Persist latest order receipt locally
      try {
        localStorage.setItem("wws_last_order", JSON.stringify({ ...state, text: briefText, createdAt: new Date().toISOString() }));
      } catch {
        // Ignore storage errors
      }

      if (modal && modalRef && modalSummary) {
        modalRef.textContent = state.refId;
        modalSummary.textContent = briefText;
        if (modalWhatsapp) modalWhatsapp.href = window.buildWhatsAppUrl(briefText);
        if (modalEmail) modalEmail.href = window.buildMailtoUrl(`Order Brief [${state.refId}] — ${state.svc.name}`, briefText);
        modal.classList.remove("hidden");
        modal.classList.add("flex");
      }
      window.showToast(`Order ${state.refId} generated! Send via WhatsApp or Email to lock in your writer.`);
    });

    if (modalClose && modal) {
      modalClose.addEventListener("click", () => {
        modal.classList.add("hidden");
        modal.classList.remove("flex");
      });
    }

    if (modalCopy) {
      modalCopy.addEventListener("click", async () => {
        try {
          await navigator.clipboard.writeText(modalSummary.textContent || "");
          window.showToast("Receipt copied! Paste it in WhatsApp or Email.");
        } catch {
          window.showToast("Unable to copy automatically.", "error");
        }
      });
    }
  }

  document.addEventListener("DOMContentLoaded", initOrderPage);
})();
