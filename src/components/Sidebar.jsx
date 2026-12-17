import { NavLink } from "react-router-dom";

function Sidebar() {
  return (
    <aside className="sidebar">
      <NavLink className="brand" to="/" aria-label="PeopleHub home">
        <span className="brand-mark">P</span>
        <span>PeopleHub</span>
      </NavLink>
      <p className="nav-label">WORKSPACE</p>
      <nav aria-label="Main navigation">
        <NavLink className={({ isActive }) => `nav-link${isActive ? " nav-link-active" : ""}`} to="/" end>
          <span aria-hidden="true">◷</span> Overview
        </NavLink>
        <NavLink className={({ isActive }) => `nav-link${isActive ? " nav-link-active" : ""}`} to="/employees">
          <span aria-hidden="true">▦</span> Employees
        </NavLink>
      </nav>
      <div className="sidebar-footer">
        <div className="avatar">JD</div>
        <div>
          <strong>Jordan Davis</strong>
          <span>Administrator</span>
        </div>
      </div>
    </aside>
  );
}

export default Sidebar;
