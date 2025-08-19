document.addEventListener("DOMContentLoaded", function () {
  let leaveRequests = [
    {
      id: 1,
      name: "Karthi",
      leaveType: "Sick Leave",
      from: "2024-08-10",
      to: "2024-08-11",
      days: 2,
      status: "Pending",
    },
    {
      id: 2,
      name: "Kathir",
      leaveType: "Casual Leave",
      from: "2024-08-12",
      to: "2024-08-12",
      days: 1,
      status: "Approved",
    },
    {
      id: 3,
      name: "Kabilan",
      leaveType: "Earned Leave",
      from: "2024-09-01",
      to: "2024-09-05",
      days: 5,
      status: "Pending",
    },
    {
      id: 4,
      name: "Chandran",
      leaveType: "Sick Leave",
      from: "2024-08-04",
      to: "2024-08-04",
      days: 1,
      status: "Rejected",
    },
    {
      id: 5,
      name: "Raj",
      leaveType: "Casual Leave",
      from: "2024-08-15",
      to: "2024-08-15",
      days: 1,
      status: "Approved",
    },
  ];

  let currentTab = "All";

  const tabsContainer = document.getElementById("leave-tabs");
  const tableBody = document.getElementById("leave-requests-tbody");

  function renderTable() {
    const filteredRequests =
      currentTab === "All"
        ? leaveRequests
        : leaveRequests.filter((req) => req.status === currentTab);

    tableBody.innerHTML = "";

    if (filteredRequests.length === 0) {
      tableBody.innerHTML = `
                <tr>
                    <td colspan="6" style="text-align: center; padding: 32px; color: #757575;">
                        No requests found in this category.
                    </td>
                </tr>
            `;
      return;
    }

    filteredRequests.forEach((req) => {
      const row = document.createElement("tr");

      const actionsHTML =
        req.status === "Pending"
          ? `<div class="action-buttons">
                       <button class="approve-btn" data-id="${req.id}" title="Approve">
                           <span class="material-icons">check_circle</span>
                       </button>
                       <button class="reject-btn" data-id="${req.id}" title="Reject">
                           <span class="material-icons">cancel</span>
                       </button>
                   </div>`
          : "";

      row.innerHTML = `
                <td>${req.name}</td>
                <td>${req.leaveType}</td>
                <td>${req.from} to ${req.to}</td>
                <td>${req.days}</td>
                <td><span class="status-chip status-${req.status.toLowerCase()}">${
        req.status
      }</span></td>
                <td class="actions-column">${actionsHTML}</td>
            `;
      tableBody.appendChild(row);
    });
  }

  function handleAction(requestId, newStatus) {
    const requestIndex = leaveRequests.findIndex((req) => req.id === requestId);
    if (requestIndex > -1) {
      leaveRequests[requestIndex].status = newStatus;
    }

    renderTable();
  }

  tabsContainer.addEventListener("click", (e) => {
    if (e.target.tagName === "BUTTON") {
      const status = e.target.dataset.status;
      currentTab = status;

      tabsContainer.querySelector(".active").classList.remove("active");
      e.target.classList.add("active");

      renderTable();
    }
  });

  tableBody.addEventListener("click", (e) => {
    const approveBtn = e.target.closest(".approve-btn");
    const rejectBtn = e.target.closest(".reject-btn");

    if (approveBtn) {
      const id = parseInt(approveBtn.dataset.id);
      handleAction(id, "Approved");
    }

    if (rejectBtn) {
      const id = parseInt(rejectBtn.dataset.id);
      handleAction(id, "Rejected");
    }
  });

  function initialize() {
    const leavePage = document.getElementById("leave-management-page");
    if (leavePage && !leavePage.classList.contains("page-hidden")) {
      renderTable();
    }
  }

  initialize();

  new MutationObserver(() => {
    initialize();
  }).observe(document.getElementById("leave-management-page"), {
    attributes: true,
    attributeFilter: ["class"],
  });
});
