import React from 'react';
import { FaHeartbeat } from 'react-icons/fa';

const Loader = () => (
  <div className="min-h-screen flex items-center justify-center bg-background">
    <div className="text-center">
      <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4 animate-pulse-soft">
        <FaHeartbeat className="text-primary text-2xl" />
      </div>
      <p className="text-gray-500 text-sm">Loading...</p>
    </div>
  </div>
);

export default Loader;
