import { useEffect, useMemo, useState } from "react";
import "./App.css";

const initialEmployees = [
  {
    id: 1,
    name: "Ava Patel",
    email: "ava.patel@example.com",
    department: "Engineering",
    role: "Frontend Engineer",
    status: "Active",
  },
  {
    id: 2,
    name: "Noah Kim",
    email: "noah.kim@example.com",
    department: "Design",
    role: "Product Designer",
    status: "Active",
  },
  {
    id: 3,
    name: "Mia Johnson",
    email: "mia.johnson@example.com",
    department: "People",
    role: "HR Manager",
    status: "On leave",
  },
];

const emptyForm = {
  name: "",
  email: "",
  department: "",
  role: "",
  status: "Active",
};

function readEmployees() {
  try {
    const saved = localStorage.getItem("employees");
    return saved ? JSON.parse(saved) : initialEmployees;
  } catch {
    return initialEmployees;
  }
}

function EmployeeForm({ employee, onSave, onCancel }) {
  const [form, setForm] = useState(employee ?? emptyForm);

  useEffect(() => {
    setForm(employee ?? emptyForm);
  }, [employee]);

  function handleChange(event) {
    const { name, value } = event.target;
    setForm((current) => ({ ...current, [name]: value }));
  }

  function handleSubmit(event) {
    event.preventDefault();
    onSave(form);
  }

  return (
    <form className="employee-form" onSubmit={handleSubmit}>
      <label>
        Full name
        <input
          name="name"
          value={form.name}
          onChange={handleChange}
          placeholder="e.g. Jordan Lee"
          required
        />
      </label>

      <label>
        Email
        <input
          name="email"
          type="email"
          value={form.email}
          onChange={handleChange}
          placeholder="name@company.com"
          required
        />
      </label>

      <label>
        Department
        <input
          name="department"
          value={form.department}
          onChange={handleChange}
          placeholder="e.g. Engineering"
          required
        />
      </label>

      <label>
        Role
        <input
          name="role"
          value={form.role}
          onChange={handleChange}
          placeholder="e.g. Software Engineer"
          required
        />
      </label>

      <label>
        Status
        <select name="status" value={form.status} onChange={handleChange}>
          <option>Active</option>
          <option>On leave</option>
          <option>Inactive</option>
        </select>
      </label>

      <div className="form-actions">
        <button className="button button-secondary" type="button" onClick={onCancel}>
          Cancel
        </button>
        <button className="button button-primary" type="submit">
          {employee ? "Save changes" : "Add employee"}
        </button>
      </div>
    </form>
  );
}

