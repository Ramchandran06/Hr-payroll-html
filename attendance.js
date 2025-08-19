function initializeAttendancePage() {
  const attendancePage = document.getElementById("attendance-page");

  if (!attendancePage || attendancePage.classList.contains("page-hidden"))
    return;
  if (attendancePage.dataset.initialized === "true") return;

  console.log("Initializing Attendance Page for the first time...");

  let attendanceRecords = [
    {
      date: new Date(),
      employeeId: 1,
      name: "Karthi",
      status: "Present",
      checkIn: "10:30 AM",
      checkOut: "05:10 PM",
    },
    {
      date: new Date(),
      employeeId: 2,
      name: "Kathir",
      status: "Present",
      checkIn: "10:00 AM",
      checkOut: "06:00 PM",
    },
    {
      date: new Date(),
      employeeId: 3,
      name: "Kabilan",
      status: "Leave",
      checkIn: null,
      checkOut: null,
    },
    {
      date: new Date(),
      employeeId: 4,
      name: "Chandran",
      status: "Absent",
      checkIn: null,
      checkOut: null,
    },
  ];
  const yesterday = new Date();
  yesterday.setDate(yesterday.getDate() - 1);
  attendanceRecords.push(
    {
      date: yesterday,
      employeeId: 1,
      name: "Karthi",
      status: "Present",
      checkIn: "09:02 AM",
      checkOut: "06:00 PM",
    },
    {
      date: yesterday,
      employeeId: 2,
      name: "Kathir",
      status: "Leave",
      checkIn: null,
      checkOut: null,
    }
  );

  let selectedDate = new Date();
  let currentView = "daily";
  let selectedRecordForMenu = null;

  const datePicker = document.getElementById("date-picker");
  const viewToggle = document.getElementById("view-toggle");
  const dailyViewContainer = document.getElementById("daily-view-container");
  const monthlyViewContainer = document.getElementById(
    "monthly-view-container"
  );
  const summaryGrid = document.getElementById("summary-cards-grid");
  const dailyList = document.getElementById("daily-records-list");
  const monthlyGrid = document.getElementById("monthly-summary-grid");
  const recordsTitle = document.getElementById("records-title");
  const monthlyTitle = document.getElementById("monthly-summary-title");
  const actionMenu = document.getElementById("record-action-menu");

  const isSameDay = (d1, d2) =>
    d1.getFullYear() === d2.getFullYear() &&
    d1.getMonth() === d2.getMonth() &&
    d1.getDate() === d2.getDate();
  const formatDate = (date) =>
    date.toLocaleDateString("en-GB", {
      day: "numeric",
      month: "long",
      year: "numeric",
    });
  const formatMonth = (date) =>
    date.toLocaleDateString("en-GB", { month: "long", year: "numeric" });

  function setDatePickerValue() {
    const yyyy = selectedDate.getFullYear();
    const mm = String(selectedDate.getMonth() + 1).padStart(2, "0");
    const dd = String(selectedDate.getDate()).padStart(2, "0");

    if (currentView === "daily") {
      datePicker.type = "date";
      datePicker.value = `${yyyy}-${mm}-${dd}`;
    } else {
      datePicker.type = "month";
      datePicker.value = `${yyyy}-${mm}`;
    }
  }

  function renderPage() {
    setDatePickerValue();

    if (currentView === "daily") {
      dailyViewContainer.classList.remove("view-hidden");
      monthlyViewContainer.classList.add("view-hidden");
      const dailyData = attendanceRecords.filter((r) =>
        isSameDay(r.date, selectedDate)
      );
      renderSummaryCards(dailyData);
      renderDailyList(dailyData);
      recordsTitle.textContent = `Records for ${formatDate(selectedDate)}`;
    } else {
      dailyViewContainer.classList.add("view-hidden");
      monthlyViewContainer.classList.remove("view-hidden");
      const monthlyData = calculateMonthlySummary();
      renderMonthlySummary(monthlyData);
      monthlyTitle.textContent = `Monthly Summary for ${formatMonth(
        selectedDate
      )}`;
    }
  }

  function renderSummaryCards(dailyData) {
    const summary = {
      present: dailyData.filter((r) => r.status === "Present").length,
      leave: dailyData.filter((r) => r.status === "Leave").length,
      absent: dailyData.filter((r) => r.status === "Absent").length,
    };
    summaryGrid.innerHTML = `
            <div class="grid-item col-xs-12 col-sm-4">${createSummaryCardHTML(
              "Present",
              summary.present,
              "check_circle",
              "#dcedc8",
              "#558b2f"
            )}</div>
            <div class="grid-item col-xs-12 col-sm-4">${createSummaryCardHTML(
              "On Leave",
              summary.leave,
              "hotel",
              "#ffecb3",
              "#ffa000"
            )}</div>
            <div class="grid-item col-xs-12 col-sm-4">${createSummaryCardHTML(
              "Absent",
              summary.absent,
              "cancel",
              "#ffcdd2",
              "#d32f2f"
            )}</div>
        `;
  }

  function createSummaryCardHTML(title, value, icon, bgColor, iconColor) {
    return `
            <div class="summary-card">
                <div class="summary-icon" style="background-color: ${bgColor}; color: ${iconColor};"><span class="material-icons">${icon}</span></div>
                <div class="summary-text"><p class="summary-value">${value}</p><p class="summary-title">${title}</p></div>
            </div>`;
  }

  function renderDailyList(dailyData) {
    if (dailyData.length === 0) {
      dailyList.innerHTML = `<li class="record-item"><p>No records found for this date.</p></li>`;
      return;
    }
    dailyList.innerHTML = dailyData
      .map(
        (r) => `
            <li class="record-item">
                <div class="record-details"><p>${
                  r.name
                }</p><p class="secondary">In: ${r.checkIn || "--"} | Out: ${
          r.checkOut || "--"
        }</p></div>
                <div style="display: flex; align-items: center; gap: 16px;">
                    <span class="status-chip status-${r.status.toLowerCase()}">${
          r.status
        }</span>
                    <button class="record-actions" data-employee-id="${
                      r.employeeId
                    }"><span class="material-icons">more_vert</span></button>
                </div>
            </li>`
      )
      .join("");
  }

  function calculateMonthlySummary() {
    const monthRecords = attendanceRecords.filter(
      (r) =>
        r.date.getMonth() === selectedDate.getMonth() &&
        r.date.getFullYear() === selectedDate.getFullYear()
    );
    const summaryByUser = {};
    monthRecords.forEach((record) => {
      if (!summaryByUser[record.employeeId]) {
        summaryByUser[record.employeeId] = {
          name: record.name,
          present: 0,
          leave: 0,
          absent: 0,
        };
      }
      summaryByUser[record.employeeId][record.status.toLowerCase()]++;
    });
    return Object.values(summaryByUser).map((s) => {
      const total = s.present + s.absent;
      s.percentage = total > 0 ? (s.present / total) * 100 : 0;
      return s;
    });
  }

  function renderMonthlySummary(summaryData) {
    if (summaryData.length === 0) {
      monthlyGrid.innerHTML = `<p style="text-align: center; width: 100%;">No records found for this month.</p>`;
      return;
    }
    monthlyGrid.innerHTML = summaryData
      .map(
        (s) => `
            <div class="grid-item col-xs-12 col-sm-6 col-md-4">
                <div class="monthly-summary-card">
                    <div class="monthly-card-header"><div class="monthly-avatar">${s.name.charAt(
                      0
                    )}</div><div><h3 class="monthly-name">${
          s.name
        }</h3><p class="monthly-percentage">${s.percentage.toFixed(
          0
        )}% Attendance</p></div></div>
                    <div class="progress-bar"><div class="progress-bar-inner ${
                      s.percentage >= 90
                        ? "progress-success"
                        : s.percentage >= 75
                        ? "progress-warning"
                        : "progress-error"
                    }" style="width: ${s.percentage}%;"></div></div>
                    <div class="monthly-stats"><div><p class="stat-title">Present</p><p class="stat-value stat-present">${
                      s.present
                    }</p></div><div><p class="stat-title">On Leave</p><p class="stat-value stat-leave">${
          s.leave
        }</p></div><div><p class="stat-title">Absent</p><p class="stat-value stat-absent">${
          s.absent
        }</p></div></div>
                </div>
            </div>`
      )
      .join("");
  }

  function updateStatus(newStatus) {
    if (!selectedRecordForMenu) return;
    const recordIndex = attendanceRecords.findIndex(
      (r) =>
        r.employeeId === selectedRecordForMenu.employeeId &&
        isSameDay(r.date, selectedDate)
    );
    if (recordIndex > -1) {
      attendanceRecords[recordIndex].status = newStatus;
      if (newStatus === "Present") {
        attendanceRecords[recordIndex].checkIn =
          attendanceRecords[recordIndex].checkIn || "10:00 AM";
        attendanceRecords[recordIndex].checkOut =
          attendanceRecords[recordIndex].checkOut || "06:00 PM";
      } else {
        attendanceRecords[recordIndex].checkIn = null;
        attendanceRecords[recordIndex].checkOut = null;
      }
    }
    closeActionMenu();
    renderPage();
  }

  function closeActionMenu() {
    actionMenu.style.display = "none";
    selectedRecordForMenu = null;
  }

  datePicker.addEventListener("change", (e) => {
    if (currentView === "daily") {
      selectedDate = new Date(e.target.value + "T00:00:00");
    } else {
      const [year, month] = e.target.value.split("-");
      selectedDate = new Date(year, month - 1, 1);
    }
    renderPage();
  });

  viewToggle.addEventListener("click", (e) => {
    if (e.target.tagName === "BUTTON") {
      currentView = e.target.dataset.view;
      viewToggle
        .querySelectorAll("button")
        .forEach((btn) => btn.classList.remove("active"));
      e.target.classList.add("active");
      renderPage();
    }
  });

  dailyList.addEventListener("click", (e) => {
    const actionButton = e.target.closest(".record-actions");
    if (actionButton) {
      const employeeId = parseInt(actionButton.dataset.employeeId);
      selectedRecordForMenu = attendanceRecords.find(
        (r) => r.employeeId === employeeId && isSameDay(r.date, selectedDate)
      );
      const rect = actionButton.getBoundingClientRect();
      actionMenu.style.display = "block";
      actionMenu.style.top = `${rect.bottom + window.scrollY}px`;
      actionMenu.style.left = `${
        rect.right + window.scrollX - actionMenu.offsetWidth
      }px`;
    }
  });

  actionMenu.addEventListener("click", (e) => {
    if (e.target.tagName === "BUTTON") {
      const newStatus = e.target.dataset.status;
      updateStatus(newStatus);
    }
  });

  document.addEventListener("click", (e) => {
    if (
      !actionMenu.contains(e.target) &&
      !e.target.closest(".record-actions")
    ) {
      closeActionMenu();
    }
  });

  renderPage();
  attendancePage.dataset.initialized = "true";
}

document.addEventListener("pageChanged", (e) => {
  if (e.detail.pageId === "attendance-page") {
    initializeAttendancePage();
  }
});
