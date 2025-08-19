

function initializeReportsPage() {
  const reportsPage = document.getElementById("reports-page");
  if (!reportsPage || reportsPage.classList.contains("page-hidden")) return;


  console.log("Initializing or Re-rendering Reports Page...");

  const attendanceRecords = [
    { date: "2025-08-01", name: "Karthi", status: "Present" },
    { date: "2025-08-01", name: "Kathir", status: "Leave" },
    { date: "2025-08-01", name: "Kabilan", status: "Absent" },
    { date: "2025-08-02", name: "Karthi", status: "Present" },
    { date: "2025-08-02", name: "Kathir", status: "Present" },
    { date: "2025-07-25", name: "Karthi", status: "Present" },
  ];
  const leaveRequests = [
    { leaveType: "Sick Leave" },
    { leaveType: "Casual Leave" },
    { leaveType: "Sick Leave" },
    { leaveType: "Earned Leave" },
  ];

  let selectedMonth = new Date();
  let leavePieChartInstance, deptBarChartInstance, hiringLineChartInstance;

  const tabsContainer = document.getElementById("reports-tabs");
  const tabPanels = reportsPage.querySelectorAll(".tab-panel");
  const monthPicker = document.getElementById("attendance-month-picker");
  const attendanceTableBody = document.getElementById(
    "attendance-report-tbody"
  );
  const exportBtn = document.getElementById("export-csv-btn");



 function renderAttendanceReport() {
   console.log("Rendering Attendance Report for month:", selectedMonth);
   const targetMonth = selectedMonth.getMonth();
   const targetYear = selectedMonth.getFullYear();
   const monthRecords = attendanceRecords.filter((r) => {
     const recordDate = new Date(r.date);
     return (
       recordDate.getMonth() === targetMonth &&
       recordDate.getFullYear() === targetYear
     );
   });

   const summary = {};
   monthRecords.forEach((rec) => {
     summary[rec.name] = summary[rec.name] || {
       Present: 0,
       Leave: 0,
       Absent: 0,
     };
     summary[rec.name][rec.status]++;
   });
   const summaryArray = Object.entries(summary).map(([name, counts]) => ({
     name,
     ...counts,
   }));

   attendanceTableBody.innerHTML = "";
   if (summaryArray.length === 0) {
     attendanceTableBody.innerHTML = `<tr><td colspan="4" style="text-align:center;padding:24px; color: var(--text-secondary);">No records for this month.</td></tr>`;
   } else {
     summaryArray.forEach((emp) => {
       attendanceTableBody.innerHTML += `<tr><td>${emp.name}</td><td>${emp.Present}</td><td>${emp.Leave}</td><td>${emp.Absent}</td></tr>`;
     });
   }
 }

 function exportToCsv() {
   console.log("Exporting CSV for month:", selectedMonth);
   const targetMonth = selectedMonth.getMonth();
   const targetYear = selectedMonth.getFullYear();
   const monthRecords = attendanceRecords.filter((r) => {
     const recordDate = new Date(r.date);
     return (
       recordDate.getMonth() === targetMonth &&
       recordDate.getFullYear() === targetYear
     );
   });

   const summary = {};
   monthRecords.forEach((rec) => {
     summary[rec.name] = summary[rec.name] || {
       "Employee Name": rec.name,
       Present: 0,
       Leave: 0,
       Absent: 0,
     };
     summary[rec.name][rec.status]++;
   });
   const dataForCsv = Object.values(summary);

   if (dataForCsv.length === 0) {
     alert("No data to export for the selected month.");
     return;
   }

   const csv = Papa.unparse(dataForCsv);
   const blob = new Blob([csv], { type: "text/csv;charset=utf-8;" });
   const link = document.createElement("a");
   const url = URL.createObjectURL(blob);
   link.setAttribute("href", url);
   link.setAttribute(
     "download",
     `attendance-report-${selectedMonth.getFullYear()}-${String(
       selectedMonth.getMonth() + 1
     ).padStart(2, "0")}.csv`
   );
   document.body.appendChild(link);
   link.click();
   document.body.removeChild(link);
 }

  function renderLeaveChart() {
    if (leavePieChartInstance) leavePieChartInstance.destroy();
    const counts = leaveRequests.reduce((acc, req) => {
      acc[req.leaveType] = (acc[req.leaveType] || 0) + 1;
      return acc;
    }, {});
    const chartData = {
      labels: Object.keys(counts),
      datasets: [
        {
          data: Object.values(counts),
          backgroundColor: ["#FF6384", "#36A2EB", "#FFCE56", "#4BC0C0"],
          hoverOffset: 4,
        },
      ],
    };
    const leaveChartCanvas = document.getElementById("leavePieChart");
    leavePieChartInstance = new Chart(leaveChartCanvas, {
      type: "pie",
      data: chartData,
      options: { responsive: true, plugins: { legend: { position: "top" } } },
    });
  }


  function renderHeadcountReport() {
    console.log("Rendering Headcount Report with charts...");
    renderDepartmentBarChart();
    renderHiringTrendChart();
  }

  function renderDepartmentBarChart() {
    if (deptBarChartInstance) deptBarChartInstance.destroy();
    const deptCounts = allEmployees.reduce((acc, emp) => {
      acc[emp.department] = (acc[emp.department] || 0) + 1;
      return acc;
    }, {});
    const chartData = {
      labels: Object.keys(deptCounts),
      datasets: [
        {
          label: "No. of Employees",
          data: Object.values(deptCounts),
          backgroundColor: "rgba(54, 162, 235, 0.6)",
          borderColor: "rgba(54, 162, 235, 1)",
          borderWidth: 1,
          borderRadius: 4,
        },
      ],
    };
    const deptBarCanvas = document.getElementById("departmentBarChart");
    deptBarChartInstance = new Chart(deptBarCanvas, {
      type: "bar",
      data: chartData,
      options: {
        indexAxis: "y",
        responsive: true,
        plugins: { legend: { display: false } },
        scales: { x: { beginAtZero: true } },
      },
    });
  }

  function renderHiringTrendChart() {
    if (hiringLineChartInstance) hiringLineChartInstance.destroy();
    const hiresByMonth = {};
    const last12Months = [];
    for (let i = 11; i >= 0; i--) {
      const d = new Date();
      d.setMonth(d.getMonth() - i);
      const key = `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(
        2,
        "0"
      )}`;
      const label = d.toLocaleDateString("en-US", {
        month: "short",
        year: "2-digit",
      });
      hiresByMonth[key] = 0;
      last12Months.push({ key, label });
    }
    allEmployees.forEach((emp) => {
      if (emp.joinDate) {
        const joinDate = new Date(emp.joinDate);
        const key = `${joinDate.getFullYear()}-${String(
          joinDate.getMonth() + 1
        ).padStart(2, "0")}`;
        if (hiresByMonth.hasOwnProperty(key)) hiresByMonth[key]++;
      }
    });
    const chartData = {
      labels: last12Months.map((m) => m.label),
      datasets: [
        {
          label: "New Hires",
          data: last12Months.map((m) => hiresByMonth[m.key]),
          fill: true,
          borderColor: "rgb(75, 192, 192)",
          backgroundColor: "rgba(75, 192, 192, 0.2)",
          tension: 0.3,
        },
      ],
    };
    const hiringTrendCanvas = document.getElementById("hiringTrendChart");
    hiringLineChartInstance = new Chart(hiringTrendCanvas, {
      type: "line",
      data: chartData,
      options: {
        responsive: true,
        plugins: { legend: { display: false } },
        scales: { y: { beginAtZero: true } },
      },
    });
  }


  if (!reportsPage.dataset.initialized) {
    console.log("Attaching event listeners for Reports Page...");

    tabsContainer.addEventListener("click", (e) => {
      if (e.target.tagName === "BUTTON") {
        const tabName = e.target.dataset.tab;
        tabsContainer.querySelector(".active").classList.remove("active");
        e.target.classList.add("active");
        tabPanels.forEach((panel) => {
          panel.style.display =
            panel.id === `${tabName}-tab` ? "block" : "none";
        });

        
        if (tabName === "leave") {
          renderLeaveChart();
        } else if (tabName === "headcount") {
          renderHeadcountReport();
        }
      }
    });

    monthPicker.addEventListener("change", (e) => {
      const [year, month] = e.target.value.split("-");
      selectedMonth = new Date(year, month - 1, 1);
      renderAttendanceReport();
    });

    exportBtn.addEventListener("click", exportToCsv);

    reportsPage.dataset.initialized = "true";
  }


  const today = new Date();
  const yyyy = 2025;
  const mm = String(8).padStart(2, "0");
  monthPicker.value = `${yyyy}-${mm}`;
  selectedMonth = new Date(yyyy, 7, 1);

  const activeTabName =
    tabsContainer.querySelector(".tab-btn.active").dataset.tab;
  if (activeTabName === "attendance") {
    renderAttendanceReport();
  } else if (activeTabName === "leave") {
    renderLeaveChart();
  } else if (activeTabName === "headcount") {
    renderHeadcountReport();
  }
}

document.addEventListener("pageChanged", (e) => {
  if (e.detail.pageId === "reports-page") {
    initializeReportsPage();
  }
});
