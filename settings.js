document.addEventListener("DOMContentLoaded", function () {
  const tabsContainer = document.getElementById("settings-tabs");
  const tabPanels = document.querySelectorAll("#settings-page .tab-panel");
  const darkModeSwitch = document.getElementById("dark-mode-switch");

  function initialize() {
    const settingsPage = document.getElementById("settings-page");
    if (settingsPage && !settingsPage.classList.contains("page-hidden")) {
      tabsContainer.addEventListener("click", (e) => {
        if (e.target.tagName === "BUTTON") {
          const tabName = e.target.dataset.tab;

          tabsContainer.querySelector(".active").classList.remove("active");
          e.target.classList.add("active");

          tabPanels.forEach((panel) => {
            panel.style.display =
              panel.id === `${tabName}-tab` ? "block" : "none";
          });
        }
      });

      darkModeSwitch.addEventListener("change", () => {
        toggleTheme();
      });

      document.addEventListener("themeApplied", (e) => {
        darkModeSwitch.checked = e.detail.theme === "dark";
      });

      darkModeSwitch.checked = document.body.classList.contains("dark-mode");
    }
  }

  initialize();
  new MutationObserver(initialize).observe(
    document.getElementById("settings-page"),
    {
      attributes: true,
      attributeFilter: ["class"],
    }
  );
});
