import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar";
import Home from "./pages/Home";
import Login from "./pages/Login";
import Dashboard from "./pages/Dashboard";
import Chatbot from "./components/ChatBot";
import ProtectedRoute from "./components/ProtectedRoute";
import Register from "./pages/Register";
import EmailForm from "./pages/EmailForm";
import Footer from "./components/Footer";
import Profilo from "./pages/Profilo";

function App() {
  return (
    <Router>
      <div style={{ display: "flex", flexDirection: "column", minHeight: "100vh" }}>
        <Navbar
          links={[
            { label: "Home", path: "/" },
            { label: "Dashboard", path: "/dashboard" },
            { label: "Profilo", path: "/profile" },
            { label: "Mail", path: "/mail" },
          ]}
        />
        <main style={{ flex: 1 }}>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route
              path="/dashboard"
              element={<ProtectedRoute><Dashboard /></ProtectedRoute>}
            />
            <Route
              path="/profile"
              element={<ProtectedRoute><Profilo /></ProtectedRoute>}
            />
            <Route path="/login" element={<Login />} />
            <Route
              path="/mail"
              element={<ProtectedRoute><EmailForm /></ProtectedRoute>}
            />
            <Route path="/register" element={<Register />} />
          </Routes>
        </main>
        <Footer />
      </div>
    </Router>
  );
}

export default App;
