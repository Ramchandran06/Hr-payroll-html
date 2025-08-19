function initializeEmployeesPage() {
  const employeePage = document.getElementById("employees-page");
  if (!employeePage || employeePage.classList.contains("page-hidden")) return;
  if (employeePage.dataset.initialized) return;

  console.log("Initializing Employees Page...");

  const initialEmployees = allEmployees;

  let currentPage = 1;
  const ITEMS_PER_PAGE = 10;

  const grid = document.getElementById("employee-grid");
  const searchTermInput = document.getElementById("search-term");
  const departmentFilterSelect = document.getElementById("department-filter");
  const roleFilterSelect = document.getElementById("role-filter");
  const sortBySelect = document.getElementById("sort-by");
  const paginationContainer = document.getElementById("pagination-container");
  const noResultsMessage = document.getElementById("no-results-message");

  const addEmployeeBtn = document.getElementById("add-employee-btn");
  const modal = document.getElementById("add-employee-modal");
  const modalOverlay = document.getElementById("add-employee-modal-overlay");
  const cancelBtn = document.getElementById("cancel-btn");
  const saveEmployeeBtn = document.getElementById("save-employee-btn");
  const addEmployeeForm = document.getElementById("add-employee-form");

  function populateFilters() {
    const departments = [
      "All",
      ...new Set(initialEmployees.map((e) => e.department)),
    ];
    const roles = ["All", ...new Set(initialEmployees.map((e) => e.role))];
    departmentFilterSelect.innerHTML = departments
      .map((d) => `<option value="${d}">${d}</option>`)
      .join("");
    roleFilterSelect.innerHTML = roles
      .map((r) => `<option value="${r}">${r}</option>`)
      .join("");
  }

  function renderPagination(totalPages) {
    paginationContainer.innerHTML = "";
    if (totalPages <= 1) return;
    for (let i = 1; i <= totalPages; i++) {
      const pageBtn = document.createElement("button");
      pageBtn.className = `page-number ${i === currentPage ? "active" : ""}`;
      pageBtn.textContent = i;
      pageBtn.addEventListener("click", () => {
        currentPage = i;
        renderEmployees();
      });
      paginationContainer.appendChild(pageBtn);
    }
  }

  function renderEmployees() {
    let filteredEmployees = initialEmployees.filter((emp) => {
      const matchesSearch = emp.name
        .toLowerCase()
        .includes(searchTermInput.value.toLowerCase());
      const matchesDept =
        departmentFilterSelect.value === "All" ||
        emp.department === departmentFilterSelect.value;
      const matchesRole =
        roleFilterSelect.value === "All" || emp.role === roleFilterSelect.value;
      return matchesSearch && matchesDept && matchesRole;
    });

    const sortBy = sortBySelect.value;
    if (sortBy === "name-asc")
      filteredEmployees.sort((a, b) => a.name.localeCompare(b.name));
    else if (sortBy === "name-desc")
      filteredEmployees.sort((a, b) => b.name.localeCompare(a.name));

    const totalPages = Math.ceil(filteredEmployees.length / ITEMS_PER_PAGE);
    const startIndex = (currentPage - 1) * ITEMS_PER_PAGE;
    const paginatedEmployees = filteredEmployees.slice(
      startIndex,
      startIndex + ITEMS_PER_PAGE
    );

    grid.innerHTML = "";
    if (paginatedEmployees.length === 0) {
      noResultsMessage.style.display = "block";
    } else {
      noResultsMessage.style.display = "none";
      paginatedEmployees.forEach((emp) => {
        grid.innerHTML += `
                    <div class="employee-card">
                        <div class="card-content">
                            <img src="${emp.imageUrl}" alt="${emp.name}" class="card-avatar">
                            <h3 class="card-name">${emp.name}</h3>
                            <p class="card-role">${emp.role}</p>
                        </div>
                        <div class="card-actions">
                            <button class="view-profile-btn" data-id="${emp.id}">View Profile</button>
                        </div>
                    </div>`;
      });
    }
    renderPagination(totalPages);
  }

  function openModal() {
    modal.style.display = "block";
    modalOverlay.style.display = "block";
  }

  function closeModal() {
    modal.style.display = "none";
    modalOverlay.style.display = "none";
    addEmployeeForm.reset();
  }

  function handleAddEmployee() {
    const formData = new FormData(addEmployeeForm);
    const newEmployeeData = Object.fromEntries(formData.entries());

    if (
      !newEmployeeData.name ||
      !newEmployeeData.email ||
      !newEmployeeData.role ||
      !newEmployeeData.department
    ) {
      alert("Please fill all required fields.");
      return;
    }

    const newId = Math.max(...allEmployees.map((e) => e.id)) + 1;
    const newEmployee = {
      id: newId,
      name: newEmployeeData.name,
      role: newEmployeeData.role,
      department: newEmployeeData.department,
      email: newEmployeeData.email,
      phone: newEmployeeData.phone,
      imageUrl: `https://i.pravatar.cc/150?u=${newId}`,
      joinDate: new Date().toISOString().slice(0, 10),
      manager: "Ram",
      address: "",
    };

    allEmployees.push(newEmployee);
    console.log("New employee added, updated list:", allEmployees);

    renderEmployees();
    closeModal();
  }

  function setupEventListeners() {
    [
      searchTermInput,
      departmentFilterSelect,
      roleFilterSelect,
      sortBySelect,
    ].forEach((el) => {
      el.addEventListener("change", () => {
        currentPage = 1;
        renderEmployees();
      });
    });
    searchTermInput.addEventListener("keyup", () => {
      currentPage = 1;
      renderEmployees();
    });

    grid.addEventListener("click", (e) => {
      const viewProfileBtn = e.target.closest(".view-profile-btn");
      if (viewProfileBtn) {
        const employeeId = viewProfileBtn.dataset.id;
        window.location.href = `employee-profile.html?id=${employeeId}`;
      }
    });

    addEmployeeBtn.addEventListener("click", openModal);
    cancelBtn.addEventListener("click", closeModal);
    modalOverlay.addEventListener("click", closeModal);
    saveEmployeeBtn.addEventListener("click", handleAddEmployee);
  }

  populateFilters();
  renderEmployees();
  setupEventListeners();

  employeePage.dataset.initialized = "true";
}

document.addEventListener("pageChanged", (e) => {
  if (e.detail.pageId === "employees-page") {
    initializeEmployeesPage();
  }
});
