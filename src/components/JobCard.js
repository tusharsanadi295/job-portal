// components/JobCard.jsx
import React from 'react';

const JobCard = ({ logo, title, location, type, salary, deadline }) => {
  return (
    <div className="job-item p-4 mb-4 border rounded shadow-sm job-hover">
      <div className="row g-4 align-items-center">
        <div className="col-md-8 d-flex align-items-center">
          <img src={logo} alt="logo" className="img-fluid border rounded me-4" style={{ width: 80, height: 80 }} />
          <div>
            <h5 className="mb-2">{title}</h5>
            <div className="text-muted small">
              <span className="me-3">
                <i className="fa fa-map-marker-alt text-primary me-2"></i>{location}
              </span>
              <span className="me-3">
                <i className="far fa-clock text-primary me-2"></i>{type}
              </span>
              <span>
                <i className="far fa-money-bill-alt text-primary me-2"></i>{salary}
              </span>
            </div>
          </div>
        </div>
        <div className="col-md-4 text-md-end">
          <div className="d-flex mb-2 justify-content-md-end">
            <button className="btn btn-light btn-square me-2">
              <i className="far fa-heart text-primary"></i>
            </button>
            <a href="#" className="btn btn-primary">Apply Now</a>
          </div>
          <small className="text-muted">
            <i className="far fa-calendar-alt text-primary me-2"></i>Deadline: {deadline}
          </small>
        </div>
      </div>
    </div>
  );
};

export default JobCard;
