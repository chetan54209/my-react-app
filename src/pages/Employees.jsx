import { useMemo, useState } from "react";
import EmployeeForm from "../components/EmployeeForm";
import Modal from "../components/Modal";
import { useEmployees } from "../context/useEmployees";

function Employees() {
  const { employees, addEmployee, updateEmployee, deleteEmployee } = useEmployees();
  const [search, setSearch] = useState("");
  const [editingEmployee, setEditingEmployee] = useState(null);
  const [isAdding, setIsAdding] = useState(false);

  const filteredEmployees = useMemo(() => {
    const query = search.trim().toLowerCase();
    if (!query) return employees;

    return employees.filter((employee) =>
      [employee.name, employee.email, employee.department, employee.role, employee.status]
        .join(" ")
        .toLowerCase()
        .includes(query)
    );
  }, [employees, search]);

  function saveEmployee(form) {
    if (editingEmployee) updateEmployee(editingEmployee.id, form);
    else addEmployee(form);
    closeForm();
  }

  function closeForm() {
    setIsAdding(false);
    setEditingEmployee(null);
  }

  function handleDelete(id) {
    if (window.confirm("Delete this employee?")) deleteEmployee(id);
  }

  return (
    <div className="page-content">
      <div className="page-heading">
        <div>
          <p className="eyebrow">PEOPLE DIRECTORY</p>
          <h1>Employees</h1>
          <p className="subtitle">Manage your team and keep employee information up to date.</p>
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
              aria-label="Search employees"
            />
          </label>
        </div>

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
                        {employee.name.split(" ").map((part) => part[0]).join("").slice(0, 2).toUpperCase()}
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
                    <span className={`status status-${employee.status.toLowerCase().replace(" ", "-")}`}>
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
                      >
                        Edit
                      </button>
                      <button
                        className="text-button text-danger"
                        onClick={() => handleDelete(employee.id)}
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
              <span>{search ? "Try another search term." : "Add an employee to get started."}</span>
            </div>
          )}
        </div>
      </section>

      <Modal
        key={editingEmployee?.id ?? "new"}
        isOpen={isAdding || Boolean(editingEmployee)}
        title={editingEmployee ? "Edit employee" : "Add an employee"}
        onClose={closeForm}
      >
        <EmployeeForm employee={editingEmployee} onSave={saveEmployee} onCancel={closeForm} />
      </Modal>
    </div>
  );
}

export default Employees;
