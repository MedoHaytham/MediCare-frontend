import React from 'react';
import { useParams, Link } from 'react-router-dom';
import {
  FiArrowLeft, FiCalendar, FiClock, FiAward,
  FiBookOpen, FiMapPin, FiPhone, FiDollarSign
} from 'react-icons/fi';
import { FaStar, FaQuoteLeft, FaGraduationCap, FaBriefcase } from 'react-icons/fa';
import Button from '../../components/Button';
import Card from '../../components/Card';
import StarRating from '../../components/StarRating';
import ScrollReveal from '../../components/ScrollReveal';
import { mockDoctors } from '../../data/mockData';

const DoctorDetails = () => {
  const { id } = useParams();
  const doctor = mockDoctors.find((d) => d._id === id);

  if (!doctor) {
    return (
      <div className="min-h-screen flex items-center justify-center pt-20">
        <div className="text-center">
          <h2 className="text-2xl font-bold text-text-primary mb-2">Doctor Not Found</h2>
          <p className="text-gray-500 mb-6">The doctor you're looking for doesn't exist.</p>
          <Button to="/doctors" variant="primary">
            Back to Doctors
          </Button>
        </div>
      </div>
    );
  }

  const averageRating =
    doctor.reviews.reduce((sum, r) => sum + r.rating, 0) / doctor.reviews.length;

  return (
    <div className="page-transition min-h-screen bg-background pt-24 pb-16">
      {/* Back Link */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-6">
        <Link
          to="/doctors"
          className="inline-flex items-center gap-2 text-sm text-gray-500 hover:text-primary transition-colors"
        >
          <FiArrowLeft />
          Back to Doctors
        </Link>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-3 gap-8">
          {/* ── LEFT COLUMN (Doctor Profile Card) ── */}
          <div className="lg:col-span-1">
            <ScrollReveal animation="slide-in-left">
              <Card hover={false} className="sticky top-28" padding="p-0">
                {/* Image */}
                <div className="relative h-72 overflow-hidden rounded-t-xl">
                  <img
                    src={doctor.profileImage}
                    alt={doctor.name}
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent" />
                  <div className="absolute bottom-4 left-4 right-4 text-white">
                    <span className="bg-primary/90 text-xs font-medium px-3 py-1 rounded-full">
                      {doctor.specialization}
                    </span>
                  </div>
                </div>

                <div className="p-6">
                  <h1 className="text-xl font-bold text-text-primary mb-1">{doctor.name}</h1>
                  <p className="text-sm text-gray-500 mb-4">{doctor.qualification}</p>

                  <div className="flex items-center gap-2 mb-6">
                    <StarRating rating={doctor.rating} />
                    <span className="text-sm text-gray-500">({doctor.reviews.length} reviews)</span>
                  </div>

                  {/* Info Items */}
                  <div className="space-y-3 mb-6">
                    <div className="flex items-center gap-3 text-sm">
                      <div className="w-9 h-9 bg-primary/10 rounded-lg flex items-center justify-center flex-shrink-0">
                        <FaBriefcase className="text-primary text-xs" />
                      </div>
                      <div>
                        <p className="text-gray-500 text-xs">Experience</p>
                        <p className="font-medium text-text-primary">{doctor.experience} Years</p>
                      </div>
                    </div>
                    <div className="flex items-center gap-3 text-sm">
                      <div className="w-9 h-9 bg-primary/10 rounded-lg flex items-center justify-center flex-shrink-0">
                        <FiDollarSign className="text-primary text-xs" />
                      </div>
                      <div>
                        <p className="text-gray-500 text-xs">Consultation Fee</p>
                        <p className="font-medium text-text-primary">${doctor.consultationFee}</p>
                      </div>
                    </div>
                    <div className="flex items-center gap-3 text-sm">
                      <div className="w-9 h-9 bg-primary/10 rounded-lg flex items-center justify-center flex-shrink-0">
                        <FiCalendar className="text-primary text-xs" />
                      </div>
                      <div>
                        <p className="text-gray-500 text-xs">Available</p>
                        <p className="font-medium text-text-primary text-xs">{doctor.availableDays?.join(', ')}</p>
                      </div>
                    </div>
                  </div>

                  <Button
                    variant="primary"
                    size="lg"
                    fullWidth
                    to={`/book-appointment/${doctor._id}`}
                    icon={<FiCalendar />}
                  >
                    Book Appointment
                  </Button>
                </div>
              </Card>
            </ScrollReveal>
          </div>

          {/* ── RIGHT COLUMN (Details) ── */}
          <div className="lg:col-span-2 space-y-8">
            {/* About */}
            <ScrollReveal animation="slide-in-right">
              <Card hover={false}>
                <h2 className="text-lg font-bold text-text-primary mb-4 flex items-center gap-2">
                  <FiBookOpen className="text-primary" />
                  About Doctor
                </h2>
                <p className="text-gray-600 leading-relaxed">{doctor.bio}</p>
              </Card>
            </ScrollReveal>

            {/* Qualifications */}
            <ScrollReveal animation="slide-in-right" delay={100}>
              <Card hover={false}>
                <h2 className="text-lg font-bold text-text-primary mb-4 flex items-center gap-2">
                  <FaGraduationCap className="text-primary" />
                  Qualifications & Expertise
                </h2>
                <div className="grid sm:grid-cols-2 gap-4">
                  {doctor.qualification.split(', ').map((qual, i) => (
                    <div key={i} className="flex items-center gap-3 p-3 bg-primary/5 rounded-xl">
                      <FiAward className="text-primary flex-shrink-0" />
                      <span className="text-sm text-text-primary font-medium">{qual}</span>
                    </div>
                  ))}
                </div>
              </Card>
            </ScrollReveal>

            {/* Experience Highlights */}
            <ScrollReveal animation="slide-in-right" delay={200}>
              <Card hover={false}>
                <h2 className="text-lg font-bold text-text-primary mb-4 flex items-center gap-2">
                  <FaBriefcase className="text-primary" />
                  Experience
                </h2>
                <div className="flex flex-wrap gap-4">
                  <div className="flex-1 min-w-[140px] bg-primary/5 rounded-xl p-4 text-center">
                    <p className="text-2xl font-bold text-primary">{doctor.experience}+</p>
                    <p className="text-sm text-gray-500">Years Experience</p>
                  </div>
                  <div className="flex-1 min-w-[140px] bg-accent/5 rounded-xl p-4 text-center">
                    <p className="text-2xl font-bold text-accent">{doctor.reviews.length * 150}+</p>
                    <p className="text-sm text-gray-500">Patients Treated</p>
                  </div>
                  <div className="flex-1 min-w-[140px] bg-green-50 rounded-xl p-4 text-center">
                    <p className="text-2xl font-bold text-green-600">{doctor.rating}</p>
                    <p className="text-sm text-gray-500">Average Rating</p>
                  </div>
                </div>
              </Card>
            </ScrollReveal>

            {/* Reviews */}
            <ScrollReveal animation="slide-in-right" delay={300}>
              <Card hover={false}>
                <div className="flex items-center justify-between mb-6">
                  <h2 className="text-lg font-bold text-text-primary flex items-center gap-2">
                    <FaStar className="text-yellow-400" />
                    Patient Reviews ({doctor.reviews.length})
                  </h2>
                  <div className="flex items-center gap-1 bg-yellow-50 px-3 py-1 rounded-full">
                    <FaStar className="text-yellow-400 text-sm" />
                    <span className="text-sm font-semibold text-yellow-700">{averageRating.toFixed(1)}</span>
                  </div>
                </div>

                <div className="space-y-4">
                  {doctor.reviews.map((review, index) => (
                    <div
                      key={index}
                      className="p-4 bg-gray-50 rounded-xl border border-border-color"
                    >
                      <div className="flex items-start justify-between mb-2">
                        <div className="flex items-center gap-3">
                          <div className="w-10 h-10 bg-primary/10 rounded-full flex items-center justify-center">
                            <span className="text-primary text-sm font-semibold">
                              {review.userId[0]?.toUpperCase() || 'U'}
                            </span>
                          </div>
                          <div>
                            <p className="text-sm font-medium text-text-primary">Patient</p>
                            <p className="text-xs text-gray-400">
                              {new Date(review.createdAt).toLocaleDateString('en-US', {
                                year: 'numeric',
                                month: 'long',
                                day: 'numeric',
                              })}
                            </p>
                          </div>
                        </div>
                        <StarRating rating={review.rating} size="xs" showValue={false} />
                      </div>
                      <p className="text-sm text-gray-600 mt-2">{review.comment}</p>
                    </div>
                  ))}
                </div>
              </Card>
            </ScrollReveal>

            {/* CTA */}
            <ScrollReveal animation="fade-in-up" delay={400}>
              <div className="bg-gradient-to-r from-primary to-primary-600 rounded-2xl p-8 text-center text-white">
                <h3 className="text-xl font-bold mb-2">Ready to Book?</h3>
                <p className="text-white/80 mb-6">
                  Schedule an appointment with {doctor.name} today.
                </p>
                <Button
                  to={`/book-appointment/${doctor._id}`}
                  size="lg"
                  className="!bg-white !text-primary hover:!bg-gray-100"
                  icon={<FiCalendar />}
                >
                  Book Appointment Now
                </Button>
              </div>
            </ScrollReveal>
          </div>
        </div>
      </div>
    </div>
  );
};

export default DoctorDetails;
