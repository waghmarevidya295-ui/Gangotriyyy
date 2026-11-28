import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";

import Navbar from "./components/Navbar";
import Home from "./pages/Home";
import About from "./pages/About";
import Services from "./pages/Services";
import Projects from "./pages/Projects";
import Contact from "./pages/Contact";
import Footer from "./components/Footer";

import AdminLogin from "./pages/AdminLogin";
import AdminDashboard from "./pages/AdminDashboard";
import Gallery from "./pages/Gallery";
import "./App.css";


function Website() {
  return (
    <>
      <Navbar />
      <Home />
      <About />
      <Services />
      <Projects />
      <Contact />
        <Gallery />
      <Footer />


      {/* Floating Contact Buttons */}

      <div className="floating-contact">

        <a
          href="tel:9324463709"
          className="floating-call"
          aria-label="Call Gangotri Nursery"
        >
          📞
        </a>

        <a
          href="https://wa.me/919324463709"
          target="_blank"
          rel="noreferrer"
          className="floating-whatsapp"
          aria-label="WhatsApp Gangotri Nursery"
        >
          💬
        </a>

      </div>
    </>
  );
}


function ProtectedAdminDashboard() {

  const isLoggedIn =
    localStorage.getItem("adminLoggedIn") === "true";

  if (!isLoggedIn) {
    return <Navigate to="/admin-login" replace />;
  }

  return <AdminDashboard />;
}


function App() {

  return (
    <BrowserRouter>

      <Routes>

        <Route
          path="/"
          element={<Website />}
        />

        <Route
          path="/admin-login"
          element={<AdminLogin />}
        />

        <Route
          path="/admin-dashboard"
          element={<ProtectedAdminDashboard />}
        />

      </Routes>

    </BrowserRouter>
  );
}


export default App;