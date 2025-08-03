import React, { useState } from 'react';
import JobCard from './JobCard';

const jobsData = [
  {
    id: 1,
    type: 'featured',
    title: 'Software Engineer',
    location: 'New York, USA',
    logo: '/img/com-logo-1.jpg',
    jobType: 'Full Time',
    salary: '$123 - $456',
    deadline: '01 Jan, 2045',
  },
  {
    id: 2,
    type: 'full-time',
    title: 'Marketing Manager',
    location: 'Los Angeles, USA',
    logo: '/img/com-logo-2.jpg',
    jobType: 'Full Time',
    salary: '$200 - $600',
    deadline: '10 Feb, 2045',
  },
  {
    id: 3,
    type: 'part-time',
    title: 'Part Time Designer',
    location: 'Remote',
    logo: '/img/com-logo-3.jpg',
    jobType: 'Part Time',
    salary: '$80 - $120',
    deadline: '15 Mar, 2045',
  },
];

const JobTabs = () => {
  const [activeTab, setActiveTab] = useState('featured');

  const handleTabChange = (type) => {
    setActiveTab(type);
  };

  const filteredJobs = jobsData.filter((job) => {
    if (activeTab === 'featured') return true;
    return job.type === activeTab;
  });

  return (
    <div className="container-xxl py-5">
      <div className="container">
        <h1 className="text-center mb-5">Job Listing</h1>
        <div className="tab-class text-center">
          <ul className="nav nav-pills d-inline-flex justify-content-center border-bottom mb-5">
            <li className="nav-item">
              <button
                className={`d-flex align-items-center text-start mx-3 ms-0 pb-3 nav-link ${activeTab === 'featured' ? 'active' : ''}`}
                onClick={() => handleTabChange('featured')}
              >
                <h6 className="mt-n1 mb-0">Featured</h6>
              </button>
            </li>
            <li className="nav-item">
              <button
                className={`d-flex align-items-center text-start mx-3 pb-3 nav-link ${activeTab === 'full-time' ? 'active' : ''}`}
                onClick={() => handleTabChange('full-time')}
              >
                <h6 className="mt-n1 mb-0">Full Time</h6>
              </button>
            </li>
            <li className="nav-item">
              <button
                className={`d-flex align-items-center text-start mx-3 me-0 pb-3 nav-link ${activeTab === 'part-time' ? 'active' : ''}`}
                onClick={() => handleTabChange('part-time')}
              >
                <h6 className="mt-n1 mb-0">Part Time</h6>
              </button>
            </li>
          </ul>

          <div className="tab-content">
            <div className="tab-pane fade show active p-0">
              <div className="container">
                {filteredJobs.map((job) => (
                  <JobCard
                    key={job.id}
                    title={job.title}
                    logo={job.logo}
                    location={job.location}
                    salary={job.salary}
                    type={job.jobType}
                    deadline={job.deadline}
                  />
                ))}
              </div>
              <div className="text-center mt-4">
                <a href="#" className="btn btn-outline-primary py-2 px-4">Browse More Jobs</a>
              </div>
            </div>
          </div>

        </div>
      </div>
    </div>
  );
};

export default JobTabs;
