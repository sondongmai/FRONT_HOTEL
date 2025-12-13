import React, { useState } from "react";
import { Link } from "react-router-dom";
import { registerUser } from "../utils/ApiFunctions";

/* ================== STYLE ================== */

const formStyle = {
  maxWidth: "500px",
  margin: "0 auto",
  padding: "24px",
  borderRadius: "10px",
  backgroundColor: "#ffffff",
  boxShadow: "0 8px 24px rgba(0,0,0,0.1)",
};

const labelStyle = {
  fontWeight: "600",
  marginBottom: "6px",
  display: "block",
};

const inputGroupStyle = {
  marginBottom: "16px",
};

const primaryButtonStyle = {
  backgroundColor: "#A14C6E", // 🔥 MÀU Y HỆT HÌNH
  border: "none",
  color: "#fff",
  fontWeight: "600",
  padding: "10px 30px",
  borderRadius: "6px",
  transition: "all 0.25s ease",
};

const linkStyle = {
  color: "#A14C6E",
  fontWeight: "600",
  textDecoration: "none",
};

/* ================== COMPONENT ================== */

const Registration = () => {
  const [form, setForm] = useState({
    firstName: "",
    lastName: "",
    email: "",
    password: "",
  });

  const [message, setMessage] = useState({ type: "", text: "" });
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    setMessage({ type: "", text: "" });
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (form.password.length < 6) {
      setMessage({
        type: "danger",
        text: "⚠️ Password must be at least 6 characters.",
      });
      return;
    }

    setLoading(true);

    try {
      await registerUser(form);

      setMessage({
        type: "success",
        text: "🎉 Registration successful! Please login.",
      });

      setForm({
        firstName: "",
        lastName: "",
        email: "",
        password: "",
      });
    } catch (err) {
      if (err.response?.status === 409) {
        setMessage({
          type: "warning",
          text: (
            <>
              ⚠️ Email already exists.{" "}
              <Link to="/login" style={linkStyle}>
                Login here
              </Link>
            </>
          ),
        });
      } else {
        setMessage({
          type: "danger",
          text: "❌ Registration failed. Please try again.",
        });
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <section className="container mt-5 mb-5">
      <div style={formStyle}>
        {message.text && (
          <div className={`alert alert-${message.type} text-center`}>
            {message.text}
          </div>
        )}

        <h3 className="text-center fw-bold mb-4">Create Account</h3>

        <form onSubmit={handleSubmit}>
          <div style={inputGroupStyle}>
            <label style={labelStyle}>First Name</label>
            <input
              name="firstName"
              className="form-control"
              value={form.firstName}
              onChange={handleChange}
              required
            />
          </div>

          <div style={inputGroupStyle}>
            <label style={labelStyle}>Last Name</label>
            <input
              name="lastName"
              className="form-control"
              value={form.lastName}
              onChange={handleChange}
              required
            />
          </div>

          <div style={inputGroupStyle}>
            <label style={labelStyle}>Email</label>
            <input
              name="email"
              type="email"
              className="form-control"
              value={form.email}
              onChange={handleChange}
              required
            />
          </div>

          <div style={inputGroupStyle}>
            <label style={labelStyle}>Password</label>
            <input
              name="password"
              type="password"
              className="form-control"
              value={form.password}
              onChange={handleChange}
              required
            />
          </div>

          <div className="text-center mt-4">
            <button
              type="submit"
              style={primaryButtonStyle}
              disabled={loading}
              onMouseEnter={(e) => (e.target.style.backgroundColor = "#8E3F5F")}
              onMouseLeave={(e) => (e.target.style.backgroundColor = "#A14C6E")}
            >
              {loading ? "Registering..." : "Register"}
            </button>

            <div className="mt-3">
              Already have an account?{" "}
              <Link
                to="/login"
                style={linkStyle}
                onMouseEnter={(e) =>
                  (e.target.style.textDecoration = "underline")
                }
                onMouseLeave={(e) => (e.target.style.textDecoration = "none")}
              >
                Login here
              </Link>
            </div>
          </div>
        </form>
      </div>
    </section>
  );
};

export default Registration;
