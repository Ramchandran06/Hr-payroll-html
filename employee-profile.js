document.addEventListener("DOMContentLoaded", function () {
  const profileContent = document.getElementById("employee-profile-content");
  const loadingMessage = document.getElementById("loading-message");
  const notFoundMessage = document.getElementById("not-found-message");

  function getEmployeeFromUrl() {
    const urlParams = new URLSearchParams(window.location.search);
    const employeeId = urlParams.get("id");
    if (!employeeId) return null;

    return allEmployees.find((emp) => emp.id.toString() === employeeId);
  }

  function renderProfile(employee) {
    loadingMessage.style.display = "none";

    if (!employee) {
      notFoundMessage.style.display = "block";
      return;
    }

    const profileHTML = `
            <div class="profile-header-card">
                <img src="${employee.imageUrl}" alt="${
      employee.name
    }" class="profile-avatar">
                <div class="profile-details">
                    <h1 class="profile-name">${employee.name}</h1>
                    <p class="profile-role">${employee.role}</p>
                    <p class="profile-id">Employee ID: EMP-${String(
                      employee.id
                    ).padStart(3, "0")}</p>
                </div>
                <button class="save-btn">Edit Profile</button>
            </div>
            <div class="profile-tabs-card">
                <div class="tabs-container" id="profile-tabs">
                    <button class="tab-btn active" data-tab="details">Profile Details</button>
                    <button class="tab-btn" data-tab="documents">Documents</button>
                </div>
                <div class="tab-content" style="padding: 24px;">
                    <div id="details-tab" class="tab-panel">
                         <div class="info-grid">
                            <div class="info-card">
                                <h3>Contact Information</h3>
                                <ul class="info-list">
                                    <li class="info-list-item"><span class="material-icons info-icon">mail</span><div class="info-text"><p class="primary">Email</p><p class="secondary">${
                                      employee.email
                                    }</p></div></li>
                                    <li class="info-list-item"><span class="material-icons info-icon">phone</span><div class="info-text"><p class="primary">Phone</p><p class="secondary">${
                                      employee.phone
                                    }</p></div></li>
                                    <li class="info-list-item"><span class="material-icons info-icon">home</span><div class="info-text"><p class="primary">Address</p><p class="secondary">${
                                      employee.address || "N/A"
                                    }</p></div></li>
                                </ul>
                            </div>
                            <div class="info-card">
                                <h3>Job Information</h3>
                                 <ul class="info-list">
                                    <li class="info-list-item"><span class="material-icons info-icon">work</span><div class="info-text"><p class="primary">Department</p><p class="secondary">${
                                      employee.department
                                    }</p></div></li>
                                    <li class="info-list-item"><span class="material-icons info-icon">supervisor_account</span><div class="info-text"><p class="primary">Manager</p><p class="secondary">${
                                      employee.manager || "N/A"
                                    }</p></div></li>
                                    <li class="info-list-item"><span class="material-icons info-icon">today</span><div class="info-text"><p class="primary">Joining Date</p><p class="secondary">${
                                      employee.joinDate || "N/A"
                                    }</p></div></li>
                                </ul>
                            </div>
                        </div>
                    </div>
                    <div id="documents-tab" class="tab-panel" style="display:none;">Document content here</div>
                </div>
            </div>`;
    profileContent.innerHTML = profileHTML;
  }

  function setupTabs() {
    const tabsContainer = document.getElementById("profile-tabs");
    if (!tabsContainer) return;
    tabsContainer.addEventListener("click", (e) => {
      if (e.target.tagName === "BUTTON") {
        const tabName = e.target.dataset.tab;
        tabsContainer.querySelector(".active").classList.remove("active");
        e.target.classList.add("active");
        document
          .querySelectorAll("#employee-profile-content .tab-panel")
          .forEach((panel) => {
            panel.style.display =
              panel.id === `${tabName}-tab` ? "block" : "none";
          });
      }
    });
  }

  const employee = getEmployeeFromUrl();
  renderProfile(employee);
  if (employee) {
    setupTabs();
  }
});
