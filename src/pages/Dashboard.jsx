import { Link } from "react-router-dom";
import EmployeeCard from "../components/EmployeeCard";
import { useEmployees } from "../context/useEmployees";

function Dashboard() {
  const { employees } = useEmployees();
  const activeCount = employees.filter(
    (employee) => employee.status === "Active"
  ).length;

  return (
    <div className="page-content">
      <div className="page-heading">
        <div>
          <p className="eyebrow">WORKSPACE OVERVIEW</p>
          <h1>Dashboard</h1>
          <p className="subtitle">A quick overview of your employee directory.</p>
        </div>
        <Link className="button button-primary" to="/employees">
          Manage employees
        </Link>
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
          <strong>{new Set(employees.map((employee) => employee.department)).size}</strong>
          <span className="stat-note">Across your organization</span>
        </article>
      </section>

      <section className="directory-card">
        <div className="directory-header">
          <div>
            <h2>Recent employees</h2>
            <p>Latest people in the directory</p>
          </div>
        </div>
        <div className="employee-card-grid">
          {employees.slice(-6).reverse().map((employee) => (
            <EmployeeCard key={employee.id} employee={employee} />
          ))}
        </div>
      </section>
    </div>
  );
}

export default Dashboard;