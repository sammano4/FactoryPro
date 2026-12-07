import { useEffect } from "react";

import {
  BrowserRouter,
  Routes,
  Route,
  Navigate,
  useLocation,
} from "react-router-dom";

// Components
import Navbar from "./components/Navbar/Navbar.jsx";

// Pages
import Home from "./pages/Home/Home.jsx";
import About from "./pages/About/About.jsx";
import Service from "./pages/Service/Service.jsx";
import Blog from "./pages/Blog/Blog.jsx";
import Project from "./pages/Project/Project.jsx";
import Pricing from "./pages/Pricing/Pricing.jsx";
import Contact from "./pages/Contact/Contact.jsx";

// Styles
import "./App.css";

// Scroll To Top
function ScrollToTop() {
  const { pathname } = useLocation();

  useEffect(() => {
    window.scrollTo({
      top: 0,
      left: 0,
      behavior: "auto",
    });
  }, [pathname]);

  return null;
}

// Browser Routing Configuration
function AppRoutes() {
  return (
    <>
      <ScrollToTop />

      <div className="app">

        <Navbar />

        <main className="main-content">

          <Routes>

            {/* Home Page */}
            <Route
              path="/"
              element={<Home />}
            />

            {/* About Page */}
            <Route
              path="/about"
              element={<About />}
            />

            {/* Services Page */}
            <Route
              path="/services"
              element={<Service />}
            />

            <Route
              path="/manufacturing"
              element={<Service />}
            />

            <Route
              path="/services/custom-manufacturing-solution"
              element={<Service />}
            />

            {/* Blog Page */}
            <Route
              path="/blog"
              element={<Blog />}
            />

            <Route
              path="/blog/:postId"
              element={<Blog />}
            />

            {/* Projects Page */}
            <Route
              path="/projects"
              element={<Project />}
            />

            {/* Pricing Page */}
            <Route
              path="/pricing"
              element={<Pricing />}
            />

            {/* Contact Page */}
            <Route
              path="/contact"
              element={<Contact />}
            />

            {/* Invalid URL */}
            <Route
              path="*"
              element={<Navigate to="/" replace />}
            />

          </Routes>

        </main>

      </div>
    </>
  );
}

// Main Application
function App() {
  return (
    <BrowserRouter>
      <AppRoutes />
    </BrowserRouter>
  );
}

export default App;