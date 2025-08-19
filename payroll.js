function initializePayrollPage() {
  const payrollPage = document.getElementById("payroll-page");
  if (!payrollPage || payrollPage.classList.contains("page-hidden")) return;
  if (payrollPage.dataset.initialized === "true") return;

  console.log("Initializing Payroll Page with Bulletproof Method...");

  const { jsPDF } = window.jspdf;

  const payrollData = {
    "2025-08": [
      {
        id: 1,
        name: "Karthi",
        role: "Web Developer",
        department: "Development",
        basic: 52000,
        allowance: 15500,
        deductions: 5200,
        netSalary: 62300,
      },
      {
        id: 2,
        name: "Kathir",
        role: "UI/UX Designer",
        department: "Design",
        basic: 47000,
        allowance: 12500,
        deductions: 4700,
        netSalary: 54800,
      },
    ],
    "2025-07": [
      {
        id: 1,
        name: "Karthi",
        role: "Web Developer",
        department: "Development",
        basic: 50000,
        allowance: 15000,
        deductions: 5000,
        netSalary: 60000,
      },
      {
        id: 2,
        name: "Kathir",
        role: "UI/UX Designer",
        department: "Design",
        basic: 45000,
        allowance: 12000,
        deductions: 4500,
        netSalary: 52500,
      },
      {
        id: 3,
        name: "Kabilan",
        role: "Fullstack Developer",
        department: "Development",
        basic: 60000,
        allowance: 18000,
        deductions: 6000,
        netSalary: 72000,
      },
    ],
  };

  const monthSelect = document.getElementById("month-select");
  const summaryContainer = document.getElementById("payroll-summary-cards");
  const tableBody = document.getElementById("payroll-tbody");

  function populateMonthSelect() {
    monthSelect.innerHTML = "";
    const availableMonths = Object.keys(payrollData).sort().reverse();
    availableMonths.forEach((monthKey) => {
      const [year, month] = monthKey.split("-");
      const date = new Date(year, month - 1, 1);
      const monthText = date.toLocaleDateString("en-US", {
        month: "long",
        year: "numeric",
      });
      const option = document.createElement("option");
      option.value = monthKey;
      option.textContent = monthText;
      monthSelect.appendChild(option);
    });
  }
  function renderPage() {
    const selectedMonth = monthSelect.value;
    const currentData = payrollData[selectedMonth] || [];
    renderSummaryCards(currentData);
    renderTable(currentData);
  }
  function renderSummaryCards(data) {
    const totalPayroll = data.reduce((acc, emp) => acc + emp.netSalary, 0);
    const totalDeductions = data.reduce((acc, emp) => acc + emp.deductions, 0);
    summaryContainer.innerHTML = `<div class="grid-item col-xs-12 col-sm-4"><div class="summary-card-payroll"><p>Total Payroll</p><h3>₹${totalPayroll.toLocaleString()}</h3></div></div><div class="grid-item col-xs-12 col-sm-4"><div class="summary-card-payroll"><p>Employees Paid</p><h3>${
      data.length
    }</h3></div></div><div class="grid-item col-xs-12 col-sm-4"><div class="summary-card-payroll"><p>Total Deductions</p><h3>₹${totalDeductions.toLocaleString()}</h3></div></div>`;
  }
  function renderTable(data) {
    tableBody.innerHTML = "";
    if (data.length === 0) {
      tableBody.innerHTML = `<tr><td colspan="6" style="text-align:center;padding:24px; color: var(--text-secondary);">No payroll data for this month.</td></tr>`;
      return;
    }
    data.forEach((emp) => {
      const grossSalary = emp.basic + emp.allowance;
      tableBody.innerHTML += `<tr class="main-row" data-id="${
        emp.id
      }"><td class="collapse-column"><button class="collapse-btn"><span class="material-icons">keyboard_arrow_down</span></button></td><td>${
        emp.name
      }</td><td>₹${grossSalary.toLocaleString()}</td><td>₹${emp.deductions.toLocaleString()}</td><td><b>₹${emp.netSalary.toLocaleString()}</b></td><td class="actions-column"><button class="payslip-btn" data-id="${
        emp.id
      }"><span class="material-icons">picture_as_pdf</span> Payslip</button></td></tr><tr class="details-row"><td class="details-cell" colspan="6"><div class="details-box"><h4>Salary Breakup</h4><table><tbody><tr><td>Basic Salary</td><td>₹${emp.basic.toLocaleString()}</td></tr><tr><td>Allowances</td><td>₹${emp.allowance.toLocaleString()}</td></tr><tr><td>Provident Fund (PF)</td><td>- ₹${emp.deductions.toLocaleString()}</td></tr></tbody></table></div></td></tr>`;
    });
  }

  function handleGeneratePayslip(employee, month) {
    try {
      const doc = new jsPDF();

      doc.setFontSize(22);
      doc.setFont("helvetica", "bold");
      doc.text("Shanthi IT Solution", 105, 20, { align: "center" });
      doc.setFontSize(10);
      doc.setFont("helvetica", "normal");
      doc.text("123, Valasaravakam, Chennai", 105, 27, { align: "center" });
      doc.setFontSize(16);
      doc.text("Payslip", 105, 40, { align: "center" });
      const monthDate = new Date(`${month}-01T00:00:00`);
      const monthText = monthDate.toLocaleDateString("en-US", {
        month: "long",
        year: "numeric",
      });
      doc.text(`Payslip for the month of: ${monthText}`, 14, 55);
      doc.line(14, 57, 196, 57);

      const employeeDetails = [
        ["Employee ID:", `EMP-${String(employee.id).padStart(3, "0")}`],
        ["Employee Name:", employee.name],
        ["Designation:", employee.role || "N/A"],
        ["Department:", employee.department || "N/A"],
      ];

      doc.autoTable({
        body: employeeDetails,
        startY: 60,
        theme: "plain",
        styles: { fontSize: 10, cellPadding: 1.5 },
        columnStyles: { 0: { fontStyle: "bold" } },
      });

      const grossEarnings = employee.basic + employee.allowance;
      doc.autoTable({
        startY: doc.lastAutoTable.finalY + 5,
        head: [["Earnings", "Amount (INR)", "Deductions", "Amount (INR)"]],
        body: [
          [
            "Basic Salary",
            employee.basic.toLocaleString(),
            "Provident Fund (PF)",
            employee.deductions.toLocaleString(),
          ],
          [
            "Allowances",
            employee.allowance.toLocaleString(),
            "Professional Tax (PT)",
            "200.00",
          ],
        ],
        foot: [
          [
            { content: "Gross Earnings", styles: { fontStyle: "bold" } },
            grossEarnings.toLocaleString(),
            { content: "Total Deductions", styles: { fontStyle: "bold" } },
            (employee.deductions + 200).toLocaleString(),
          ],
        ],
        theme: "striped",
        headStyles: { fillColor: [22, 160, 133] },
      });

      const finalY = doc.lastAutoTable.finalY;
      doc.setFontSize(12);
      doc.setFont("helvetica", "bold");
      doc.text(`Net Salary Payable:`, 14, finalY + 15);
      doc.text(`${employee.netSalary.toLocaleString()}`, 196, finalY + 15, {
        align: "right",
      });
      doc.setFontSize(9);
      doc.setTextColor(150);
      doc.text(
        "This is a computer-generated payslip and does not require a signature.",
        105,
        280,
        { align: "center" }
      );

      doc.save(`Payslip-${employee.name}-${month}.pdf`);
    } catch (error) {
      console.error("Error generating PDF:", error);
      alert(
        "Sorry, there was an error creating the payslip. Please check the console for details."
      );
    }
  }

  monthSelect.addEventListener("change", renderPage);
  tableBody.addEventListener("click", (e) => {
    const collapseBtn = e.target.closest(".collapse-btn");
    if (collapseBtn) {
      const mainRow = collapseBtn.closest(".main-row");
      const detailsBox =
        mainRow.nextElementSibling.querySelector(".details-box");
      const icon = collapseBtn.querySelector(".material-icons");
      detailsBox.classList.toggle("open");
      icon.textContent = detailsBox.classList.contains("open")
        ? "keyboard_arrow_up"
        : "keyboard_arrow_down";
    }
    const payslipBtn = e.target.closest(".payslip-btn");
    if (payslipBtn) {
      const employeeId = parseInt(payslipBtn.dataset.id);
      const selectedMonth = monthSelect.value;
      const employeeData = payrollData[selectedMonth]?.find(
        (emp) => emp.id === employeeId
      );
      if (employeeData) {
        handleGeneratePayslip(employeeData, selectedMonth);
      }
    }
  });

  populateMonthSelect();
  renderPage();
  payrollPage.dataset.initialized = "true";
}

document.addEventListener("pageChanged", (e) => {
  if (e.detail.pageId === "payroll-page") {
    initializePayrollPage();
  }
});