function App() {
  const [employees, setEmployees] = useState(readEmployees);
  const [search, setSearch] = useState("");
  const [editingEmployee, setEditingEmployee] = useState(null);
  const [isAdding, setIsAdding] = useState(false);

  useEffect(() => {
    localStorage.setItem("employees", JSON.stringify(employees));
  }, [employees]);

  const filteredEmployees = useMemo(() => {
    const query = search.trim().toLowerCase();

    if (!query) return employees;

    return employees.filter((employee) =>
      [
        employee.name,
        employee.email,
        employee.department,
        employee.role,
        employee.status,
      ]
        .join(" ")
        .toLowerCase()
        .includes(query)
    );
  }, [employees, search]);

  function saveEmployee(form) {
    if (editingEmployee) {
      setEmployees((current) =>
        current.map((employee) =>
          employee.id === editingEmployee.id
            ? { ...form, id: editingEmployee.id }
            : employee
        )
      );
      setEditingEmployee(null);
      return;
    }

    setEmployees((current) => [...current, { ...form, id: Date.now() }]);
    setIsAdding(false);
  }

  function deleteEmployee(id) {
    const confirmed = window.confirm("Delete this employee?");
    if (!confirmed) return;

    setEmployees((current) => current.filter((employee) => employee.id !== id));
  }

  function closeForm() {
    setIsAdding(false);
    setEditingEmployee(null);
  }

  const activeCount = employees.filter(
    (employee) => employee.status === "Active"
  ).length;

  return (
    <main className="app-shell">
      <aside className="sidebar">
        <a className="brand" href="#" aria-label="PeopleHub home">
          <span className="brand-mark">P</span>
          <span>PeopleHub</span>
        </a>

        <p className="nav-label">WORKSPACE</p>
        <nav aria-label="Main navigation">
          <a className="nav-link nav-link-active" href="#employees">
            <span aria-hidden="true">▦</span> Employees
          </a>
          <a className="nav-link" href="#overview">
            <span aria-hidden="true">◷</span> Overview
          </a>
        </nav>

        <div className="sidebar-footer">
          <div className="avatar">JD</div>
          <div>
            <strong>Jordan Davis</strong>
            <span>Administrator</span>
          </div>
        </div>
      </aside>

      <section className="main-area" id="employees">
        <header className="topbar">
          <span>Workspace / Employees</span>
          <span className="topbar-date">People operations</span>
        </header>

        <div className="page-content">
          <div className="page-heading">
            <div>
              <p className="eyebrow">PEOPLE DIRECTORY</p>
              <h1>Employees</h1>
              <p className="subtitle">
                Manage your team and keep employee information up to date.
              </p>
            </div>
            <button
              className="button button-primary"
              onClick={() => {
                setEditingEmployee(null);
                setIsAdding(true);
              }}
            >
              <span aria-hidden="true">＋</span> Add employee
            </button>
          </div>

          <section className="stats-grid" aria-label="Employee summary">
            <article className="stat-card">
              <span className="stat-label">Total employees</span>
              <strong>{employees.length}</strong>
              <span className="stat-note">In your directory</span>
            </article>
            <article className="stat-card">
              <span className="stat-label">Active employees</span>
              <strong>{activeCount}</strong>
              <span className="stat-note">Currently active</span>
            </article>
            <article className="stat-card">
              <span className="stat-label">Departments</span>
              <strong>
                {new Set(employees.map((employee) => employee.department)).size}
              </strong>
              <span className="stat-note">Across your organization</span>
            </article>
          </section>

          <section className="directory-card">
            <div className="directory-header">
              <div>
                <h2>All employees</h2>
                <p>{filteredEmployees.length} people shown</p>
              </div>

              <label className="search-box">
                <span aria-hidden="true">⌕</span>
                <input
                  type="search"
                  value={search}
                  onChange={(event) => setSearch(event.target.value)}
                  placeholder="Search employees..."
                  aria-label="Search employees by name, email, department, role, or status"
                />
              </label>
            </div>

            {isAdding && (
              <div className="form-panel">
                <h3>Add an employee</h3>
                <EmployeeForm onSave={saveEmployee} onCancel={closeForm} />
              </div>
            )}

            {editingEmployee && (
              <div className="form-panel">
                <h3>Edit employee</h3>
                <EmployeeForm
                  key={editingEmployee.id}
                  employee={editingEmployee}
                  onSave={saveEmployee}
                  onCancel={closeForm}
                />
              </div>
            )}

            <div className="table-wrap">
              <table>
                <thead>
                  <tr>
                    <th>Employee</th>
                    <th>Department</th>
                    <th>Role</th>
                    <th>Status</th>
                    <th><span className="sr-only">Actions</span></th>
                  </tr>
                </thead>
                <tbody>
                  {filteredEmployees.map((employee) => (
                    <tr key={employee.id}>
                      <td>
                        <div className="person-cell">
                          <div className="person-avatar">
                            {employee.name
                              .split(" ")
                              .map((part) => part[0])
                              .join("")
                              .slice(0, 2)
                              .toUpperCase()}
                          </div>
                          <div className="person-details">
                            <strong>{employee.name}</strong>
                            <span>{employee.email}</span>
                          </div>
                        </div>
                      </td>
                      <td>{employee.department}</td>
                      <td>{employee.role}</td>
                      <td>
                        <span
                          className={`status status-${employee.status
                            .toLowerCase()
                            .replace(" ", "-")}`}
                        >
                          {employee.status}
                        </span>
                      </td>
                      <td>
                        <div className="row-actions">
                          <button
                            className="text-button"
                            onClick={() => {
                              setIsAdding(false);
                              setEditingEmployee(employee);
                            }}
                            aria-label={`Edit ${employee.name}`}
                          >
                            Edit
                          </button>
                          <button
                            className="text-button text-danger"
                            onClick={() => deleteEmployee(employee.id)}
                            aria-label={`Delete ${employee.name}`}
                          >
                            Delete
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>

              {filteredEmployees.length === 0 && (
                <div className="empty-state">
                  <strong>No employees found</strong>
                  <span>
                    {search
                      ? "Try another search term."
                      : "Add an employee to get started."}
                  </span>
                </div>
              )}
            </div>
          </section>
        </div>
      </section>
    </main>
  );
}

export default App;