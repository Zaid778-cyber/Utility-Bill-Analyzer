import React, { useState } from 'react';
import { useForm } from 'react-hook-form';
import { useNavigate } from 'react-router-dom';
import { Eye, EyeOff, Github, Chrome } from 'lucide-react'; // Example icons
import '../styles/login.css';

const LoginForm = () => {
  const [showPassword, setShowPassword] = useState(false);
  const navigate = useNavigate("/");
  
  const { register, handleSubmit, formState: { errors, isSubmitting } } = useForm();
  let handlenavigate =()=>{
   navigate("/regester")
  }

  const onSubmit = async (data) => {
    // Simulate API Delay
    await new Promise(resolve => setTimeout(resolve, 2000));
    console.log("Auth Data:", data);
    navigate('/dashboard');
  };

  return (
    <div className="login-page">
      <div className="background-shapes">
        <div className="shape blob1"></div>
        <div className="shape blob2"></div>
      </div>

      <div className="login-card modern-glass">
        <header className="login-header">
          <h1 className="brand-logo"><span>Bill-helper</span></h1>
          <h2>Welcome back</h2>
          <p>Enter your credentials to access your account</p>
        </header>

        <div className="social-login">
          <button className="social-btn"><Chrome size={20} /> Google</button>
          <button className="social-btn"><Github size={20} /> Github</button>
        </div>

        <div className="divider"><span>or continue with email</span></div>

        <form onSubmit={handleSubmit(onSubmit)} className="modern-form">
          <div className="input-group">
            <input
              type="email"
              placeholder=" "
              className={errors.email ? 'error' : ''}
              {...register("email", { required: "Email is required" })}
            />
            <label>Email Address</label>
            {errors.email && <span className="msg">{errors.email.message}</span>}
          </div>

          <div className="input-group">
            <input
              type={showPassword ? "text" : "password"}
              placeholder=" "
              className={errors.password ? 'error' : ''}
              {...register("password", { required: "Password is required" })}
            />
            <label>Password</label>
            <button 
              type="button" 
              className="password-toggle"
              onClick={() => setShowPassword(!showPassword)}
            >
              {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
            </button>
            {errors.password && <span className="msg">{errors.password.message}</span>}
          </div>

          <div className="form-options">
            <label className="remember-me">
              <input type="checkbox" /> Keep me logged in
            </label>
            <a href="/forgot" className="forgot-link">Forgot?</a>
          </div>

          <button type="submit" className="submit-btn" disabled={isSubmitting}>
            {isSubmitting ? <div className="spinner"></div> : "Sign In"}
          </button>
        </form>

        <p className="footer-text"
        onClick={handlenavigate}
        ><button className="footer-text">  Don't have an account? <a >Create one</a></button>
         
        </p>
      </div>
    </div>
  );
};

export default LoginForm;