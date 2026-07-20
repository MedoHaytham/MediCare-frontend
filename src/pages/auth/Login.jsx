import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { FiMail, FiLock, FiArrowRight } from 'react-icons/fi';
import { FaHeartbeat, FaGoogle, FaFacebookF } from 'react-icons/fa';
import { toast } from 'react-toastify';
import FormInput from '../../components/FormInput';
import Button from '../../components/Button';
import { useAuth } from '../../context/AuthContext';
import { authAPI } from '../../services/api';


const Login = () => {
  const navigate = useNavigate();
  const { login } = useAuth();
  const [loading, setLoading] = useState(false);
  const [formData, setFormData] = useState({
    email: '',
    password: '',
  });
  const [errors, setErrors] = useState({});

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) setErrors((prev) => ({ ...prev, [name]: '' }));
  };

  const validate = () => {
    const errs = {};
    if (!formData.email) errs.email = 'Email is required';
    else if (!/\S+@\S+\.\S+/.test(formData.email)) errs.email = 'Invalid email format';
    if (!formData.password) errs.password = 'Password is required';
    else if (formData.password.length < 6) errs.password = 'Password must be at least 6 characters';
    return errs;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const errs = validate();
    if (Object.keys(errs).length > 0) {
      setErrors(errs);
      return;
    }

    setLoading(true);
    try {
      const res = await authAPI.login(formData);
      login(res.data.user, res.data.token);
      toast.success('Welcome back!');
      navigate('/');
    } catch (err) {
      // If backend not ready, allow demo login
      if (err.code === 'ERR_NETWORK' || err.response?.status === 404) {
        // Demo mode
        login({ name: 'Demo User', email: formData.email, role: 'patient' }, 'demo-token');
        toast.success('Logged in (Demo Mode)');
        navigate('/');
      } else {
        toast.error(err.response?.data?.message || 'Login failed');
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex">
      {/* Left Side — Branding */}
      <div className="hidden lg:flex lg:w-1/2 bg-gradient-to-br from-primary to-primary-700 relative overflow-hidden">
        <div className="absolute inset-0">
          <div className="absolute -top-20 -left-20 w-72 h-72 bg-white/5 rounded-full" />
          <div className="absolute top-1/3 -right-16 w-96 h-96 bg-white/5 rounded-full" />
          <div className="absolute bottom-10 left-10 w-52 h-52 bg-white/5 rounded-full" />
        </div>

        <div className="relative z-10 flex flex-col justify-center px-16">
          <div className="flex items-center gap-3 mb-10">
            <div className="w-12 h-12 bg-white/20 rounded-xl flex items-center justify-center">
              <FaHeartbeat className="text-white text-2xl" />
            </div>
            <span className="text-3xl font-bold text-white">MediCare</span>
          </div>

          <h1 className="text-4xl font-bold text-white leading-tight mb-6">
            Your Health,<br />
            Our Priority
          </h1>
          <p className="text-white/80 text-lg leading-relaxed max-w-md">
            Access world-class healthcare services from the comfort of your home. Book appointments, order medicines, and connect with expert doctors.
          </p>

          <div className="mt-12 flex items-center gap-4">
            <div className="flex -space-x-3">
              {[1, 2, 3, 4].map((i) => (
                <div key={i} className="w-10 h-10 bg-white/20 rounded-full border-2 border-white/30" />
              ))}
            </div>
            <p className="text-white/70 text-sm">
              <span className="text-white font-semibold">15,000+</span> happy patients
            </p>
          </div>
        </div>
      </div>

      {/* Right Side — Login Form */}
      <div className="w-full lg:w-1/2 flex items-center justify-center p-6 sm:p-12 bg-background">
        <div className="w-full max-w-md animate-fade-in">
          {/* Mobile Logo */}
          <div className="lg:hidden flex items-center justify-center gap-2 mb-8">
            <div className="w-10 h-10 bg-primary rounded-xl flex items-center justify-center">
              <FaHeartbeat className="text-white text-xl" />
            </div>
            <span className="text-2xl font-bold text-text-primary">
              Medi<span className="text-primary">Care</span>
            </span>
          </div>

          <div className="mb-8">
            <h2 className="text-2xl font-bold text-text-primary mb-2">Welcome Back</h2>
            <p className="text-gray-500">Sign in to your account to continue</p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-5">
            <FormInput
              label="Email Address"
              type="email"
              name="email"
              value={formData.email}
              onChange={handleChange}
              placeholder="Enter your email"
              icon={<FiMail size={18} />}
              error={errors.email}
              required
            />

            <FormInput
              label="Password"
              type="password"
              name="password"
              value={formData.password}
              onChange={handleChange}
              placeholder="Enter your password"
              icon={<FiLock size={18} />}
              error={errors.password}
              required
            />

            <div className="flex items-center justify-between">
              <label className="flex items-center gap-2 cursor-pointer">
                <input
                  type="checkbox"
                  className="w-4 h-4 rounded border-border-color text-primary focus:ring-primary"
                />
                <span className="text-sm text-gray-600">Remember me</span>
              </label>
              <Link to="/forgot-password" className="text-sm text-primary hover:text-primary-600 font-medium">
                Forgot Password?
              </Link>
            </div>

            <Button
              type="submit"
              variant="primary"
              size="lg"
              fullWidth
              loading={loading}
              icon={<FiArrowRight />}
              iconPosition="right"
            >
              Sign In
            </Button>
          </form>

          {/* Divider */}
          <div className="flex items-center gap-4 my-6">
            <div className="flex-1 h-px bg-border-color" />
            <span className="text-sm text-gray-400">or continue with</span>
            <div className="flex-1 h-px bg-border-color" />
          </div>

          {/* Social Login */}
          <div className="flex gap-3">
            <button className="flex-1 flex items-center justify-center gap-2 px-4 py-3 border border-border-color rounded-xl hover:bg-gray-50 transition-colors">
              <FaGoogle className="text-red-500" />
              <span className="text-sm font-medium text-gray-600">Google</span>
            </button>
            <button className="flex-1 flex items-center justify-center gap-2 px-4 py-3 border border-border-color rounded-xl hover:bg-gray-50 transition-colors">
              <FaFacebookF className="text-blue-600" />
              <span className="text-sm font-medium text-gray-600">Facebook</span>
            </button>
          </div>

          <p className="text-center mt-8 text-sm text-gray-500">
            Don't have an account?{' '}
            <Link to="/signup" className="text-primary font-semibold hover:text-primary-600">
              Create Account
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
};

export default Login;
