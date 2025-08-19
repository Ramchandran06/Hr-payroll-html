document.addEventListener("DOMContentLoaded", function () {
  const profileButton = document.getElementById("profile-button");
  const profileMenu = document.getElementById("profile-menu");
  const notificationsButton = document.getElementById("notifications-button");
  const notificationsMenu = document.getElementById("notifications-menu");
  const searchInput = document.getElementById("search-input");
  const searchResults = document.getElementById("search-results");
  const searchLoader = document.getElementById("search-loader");
  const searchContainer = document.getElementById("search-container");
  const hideSearchBarOn = "/employees";

  const notifications = [
    {
      id: 1,
      type: "leave",
      title: "Leave Request Approved",
      message: "Your leave request for Dec 15-20 has been approved",
      time: "2 hours ago",
      read: false,
      icon: "account_circle",
    },
    {
      id: 2,
      type: "attendance",
      title: "Late Arrival Alert",
      message: "You arrived 15 minutes late today",
      time: "4 hours ago",
      read: false,
      icon: "help",
    },
    {
      id: 3,
      type: "system",
      title: "System Maintenance",
      message: "Scheduled maintenance on Dec 10, 2-4 AM",
      time: "1 day ago",
      read: true,
      icon: "settings_suggest",
    },
  ];

  function toggleMenu(menu, button) {
    
    if (menu !== profileMenu) profileMenu.classList.remove("show");
    if (menu !== notificationsMenu) notificationsMenu.classList.remove("show");

    menu.classList.toggle("show");
  }

  if (profileButton) {
    profileButton.addEventListener("click", (e) => {
      e.stopPropagation();
      toggleMenu(profileMenu, profileButton);
    });
  }

  if (notificationsButton) {
    notificationsButton.addEventListener("click", (e) => {
      e.stopPropagation();
      toggleMenu(notificationsMenu, notificationsButton);
    });
  }

  window.addEventListener("click", (e) => {
    if (profileMenu && !profileMenu.contains(e.target)) {
      profileMenu.classList.remove("show");
    }
    if (notificationsMenu && !notificationsMenu.contains(e.target)) {
      notificationsMenu.classList.remove("show");
    }
    if (searchContainer && !searchContainer.contains(e.target)) {
      searchResults.classList.remove("show");
    }
  });

  function renderNotifications() {
    const list = document.getElementById("notifications-list");
    const badge = document.getElementById("notification-badge");
    const unreadCountText = document.getElementById("unread-count-text");

    if (!list || !badge || !unreadCountText) return;

    const unreadCount = notifications.filter((n) => !n.read).length;

    if (unreadCount > 0) {
      badge.textContent = unreadCount;
      badge.style.display = "flex";
      unreadCountText.textContent = `You have ${unreadCount} unread messages`;
    } else {
      badge.style.display = "none";
      unreadCountText.textContent = "No new messages";
    }

    list.innerHTML = notifications
      .map(
        (n) => `
            <li class="${n.read ? "read" : "unread"}">
                <div class="notification-avatar">
                    <span class="material-icons">${n.icon}</span>
                </div>
                <div class="notification-text">
                    <div class="notification-title">
                        ${n.title}
                        ${!n.read ? '<span class="new-chip">New</span>' : ""}
                    </div>
                    <p class="notification-message">${n.message}</p>
                    <p class="notification-time">${n.time}</p>
                </div>
            </li>
        `
      )
      .join("");
  }

  function renderProfileMenu() {
    const profileMenu = document.getElementById("profile-menu");
    if (!profileMenu) return;

    profileMenu.innerHTML = `
        <div class="menu-header">
            <div class="profile-header">
                <div class="avatar large">A</div>
                <div class="user-details">
                    <h4>Admin User</h4>
                    <p>admin@sit.com</p>
                    <span class="chip">Administrator</span>
                </div>
            </div>
        </div>
        <ul class="menu-list">
            <li>
                <a href="#settings">
                    <span class="material-icons">person</span>
                    <span>Profile Settings</span>
                </a>
            </li>
            <li>
                <a href="#settings">
                    <span class="material-icons">settings</span>
                    <span>Preferences</span>
                </a>
            </li>
            <div class="divider"></div>
            <li class="logout-link">
                <a href="#logout">
                    <span class="material-icons">logout</span>
                    <span>Sign Out</span>
                </a>
            </li>
        </ul>
    `;
  }

  function renderSearchResults(results) {
    if (!searchResults) return;

    if (results.length > 0) {
      searchResults.innerHTML = `
                <ul>
                    ${results
                      .map(
                        (r) => `
                        <li data-path="${r.path || "/employees/" + r.id}">
                            ${
                              r.type === "Employee"
                                ? `<div class="result-avatar">${r.avatar}</div>`
                                : `<div class="result-icon"><span class="material-icons">${r.icon}</span></div>`
                            }
                            <div class="result-text">
                                <p class="result-name">${r.name}</p>
                                <p class="result-secondary">${
                                  r.department || r.type
                                }</p>
                            </div>
                        </li>
                    `
                      )
                      .join("")}
                </ul>
            `;
    } else {
      searchResults.innerHTML = `<p class="no-results">No results found</p>`;
    }
  }

  if (searchResults) {
    searchResults.addEventListener("click", (e) => {
      const listItem = e.target.closest("li");
      if (listItem && listItem.dataset.path) {
        console.log(`Navigating to: ${listItem.dataset.path}`);

        searchResults.classList.remove("show");
        searchInput.value = "";
      }
    });
  }

  function checkPathAndRender() {
    if (!searchContainer) return;
    
    if (window.location.pathname.startsWith(hideSearchBarOn)) {
      searchContainer.style.display = "none";
    } else {
      searchContainer.style.display = "block";
    }
  }

 
  renderNotifications();
  renderProfileMenu();
  checkPathAndRender();
});


document.addEventListener("DOMContentLoaded", function () {
  const profileMenu = document.getElementById("profile-menu");
  if (profileMenu) {
    profileMenu.addEventListener("click", (e) => {
      const logoutLink = e.target.closest(".logout-link");
      if (logoutLink) {
        e.preventDefault();

        localStorage.removeItem("isAuthenticated");

        window.location.href = "login.html";
      }
    });
  }
});
