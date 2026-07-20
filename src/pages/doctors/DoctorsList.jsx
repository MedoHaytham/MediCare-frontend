import React, { useState, useMemo } from 'react';
import { FiSearch, FiFilter, FiX, FiChevronDown } from 'react-icons/fi';
import { FaUserMd } from 'react-icons/fa';
import Card from '../../components/Card';
import StarRating from '../../components/StarRating';
import ScrollReveal from '../../components/ScrollReveal';
import { mockDoctors, specializations } from '../../data/mockData';


const DoctorsList = () => {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedSpec, setSelectedSpec] = useState('All Specializations');
  const [showFilters, setShowFilters] = useState(false);
  const [sortBy, setSortBy] = useState('rating'); // rating | experience | name

  const filteredDoctors = useMemo(() => {
    let results = [...mockDoctors];

    // Filter by search
    if (searchQuery.trim()) {
      const q = searchQuery.toLowerCase();
      results = results.filter(
        (d) =>
          d.name.toLowerCase().includes(q) ||
          d.specialization.toLowerCase().includes(q) ||
          d.qualification.toLowerCase().includes(q)
      );
    }

    // Filter by specialization
    if (selectedSpec !== 'All Specializations') {
      results = results.filter((d) => d.specialization === selectedSpec);
    }

    // Sort
    if (sortBy === 'rating') results.sort((a, b) => b.rating - a.rating);
    else if (sortBy === 'experience') results.sort((a, b) => b.experience - a.experience);
    else if (sortBy === 'name') results.sort((a, b) => a.name.localeCompare(b.name));

    return results;
  }, [searchQuery, selectedSpec, sortBy]);

  return (
    <div className="page-transition min-h-screen bg-background pt-24 pb-16">
      {/* Page Header */}
      <div className="bg-gradient-to-r from-primary to-primary-600 py-14">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <ScrollReveal>
            <div className="text-center text-white">
              <div className="inline-flex items-center gap-2 bg-white/10 rounded-full px-4 py-2 mb-4">
                <FaUserMd />
                <span className="text-sm font-medium">Find Your Doctor</span>
              </div>
              <h1 className="text-3xl sm:text-4xl font-bold mb-3">Our Expert Doctors</h1>
              <p className="text-white/80 max-w-lg mx-auto">
                Browse our network of qualified specialists and book an appointment with the right doctor for you.
              </p>
            </div>
          </ScrollReveal>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 -mt-8">
        {/* Search & Filter Bar */}
        <div className="bg-white rounded-2xl shadow-lg border border-border-color p-4 sm:p-6 mb-8">
          <div className="flex flex-col sm:flex-row gap-4">
            {/* Search Input */}
            <div className="flex-1 relative">
              <FiSearch className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" />
              <input
                type="text"
                placeholder="Search by name, specialization..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-11 pr-4 py-3 rounded-xl border border-border-color text-sm input-focus"
              />
              {searchQuery && (
                <button
                  onClick={() => setSearchQuery('')}
                  className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600"
                >
                  <FiX size={16} />
                </button>
              )}
            </div>

            {/* Specialization Filter */}
            <div className="relative min-w-[220px]">
              <select
                value={selectedSpec}
                onChange={(e) => setSelectedSpec(e.target.value)}
                className="w-full appearance-none pl-4 pr-10 py-3 rounded-xl border border-border-color text-sm input-focus bg-white cursor-pointer"
              >
                {specializations.map((spec) => (
                  <option key={spec} value={spec}>
                    {spec}
                  </option>
                ))}
              </select>
              <FiChevronDown className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400 pointer-events-none" />
            </div>

            {/* Sort */}
            <div className="relative min-w-[180px]">
              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value)}
                className="w-full appearance-none pl-4 pr-10 py-3 rounded-xl border border-border-color text-sm input-focus bg-white cursor-pointer"
              >
                <option value="rating">Highest Rated</option>
                <option value="experience">Most Experienced</option>
                <option value="name">Name (A-Z)</option>
              </select>
              <FiChevronDown className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400 pointer-events-none" />
            </div>
          </div>

          {/* Active Filters */}
          {(searchQuery || selectedSpec !== 'All Specializations') && (
            <div className="flex items-center gap-2 mt-4 flex-wrap">
              <span className="text-xs text-gray-500">Filters:</span>
              {searchQuery && (
                <span className="inline-flex items-center gap-1 px-3 py-1 bg-primary/10 text-primary text-xs rounded-full">
                  "{searchQuery}"
                  <button onClick={() => setSearchQuery('')}>
                    <FiX size={12} />
                  </button>
                </span>
              )}
              {selectedSpec !== 'All Specializations' && (
                <span className="inline-flex items-center gap-1 px-3 py-1 bg-primary/10 text-primary text-xs rounded-full">
                  {selectedSpec}
                  <button onClick={() => setSelectedSpec('All Specializations')}>
                    <FiX size={12} />
                  </button>
                </span>
              )}
            </div>
          )}
        </div>

        {/* Results Count */}
        <div className="flex items-center justify-between mb-6">
          <p className="text-sm text-gray-500">
            Showing <span className="font-semibold text-text-primary">{filteredDoctors.length}</span> doctor
            {filteredDoctors.length !== 1 ? 's' : ''}
          </p>
        </div>

        {/* Doctors Grid */}
        {filteredDoctors.length > 0 ? (
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredDoctors.map((doctor, index) => (
              <ScrollReveal key={doctor._id} delay={index * 80}>
                <Card to={`/doctors/${doctor._id}`} className="group" padding="p-0">
                  <div className="flex sm:flex-col">
                    {/* Image — fixed ratio so every photo (whatever its natural size/background) fits identically */}
                    <div className="relative w-32 sm:w-full aspect-square sm:aspect-[4/5] flex-shrink-0 overflow-hidden rounded-l-xl sm:rounded-l-none sm:rounded-t-xl bg-gray-100">
                      <img
                        src={doctor.profileImage}
                        alt={doctor.name}
                        className="w-full h-full object-cover object-top group-hover:scale-105 transition-transform duration-500"
                        loading="lazy"
                      />
                      <div className="absolute top-3 right-3 bg-white/90 backdrop-blur-sm px-2 py-1 rounded-lg">
                        <div className="flex items-center gap-1">
                          <span className="text-yellow-500 text-xs">&#9733;</span>
                          <span className="text-xs font-semibold">{doctor.rating}</span>
                        </div>
                      </div>
                    </div>

                    {/* Info */}
                    <div className="p-4 sm:p-5 flex flex-col justify-center flex-grow">
                      <div className="inline-block bg-primary/10 text-primary text-xs font-medium px-3 py-1 rounded-full w-fit mb-2">
                        {doctor.specialization}
                      </div>
                      <h3 className="text-base font-semibold text-text-primary group-hover:text-primary transition-colors mb-1">
                        {doctor.name}
                      </h3>
                      <p className="text-xs text-gray-500 mb-2">{doctor.qualification}</p>
                      <div className="flex items-center justify-between mt-auto">
                        <span className="text-xs text-gray-500">{doctor.experience} yrs exp.</span>
                        <span className="text-xs text-gray-500">{doctor.reviews.length} reviews</span>
                      </div>
                      <div className="mt-3 pt-3 border-t border-border-color flex items-center justify-between">
                        <span className="text-sm font-semibold text-primary">${doctor.consultationFee}</span>
                        <span className="text-xs text-primary font-medium group-hover:underline">
                          View Profile &rarr;
                        </span>
                      </div>
                    </div>
                  </div>
                </Card>
              </ScrollReveal>
            ))}
          </div>
        ) : (
          <div className="text-center py-20">
            <div className="w-20 h-20 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-6">
              <FiSearch className="text-gray-400 text-2xl" />
            </div>
            <h3 className="text-xl font-semibold text-text-primary mb-2">No Doctors Found</h3>
            <p className="text-gray-500">Try adjusting your search or filter criteria.</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default DoctorsList;