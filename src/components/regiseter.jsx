import React, { useState } from "react";
import { useForm } from "react-hook-form";
import { useNavigate } from "react-router-dom";
import { User, Mail, Lock, Check, ArrowRight } from "lucide-react";
import "../styles/register.css";

export default function RegisterForm() {
  const [strength, setStrength] = useState(0);
  const [serverError, setServerError] = useState(""); // Track backend errors
  const {
    register,
    handleSubmit,
    watch,
    formState: { errors, isSubmitting },
  } = useForm();
  const navigate = useNavigate();

  const password = watch("password", "");

  const calculateStrength = (pwd) => {
    let score = 0;
    if (pwd.length > 6) score++;
    if (/[A-Z]/.test(pwd)) score++;
    if (/[0-9]/.test(pwd)) score++;
    if (/[^A-Za-z0-9]/.test(pwd)) score++;
    setStrength(score);
  };

  // --- UPDATED SUBMIT LOGIC ---
  const onSubmit = async (data) => {
    setServerError(""); // Reset error state
    try {
      const response = await fetch("http://localhost:5000/api/register", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          name: data.name,
          email: data.email,
          password: data.password,
        }),
      });

      const result = await response.json();

      if (!response.ok) {
        throw new Error(result.error || "Registration failed");
      }

      console.log("Success:", result);
      // Redirect to login after successful registration
      navigate("/login");
    } catch (err) {
      setServerError(err.message);
    }
  };

  return (
    <div className="reg-page">
      <div className="reg-split-container">
        {/* Left Side: Visual/Branding */}
        <div className="reg-info-side">
          <div className="info-content">
            <h1 className="brand-logo">Utility Bill Analyzer</h1>
            <h2>Start your journey with us.</h2>
            <p>
              Direct access to the world's most advanced OCR and data management
              tools.
            </p>
            <ul className="feature-list">
              <li>
                <Check size={16} /> Unlimited OCR Scans
              </li>
              <li>
                <Check size={16} /> Cloud Storage Integration
              </li>
              <li>
                <Check size={16} /> 24/7 Priority Support
              </li>
            </ul>
          </div>
        </div>

        {/* Right Side: Form */}
        <div className="reg-form-side">
          <div className="reg-form-card">
            <header>
              <h3>Create Account</h3>
              <p>
                Already a member? <a href="/login">Log in</a>
              </p>
            </header>

            {/* Display Server Errors if any */}
            {serverError && (
              <p
                className="error-message"
                style={{ color: "red", fontSize: "14px" }}
              >
                {serverError}
              </p>
            )}

            <form onSubmit={handleSubmit(onSubmit)}>
              <div className="reg-grid">
                <div className="input-box">
                  <User size={18} className="icon" />
                  <input
                    {...register("name", { required: "Name is required" })}
                    placeholder="Full Name"
                  />
                </div>
                {errors.name && (
                  <span className="field-error">{errors.name.message}</span>
                )}

                <div className="input-box">
                  <Mail size={18} className="icon" />
                  <input
                    {...register("email", {
                      required: "Email is required",
                      pattern: {
                        value: /^\S+@\S+$/i,
                        message: "Invalid email",
                      },
                    })}
                    placeholder="Email Address"
                  />
                </div>
                {errors.email && (
                  <span className="field-error">{errors.email.message}</span>
                )}

                <div className="input-box">
                  <Lock size={18} className="icon" />
                  <input
                    type="password"
                    {...register("password", {
                      required: "Password required",
                      minLength: { value: 6, message: "Min 6 characters" },
                      onChange: (e) => calculateStrength(e.target.value),
                    })}
                    placeholder="Password"
                  />
                  <div className={`strength-bar score-${strength}`}></div>
                </div>

                <div className="input-box">
                  <Lock size={18} className="icon" />
                  <input
                    type="password"
                    {...register("confirmPassword", {
                      validate: (v) =>
                        v === password || "Passwords do not match",
                    })}
                    placeholder="Confirm Password"
                  />
                </div>
                {errors.confirmPassword && (
                  <span className="field-error">
                    {errors.confirmPassword.message}
                  </span>
                )}
              </div>

              <button type="submit" className="reg-btn" disabled={isSubmitting}>
                {isSubmitting ? "Creating..." : "Create Account"}
                <ArrowRight size={18} />
              </button>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
}
