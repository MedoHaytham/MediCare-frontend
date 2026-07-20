import React, { useState } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import {
  FiArrowLeft, FiCalendar, FiClock, FiUser,
  FiPhone, FiFileText, FiCheck, FiAlertCircle
} from 'react-icons/fi';
import { toast } from 'react-toastify';
import Button from '../../components/Button';
import Card from '../../components/Card';
import FormInput from '../../components/FormInput';
import Modal from '../../components/Modal';
import StarRating from '../../components/StarRating';
import ScrollReveal from '../../components/ScrollReveal';
import { mockDoctors, timeSlots } from '../../data/mockData';
import { appointmentAPI } from '../../services/api';

const BookAppointment = () => {
  const { doctorId } = useParams();
  const navigate = useNavigate();
  const doctor = mockDoctors.find((d) => d._id === doctorId);

  const [step, setStep] = useState(1); // 1: date/time, 2: patient details, 3: confirm
  const [loading, setLoading] = useState(false);
  const [showSuccess, setShowSuccess] = useState(false);
  const [selectedDate, setSelectedDate] = useState('');
  const [selectedTime, setSelectedTime] = useState('');
  const [formData, setFormData] = useState({
    name: '',
    age: '',
    phone: '',
    reason: '',
  });
  const [errors, setErrors] = useState({});

  if (!doctor) {
    return (
      <div className="min-h-screen flex items-center justify-center pt-20">
        <div className="text-center">
          <h2 className="text-2xl font-bold text-text-primary mb-2">Doctor Not Found</h2>
          <Button to="/doctors" variant="primary">Back to Doctors</Button>
        </div>
      </div>
    );
  }

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) setErrors((prev) => ({ ...prev, [name]: '' }));
  };

  const validateStep1 = () => {
    if (!selectedDate) {
      toast.error('Please select a date');
      return false;
    }
    if (!selectedTime) {
      toast.error('Please select a time slot');
      return false;
    }
    return true;
  };

  const validateStep2 = () => {
    const errs = {};
    if (!formData.name.trim()) errs.name = 'Name is required';
    if (!formData.age || formData.age <= 0) errs.age = 'Valid age is required';
    if (!formData.phone) errs.phone = 'Phone number is required';
    if (!formData.reason.trim()) errs.reason = 'Please provide a reason';
    setErrors(errs);
    return Object.keys(errs).length === 0;
  };

  const handleNext = () => {
    if (step === 1 && validateStep1()) setStep(2);
    else if (step === 2 && validateStep2()) setStep(3);
  };

  const handleBack = () => {
    if (step > 1) setStep(step - 1);
  };

  const handleSubmit = async () => {
    setLoading(true);
    try {
      await appointmentAPI.book({
        doctorId: doctor._id,
        date: selectedDate,
        timeSlot: selectedTime,
        patientDetails: formData,
      });
      setShowSuccess(true);
    } catch (err) {
      // Demo mode fallback
      if (err.code === 'ERR_NETWORK' || err.response?.status === 404) {
        setShowSuccess(true);
      } else {
        toast.error('Failed to book appointment. Please try again.');
      }
    } finally {
      setLoading(false);
    }
  };

  // Generate next 14 days for date selection
  const dateOptions = Array.from({ length: 14 }, (_, i) => {
    const date = new Date();
    date.setDate(date.getDate() + i + 1);
    return {
      value: date.toISOString().split('T')[0],
      label: date.toLocaleDateString('en-US', { weekday: 'short', month: 'short', day: 'numeric' }),
      day: date.toLocaleDateString('en-US', { weekday: 'long' }),
    };
  });

  // Simulate some booked slots
  const bookedSlots = ['10:00 AM', '02:30 PM', '04:00 PM'];

  return (
    <div className="page-transition min-h-screen bg-background pt-24 pb-16">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Back */}
        <Link
          to={`/doctors/${doctor._id}`}
          className="inline-flex items-center gap-2 text-sm text-gray-500 hover:text-primary transition-colors mb-6"
        >
          <FiArrowLeft /> Back to Doctor Profile
        </Link>

        {/* Header */}
        <ScrollReveal>
          <div className="text-center mb-10">
            <h1 className="text-3xl font-bold text-text-primary mb-2">Book Appointment</h1>
            <p className="text-gray-500">Schedule your visit with {doctor.name}</p>
          </div>
        </ScrollReveal>

        {/* Progress Steps */}
        <div className="flex items-center justify-center gap-4 mb-10">
          {[
            { num: 1, label: 'Date & Time' },
            { num: 2, label: 'Patient Details' },
            { num: 3, label: 'Confirmation' },
          ].map((s, i) => (
            <React.Fragment key={s.num}>
              <div className="flex items-center gap-2">
                <div
                  className={`w-10 h-10 rounded-full flex items-center justify-center text-sm font-semibold transition-all ${
                    step >= s.num
                      ? 'bg-primary text-white'
                      : 'bg-gray-200 text-gray-500'
                  }`}
                >
                  {step > s.num ? <FiCheck /> : s.num}
                </div>
                <span
                  className={`text-sm hidden sm:block ${
                    step >= s.num ? 'text-primary font-medium' : 'text-gray-400'
                  }`}
                >
                  {s.label}
                </span>
              </div>
              {i < 2 && (
                <div
                  className={`w-12 sm:w-20 h-0.5 ${
                    step > s.num ? 'bg-primary' : 'bg-gray-200'
                  }`}
                />
              )}
            </React.Fragment>
          ))}
        </div>

        <div className="grid lg:grid-cols-3 gap-8">
          {/* Left — Doctor Mini Card */}
          <div className="lg:col-span-1">
            <Card hover={false} className="sticky top-28">
              <div className="flex items-center gap-4 mb-4">
                <img
                  src={doctor.profileImage}
                  alt={doctor.name}
                  className="w-16 h-16 rounded-xl object-cover"
                />
                <div>
                  <h3 className="font-semibold text-text-primary">{doctor.name}</h3>
                  <p className="text-sm text-gray-500">{doctor.specialization}</p>
                  <StarRating rating={doctor.rating} size="xs" />
                </div>
              </div>
              <div className="border-t border-border-color pt-4 space-y-2">
                <div className="flex items-center justify-between text-sm">
                  <span className="text-gray-500">Consultation Fee</span>
                  <span className="font-semibold text-text-primary">${doctor.consultationFee}</span>
                </div>
                <div className="flex items-center justify-between text-sm">
                  <span className="text-gray-500">Experience</span>
                  <span className="font-semibold text-text-primary">{doctor.experience} yrs</span>
                </div>
                {selectedDate && (
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-gray-500">Date</span>
                    <span className="font-semibold text-primary">{selectedDate}</span>
                  </div>
                )}
                {selectedTime && (
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-gray-500">Time</span>
                    <span className="font-semibold text-primary">{selectedTime}</span>
                  </div>
                )}
              </div>
            </Card>
          </div>

          {/* Right — Form Steps */}
          <div className="lg:col-span-2">
            {/* ── STEP 1: Date & Time ── */}
            {step === 1 && (
              <ScrollReveal>
                <Card hover={false}>
                  <h2 className="text-lg font-bold text-text-primary mb-6 flex items-center gap-2">
                    <FiCalendar className="text-primary" />
                    Select Date
                  </h2>

                  <div className="grid grid-cols-3 sm:grid-cols-4 md:grid-cols-5 gap-3 mb-8">
                    {dateOptions.map((d) => (
                      <button
                        key={d.value}
                        onClick={() => setSelectedDate(d.value)}
                        className={`p-3 rounded-xl border text-center text-sm transition-all ${
                          selectedDate === d.value
                            ? 'border-primary bg-primary/10 text-primary'
                            : 'border-border-color hover:border-primary/50 text-gray-600'
                        }`}
                      >
                        <p className="font-medium text-xs mb-0.5">{d.label.split(', ')[0]?.split(' ')[0]}</p>
                        <p className="font-bold text-base">{d.label.split(' ').pop()}</p>
                      </button>
                    ))}
                  </div>

                  <h2 className="text-lg font-bold text-text-primary mb-6 flex items-center gap-2">
                    <FiClock className="text-primary" />
                    Select Time Slot
                  </h2>

                  <div className="grid grid-cols-3 sm:grid-cols-4 gap-3">
                    {timeSlots.map((slot) => {
                      const isBooked = bookedSlots.includes(slot);
                      return (
                        <button
                          key={slot}
                          onClick={() => !isBooked && setSelectedTime(slot)}
                          disabled={isBooked}
                          className={`py-3 px-4 rounded-xl border text-sm font-medium transition-all ${
                            isBooked
                              ? 'border-gray-200 bg-gray-100 text-gray-400 cursor-not-allowed line-through'
                              : selectedTime === slot
                              ? 'border-primary bg-primary text-white shadow-sm shadow-primary/25'
                              : 'border-border-color hover:border-primary text-gray-600'
                          }`}
                        >
                          {slot}
                        </button>
                      );
                    })}
                  </div>

                  <div className="flex items-center gap-4 mt-4 text-xs text-gray-400">
                    <span className="flex items-center gap-1">
                      <span className="w-3 h-3 bg-primary rounded" /> Selected
                    </span>
                    <span className="flex items-center gap-1">
                      <span className="w-3 h-3 bg-gray-200 rounded" /> Booked
                    </span>
                    <span className="flex items-center gap-1">
                      <span className="w-3 h-3 border border-border-color rounded" /> Available
                    </span>
                  </div>

                  <div className="mt-8 flex justify-end">
                    <Button variant="primary" size="lg" onClick={handleNext}>
                      Continue
                    </Button>
                  </div>
                </Card>
              </ScrollReveal>
            )}

            {/* ── STEP 2: Patient Details ── */}
            {step === 2 && (
              <ScrollReveal>
                <Card hover={false}>
                  <h2 className="text-lg font-bold text-text-primary mb-6 flex items-center gap-2">
                    <FiUser className="text-primary" />
                    Patient Details
                  </h2>

                  <div className="space-y-5">
                    <FormInput
                      label="Full Name"
                      name="name"
                      value={formData.name}
                      onChange={handleChange}
                      placeholder="Enter patient's full name"
                      icon={<FiUser size={18} />}
                      error={errors.name}
                      required
                    />

                    <div className="grid sm:grid-cols-2 gap-5">
                      <FormInput
                        label="Age"
                        type="number"
                        name="age"
                        value={formData.age}
                        onChange={handleChange}
                        placeholder="Enter age"
                        error={errors.age}
                        required
                        min="1"
                        max="120"
                      />
                      <FormInput
                        label="Phone Number"
                        type="tel"
                        name="phone"
                        value={formData.phone}
                        onChange={handleChange}
                        placeholder="Enter phone number"
                        icon={<FiPhone size={18} />}
                        error={errors.phone}
                        required
                      />
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1.5">
                        Reason for Visit <span className="text-accent">*</span>
                      </label>
                      <textarea
                        name="reason"
                        value={formData.reason}
                        onChange={handleChange}
                        placeholder="Describe your symptoms or reason for the appointment..."
                        rows={4}
                        className={`w-full px-4 py-3 rounded-xl border text-sm text-text-primary placeholder:text-gray-400 input-focus resize-none ${
                          errors.reason ? 'border-emergency' : 'border-border-color'
                        }`}
                      />
                      {errors.reason && (
                        <p className="mt-1.5 text-xs text-emergency">{errors.reason}</p>
                      )}
                    </div>
                  </div>

                  <div className="mt-8 flex justify-between">
                    <Button variant="ghost" onClick={handleBack}>
                      Back
                    </Button>
                    <Button variant="primary" size="lg" onClick={handleNext}>
                      Review Booking
                    </Button>
                  </div>
                </Card>
              </ScrollReveal>
            )}

            {/* ── STEP 3: Confirmation ── */}
            {step === 3 && (
              <ScrollReveal>
                <Card hover={false}>
                  <h2 className="text-lg font-bold text-text-primary mb-6 flex items-center gap-2">
                    <FiFileText className="text-primary" />
                    Review Your Appointment
                  </h2>

                  <div className="bg-primary/5 rounded-xl p-6 mb-6">
                    <div className="grid sm:grid-cols-2 gap-y-4 gap-x-8">
                      <div>
                        <p className="text-xs text-gray-500 mb-1">Doctor</p>
                        <p className="text-sm font-semibold text-text-primary">{doctor.name}</p>
                      </div>
                      <div>
                        <p className="text-xs text-gray-500 mb-1">Specialization</p>
                        <p className="text-sm font-semibold text-text-primary">{doctor.specialization}</p>
                      </div>
                      <div>
                        <p className="text-xs text-gray-500 mb-1">Date</p>
                        <p className="text-sm font-semibold text-primary">
                          {new Date(selectedDate).toLocaleDateString('en-US', {
                            weekday: 'long',
                            year: 'numeric',
                            month: 'long',
                            day: 'numeric',
                          })}
                        </p>
                      </div>
                      <div>
                        <p className="text-xs text-gray-500 mb-1">Time</p>
                        <p className="text-sm font-semibold text-primary">{selectedTime}</p>
                      </div>
                      <div>
                        <p className="text-xs text-gray-500 mb-1">Consultation Fee</p>
                        <p className="text-sm font-semibold text-text-primary">${doctor.consultationFee}</p>
                      </div>
                    </div>
                  </div>

                  <div className="bg-gray-50 rounded-xl p-6 mb-6">
                    <h3 className="text-sm font-semibold text-text-primary mb-3">Patient Information</h3>
                    <div className="grid sm:grid-cols-2 gap-y-3 gap-x-8">
                      <div>
                        <p className="text-xs text-gray-500 mb-1">Name</p>
                        <p className="text-sm font-medium text-text-primary">{formData.name}</p>
                      </div>
                      <div>
                        <p className="text-xs text-gray-500 mb-1">Age</p>
                        <p className="text-sm font-medium text-text-primary">{formData.age} years</p>
                      </div>
                      <div>
                        <p className="text-xs text-gray-500 mb-1">Phone</p>
                        <p className="text-sm font-medium text-text-primary">{formData.phone}</p>
                      </div>
                      <div className="sm:col-span-2">
                        <p className="text-xs text-gray-500 mb-1">Reason for Visit</p>
                        <p className="text-sm font-medium text-text-primary">{formData.reason}</p>
                      </div>
                    </div>
                  </div>

                  <div className="bg-yellow-50 border border-yellow-200 rounded-xl p-4 flex items-start gap-3 mb-6">
                    <FiAlertCircle className="text-yellow-600 flex-shrink-0 mt-0.5" />
                    <p className="text-sm text-yellow-800">
                      Please arrive 10 minutes before your scheduled time. You can cancel or reschedule up to 4 hours before the appointment.
                    </p>
                  </div>

                  <div className="flex justify-between">
                    <Button variant="ghost" onClick={handleBack}>
                      Back
                    </Button>
                    <Button
                      variant="primary"
                      size="lg"
                      onClick={handleSubmit}
                      loading={loading}
                      icon={<FiCheck />}
                    >
                      Confirm Appointment
                    </Button>
                  </div>
                </Card>
              </ScrollReveal>
            )}
          </div>
        </div>
      </div>

      {/* ── SUCCESS MODAL ── */}
      <Modal isOpen={showSuccess} onClose={() => {}} size="md">
        <div className="text-center py-4">
          <div className="w-20 h-20 bg-green-50 rounded-full flex items-center justify-center mx-auto mb-6">
            <FiCheck className="text-green-500 text-4xl" />
          </div>
          <h2 className="text-2xl font-bold text-text-primary mb-2">Appointment Booked!</h2>
          <p className="text-gray-500 mb-2">
            Your appointment with <span className="font-semibold">{doctor.name}</span> has been confirmed.
          </p>
          <div className="bg-primary/5 rounded-xl p-4 my-6 inline-block">
            <p className="text-sm text-primary font-semibold">
              {new Date(selectedDate).toLocaleDateString('en-US', {
                weekday: 'long',
                month: 'long',
                day: 'numeric',
              })}{' '}
              at {selectedTime}
            </p>
          </div>
          <p className="text-xs text-gray-400 mb-6">
            A confirmation has been sent to your registered email and phone.
          </p>
          <div className="flex gap-3 justify-center">
            <Button variant="outline" to="/doctors">
              Browse Doctors
            </Button>
            <Button variant="primary" to="/">
              Go Home
            </Button>
          </div>
        </div>
      </Modal>
    </div>
  );
};

export default BookAppointment;
