import { useState } from "react";
import RegisterPage from "./pages/RegisterPage";
import LoginPage from "./pages/LoginPage";
import DashboardPage from "./pages/DashboardPage";
import "./App.css";

// Defines possible application views/routes
type AppView = "register" | "login" | "dashboard";

function App() {
  const [currentView, setCurrentView] = useState<AppView>("register");
  const [loggedInUser, setLoggedInUser] = useState<string>("");

  // Called after successful registration → redirect to login
  const handleRegistered = () => {
    setCurrentView("login");
  };

  // Called after successful login → redirect to dashboard
  const handleLoggedIn = (username: string) => {
    setLoggedInUser(username);
    setCurrentView("dashboard");
  };

  // Logout: clear state and return to login
  const handleLogout = () => {
    localStorage.removeItem("authToken");
    setLoggedInUser("");
    setCurrentView("login");
  };

  return (
    <div className="app-root">
      {currentView === "register" && (
        <RegisterPage
          onRegistered={handleRegistered}
          onGoToLogin={() => setCurrentView("login")}
        />
      )}
      {currentView === "login" && (
        <LoginPage
          onLoggedIn={handleLoggedIn}
          onGoToRegister={() => setCurrentView("register")}
        />
      )}
      {currentView === "dashboard" && (
        <DashboardPage username={loggedInUser} onLogout={handleLogout} />
      )}
    </div>
  );
}

export default App;
