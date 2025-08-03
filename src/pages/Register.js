// Register.js
import React, { useState } from "react";
import { Link } from "react-router-dom";
import Header from "../components/Header";
import Footer from "../components/Footer";

export default function Register() {
  const [form, setForm] = useState({
    name: "",
    email: "",
    password: "",
    confirmPassword: "",
  });

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (form.password !== form.confirmPassword) {
      alert("Passwords do not match");
      return;
    }
    console.log("Form submitted", form);
  };

  return (
    <>
    <Header/>
    <div className="container py-5">
      <div className="row justify-content-center">
        <div className="col-md-6 shadow p-4 bg-white rounded">
          <h2 className="mb-4 text-center text-primary">Register</h2>
          <form onSubmit={handleSubmit}>
            <div className="mb-3">
              <label className="form-label">Full Name</label>
              <input type="text" name="name" value={form.name} onChange={handleChange} required className="form-control rounded-pill" />
            </div>
            <div className="mb-3">
              <label className="form-label">Email address</label>
              <input type="email" name="email" value={form.email} onChange={handleChange} required className="form-control rounded-pill" />
            </div>
            <div className="mb-3">
              <label className="form-label">Password</label>
              <input type="password" name="password" value={form.password} onChange={handleChange} required className="form-control rounded-pill" />
            </div>
            <div className="mb-4">
              <label className="form-label">Confirm Password</label>
              <input type="password" name="confirmPassword" value={form.confirmPassword} onChange={handleChange} required className="form-control rounded-pill" />
            </div>
            <div className="d-grid">
              <button type="submit" className="btn btn-primary rounded-pill">Create Account</button>
            </div>
            <p className="mt-3 text-center">
              Already have an account? <Link to="/login" className="text-primary">Login here</Link>
            </p>
          </form>
        </div>
      </div>
    </div>

    <Footer/>
    </>
  );
}
