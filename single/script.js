(function () {
  document.addEventListener("DOMContentLoaded", function () {
    document.body.classList.add("js-ready");
    initSidebar();
    initMobileMenu();
    initSerialTabs();
    initCopyButtons();
    initPurchaseDetails();
    initDialogs();
  });

  function initSidebar() {
    var menu = document.querySelector("[data-menu]");
    var page = document.body.getAttribute("data-page") || "";

    if (!menu) {
      return;
    }

    menu.innerHTML = buildSidebarMarkup(page);
  }

  function buildSidebarMarkup(currentPage) {
    var titles = {
      "member-center": "會員總覽",
      "purchase-history": "消費紀錄",
      "serial-history": "序號兌換紀錄",
      "bonus-points": "紅利集點說明",
      "my-account-plan": "我的帳號與方案",
      "refer-friends": "推薦好友",
      "device-management": "裝置管理"
    };

    var sections = [
      {
        label: "總覽",
        links: [
          { href: "member-center.html", label: "會員總覽", icon: "◎", page: "member-center" },
          { href: "#", label: "會員權益", icon: "✦" }
        ]
      },
      {
        label: "個人紀錄",
        links: [
          { href: "#", label: "觀看紀錄", icon: "◷" },
          { href: "#", label: "收藏清單", icon: "⌁" },
          { href: "#", label: "預約紀錄", icon: "◉" },
          { href: "#", label: "數位珍藏", icon: "▣" },
          { href: "#", label: "我的評論", icon: "◌" }
        ]
      },
      {
        label: "通知相關",
        links: [{ href: "#", label: "訊息中心", icon: "✉", dot: true }]
      },
      {
        label: "訂購相關",
        links: [
          { href: "#", label: "共享帳號管理", icon: "↗" },
          { href: "purchase-history.html", label: "消費紀錄", icon: "▤", page: "purchase-history" },
          { href: "#", label: "序號兌換", icon: "券" },
          { href: "serial-history.html", label: "序號兌換紀錄", icon: "券", page: "serial-history" },
          { href: "bonus-points.html", label: "紅利集點說明", icon: "P", page: "bonus-points" },
          { href: "#", label: "遠傳幣專區", icon: "◉", badge: "666" }
        ]
      },
      {
        label: "個人設定",
        links: [
          { href: "my-account-plan.html", label: "我的帳號與方案", icon: "⊞", page: "my-account-plan" },
          { href: "refer-friends.html", label: "推薦好友", icon: "⤴", page: "refer-friends" },
          { href: "device-management.html", label: "裝置管理", icon: "⌂", page: "device-management" },
          { href: "#", label: "登出", icon: "⇠" }
        ]
      }
    ];

    return (
      '<div class="sidebar__panel">' +
      '<div class="sidebar__crumb">friDay影音 / 會員中心 / ' +
      escapeHtml(titles[currentPage] || "會員中心") +
      "</div>" +
      sections
        .map(function (section) {
          return (
            '<div class="sidebar__section">' +
            '<div class="sidebar__label">' +
            escapeHtml(section.label) +
            "</div>" +
            '<nav class="sidebar__nav">' +
            section.links
              .map(function (link) {
                return renderSidebarLink(link, currentPage);
              })
              .join("") +
            "</nav>" +
            "</div>"
          );
        })
        .join("") +
      "</div>"
    );
  }

  function renderSidebarLink(link, currentPage) {
    var isActive = link.page && link.page === currentPage;
    var content = "";

    if (link.dot || link.badge) {
      content =
        "<span>" +
        escapeHtml(link.label) +
        "</span>" +
        (link.dot ? '<span class="sidebar__link-dot"></span>' : "") +
        (link.badge
          ? '<span class="sidebar__link-badge">' + escapeHtml(link.badge) + "</span>"
          : "");
    } else {
      content = escapeHtml(link.label);
    }

    return (
      '<a class="sidebar__link' +
      (isActive ? " is-active" : "") +
      '" data-icon="' +
      escapeHtml(link.icon) +
      '" href="' +
      escapeHtml(link.href) +
      '">' +
      content +
      "</a>"
    );
  }

  function escapeHtml(value) {
    return String(value)
      .replace(/&/g, "&amp;")
      .replace(/"/g, "&quot;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;");
  }

  function initMobileMenu() {
    var toggle = document.querySelector("[data-menu-toggle]");
    var menu = document.querySelector("[data-menu]");
    var backdrop = document.querySelector("[data-menu-backdrop]");

    if (!toggle || !menu || !backdrop) {
      return;
    }

    function closeMenu() {
      menu.classList.remove("is-open");
      backdrop.classList.remove("is-visible");
      document.body.classList.remove("menu-open");
      toggle.setAttribute("aria-expanded", "false");
    }

    function openMenu() {
      menu.classList.add("is-open");
      backdrop.classList.add("is-visible");
      document.body.classList.add("menu-open");
      toggle.setAttribute("aria-expanded", "true");
    }

    toggle.addEventListener("click", function () {
      if (menu.classList.contains("is-open")) {
        closeMenu();
        return;
      }

      openMenu();
    });

    backdrop.addEventListener("click", closeMenu);

    menu.querySelectorAll("a").forEach(function (link) {
      link.addEventListener("click", closeMenu);
    });

    document.addEventListener("keydown", function (event) {
      if (event.key === "Escape") {
        closeMenu();
      }
    });
  }

  function initSerialTabs() {
    var buttons = document.querySelectorAll('[data-tab-group="serial"]');
    var panels = document.querySelectorAll('[data-tab-panel-group="serial"]');

    if (!buttons.length || !panels.length) {
      return;
    }

    function activate(target) {
      buttons.forEach(function (button) {
        var isActive = button.getAttribute("data-tab-target") === target;
        button.classList.toggle("is-active", isActive);
        button.setAttribute("aria-selected", isActive ? "true" : "false");
      });

      panels.forEach(function (panel) {
        panel.hidden = panel.getAttribute("data-tab-panel") !== target;
      });
    }

    activate(buttons[0].getAttribute("data-tab-target"));

    buttons.forEach(function (button) {
      button.addEventListener("click", function () {
        activate(button.getAttribute("data-tab-target"));
      });
    });
  }

  function initCopyButtons() {
    document.querySelectorAll("[data-copy-target]").forEach(function (button) {
      button.addEventListener("click", function () {
        var target = document.getElementById(button.getAttribute("data-copy-target"));
        var defaultText = button.getAttribute("data-copy-default") || button.textContent.trim();
        var doneText = button.getAttribute("data-copy-done") || "已複製";
        var text = "";

        if (!target) {
          return;
        }

        if ("value" in target) {
          text = target.value;
          target.focus();
          target.select();
        } else {
          text = target.textContent.trim();
        }

        function markDone() {
          button.classList.add("is-copied");
          button.textContent = doneText;
          window.setTimeout(function () {
            button.classList.remove("is-copied");
            button.textContent = defaultText;
          }, 1600);
        }

        if (!navigator.clipboard || !navigator.clipboard.writeText) {
          markDone();
          return;
        }

        navigator.clipboard.writeText(text).then(markDone, markDone);
      });
    });
  }

  function initPurchaseDetails() {
    document.querySelectorAll("[data-detail-toggle]").forEach(function (button) {
      button.addEventListener("click", function () {
        var targetId = button.getAttribute("data-detail-toggle");
        var panel = document.getElementById(targetId);
        var expanded = button.getAttribute("aria-expanded") === "true";

        if (!panel) {
          return;
        }

        button.setAttribute("aria-expanded", expanded ? "false" : "true");
        panel.hidden = expanded;
      });
    });
  }

  function initDialogs() {
    var openers = document.querySelectorAll("[data-modal-open]");
    var closers = document.querySelectorAll("[data-modal-close]");

    if (!openers.length) {
      return;
    }

    openers.forEach(function (button) {
      button.addEventListener("click", function () {
        var dialog = document.getElementById(button.getAttribute("data-modal-open"));

        if (!dialog || typeof dialog.showModal !== "function") {
          return;
        }

        dialog.showModal();
      });
    });

    closers.forEach(function (button) {
      button.addEventListener("click", function () {
        var dialog = button.closest("dialog");

        if (dialog) {
          dialog.close();
        }
      });
    });

    document.querySelectorAll("dialog").forEach(function (dialog) {
      dialog.addEventListener("click", function (event) {
        var rect = dialog.getBoundingClientRect();
        var isInDialog =
          rect.top <= event.clientY &&
          event.clientY <= rect.top + rect.height &&
          rect.left <= event.clientX &&
          event.clientX <= rect.left + rect.width;

        if (!isInDialog) {
          dialog.close();
        }
      });
    });
  }
})();
