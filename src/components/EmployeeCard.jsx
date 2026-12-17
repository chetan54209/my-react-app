function EmployeeCard({ employee }) {
  return (
    <div className="employee-card">
      <h3>{employee.name}</h3>
      <p>{employee.role}</p>
      <p>{employee.department}</p>
      <span className="status">{employee.status}</span>
    </div>
  );
}
export default EmployeeCard;
