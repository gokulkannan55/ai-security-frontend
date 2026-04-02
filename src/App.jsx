import React, { useEffect, useState } from "react";
import Splash from "./pages/Splash";
import Register from "./pages/Register";
import Login from "./pages/Login";
import Dashboard from "./pages/Dashboard";
import "./index.css";

export default function App() {
    const [screen, setScreen] = useState("splash");
    const [token, setToken] = useState("");

    useEffect(() => {
        const savedToken = localStorage.getItem("token");
        const timer = setTimeout(() => {
            if (savedToken) {
                setToken(savedToken);
                setScreen("dashboard");
            } else {
                setScreen("register");
            }
        }, 2800);

        return () => clearTimeout(timer);
    }, []);

    const handleLoginSuccess = (newToken) => {
        localStorage.setItem("token", newToken);
        setToken(newToken);
        setScreen("dashboard");
    };

    const handleLogout = () => {
        localStorage.removeItem("token");
        setToken("");
        setScreen("login");
    };

    if (screen === "splash") {
        return <Splash />;
    }

    if (screen === "register") {
        return <Register goToLogin={() => setScreen("login")} />;
    }

    if (screen === "login") {
        return <Login goToRegister={() => setScreen("register")} onLoginSuccess={handleLoginSuccess} />;
    }

    return <Dashboard token={token} onLogout={handleLogout} />;
}