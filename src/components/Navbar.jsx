import React, { useState, useRef, useEffect } from "react";
import { Link, NavLink, useNavigate } from "react-router-dom";
import { FiShoppingCart, FiSearch, FiLogOut, FiUser, FiCalendar } from "react-icons/fi";
import { FaRegUserCircle } from "react-icons/fa";
import { useCart } from "../context/CartContext";
import { useAuth } from "../context/AuthContext";
import Button from "./Button";

const Navbar = () => {
  const { totalItems } = useCart();
  const { user, logout, isAuthenticated } = useAuth();
  const navigate = useNavigate();
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const dropdownRef = useRef(null);

  // Close dropdown on click outside
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setDropdownOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const handleLogout = () => {
    logout();
    setDropdownOpen(false);
    navigate("/");
  };

  const navLinkClass = ({ isActive }) =>
    `text-sm font-semibold transition-all duration-200 pb-1 border-b-2 ${
      isActive
        ? "text-teal-600 border-teal-600"
        : "text-gray-600 border-transparent hover:text-teal-600 hover:border-teal-300"
    }`;

  // Get user avatar initials
  const getInitials = (name) => {
    if (!name) return "?";
    return name
      .split(" ")
      .map((n) => n[0])
      .slice(0, 2)
      .join("")
      .toUpperCase();
  };

  return (
    <nav className="sticky top-0 z-50 bg-white border-b border-gray-200 shadow-sm">
      <div className="max-w-7xl mx-auto h-20 flex items-center justify-between px-6">
        {/* Logo */}
        <Link
          to="/"
          className="text-3xl font-bold text-teal-600 tracking-tight hover:opacity-90 transition-opacity"
        >
          MediCare
        </Link>

        {/* Links */}
        <div className="hidden lg:flex items-center gap-8">
          <NavLink to="/" className={navLinkClass}>
            Home
          </NavLink>

          <NavLink to="/doctors" className={navLinkClass}>
            Doctors
          </NavLink>

          <NavLink to="/medicines" className={navLinkClass}>
            Medicines
          </NavLink>

          <NavLink to="/lab-tests" className={navLinkClass}>
            Lab Tests
          </NavLink>

          <NavLink to="/emergency" className={navLinkClass}>
            Emergency
          </NavLink>
        </div>

        {/* Right Side */}
        <div className="flex items-center gap-6">
          {/* Search Bar */}
          <div className="hidden md:flex items-center bg-gray-100 rounded-full px-4 py-2 w-64 border border-transparent focus-within:border-teal-400 focus-within:bg-white transition-all">
            <FiSearch className="text-gray-500" />
            <input
              type="text"
              placeholder="Search pharmacy..."
              className="bg-transparent outline-none ml-2 w-full text-sm text-gray-700"
            />
          </div>

          {/* Cart Icon */}
          <Link to="/cart" className="relative group p-2 rounded-full hover:bg-gray-100 transition-colors">
            <FiShoppingCart
              size={22}
              className="text-gray-700 group-hover:text-teal-600 transition-colors"
            />
            {totalItems > 0 && (
              <span className="absolute -top-1 -right-1 bg-pink-500 text-white w-5 h-5 rounded-full flex items-center justify-center text-xs font-bold animate-pulse-soft">
                {totalItems}
              </span>
            )}
          </Link>

          {/* User Auth Section */}
          {isAuthenticated ? (
            <div className="relative" ref={dropdownRef}>
              <button
                onClick={() => setDropdownOpen(!dropdownOpen)}
                className="flex items-center gap-2 focus:outline-none"
              >
                <div className="w-10 h-10 rounded-full bg-teal-600 text-white flex items-center justify-center font-bold text-sm shadow-md hover:bg-teal-700 transition-colors">
                  {getInitials(user?.name)}
                </div>
              </button>

              {/* Dropdown Menu */}
              {dropdownOpen && (
                <div className="absolute right-0 mt-3 w-64 bg-white rounded-2xl shadow-xl border border-gray-100 py-3 z-50 animate-fade-in-down">
                  <div className="px-5 py-3 border-b border-gray-100 mb-2">
                    <p className="text-sm font-bold text-text-primary truncate">
                      {user?.name || "Demo User"}
                    </p>
                    <p className="text-xs text-gray-500 truncate">
                      {user?.email}
                    </p>
                  </div>

                  <Link
                    to="/profile"
                    onClick={() => setDropdownOpen(false)}
                    className="flex items-center gap-3 px-5 py-2.5 text-sm text-gray-600 hover:bg-gray-50 hover:text-teal-600 transition-colors"
                  >
                    <FiUser className="text-lg" />
                    My Profile
                  </Link>

                  <Link
                    to="/appointments"
                    onClick={() => setDropdownOpen(false)}
                    className="flex items-center gap-3 px-5 py-2.5 text-sm text-gray-600 hover:bg-gray-50 hover:text-teal-600 transition-colors"
                  >
                    <FiCalendar className="text-lg" />
                    My Appointments
                  </Link>

                  <button
                    onClick={handleLogout}
                    className="w-full flex items-center gap-3 px-5 py-2.5 text-sm text-rose-600 hover:bg-rose-50 transition-colors border-t border-gray-100 mt-2 pt-2.5 font-medium"
                  >
                    <FiLogOut className="text-lg" />
                    Sign Out
                  </button>
                </div>
              )}
            </div>
          ) : (
            <div className="flex items-center gap-3">
              <Link
                to="/login"
                className="text-sm font-semibold text-gray-600 hover:text-teal-600 transition-colors"
              >
                Sign In
              </Link>
              <Button
                variant="primary"
                size="sm"
                to="/signup"
                className="shadow-sm"
              >
                Sign Up
              </Button>
            </div>
          )}
        </div>
      </div>
    </nav>
  );
};

export default Navbar;