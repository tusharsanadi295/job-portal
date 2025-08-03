import React, { useState } from "react";
import Header from "../components/Header";
import Footer from "../components/Footer";

export default function Contact() {
  const [form, setForm] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  });

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log("Contact Form Submitted", form);
    alert("Thank you for contacting us!");
    setForm({ name: "", email: "", subject: "", message: "" });
  };

  return (
    <>
      <Header />

      {/* Page Heading */}
      <div className="bg-light py-5 text-center">
        <h1 className="text-primary fw-bold">Contact Us</h1>
        <p className="lead text-muted">We’d love to hear from you!</p>
      </div>

      {/* Contact Section */}
      <div className="container py-5">
        <div className="row g-5">
          {/* Contact Info */}
          <div className="col-lg-5">
            <h4 className="mb-4">Get In Touch</h4>
            <p>
              <i className="fa fa-map-marker-alt me-2 text-primary"></i>
              123 Street, Pune, India
            </p>
            <p>
              <i className="fa fa-phone-alt me-2 text-primary"></i>
              +91 98765 43210
            </p>
            <p>
              <i className="fa fa-envelope me-2 text-primary"></i>
              contact@jobentry.com
            </p>

            <h5 className="mt-4">Follow Us</h5>
            <div className="d-flex gap-3 mt-2">
              <a href="#" className="text-primary fs-4">
                <i className="fab fa-facebook-f"></i>
              </a>
              <a href="#" className="text-primary fs-4">
                <i className="fab fa-twitter"></i>
              </a>
              <a href="#" className="text-primary fs-4">
                <i className="fab fa-linkedin-in"></i>
              </a>
              <a href="#" className="text-primary fs-4">
                <i className="fab fa-instagram"></i>
              </a>
            </div>
          </div>

          {/* Contact Form */}
          <div className="col-lg-7">
            <h4 className="mb-4">Send Us a Message</h4>
            <form onSubmit={handleSubmit}>
              <div className="row g-3">
                <div className="col-md-6">
                  <input
                    type="text"
                    name="name"
                    className="form-control rounded-pill"
                    placeholder="Your Name"
                    value={form.name}
                    onChange={handleChange}
                    required
                  />
                </div>
                <div className="col-md-6">
                  <input
                    type="email"
                    name="email"
                    className="form-control rounded-pill"
                    placeholder="Your Email"
                    value={form.email}
                    onChange={handleChange}
                    required
                  />
                </div>
                <div className="col-12">
                  <input
                    type="text"
                    name="subject"
                    className="form-control rounded-pill"
                    placeholder="Subject"
                    value={form.subject}
                    onChange={handleChange}
                    required
                  />
                </div>
                <div className="col-12">
                  <textarea
                    name="message"
                    className="form-control rounded"
                    rows="5"
                    placeholder="Message"
                    value={form.message}
                    onChange={handleChange}
                    required
                  ></textarea>
                </div>
                <div className="col-12 text-end">
                  <button type="submit" className="btn btn-primary rounded-pill px-4">
                    Send Message
                  </button>
                </div>
              </div>
            </form>
          </div>
        </div>

        {/* Google Map */}
        <div className="mt-5">
          <h4 className="mb-4">Our Location</h4>
          <div className="rounded shadow overflow-hidden" style={{ height: "400px" }}>
            <iframe
              title="map"
                 src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3721.007829929389!2d72.7965344367872!3d21.152086683617952!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3be04dff37ee2f05%3A0x2ed617f17458fa81!2sC%20B%20Patel%20Computer%20College!5e0!3m2!1sen!2sin!4v1754205311774!5m2!1sen!2sin" 
                width="100%"
              height="100%"
              style={{ border: 0 }}
              allowFullScreen=""
              loading="lazy"
            ></iframe>
          </div>
        </div>
      </div>

      <Footer />
    </>
  );
}
