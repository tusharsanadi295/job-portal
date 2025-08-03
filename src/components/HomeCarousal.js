import React from 'react';
import { Carousel } from 'react-bootstrap';
import 'bootstrap/dist/css/bootstrap.min.css';

const HomeCarousel = () => {
  return (
    <div className="container-fluid p-0">
      <Carousel fade interval={5000}>
        {/* Slide 1 */}
        <Carousel.Item>
          <div className="position-relative" style={{ height: '90vh', overflow: 'hidden' }}>
            <img
              className="w-100 h-100 object-fit-cover"
              src="/img/carousel-1.jpg"
              alt="Slide 1"
            />
            <div
              className="position-absolute top-0 start-0 w-100 h-100 d-flex align-items-center"
              style={{ background: 'rgba(0, 0, 0, 0.6)' }}
            >
              <div className="container text-start px-4">
                <div className="col-lg-8">
                  <h1 className="display-4 text-white fw-bold mb-3 animate__animated animate__fadeInDown">
                    Find The Perfect Job That You Deserve
                  </h1>
                  <p className="fs-5 text-white mb-4">
                    Explore thousands of job listings from top companies. Your dream job is waiting.
                  </p>
                  <a href="#" className="btn btn-primary btn-lg me-3">Search Jobs</a>
                  <a href="#" className="btn btn-outline-light btn-lg">Find Talent</a>
                </div>
              </div>
            </div>
          </div>
        </Carousel.Item>

        {/* Slide 2 */}
        <Carousel.Item>
          <div className="position-relative" style={{ height: '90vh', overflow: 'hidden' }}>
            <img
              className="w-100 h-100 object-fit-cover"
              src="/img/carousel-2.jpg"
              alt="Slide 2"
            />
            <div
              className="position-absolute top-0 start-0 w-100 h-100 d-flex align-items-center"
              style={{ background: 'rgba(0, 0, 0, 0.6)' }}
            >
              <div className="container text-start px-4">
                <div className="col-lg-8">
                  <h1 className="display-4 text-white fw-bold mb-3 animate__animated animate__fadeInDown">
                    Find The Best Startup Job That Fits You
                  </h1>
                  <p className="fs-5 text-white mb-4">
                    Work with exciting startups that match your values and skills. Start today.
                  </p>
                  <a href="#" className="btn btn-primary btn-lg me-3">Explore Startups</a>
                  <a href="#" className="btn btn-outline-light btn-lg">Join as Recruiter</a>
                </div>
              </div>
            </div>
          </div>
        </Carousel.Item>
      </Carousel>
    </div>
  );
};

export default HomeCarousel;
