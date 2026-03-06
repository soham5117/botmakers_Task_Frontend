import { useState } from "react";
import { AuthProvider, useAuth } from "./context/AuthContext";
import Navbar from "./components/Navbar";
import LoginPage from "./pages/LoginPage";
import RegisterPage from "./pages/RegisterPage";
import DashboardPage from "./pages/DashboardPage";
import "./index.css";

function AppContent() {
  const { user, logout } = useAuth();
  const [page, setPage] = useState("login");

  const handleLogout = () => {
    logout();
    setPage("login");
  };

  return (
    <>
      <Navbar onLogout={handleLogout} />
      {user ? (
        <DashboardPage />
      ) : page === "login" ? (
        <LoginPage onSwitch={() => setPage("register")} />
      ) : (
        <RegisterPage onSwitch={() => setPage("login")} />
      )}
    </>
  );
}

export default function App() {
  return (
    <AuthProvider>
      <AppContent />
    </AuthProvider>
  );
}
