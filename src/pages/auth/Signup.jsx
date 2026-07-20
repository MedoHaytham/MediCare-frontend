import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { FiUser, FiMail, FiLock, FiPhone, FiArrowRight } from 'react-icons/fi';
import { FaHeartbeat, FaGoogle, FaFacebookF } from 'react-icons/fa';
import { toast } from 'react-toastify';
import FormInput from '../../components/FormInput';
import Button from '../../components/Button';
import { useAuth } from '../../context/AuthContext';
import { authAPI } from '../../services/api';

const Signup = () => {
  const navigate = useNavigate();
  const { login } = useAuth();
  const [loading, setLoading] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    password: '',
    confirmPassword: '',
  });
  const [errors, setErrors] = useState({});

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) setErrors((prev) => ({ ...prev, [name]: '' }));
  };

  const validate = () => {
    const errs = {};
    if (!formData.name.trim()) errs.name = 'Name is required';
    if (!formData.email) errs.email = 'Email is required';
    else if (!/\S+@\S+\.\S+/.test(formData.email)) errs.email = 'Invalid email format';
    if (!formData.phone) errs.phone = 'Phone number is required';
    if (!formData.password) errs.password = 'Password is required';
    else if (formData.password.length < 6) errs.password = 'Password must be at least 6 characters';
    if (formData.password !== formData.confirmPassword) errs.confirmPassword = 'Passwords do not match';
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
      const { confirmPassword, ...signupData } = formData;
      const res = await authAPI.signup(signupData);
      login(res.data.user, res.data.token);
      toast.success('Account created successfully!');
      navigate('/');
    } catch (err) {
      if (err.code === 'ERR_NETWORK' || err.response?.status === 404) {
        login({ name: formData.name, email: formData.email, role: 'patient' }, 'demo-token');
        toast.success('Account created (Demo Mode)');
        navigate('/');
      } else {
        toast.error(err.response?.data?.message || 'Signup failed');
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
          <div className="absolute -top-20 -right-20 w-80 h-80 bg-white/5 rounded-full" />
          <div className="absolute bottom-1/4 -left-16 w-72 h-72 bg-white/5 rounded-full" />
          <div className="absolute top-10 right-10 w-40 h-40 bg-white/5 rounded-full" />
        </div>

        <div className="relative z-10 flex flex-col justify-center px-16">
          <div className="flex items-center gap-3 mb-10">
            <div className="w-12 h-12 bg-white/20 rounded-xl flex items-center justify-center">
              <FaHeartbeat className="text-white text-2xl" />
            </div>
            <span className="text-3xl font-bold text-white">MediCare</span>
          </div>

          <h1 className="text-4xl font-bold text-white leading-tight mb-6">
            Join Thousands of<br />
            Healthy Lives
          </h1>
          <p className="text-white/80 text-lg leading-relaxed max-w-md">
            Create your account to access top doctors, order medicines, book lab tests, and manage your health journey effortlessly.
          </p>

          <div className="mt-12 grid grid-cols-2 gap-4">
            {[
              { num: '200+', label: 'Expert Doctors' },
              { num: '15K+', label: 'Happy Patients' },
              { num: '10K+', label: 'Medicines' },
              { num: '24/7', label: 'Support' },
            ].map((stat) => (
              <div key={stat.label} className="bg-white/10 rounded-xl p-4">
                <p className="text-white font-bold text-xl">{stat.num}</p>
                <p className="text-white/70 text-sm">{stat.label}</p>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Right Side — Signup Form */}
      <div className="w-full lg:w-1/2 flex items-center justify-center p-6 sm:p-12 bg-background overflow-y-auto">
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
            <h2 className="text-2xl font-bold text-text-primary mb-2">Create Account</h2>
            <p className="text-gray-500">Fill in the details to get started</p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-4">
            <FormInput
              label="Full Name"
              name="name"
              value={formData.name}
              onChange={handleChange}
              placeholder="Enter your full name"
              icon={<FiUser size={18} />}
              error={errors.name}
              required
            />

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
              label="Phone Number"
              type="tel"
              name="phone"
              value={formData.phone}
              onChange={handleChange}
              placeholder="Enter your phone number"
              icon={<FiPhone size={18} />}
              error={errors.phone}
              required
            />

            <FormInput
              label="Password"
              type="password"
              name="password"
              value={formData.password}
              onChange={handleChange}
              placeholder="Create a password"
              icon={<FiLock size={18} />}
              error={errors.password}
              required
            />

            <FormInput
              label="Confirm Password"
              type="password"
              name="confirmPassword"
              value={formData.confirmPassword}
              onChange={handleChange}
              placeholder="Confirm your password"
              icon={<FiLock size={18} />}
              error={errors.confirmPassword}
              required
            />

            <div className="flex items-start gap-2 pt-1">
              <input
                type="checkbox"
                required
                className="w-4 h-4 mt-0.5 rounded border-border-color text-primary focus:ring-primary"
              />
              <span className="text-sm text-gray-600">
                I agree to the{' '}
                <a href="#" className="text-primary font-medium">Terms of Service</a>{' '}
                and{' '}
                <a href="#" className="text-primary font-medium">Privacy Policy</a>
              </span>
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
              Create Account
            </Button>
          </form>

          {/* Divider */}
          <div className="flex items-center gap-4 my-6">
            <div className="flex-1 h-px bg-border-color" />
            <span className="text-sm text-gray-400">or sign up with</span>
            <div className="flex-1 h-px bg-border-color" />
          </div>

          {/* Social */}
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
            Already have an account?{' '}
            <Link to="/login" className="text-primary font-semibold hover:text-primary-600">
              Sign In
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
};

export default Signup;
