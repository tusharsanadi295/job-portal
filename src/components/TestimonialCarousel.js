import React from "react";
import Slider from "react-slick";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";

const testimonials = [
  {
    image: "/img/testimonial-1.jpg",
    name: "Client Name",
    profession: "Software Engineer",
    feedback:
      "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed vitae sapien ac risus tincidunt.",
  },
  {
    image: "/img/testimonial-2.jpg",
    name: "Client Name",
    profession: "UI Designer",
    feedback:
      "Aenean euismod bibendum laoreet. Proin gravida dolor sit amet lacus accumsan et viverra.",
  },
  {
    image: "/img/testimonial-3.jpg",
    name: "Client Name",
    profession: "Marketing Manager",
    feedback:
      "Vivamus luctus urna sed urna ultricies ac tempor dui sagittis. In condimentum facilisis porta.",
  },
  {
    image: "/img/testimonial-4.jpg",
    name: "Client Name",
    profession: "Freelancer",
    feedback:
      "Etiam sit amet orci eget eros faucibus tincidunt. Duis leo. Sed fringilla mauris sit amet nibh.",
  },
];

const TestimonialSlider = () => {
  const settings = {
    dots: true,
    infinite: true,
    autoplay: true,
    autoplaySpeed: 3000,
    speed: 800,
    slidesToShow: 2,
    slidesToScroll: 1,
    responsive: [
      {
        breakpoint: 768,
        settings: { slidesToShow: 1 },
      },
    ],
  };

  return (
    <div className="container-xxl py-5">
      <div className="container">
        <h1 className="text-center mb-5">Our Clients Say!!!</h1>
        <Slider {...settings}>
          {testimonials.map((item, index) => (
            <div key={index} className="px-3">
              <div className="bg-light rounded p-4 h-100 shadow">
                <i className="fa fa-quote-left fa-2x text-primary mb-3"></i>
                <p>{item.feedback}</p>
                <div className="d-flex align-items-center mt-3">
                  <img
                    src={item.image}
                    alt={item.name}
                    className="img-fluid rounded"
                    style={{ width: "50px", height: "50px" }}
                    loading="lazy"
                  />
                  <div className="ps-3">
                    <h5 className="mb-1">{item.name}</h5>
                    <small>{item.profession}</small>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </Slider>
      </div>
    </div>
  );
};

export default TestimonialSlider;
