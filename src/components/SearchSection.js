import React from 'react';

const SearchSection = () => {
  return (
   <div className="container-fluid bg-dark text-white py-4 mb-5 shadow-sm">
  <div className="container">
    <div className="row g-3 align-items-center">

      {/* Search Inputs */}
      <div className="col-lg-10">
        <div className="row g-3">
          {/* Job Title Input */}
          <div className="col-md-4">
            <input
              type="text"
              className="form-control form-control-lg rounded-pill border-0"
              placeholder="Job title or keyword"
              aria-label="Search by job title or keyword"
            />
          </div>

          {/* Category Select */}
          <div className="col-md-4">
            <select
              className="form-select form-select-lg rounded-pill border-0"
              aria-label="Select job category"
              defaultValue=""
            >
              <option value="" disabled>Choose Category</option>
              <option value="IT">IT & Software</option>
              <option value="Marketing">Marketing</option>
              <option value="Finance">Finance</option>
            </select>
          </div>

          {/* Location Select */}
          <div className="col-md-4">
            <select
              className="form-select form-select-lg rounded-pill border-0"
              aria-label="Select job location"
              defaultValue=""
            >
              <option value="" disabled>Choose Location</option>
              <option value="Pune">Pune</option>
              <option value="Mumbai">Mumbai</option>
              <option value="Bengaluru">Bengaluru</option>
            </select>
          </div>
        </div>
      </div>

      {/* Search Button */}
      <div className="col-lg-2">
        <button
          className="btn btn-primary btn-lg w-100 rounded-pill"
          aria-label="Search jobs"
        >
          Search
        </button>
      </div>

    </div>
  </div>
</div>

  );
};

export default SearchSection;
