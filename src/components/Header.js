import { NavLink, Link } from "react-router-dom";
import React from "react";

export default function Header() {
  return (
    <nav className="navbar navbar-expand-lg bg-white navbar-light shadow sticky-top py-3 px-3">
      <div className="container-fluid">
        {/* Brand */}
        <Link
          to="/"
          className="navbar-brand d-flex align-items-center text-center py-0 px-lg-4"
        >
          <h1 className="m-0 text-primary" style={{ fontSize: "2rem" }}>
            JobEntry
          </h1>
        </Link>

        {/* Toggler */}
        <button
          className="navbar-toggler me-3"
          type="button"
          data-bs-toggle="collapse"
          data-bs-target="#navbarCollapse"
          aria-controls="navbarCollapse"
          aria-expanded="false"
          aria-label="Toggle navigation"
        >
          <span className="navbar-toggler-icon"></span>
        </button>

        {/* Navbar Links */}
        <div className="collapse navbar-collapse" id="navbarCollapse">
          <div className="navbar-nav ms-auto px-3 gap-lg-3 py-3 py-lg-0">
            <NavLink to="/" className="nav-item nav-link fw-semibold">
              Home
            </NavLink>
            <NavLink to="/about" className="nav-item nav-link fw-semibold">
              About
            </NavLink>

            {/* Jobs Dropdown */}
            <div className="nav-item dropdown">
              <a
                href="/#"
                onClick={(e) => e.preventDefault()}
                className="nav-link dropdown-toggle fw-semibold"
                role="button"
                data-bs-toggle="dropdown"
                aria-expanded="false"
              >
                Jobs
              </a>
              <ul className="dropdown-menu border-0 shadow-sm">
                <li>
                  <Link to="/jobs" className="dropdown-item">
                    Job List
                  </Link>
                </li>
                <li>
                  <Link to="/job/1" className="dropdown-item">
                    Job Detail
                  </Link>
                </li>
              </ul>
            </div>

            {/* Pages Dropdown */}
            <div className="nav-item dropdown">
              <a
                href="/#"
                onClick={(e) => e.preventDefault()}
                className="nav-link dropdown-toggle fw-semibold"
                role="button"
                data-bs-toggle="dropdown"
                aria-expanded="false"
              >
                Pages
              </a>
              <ul className="dropdown-menu border-0 shadow-sm">
                <li>
                  <Link to="/category" className="dropdown-item">
                    Job Category
                  </Link>
                </li>
                <li>
                  <Link to="/testimonial" className="dropdown-item">
                    Testimonial
                  </Link>
                </li>
                <li>
                  <Link to="/not-found" className="dropdown-item">
                    404 Page
                  </Link>
                </li>
              </ul>
            </div>

            <NavLink to="/contact" className="nav-item nav-link fw-semibold">
              Contact
            </NavLink>
          </div>

          {/* Auth Buttons for Desktop */}
          <div className="d-none d-lg-flex align-items-center gap-2 px-4">
            <Link to="/login" className="btn btn-outline-primary btn-lg">
              Login
            </Link>
            <Link to="/register" className="btn btn-primary btn-lg">
              Register
            </Link>
          </div>

          {/* Auth Buttons for Mobile */}
          <div className="d-lg-none d-flex flex-column gap-2 px-3 py-3">
            <Link to="/login" className="btn btn-outline-primary w-100">
              Login
            </Link>
            <Link to="/register" className="btn btn-primary w-100">
              Register
            </Link>
          </div>
        </div>
      </div>
    </nav>
  );
}
