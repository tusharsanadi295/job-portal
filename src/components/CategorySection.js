import React from 'react';

const categories = [
  {
    icon: 'fa-mail-bulk',
    title: 'Marketing',
    vacancies: 123,
    delay: '0.1s',
  },
  {
    icon: 'fa-headset',
    title: 'Customer Service',
    vacancies: 123,
    delay: '0.3s',
  },
  {
    icon: 'fa-user-tie',
    title: 'Human Resource',
    vacancies: 123,
    delay: '0.5s',
  },
  {
    icon: 'fa-tasks',
    title: 'Project Management',
    vacancies: 123,
    delay: '0.7s',
  },
  {
    icon: 'fa-chart-line',
    title: 'Business Development',
    vacancies: 123,
    delay: '0.1s',
  },
  {
    icon: 'fa-hands-helping',
    title: 'Sales & Communication',
    vacancies: 123,
    delay: '0.3s',
  },
  {
    icon: 'fa-book-reader',
    title: 'Teaching & Education',
    vacancies: 123,
    delay: '0.5s',
  },
  {
    icon: 'fa-drafting-compass',
    title: 'Design & Creative',
    vacancies: 123,
    delay: '0.7s',
  },
];

const CategorySection = () => {
  return (
    <div className="container-xxl py-5">
      <div className="container">
        <h1 className="text-center mb-5 animate__animated animate__fadeInUp">
          Explore By Category
        </h1>
        <div className="row g-4">
          {categories.map((category, index) => (
            <div
              className="col-lg-3 col-sm-6 animate__animated animate__fadeInUp"
              style={{ animationDelay: category.delay }}
              key={index}
            >
              <a href="#" className="cat-item rounded p-4 d-block text-center shadow-sm bg-white h-100 text-decoration-none">
                <i className={`fa fa-3x ${category.icon} text-primary mb-3`}></i>
                <h6 className="mb-2">{category.title}</h6>
                <p className="mb-0 text-muted">{category.vacancies} Vacancies</p>
              </a>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default CategorySection;
