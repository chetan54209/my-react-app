import { useEffect, useState } from "react";
import { EmployeeContext } from "./EmployeeContext";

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

function readEmployees() {
  try {
    const saved = localStorage.getItem("employees");
    return saved ? JSON.parse(saved) : initialEmployees;
  } catch {
    return initialEmployees;
  }
}

export function EmployeeProvider({ children }) {
  const [employees, setEmployees] = useState(readEmployees);

  useEffect(() => {
    localStorage.setItem("employees", JSON.stringify(employees));
  }, [employees]);

  function addEmployee(employee) {
    setEmployees((current) => [
      ...current,
      { ...employee, id: Date.now() },
    ]);
  }

  function updateEmployee(id, employee) {
    setEmployees((current) =>
      current.map((item) =>
        item.id === id ? { ...employee, id } : item
      )
    );
  }
  function deleteEmployee(id) {
    setEmployees((current) => current.filter((item) => item.id !== id));
  }

  return (
    <EmployeeContext.Provider
      value={{ employees, addEmployee, updateEmployee, deleteEmployee }}
    >
      {children}
    </EmployeeContext.Provider>
  );
}

