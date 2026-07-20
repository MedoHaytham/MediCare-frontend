import React, { useState } from 'react';

import { Link } from 'react-router-dom';
import {
  FiSearch, FiArrowRight, FiHeart, FiShield,
  FiClock, FiMapPin, FiPhoneCall
} from 'react-icons/fi';
import {
  FaUserMd, FaPills, FaFlask, FaAmbulance,
  FaBookMedical, FaRobot, FaHeartbeat, FaStar, FaQuoteLeft
} from 'react-icons/fa';
import Button from '../../components/Button';
import Card from '../../components/Card';
import StarRating from '../../components/StarRating';
import ScrollReveal from '../../components/ScrollReveal';
import CounterAnimation from '../../components/CounterAnimation';
import { mockDoctors, services, testimonials, healthStats } from '../../data/mockData';

// ─── SERVICE ICONS MAP ──────────────────────
const serviceIcons = {
  doctor: FaUserMd,
  medicine: FaPills,
  lab: FaFlask,
  emergency: FaAmbulance,
  blog: FaBookMedical,
  ai: FaRobot,
};

const Home = () => {
  const [searchQuery, setSearchQuery] = useState('');
  const featuredDoctors = mockDoctors.slice(0, 4);

  return (
    <div className="page-transition">
      {/* ═══════════════════════════════════════════
           HERO SECTION
         ═══════════════════════════════════════════ */}
      <section className="relative min-h-[90vh] flex items-center bg-gradient-to-br from-primary-50 via-background to-white pt-20 overflow-hidden">
        {/* Background Decorations */}
        <div className="absolute top-20 right-0 w-[500px] h-[500px] bg-primary/5 rounded-full blur-3xl" />
        <div className="absolute bottom-0 left-0 w-[400px] h-[400px] bg-accent/5 rounded-full blur-3xl" />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            {/* Left Content */}
            <div className="animate-fade-in-up">
              <div className="inline-flex items-center gap-2 px-4 py-2 bg-primary/10 rounded-full text-primary text-sm font-medium mb-6">
                <FaHeartbeat className="animate-pulse-soft" />
                AI-Powered Healthcare Platform
              </div>

              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-text-primary leading-tight mb-6">
                Your Health,{' '}
                <span className="gradient-text">Smarter</span>{' '}
                <br className="hidden sm:block" />
                & Simpler
              </h1>

              <p className="text-lg text-gray-600 leading-relaxed max-w-lg mb-8">
                Book appointments with top doctors, order medicines, access lab tests, and get emergency help — all from one trusted platform.
              </p>

              {/* Search Bar */}
              <div className="flex items-center bg-white rounded-2xl shadow-lg border border-border-color p-2 max-w-lg mb-8">
                <FiSearch className="text-gray-400 ml-4 mr-2 text-lg flex-shrink-0" />
                <input
                  type="text"
                  placeholder="Search doctors, medicines, lab tests..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="flex-1 py-3 px-2 bg-transparent outline-none text-sm text-text-primary placeholder:text-gray-400"
                />
                <Button variant="primary" size="md" to="/doctors">
                  Search
                </Button>
              </div>

              {/* CTA Buttons */}
              <div className="flex flex-wrap gap-4">
                <Button
                  variant="primary"
                  size="lg"
                  to="/doctors"
                  icon={<FiArrowRight />}
                  iconPosition="right"
                >
                  Find a Doctor
                </Button>
                <Button variant="outline" size="lg" to="/emergency" icon={<FiPhoneCall />}>
                  Emergency
                </Button>
              </div>

              {/* Trust Indicators */}
              <div className="flex items-center gap-6 mt-10 flex-wrap">
                <div className="flex items-center gap-2 text-sm text-gray-500">
                  <FiShield className="text-primary" />
                  <span>Verified Doctors</span>
                </div>
                <div className="flex items-center gap-2 text-sm text-gray-500">
                  <FiClock className="text-primary" />
                  <span>24/7 Available</span>
                </div>
                <div className="flex items-center gap-2 text-sm text-gray-500">
                  <FiHeart className="text-primary" />
                  <span>Trusted by 15K+</span>
                </div>
              </div>
            </div>

            {/* Right Side — Hero Image / Illustration */}
            <div className="hidden lg:block relative animate-fade-in animation-delay-400">
              <div className="relative w-full h-[550px]">
                {/* Main Image Card */}
                <div className="absolute inset-4 bg-gradient-to-br from-primary/10 to-accent/10 rounded-3xl overflow-hidden">
                  <img
                    src="https://images.unsplash.com/photo-1631217868264-e5b90bb7e133?w=600&h=700&fit=crop"
                    alt="Healthcare Professional"
                    className="w-full h-full object-cover rounded-3xl"
                  />
                </div>

                {/* Floating Cards */}
                <div className="absolute -left-4 top-16 bg-white rounded-2xl shadow-xl p-4 animate-float">
                  <div className="flex items-center gap-3">
                    <div className="w-12 h-12 bg-green-100 rounded-full flex items-center justify-center">
                      <FaUserMd className="text-green-600" />
                    </div>
                    <div>
                      <p className="text-sm font-bold text-text-primary">200+</p>
                      <p className="text-xs text-gray-500">Expert Doctors</p>
                    </div>
                  </div>
                </div>

                <div className="absolute -right-4 bottom-28 bg-white rounded-2xl shadow-xl p-4 animate-float animation-delay-600">
                  <div className="flex items-center gap-3">
                    <div className="w-12 h-12 bg-accent/10 rounded-full flex items-center justify-center">
                      <FiHeart className="text-accent" />
                    </div>
                    <div>
                      <p className="text-sm font-bold text-text-primary">4.9/5</p>
                      <p className="text-xs text-gray-500">Patient Rating</p>
                    </div>
                  </div>
                </div>

                <div className="absolute left-8 bottom-8 bg-white rounded-2xl shadow-xl p-4 animate-float animation-delay-200">
                  <div className="flex items-center gap-3">
                    <div className="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center">
                      <FiClock className="text-blue-600" />
                    </div>
                    <div>
                      <p className="text-sm font-bold text-text-primary">Quick</p>
                      <p className="text-xs text-gray-500">Book in Minutes</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ═══════════════════════════════════════════
           SERVICES SECTION
         ═══════════════════════════════════════════ */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <ScrollReveal>
            <div className="text-center max-w-2xl mx-auto mb-14">
              <span className="text-primary font-semibold text-sm uppercase tracking-wider">Our Services</span>
              <h2 className="text-3xl sm:text-4xl font-bold text-text-primary mt-3 mb-4">
                Comprehensive Healthcare Solutions
              </h2>
              <p className="text-gray-500 leading-relaxed">
                Everything you need for your health journey, from consultations to emergency services — available at your fingertips.
              </p>
            </div>
          </ScrollReveal>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {services.map((service, index) => {
              const IconComp = serviceIcons[service.icon];
              return (
                <ScrollReveal key={service.id} delay={index * 100}>
                  <Card to={service.link} className="group h-full">
                    <div className="w-14 h-14 bg-primary/10 rounded-2xl flex items-center justify-center mb-5 group-hover:bg-primary group-hover:scale-110 transition-all duration-300">
                      <IconComp className="text-primary text-xl group-hover:text-white transition-colors duration-300" />
                    </div>
                    <h3 className="text-lg font-semibold text-text-primary mb-2 group-hover:text-primary transition-colors">
                      {service.title}
                    </h3>
                    <p className="text-gray-500 text-sm leading-relaxed">
                      {service.description}
                    </p>
                    <div className="mt-5 flex items-center text-primary text-sm font-medium opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                      Learn More <FiArrowRight className="ml-1" />
                    </div>
                  </Card>
                </ScrollReveal>
              );
            })}
          </div>
        </div>
      </section>

      {/* ═══════════════════════════════════════════
           FEATURED DOCTORS SECTION
         ═══════════════════════════════════════════ */}
      <section className="py-20 bg-background">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <ScrollReveal>
            <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between mb-14 gap-4">
              <div>
                <span className="text-primary font-semibold text-sm uppercase tracking-wider">Our Doctors</span>
                <h2 className="text-3xl sm:text-4xl font-bold text-text-primary mt-3">
                  Featured Specialists
                </h2>
              </div>
              <Button variant="outline" to="/doctors" icon={<FiArrowRight />} iconPosition="right">
                View All Doctors
              </Button>
            </div>
          </ScrollReveal>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {featuredDoctors.map((doctor, index) => (
              <ScrollReveal key={doctor._id} delay={index * 100}>
                <Card to={`/doctors/${doctor._id}`} className="group text-center" padding="p-0">
                  <div className="relative overflow-hidden rounded-t-xl">
                    <img
                      src={doctor.profileImage}
                      alt={doctor.name}
                      className="w-full h-56 object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                    <div className="absolute bottom-3 left-3 bg-white/90 backdrop-blur-sm px-3 py-1 rounded-full text-xs font-medium text-primary">
                      {doctor.specialization}
                    </div>
                  </div>
                  <div className="p-5">
                    <h3 className="font-semibold text-text-primary mb-1 group-hover:text-primary transition-colors">
                      {doctor.name}
                    </h3>
                    <p className="text-sm text-gray-500 mb-3">{doctor.experience} years experience</p>
                    <div className="flex items-center justify-center">
                      <StarRating rating={doctor.rating} size="xs" />
                    </div>
                  </div>
                </Card>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* ═══════════════════════════════════════════
           HEALTH STATISTICS SECTION
         ═══════════════════════════════════════════ */}
      <section className="py-20 bg-gradient-to-r from-primary to-primary-700 relative overflow-hidden">
        <div className="absolute inset-0">
          <div className="absolute top-0 left-1/4 w-64 h-64 bg-white/5 rounded-full" />
          <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-white/5 rounded-full" />
        </div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
            {healthStats.map((stat, index) => (
              <ScrollReveal key={stat.id} delay={index * 150} animation="scale-in">
                <div className="text-center">
                  <div className="text-4xl sm:text-5xl font-bold text-white mb-2">
                    <CounterAnimation end={stat.value} suffix={stat.suffix} />
                  </div>
                  <p className="text-white/70 text-sm sm:text-base">{stat.label}</p>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* ═══════════════════════════════════════════
           TESTIMONIALS SECTION
         ═══════════════════════════════════════════ */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <ScrollReveal>
            <div className="text-center max-w-2xl mx-auto mb-14">
              <span className="text-primary font-semibold text-sm uppercase tracking-wider">Testimonials</span>
              <h2 className="text-3xl sm:text-4xl font-bold text-text-primary mt-3 mb-4">
                What Our Patients Say
              </h2>
              <p className="text-gray-500 leading-relaxed">
                Real stories from real patients who trust MediCare for their healthcare needs.
              </p>
            </div>
          </ScrollReveal>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {testimonials.map((t, index) => (
              <ScrollReveal key={t.id} delay={index * 100}>
                <Card className="h-full flex flex-col">
                  <FaQuoteLeft className="text-primary/20 text-3xl mb-4" />
                  <p className="text-gray-600 text-sm leading-relaxed flex-grow mb-5">
                    "{t.comment}"
                  </p>
                  <div className="flex items-center gap-3 pt-4 border-t border-border-color">
                    <img
                      src={t.avatar}
                      alt={t.name}
                      className="w-10 h-10 rounded-full object-cover"
                    />
                    <div>
                      <p className="text-sm font-semibold text-text-primary">{t.name}</p>
                      <p className="text-xs text-gray-400">{t.role}</p>
                    </div>
                    <div className="ml-auto flex items-center gap-0.5">
                      <FaStar className="text-yellow-400 text-xs" />
                      <span className="text-xs text-gray-500">{t.rating}</span>
                    </div>
                  </div>
                </Card>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* ═══════════════════════════════════════════
           CTA SECTION
         ═══════════════════════════════════════════ */}
      <section className="py-20 bg-background">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <ScrollReveal>
            <div className="bg-gradient-to-r from-primary to-primary-600 rounded-3xl p-10 sm:p-16 text-center relative overflow-hidden">
              <div className="absolute -top-10 -right-10 w-40 h-40 bg-white/10 rounded-full" />
              <div className="absolute -bottom-10 -left-10 w-52 h-52 bg-white/10 rounded-full" />

              <div className="relative z-10">
                <h2 className="text-3xl sm:text-4xl font-bold text-white mb-4">
                  Ready to Take Control of Your Health?
                </h2>
                <p className="text-white/80 text-lg max-w-2xl mx-auto mb-8">
                  Join thousands of patients who trust MediCare for their healthcare needs. Book your first appointment today!
                </p>
                <div className="flex flex-wrap items-center justify-center gap-4">
                  <Button
                    variant="secondary"
                    size="lg"
                    to="/signup"
                    icon={<FiArrowRight />}
                    iconPosition="right"
                    className="!bg-white !text-primary hover:!bg-gray-100"
                  >
                    Get Started Free
                  </Button>
                  <Button
                    variant="outline"
                    size="lg"
                    to="/doctors"
                    className="!border-white !text-white hover:!bg-white/10"
                  >
                    Browse Doctors
                  </Button>
                </div>
              </div>
            </div>
          </ScrollReveal>
        </div>
      </section>
    </div>
  );
};

export default Home;
