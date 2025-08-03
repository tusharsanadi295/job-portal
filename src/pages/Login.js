import React, { useState } from "react";
import { Link } from "react-router-dom";
import Header from "../components/Header"; 
import Footer from "../components/Footer"; 

export default function Login() {
  const [form, setForm] = useState({
    email: "",
    password: "",
  });

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    // Basic validation
    if (!form.email || !form.password) {
      alert("Please fill in all fields");
      return;
    }

    // Replace this with real login logic/API
    console.log("Logging in with:", form);

    // Optionally clear form
    setForm({ email: "", password: "" });
  };

  return (
    <>
      <Header />
      <div className="container py-5">
        <div className="row justify-content-center">
          <div className="col-md-6 shadow p-4 bg-white rounded">
            <h2 className="mb-4 text-center text-primary">Login</h2>
            <form onSubmit={handleSubmit}>
              {/* Email */}
              <div className="mb-3">
                <label className="form-label">Email address</label>
                <input
                  type="email"
                  name="email"
                  value={form.email}
                  onChange={handleChange}
                  className="form-control rounded-pill"
                  required
                />
              </div>

              {/* Password */}
              <div className="mb-4">
                <label className="form-label">Password</label>
                <input
                  type="password"
                  name="password"
                  value={form.password}
                  onChange={handleChange}
                  className="form-control rounded-pill"
                  required
                />
              </div>

              {/* Submit */}
              <div className="d-grid">
                <button type="submit" className="btn btn-primary rounded-pill">
                  Login
                </button>
              </div>

              {/* Register Link */}
              <p className="mt-3 text-center">
                Don't have an account?{" "}
                <Link to="/register" className="text-primary">
                  Register here
                </Link>
              </p>
            </form>
          </div>
        </div>
      </div>

      <Footer/>
    </>
  );
}
