import { useState } from "react";

const emptyForm = {
  name: "",
  email: "",
  department: "",
  role: "",
  status: "Active",
};

function EmployeeForm({ employee, onSave, onCancel }) {
  const [form, setForm] = useState(employee ?? emptyForm);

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
        <input name="name" value={form.name} onChange={handleChange} required />
      </label>
      <label>
        Email
        <input name="email" type="email" value={form.email} onChange={handleChange} required />
      </label>
      <label>
        Department
        <input name="department" value={form.department} onChange={handleChange} required />
      </label>
      <label>
        Role
        <input name="role" value={form.role} onChange={handleChange} required />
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

export default EmployeeForm;
