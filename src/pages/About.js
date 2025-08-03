import React from "react";
import Header from "../components/Header";
import Footer from "../components/Footer";

export default function About() {
  return (
    <>
      <Header />

      {/* About Title */}
      <div className="bg-light py-5 text-center">
        <h1 className="text-primary fw-bold mb-3">About Us</h1>
        <p className="lead text-muted">
          Empowering people to discover and land their dream jobs.
        </p>
      </div>

      {/* About Section */}
      <div className="container py-5">
        <div className="row align-items-center g-5">
          {/* Left Text */}
          <div className="col-lg-6">
            <h2 className="mb-4">Who We Are</h2>
            <p>
              <strong>JobEntry</strong> is a smart job portal dedicated to connecting employers with
              top talent and helping job seekers find opportunities that match their
              goals. Whether you're a fresher or a professional, JobEntry gives you access to verified jobs from trusted employers.
            </p>
            <p>
              Our mission is to simplify hiring with advanced technology and dedicated support, ensuring the best match between jobs and people.
            </p>
            <ul className="list-unstyled mt-3">
              <li>✅ Verified Employers & Jobs</li>
              <li>✅ Personalized Job Recommendations</li>
              <li>✅ User-friendly Dashboard</li>
              <li>✅ Resume Assistance & Support</li>
            </ul>
          </div>

          {/* Right Image Grid */}
          <div className="col-lg-6">
            <div className="row g-3">
              <div className="col-6">
                <img src="/img/about-1.jpg" className="img-fluid rounded shadow-sm" alt="About 1" />
              </div>
              <div className="col-6">
                <img src="/img/about-2.jpg" className="img-fluid rounded shadow-sm" alt="About 2" />
              </div>
              <div className="col-6">
                <img src="/img/about-3.jpg" className="img-fluid rounded shadow-sm" alt="About 3" />
              </div>
              <div className="col-6">
                <img src="/img/about-4.jpg" className="img-fluid rounded shadow-sm" alt="About 4" />
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Footer */}
      <Footer />
    </>
  );
}
