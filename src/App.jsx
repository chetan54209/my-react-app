import { Navigate, Route, Routes } from "react-router-dom";
import Footer from "./components/Footer";
import Header from "./components/Header";
import Sidebar from "./components/Sidebar";
import { EmployeeProvider } from "./context/EmployeeProvider";
import Dashboard from "./pages/Dashboard";
import Employees from "./pages/Employees";
import "./App.css";

function AppLayout() {
  return (
    <main className="app-shell">
      <Sidebar />
      <section className="main-area">
        <Header />
        <Routes>
          <Route path="/" element={<Dashboard />} />
          <Route path="/employees" element={<Employees />} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
        <Footer />
      </section>
    </main>
  );
}

function App() {
  return (
    <EmployeeProvider>
      <AppLayout />
    </EmployeeProvider>
  );
}

export default App;
