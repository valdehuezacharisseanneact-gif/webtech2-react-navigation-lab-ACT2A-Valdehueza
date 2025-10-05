import { BrowserRouter, Routes, Route, Link } from "react-router-dom";
import "bootstrap/dist/css/bootstrap.min.css";

function About() {
  return <h2 className="text-center mt-4">About Page</h2>;
}

function Contact() {
  return <h2 className="text-center mt-4">Contact Page</h2>;
}

function Home() {
  return (
    <div className="text-center">
      {/* Welcome Banner */}
      <div className="alert alert-primary shadow-sm" role="alert">
        <h2 className="fw-bold mb-0">🚀 Welcome to the Home Page</h2>
        <p className="mb-0">Explore links, download guides, and navigate easily.</p>
      </div>

      {/* Quick Actions */}
      <div className="d-flex flex-column gap-3 mt-4 align-items-center">
        <a
          href="https://react.dev"
          target="_blank"
          rel="noreferrer"
          className="btn btn-success btn-lg w-50"
        >
          🌐 Go to React Docs
        </a>

        <a
          href="/files/guide.pdf"
          target="_blank"
          className="btn btn-outline-primary btn-lg w-50"
        >
          📥 Download Guide (PDF)
        </a>

        <a
          href="/files/manual.docx"
          target="_blank"
          className="btn btn-outline-secondary btn-lg w-50"
        >
          📄 Open Manual (DOCX)
        </a>

        <a href="#section1" className="btn btn-warning btn-lg w-50">
          🔎 Jump to Section 1
        </a>

        <a href="#section2" className="btn btn-danger btn-lg w-50">
          🔎 Jump to Section 2
        </a>
      </div>

      {/* Sections */}
      <div className="mt-5 p-5 bg-light rounded shadow-sm" id="section1">
        <h3 className="text-primary">📌 Section 1</h3>
        <p className="lead">
          This is a specific point in the page. You can use this section for details, guides, or references.
        </p>
      </div>

      <div className="mt-5 p-5 bg-light rounded shadow-sm" id="section2">
        <h3 className="text-danger">📌 Section 2</h3>
        <p className="lead">
          Another section anchor for better navigation. Add your content or references here.
        </p>
      </div>
    </div>
  );
}

export default function App() {
  return (
    <BrowserRouter>
      {/* Navbar */}
      <nav className="navbar navbar-expand-lg navbar-dark bg-dark shadow-sm">
        <div className="container-fluid">
          <Link className="navbar-brand fw-bold" to="/">
            My React Lab
          </Link>
          <div className="collapse navbar-collapse">
            <ul className="navbar-nav me-auto">
              <li className="nav-item">
                <Link className="nav-link" to="/">
                  Home
                </Link>
              </li>
              <li className="nav-item">
                <Link className="nav-link" to="/about">
                  About
                </Link>
              </li>
              <li className="nav-item">
                <Link className="nav-link" to="/contact">
                  Contact
                </Link>
              </li>
              <li className="nav-item">
                <Link className="nav-link" to="/services">
                  Services
                </Link>
              </li>
            </ul>
          </div>
        </div>
      </nav>

      {/* Page Content */}
      <div className="container mt-4">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/contact" element={<Contact />} />
        </Routes>
      </div>
    </BrowserRouter>
  );
}
