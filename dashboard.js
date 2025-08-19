document.addEventListener("DOMContentLoaded", function () {
  const kpiData = [
    {
      title: "Total Employees",
      value: "124",
      icon: "people_alt",
      iconColor: "var(--color-primary)",
      trendText: "+12% from last month",
      trendColor: "green",
    },
    {
      title: "Present Today",
      value: "98",
      icon: "co_present",
      iconColor: "var(--color-green)",
      trendText: "79% attendance rate",
      trendColor: "green",
    },
    {
      title: "On Leave",
      value: "8",
      icon: "hourglass_disabled",
      iconColor: "var(--color-orange)",
      trendText: "-6% of workforce",
      trendColor: "red",
    },
    {
      title: "Payroll Cost",
      value: "₹12.5L",
      icon: "monetization_on",
      iconColor: "var(--color-purple)",
      trendText: "+5% increase this month",
      trendColor: "green",
    },
  ];

  const recentActivities = [
    {
      primaryText: "New leave request from Ram",
      secondaryText: "For 3 days from Aug 11",
      icon: "event_note",
      avatarColor: "var(--color-primary)",
    },
    {
      primaryText: "Chandran has been hired as a Developer",
      secondaryText: "Joined on July 14, 2025",
      icon: "people_alt",
      avatarColor: "var(--color-success)",
    },
  ];
  const upcomingEvents = [
    {
      primaryText: "Independence Day",
      secondaryText: "August 15, 2025",
      icon: "flag",
      avatarColor: "var(--color-secondary)",
    },
    {
      primaryText: "Team Outing",
      secondaryText: "Plan for this weekend",
      icon: "work_history",
      avatarColor: "var(--color-warning)",
    },
  ];

  function renderKpiCards() {
    const container = document.getElementById("kpi-grid-container");
    if (!container) return;

    const cardsHtml = kpiData
      .map(
        (item) => `
            <div class="grid-item col-xs-4 col-sm-6 col-md-4">
                <div class="kpi-card">
                    <div class="kpi-card-header">
                        <h3 class="kpi-title">${item.title}</h3>
                        <div class="kpi-icon">
                            <span class="material-icons" style="color: ${item.iconColor};">${item.icon}</span>
                        </div>
                    </div>
                    <p class="kpi-value">${item.value}</p>
                    <p class="kpi-trend" style="color: ${item.trendColor};">${item.trendText}</p>
                </div>
            </div>
        `
      )
      .join("");

    container.innerHTML = cardsHtml;
  }

  function renderActivityList(containerId, title, items) {
    const container = document.getElementById(containerId);
    if (!container) return;
    const listItems = items
      .map(
        (item) => `
            <li class="activity-list-item">
                <div class="list-avatar" style="background-color: ${item.avatarColor};"><span class="material-icons">${item.icon}</span></div>
                <div class="list-text"><p class="primary">${item.primaryText}</p><p class="secondary">${item.secondaryText}</p></div>
            </li>`
      )
      .join("");
    container.innerHTML = `<div class="activity-card"><h2 class="card-title">${title}</h2><ul class="activity-list">${listItems}</ul></div>`;
  }
  function renderCharts() {
    const weeklyCtx = document.getElementById("weeklyActivityChart");
    if (weeklyCtx) {
      new Chart(weeklyCtx, {
        type: "bar",
        data: {
          labels: ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat"],
          datasets: [
            {
              label: "Activity",
              data: [65, 59, 80, 81, 56, 55],
              backgroundColor: "rgba(25, 118, 210, 0.6)",
              borderRadius: 4,
            },
          ],
        },
        options: {
          responsive: true,
          scales: { y: { beginAtZero: true } },
          plugins: { legend: { display: false } },
        },
      });
    }
    const deptCtx = document.getElementById("departmentChart");
    if (deptCtx) {
      new Chart(deptCtx, {
        type: "doughnut",
        data: {
          labels: ["Engineering", "Design", "Marketing", "HR"],
          datasets: [
            {
              data: [45, 25, 15, 5],
              backgroundColor: [
                "rgba(25, 118, 210, 0.8)",
                "rgba(46, 125, 50, 0.8)",
                "rgba(237, 108, 2, 0.8)",
                "rgba(211, 47, 47, 0.8)",
              ],
              hoverOffset: 4,
            },
          ],
        },
        options: {
          responsive: true,
          plugins: { legend: { position: "bottom" } },
        },
      });
    }
  }

  if (
    document.getElementById("dashboard-page") &&
    !document.getElementById("dashboard-page").classList.contains("page-hidden")
  ) {
    renderKpiCards();
    renderActivityList(
      "recent-activities-container",
      "Recent Activities",
      recentActivities
    );
    renderActivityList(
      "upcoming-events-container",
      "Upcoming Events",
      upcomingEvents
    );
    renderCharts();
  }
});
