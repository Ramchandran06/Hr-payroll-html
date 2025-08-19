document.addEventListener("DOMContentLoaded", () => {
  const pageContentDivs = document.querySelectorAll(".page-content");

  document.addEventListener("click", (e) => {
    const link = e.target.closest(".sidebar a");
    if (!link) return;

    const isInternalLink =
      window.location.pathname === link.pathname ||
      link.pathname.endsWith("/index.html") ||
      link.pathname === "/";

    if (isInternalLink) {
      e.preventDefault();
      const hash = link.hash;
      if (window.location.hash !== hash) {
        history.pushState(null, "", hash);
        showPage(hash);
      }
    }
  });

  function showPage(hash) {
    const targetId = hash ? hash.substring(1) + "-page" : "dashboard-page";

    pageContentDivs.forEach((div) => {
      div.classList.add("page-hidden");
    });

    const targetPage = document.getElementById(targetId);
    if (targetPage) {
      targetPage.classList.remove("page-hidden");
      document.dispatchEvent(
        new CustomEvent("pageChanged", { detail: { pageId: targetId } })
      );
    } else {
      const dashboardPage = document.getElementById("dashboard-page");
      if (dashboardPage) dashboardPage.classList.remove("page-hidden");
    }
    updateActiveLink(hash || "#dashboard");

    updateBreadcrumbs(hash || "#dashboard");
  }

  function updateActiveLink(hash) {
    const sidebar = document.querySelector(".sidebar");
    if (!sidebar) return;
    const allLinks = sidebar.querySelectorAll("a");
    allLinks.forEach((link) => {
      const linkHash = new URL(link.href).hash;
      if (linkHash === hash) link.classList.add("active");
      else link.classList.remove("active");
    });
  }

  function updateBreadcrumbs(hash) {
    const breadcrumbList = document.getElementById("breadcrumb-list");
    if (!breadcrumbList) return;

    breadcrumbList.innerHTML = "";

    breadcrumbList.innerHTML += `
            <li>
                <a href="/index.html#dashboard">
                    <span class="material-icons" style="font-size: 16px;">home</span> Home
                </a>
            </li>
        `;

    const path = hash.substring(1);
    if (path && path !== "dashboard") {
      const pageName = path
        .replace(/-/g, " ")
        .replace(/\b\w/g, (l) => l.toUpperCase());

      breadcrumbList.innerHTML += `
                <li><span class="material-icons separator"></span></li>
            `;

      breadcrumbList.innerHTML += `
                <li class="current">${pageName}</li>
            `;
    }
  }

  window.addEventListener("popstate", () => {
    showPage(window.location.hash);
  });

  showPage(window.location.hash);
});
