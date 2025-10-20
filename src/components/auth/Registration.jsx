import React, { useState } from "react";
import { registerUser } from "../utils/ApiFunctions";
import { Link } from "react-router-dom";

// Định nghĩa các style cơ bản để form trông đẹp hơn
const formStyle = {
  maxWidth: "500px",
  margin: "0 auto",
  padding: "20px",
  borderRadius: "10px",
  boxShadow: "0 4px 12px rgba(0, 0, 0, 0.1)",
  backgroundColor: "#fff",
};

const inputGroupStyle = {
  marginBottom: "20px",
};

const labelStyle = {
  fontWeight: "bold",
  marginBottom: "8px",
  display: "block",
};

const Registration = () => {
  const [registration, setRegistration] = useState({
    firstName: "",
    lastName: "",
    email: "",
    password: "",
  });

  const [message, setMessage] = useState({ type: "", text: "" });
  const [isLoading, setIsLoading] = useState(false);

  const handleInputChange = (e) => {
    setMessage({ type: "", text: "" }); // Xóa thông báo khi người dùng gõ
    setRegistration({ ...registration, [e.target.name]: e.target.value });
  };

  const handleRegistration = async (e) => {
    e.preventDefault();
    setMessage({ type: "", text: "" });

    // Client-side validation
    if (registration.password.length < 6) {
      setMessage({
        type: "danger",
        text: "⚠️ Password must be at least 6 characters long.",
      });
      return;
    }

    setIsLoading(true);

    try {
      await registerUser(registration);

      // Success
      setMessage({
        type: "success",
        text: "🎉 Registration successful! You can now log in.",
      });
      setRegistration({ firstName: "", lastName: "", email: "", password: "" });
    } catch (error) {
      if (error.response) {
        const status = error.response.status;

        // --- XỬ LÝ LỖI 409 CỰC KỲ THÂN THIỆN ---
        if (status === 409) {
          setMessage({
            type: "warning",
            text: (
              <>
                ⚠️ **Email Already Registered.** The email **
                {registration.email}** is already in use. Please check the email
                or{" "}
                <Link to="/login" className="alert-link">
                  Login here
                </Link>
                .
              </>
            ),
          });
        } else if (status >= 400 && status < 500) {
          // Xử lý các lỗi Client 4xx khác (ví dụ 400 Bad Request)
          const serverMessage =
            error.response.data || "Invalid registration details.";
          setMessage({
            type: "danger",
            text: `❌ ${serverMessage}`,
          });
        } else {
          // Xử lý Lỗi Server 5xx
          setMessage({
            type: "danger",
            text: "❌ A critical server error occurred. Please try again later.",
          });
        }
      } else {
        // Xử lý Lỗi Mạng (Không nhận được phản hồi)
        setMessage({
          type: "danger",
          text: "❌ Cannot connect to the server. Please check your network connection.",
        });
      }
    } finally {
      setIsLoading(false);
      // Xóa thông báo trừ khi đó là lỗi 409/Warning (để người dùng dễ dàng Login)
      if (message.type !== "warning") {
        setTimeout(() => setMessage({ type: "", text: "" }), 7000);
      }
    }
  };

  return (
    <section className="container mt-5 mb-5">
      <div style={formStyle}>
        {/* ALERT MESSAGE DISPLAY */}
        {message.text && (
          <div
            className={`alert alert-${message.type} alert-dismissible fade show text-center`}
            role="alert"
          >
            {message.text}
            <button
              type="button"
              className="btn-close"
              aria-label="Close"
              onClick={() => setMessage({ type: "", text: "" })}
            ></button>
          </div>
        )}

        <h2 className="mb-4 text-center fw-bold">Create Your Account</h2>

        <form onSubmit={handleRegistration}>
          {/* First Name */}
          <div style={inputGroupStyle}>
            <label htmlFor="firstName" style={labelStyle}>
              First Name
            </label>
            <input
              id="firstName"
              name="firstName"
              type="text"
              className="form-control"
              value={registration.firstName}
              onChange={handleInputChange}
              required
            />
          </div>

          {/* Last Name */}
          <div style={inputGroupStyle}>
            <label htmlFor="lastName" style={labelStyle}>
              Last Name
            </label>
            <input
              id="lastName"
              name="lastName"
              type="text"
              className="form-control"
              value={registration.lastName}
              onChange={handleInputChange}
              required
            />
          </div>

          {/* Email */}
          <div style={inputGroupStyle}>
            <label htmlFor="email" style={labelStyle}>
              Email
            </label>
            <input
              id="email"
              name="email"
              type="email"
              className="form-control"
              value={registration.email}
              onChange={handleInputChange}
              required
            />
          </div>

          {/* Password */}
          <div style={inputGroupStyle}>
            <label htmlFor="password" style={labelStyle}>
              Password
            </label>
            <input
              id="password"
              name="password"
              type="password"
              className="form-control"
              value={registration.password}
              onChange={handleInputChange}
              required
            />
          </div>

          {/* Submit */}
          <div className="text-center mt-4">
            <button
              type="submit"
              className="btn btn-primary px-4"
              disabled={isLoading}
            >
              {isLoading ? "⏳ Registering..." : "Register"}
            </button>

            <div className="mt-3">
              Already have an account?{" "}
              <Link to="/login" className="text-decoration-none fw-bold">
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
