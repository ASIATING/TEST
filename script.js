(function () {
  var copyToastTimer = null;

  document.addEventListener("DOMContentLoaded", function () {
    initNavigation();
    initTabs();
    initAccordion();
    initModals();
    initMobileMenu();
  });

  function initNavigation() {
    var current = document.body.getAttribute("data-page");
    if (!current) {
      return;
    }

    document.querySelectorAll("[data-page-link]").forEach(function (link) {
      if (link.getAttribute("data-page-link") === current) {
        link.classList.add("is-active");
      }
    });

    document.querySelectorAll("[data-nav-key]").forEach(function (link) {
      if (link.getAttribute("data-nav-key") === "member") {
        link.classList.add("is-active");
      }
    });
  }

  function initTabs() {
    document.querySelectorAll("[data-tab-group][data-tab-target]").forEach(function (button) {
      button.addEventListener("click", function () {
        switchTab(button.getAttribute("data-tab-group"), button.getAttribute("data-tab-target"));
      });
    });
  }

  function switchTab(group, target) {
    document.querySelectorAll('[data-tab-group="' + group + '"]').forEach(function (button) {
      var isActive = button.getAttribute("data-tab-target") === target;
      button.classList.toggle("is-active", isActive);
      button.setAttribute("aria-selected", isActive ? "true" : "false");
    });

    document.querySelectorAll('[data-tab-panel-group="' + group + '"]').forEach(function (panel) {
      panel.hidden = panel.getAttribute("data-tab-panel") !== target;
    });
  }

  function initAccordion() {
    document.querySelectorAll("[data-accordion-trigger]").forEach(function (button) {
      button.addEventListener("click", function () {
        togglePurchaseItem(button.getAttribute("data-accordion-trigger"));
      });
    });
  }

  function togglePurchaseItem(id) {
    var entry = document.getElementById(id);
    if (!entry) {
      return;
    }

    var isOpen = entry.classList.toggle("is-open");
    entry.querySelectorAll('[data-accordion-trigger="' + id + '"]').forEach(function (button) {
      button.setAttribute("aria-expanded", isOpen ? "true" : "false");
    });
  }

  function initModals() {
    document.querySelectorAll("[data-modal-target]").forEach(function (button) {
      button.addEventListener("click", function () {
        openModal(button.getAttribute("data-modal-target"));
      });
    });

    document.querySelectorAll("[data-modal-close]").forEach(function (button) {
      button.addEventListener("click", function () {
        closeModal(button.getAttribute("data-modal-close"));
      });
    });

    document.querySelectorAll(".modal").forEach(function (modal) {
      modal.addEventListener("click", closeModalOnBackdrop);
    });

    document.addEventListener("keydown", function (event) {
      if (event.key !== "Escape") {
        return;
      }

      document.querySelectorAll(".modal.is-open").forEach(function (modal) {
        closeModal(modal.id);
      });
    });

    document.querySelectorAll("[data-copy-target]").forEach(function (button) {
      button.addEventListener("click", function () {
        copyReferralCode(button.getAttribute("data-copy-target"), button.getAttribute("data-copy-feedback"));
      });
    });
  }

  function openModal(modalId) {
    var modal = document.getElementById(modalId);
    if (!modal) {
      return;
    }

    document.querySelectorAll(".modal.is-open").forEach(function (openItem) {
      if (openItem.id !== modalId) {
        openItem.classList.remove("is-open");
        openItem.setAttribute("aria-hidden", "true");
      }
    });

    modal.classList.add("is-open");
    modal.setAttribute("aria-hidden", "false");
    document.body.classList.add("has-modal");
  }

  function closeModal(modalId) {
    var modal = document.getElementById(modalId);
    if (!modal) {
      return;
    }

    modal.classList.remove("is-open");
    modal.setAttribute("aria-hidden", "true");

    if (!document.querySelector(".modal.is-open")) {
      document.body.classList.remove("has-modal");
    }
  }

  function closeModalOnBackdrop(event) {
    if (!event.target.classList.contains("modal")) {
      return;
    }

    closeModal(event.target.id);
  }

  function initMobileMenu() {
    var toggle = document.querySelector("[data-mobile-menu-toggle]");
    var menu = document.querySelector("[data-mobile-menu]");
    var backdrop = document.querySelector("[data-drawer-backdrop]");

    if (!toggle || !menu || !backdrop) {
      return;
    }

    toggle.addEventListener("click", function () {
      var isOpen = menu.classList.toggle("is-open");
      toggle.setAttribute("aria-expanded", isOpen ? "true" : "false");
      backdrop.classList.toggle("is-visible", isOpen);
      document.body.classList.toggle("mobile-menu-open", isOpen);
    });

    backdrop.addEventListener("click", function () {
      menu.classList.remove("is-open");
      toggle.setAttribute("aria-expanded", "false");
      backdrop.classList.remove("is-visible");
      document.body.classList.remove("mobile-menu-open");
    });
  }

  function copyReferralCode(targetId, feedbackId) {
    var target = document.getElementById(targetId);
    if (!target) {
      return;
    }

    var text = target.textContent.trim();
    var fallback = function () {
      showCopySuccess(feedbackId);
    };

    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(text).then(fallback).catch(fallback);
      return;
    }

    fallback();
  }

  function showCopySuccess(feedbackId) {
    if (feedbackId) {
      var modal = document.getElementById(feedbackId);
      if (modal && modal.classList.contains("modal")) {
        openModal(feedbackId);
        return;
      }
    }

    var toast = document.querySelector("[data-copy-feedback]");
    if (!toast) {
      return;
    }

    window.clearTimeout(copyToastTimer);
    toast.classList.add("is-visible");
    copyToastTimer = window.setTimeout(function () {
      toast.classList.remove("is-visible");
    }, 1800);
  }

  window.initNavigation = initNavigation;
  window.initTabs = initTabs;
  window.initAccordion = initAccordion;
  window.togglePurchaseItem = togglePurchaseItem;
  window.initModals = initModals;
  window.openModal = openModal;
  window.closeModal = closeModal;
  window.closeModalOnBackdrop = closeModalOnBackdrop;
  window.initMobileMenu = initMobileMenu;
  window.copyReferralCode = copyReferralCode;
  window.showCopySuccess = showCopySuccess;
})();
