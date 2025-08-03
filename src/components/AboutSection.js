import React from 'react';

const AboutSection = () => {
  return (
    <section className="container-xxl py-5">
      <div className="container">
        <div className="row g-5 align-items-center">
          {/* Image collage */}
          <div
            className="col-lg-6 animate__animated animate__fadeInLeft"
            style={{ animationDelay: '0.2s' }}
          >
            <div className="row g-3 rounded overflow-hidden">
              <div className="col-6">
                <img
                  src="/img/about-1.jpg"
                  alt="Office"
                  className="img-fluid rounded shadow-sm w-100"
                />
              </div>
              <div className="col-6">
                <img
                  src="/img/about-2.jpg"
                  alt="Teamwork"
                  className="img-fluid rounded shadow-sm"
                  style={{ width: '85%', marginTop: '20%' }}
                />
              </div>
              <div className="col-6 text-end">
                <img
                  src="/img/about-3.jpg"
                  alt="Workspace"
                  className="img-fluid rounded shadow-sm"
                  style={{ width: '85%' }}
                />
              </div>
              <div className="col-6">
                <img
                  src="/img/about-4.jpg"
                  alt="Success"
                  className="img-fluid rounded shadow-sm w-100"
                />
              </div>
            </div>
          </div>

          {/* Content Section */}
          <div
            className="col-lg-6 animate__animated animate__fadeInRight"
            style={{ animationDelay: '0.4s' }}
          >
            <h2 className="mb-4 text-dark fw-bold">
              We Help You Find the Right Job & the Right Talent
            </h2>
            <p className="text-muted mb-4">
              With a mission to connect opportunities and talent, JobEntry empowers both
              job seekers and companies. Our platform is designed to ensure transparency,
              ease of use, and real-time results.
            </p>
            <ul className="list-unstyled text-muted mb-4">
              <li className="mb-2">
                <i className="fa fa-check-circle text-primary me-2"></i> Personalized job matching
              </li>
              <li className="mb-2">
                <i className="fa fa-check-circle text-primary me-2"></i> 100% verified listings
              </li>
              <li className="mb-2">
                <i className="fa fa-check-circle text-primary me-2"></i> Employer ratings and reviews
              </li>
            </ul>
            <a href="#about" className="btn btn-primary px-4 py-2 rounded-pill">
              Learn More <i className="fa fa-arrow-right ms-2"></i>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AboutSection;
