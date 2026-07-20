const ContactHero = () => {
  return (
    <section className="bg-gradient-to-r from-teal-50 to-blue-50 py-20">
      <div className="max-w-7xl mx-auto px-6">

        <div className="grid lg:grid-cols-2 gap-10 items-center">

          {/* Left */}

          <div>

            <h1 className="text-5xl font-bold text-slate-800 leading-tight">
              Get in Touch
              <span className="text-teal-600"> With Us</span>
            </h1>

            <p className="mt-6 text-gray-600 leading-8">
              Whether you have questions about our medical services,
              appointments, or insurance, our team is ready to help.
            </p>

            <p className="mt-6 font-medium text-gray-700">
              🟢 Our support team is online 24/7
            </p>

          </div>

          {/* Right */}

          <div className="bg-white rounded-3xl shadow-lg p-8">

            <p className="text-teal-600 font-semibold">
              Emergency Support
            </p>

            <p className="text-gray-500 text-sm mt-2">
              Available 24/7
            </p>

            <h2 className="text-4xl font-bold text-teal-700 mt-5">
              +1 (800) MEDI-CARE
            </h2>

            <p className="text-gray-500 mt-4">
              Immediate response for emergency healthcare inquiries.
            </p>

          </div>

        </div>

      </div>
    </section>
  );
};

export default ContactHero;