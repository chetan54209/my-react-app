import { useLocation } from "react-router-dom";

function Header() {
  const location = useLocation();
  const section = location.pathname === "/employees" ? "Employees" : "Overview";

  return (
    <header className="topbar">
      <span>Workspace / {section}</span>
      <span className="topbar-date">People operations</span>
    </header>
  );
}

export default Header;
