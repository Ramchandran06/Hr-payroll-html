function initializeSidebar() {
  const sidebar = document.getElementById("sidebar");
  if (!sidebar) return;
  if (sidebar.dataset.initialized === "true") return;

  const menuItems = [
    { text: "Dashboard", icon: "dashboard", hash: "#dashboard" },
    { text: "Employees", icon: "people", hash: "#employees" },
    { text: "Attendance", icon: "calendar_today", hash: "#attendance" },
    {
      text: "Leave Management",
      icon: "exit_to_app",
      hash: "#leave-management",
    },
    { text: "Payroll", icon: "payment", hash: "#payroll" },
    { text: "Reports", icon: "assessment", hash: "#reports" },
  ];
  const settingsItem = {
    text: "Settings",
    icon: "settings",
    hash: "#settings",
  };

  function generateSidebarHTML() {
    const mainMenuHTML = menuItems
      .map(
        (item) => `
            <li><a href="/index.html${item.hash}"><span class="material-icons">${item.icon}</span><span class="menu-text">${item.text}</span></a></li>
        `
      )
      .join("");

    const bottomMenuHTML = `
            <li><a href="/index.html${settingsItem.hash}"><span class="material-icons">${settingsItem.icon}</span><span class="menu-text">${settingsItem.text}</span></a></li>
        `;

    return `
            <div class="sidebar-header">
                <h2 class="sidebar-title">Admin Panel</h2>
                <button class="collapse-btn" id="collapse-btn" title="Toggle Sidebar"><span class="material-icons">chevron_left</span></button>
            </div>
            <nav class="sidebar-nav">
                <ul class="menu-list main-menu">${mainMenuHTML}</ul>
            </nav>
            <div class="sidebar-bottom">
                <ul class="menu-list bottom-menu">${bottomMenuHTML}</ul>
            </div>
        `;
  }

  sidebar.innerHTML = generateSidebarHTML();

  const collapseBtn = document.getElementById("collapse-btn");
  if (collapseBtn) {
    collapseBtn.addEventListener("click", () => {
      sidebar.classList.toggle("collapsed");
      const icon = collapseBtn.querySelector(".material-icons");
      icon.textContent = sidebar.classList.contains("collapsed")
        ? "menu"
        : "chevron_left";
    });
  }

  const mobileMenuToggle = document.getElementById("mobile-menu-toggle");
  const sidebarOverlay = document.getElementById("sidebar-overlay");
  if (mobileMenuToggle && sidebarOverlay) {
    mobileMenuToggle.addEventListener("click", () => {
      sidebar.classList.add("open");
      sidebarOverlay.classList.add("active");
    });
    sidebarOverlay.addEventListener("click", () => {
      sidebar.classList.remove("open");
      sidebarOverlay.classList.remove("active");
    });
  }

  sidebar.dataset.initialized = "true";
}

document.addEventListener("DOMContentLoaded", initializeSidebar);
