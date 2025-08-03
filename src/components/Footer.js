// In React: Footer.js
import React from 'react';
import { Link } from 'react-router-dom';

const Footer = () => {
  return (
    <footer className="bg-dark text-white-50 pt-5 mt-5 wow fadeIn" data-wow-delay="0.1s">
      <div className="container py-5">
        <div className="row g-5">
          {/* Company Info */}
          <div className="col-lg-3 col-md-6">
            <h5 className="text-white mb-4">Company</h5>
            <ul className="list-unstyled">
              <li><Link className="btn btn-link text-white-50 p-0" to="/about">About Us</Link></li>
              <li><Link className="btn btn-link text-white-50 p-0" to="/contact">Contact Us</Link></li>
              <li><Link className="btn btn-link text-white-50 p-0" to="/services">Our Services</Link></li>
              <li><Link className="btn btn-link text-white-50 p-0" to="/privacy">Privacy Policy</Link></li>
              <li><Link className="btn btn-link text-white-50 p-0" to="/terms">Terms & Conditions</Link></li>
            </ul>
          </div>

          {/* Quick Links */}
          <div className="col-lg-3 col-md-6">
            <h5 className="text-white mb-4">Quick Links</h5>
            <ul className="list-unstyled">
              <li><Link className="btn btn-link text-white-50 p-0" to="/">Home</Link></li>
              <li><Link className="btn btn-link text-white-50 p-0" to="/faq">FAQs</Link></li>
              <li><Link className="btn btn-link text-white-50 p-0" to="/support">Help & Support</Link></li>
              <li><Link className="btn btn-link text-white-50 p-0" to="/careers">Careers</Link></li>
            </ul>
          </div>

          {/* Contact Info */}
          <div className="col-lg-3 col-md-6">
            <h5 className="text-white mb-4">Get in Touch</h5>
            <p className="mb-2"><i className="fa fa-map-marker-alt me-2"></i>123 Street, New York, USA</p>
            <p className="mb-2"><i className="fa fa-phone-alt me-2"></i>+012 345 67890</p>
            <p className="mb-2"><i className="fa fa-envelope me-2"></i>info@example.com</p>
            <div className="d-flex pt-2">
              <a className="btn btn-outline-light btn-social me-2" href="#"><i className="fab fa-twitter"></i></a>
              <a className="btn btn-outline-light btn-social me-2" href="#"><i className="fab fa-facebook-f"></i></a>
              <a className="btn btn-outline-light btn-social me-2" href="#"><i className="fab fa-youtube"></i></a>
              <a className="btn btn-outline-light btn-social me-2" href="#"><i className="fab fa-linkedin-in"></i></a>
            </div>
          </div>

          {/* Newsletter */}
          <div className="col-lg-3 col-md-6">
            <h5 className="text-white mb-4">Newsletter</h5>
            <p className="mb-3">Get updates and job alerts directly in your inbox.</p>
            <form className="position-relative" style={{ maxWidth: '400px' }}>
              <input
                type="email"
                className="form-control bg-transparent text-white border-light w-100 py-3 ps-4 pe-5"
                placeholder="Your Email"
                required
              />
              <button
                type="submit"
                className="btn btn-primary position-absolute top-0 end-0 mt-2 me-2"
              >
                Sign Up
              </button>
            </form>
          </div>
        </div>
      </div>

      {/* Copyright */}
      <div className="container border-top pt-4">
        <div className="row">
          <div className="col-md-6 text-center text-md-start mb-3 mb-md-0">
            &copy; <Link to="/" className="text-white border-bottom">JobEntry</Link>, All Rights Reserved.
          </div>
          <div className="col-md-6 text-center text-md-end">
            <div className="footer-menu">
              <Link className="text-white me-3" to="/">Home</Link>
              <Link className="text-white me-3" to="/cookies">Cookies</Link>
              <Link className="text-white me-3" to="/help">Help</Link>
              <Link className="text-white" to="/faq">FAQs</Link>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
