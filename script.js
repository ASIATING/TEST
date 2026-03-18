document.addEventListener("DOMContentLoaded", function () {
  initNavigation();
  initAccordion();
  initTabs();
  initModals();
  initMobileMenu();
});

function initNavigation() {
  var currentKey = document.body.dataset.nav;

  if (!currentKey) {
    return;
  }

  document.querySelectorAll("[data-nav-key]").forEach(function (link) {
    link.classList.toggle("is-active", link.dataset.navKey === currentKey);
  });
}

function initAccordion() {
  var triggers = document.querySelectorAll("[data-accordion-trigger]");

  triggers.forEach(function (trigger) {
    trigger.addEventListener("click", function () {
      togglePurchaseItem(trigger.dataset.accordionTrigger);
    });
  });

  document.querySelectorAll("[data-accordion-panel]").forEach(function (panel) {
    var owner = document.getElementById(panel.dataset.accordionPanel);

    if (!owner || !owner.classList.contains("is-open")) {
      panel.hidden = true;
    }
  });
}

function togglePurchaseItem(id) {
  var item = document.getElementById(id);

  if (!item) {
    return;
  }

  var nextState = !item.classList.contains("is-open");
  var panel = item.querySelector('[data-accordion-panel="' + id + '"]');

  item.classList.toggle("is-open", nextState);

  if (panel) {
    panel.hidden = !nextState;
  }

  item.querySelectorAll('[data-accordion-trigger="' + id + '"]').forEach(function (trigger) {
    trigger.setAttribute("aria-expanded", String(nextState));
  });
}

function initTabs() {
  var tabs = document.querySelectorAll("[data-tab-group][data-tab-target]");
  var groups = {};

  tabs.forEach(function (tab) {
    var group = tab.dataset.tabGroup;
    groups[group] = true;

    tab.addEventListener("click", function () {
      switchTab(group, tab.dataset.tabTarget);
    });
  });

  Object.keys(groups).forEach(function (group) {
    var active = document.querySelector(
      '[data-tab-group="' + group + '"].is-active[data-tab-target]'
    );

    switchTab(group, active ? active.dataset.tabTarget : null);
  });
}

function switchTab(group, target) {
  var tabs = document.querySelectorAll('[data-tab-group="' + group + '"][data-tab-target]');
  var panels = document.querySelectorAll('[data-tab-panel-group="' + group + '"]');
  var targetId = target || (tabs[0] && tabs[0].dataset.tabTarget);

  tabs.forEach(function (tab) {
    var isActive = tab.dataset.tabTarget === targetId;
    tab.classList.toggle("is-active", isActive);
    tab.setAttribute("aria-selected", String(isActive));
  });

  panels.forEach(function (panel) {
    panel.hidden = panel.dataset.tabPanel !== targetId;
  });
}

function initModals() {
  document.querySelectorAll("[data-modal-target]").forEach(function (trigger) {
    trigger.addEventListener("click", function () {
      openModal(trigger.dataset.modalTarget);
    });
  });

  document.querySelectorAll("[data-modal-close]").forEach(function (trigger) {
    trigger.addEventListener("click", function () {
      var target = trigger.dataset.modalClose;
      var modal = target ? document.getElementById(target) : trigger.closest(".modal");

      if (modal) {
        closeModal(modal.id);
      }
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
}

function openModal(modalId) {
  var modal = document.getElementById(modalId);

  if (!modal) {
    return;
  }

  document.querySelectorAll(".modal.is-open").forEach(function (openItem) {
    if (openItem.id !== modalId) {
      closeModal(openItem.id);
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
  var buttons = document.querySelectorAll("[data-mobile-menu-toggle]");
  var backdrop = document.querySelector("[data-drawer-backdrop]");
  var menu = document.querySelector("[data-mobile-menu]");

  if (!menu || buttons.length === 0) {
    return;
  }

  buttons.forEach(function (button) {
    button.addEventListener("click", function () {
      var nextState = !document.body.classList.contains("mobile-menu-open");
      document.body.classList.toggle("mobile-menu-open", nextState);

      buttons.forEach(function (btn) {
        btn.setAttribute("aria-expanded", String(nextState));
      });
    });
  });

  if (backdrop) {
    backdrop.addEventListener("click", function () {
      document.body.classList.remove("mobile-menu-open");
      buttons.forEach(function (button) {
        button.setAttribute("aria-expanded", "false");
      });
    });
  }

  window.addEventListener("resize", function () {
    if (window.innerWidth > 767) {
      document.body.classList.remove("mobile-menu-open");
      buttons.forEach(function (button) {
        button.setAttribute("aria-expanded", "false");
      });
    }
  });
}

window.togglePurchaseItem = togglePurchaseItem;
window.switchTab = switchTab;
window.openModal = openModal;
window.closeModal = closeModal;
window.closeModalOnBackdrop = closeModalOnBackdrop;
