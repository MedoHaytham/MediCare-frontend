import { FiMail } from "react-icons/fi";

const Newsletter = () => {
  return (
    <section className="py-16 px-6">
      <div className="max-w-7xl mx-auto">

        <div className="bg-gradient-to-r from-teal-500 to-teal-600 rounded-3xl px-8 py-12 lg:px-16">

          <div className="flex flex-col lg:flex-row items-center justify-between gap-10">

            {/* Left */}

            <div className="max-w-xl">

              <h2 className="text-3xl md:text-4xl font-bold text-white">
                Stay Updated With Health Tips
              </h2>

              <p className="text-teal-100 mt-4 leading-7">
                Subscribe to receive expert health advice, wellness tips,
                and the latest medical news directly in your inbox.
              </p>

            </div>

            {/* Right */}

            <form className="w-full lg:w-auto">

              <div className="flex flex-col sm:flex-row gap-4">

                <div className="relative">

                  <FiMail
                    className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400"
                    size={20}
                  />

                  <input
                    type="email"
                    placeholder="Enter your email"
                    className="w-full sm:w-80 rounded-full py-4 pl-12 pr-5 bg-white outline-none focus:ring-4 focus:ring-teal-300"
                  />

                </div>

                <button
                  type="submit"
                  className="bg-white text-teal-600 font-semibold px-8 py-4 rounded-full hover:bg-gray-100 transition-all duration-300 hover:scale-105"
                >
                  Subscribe
                </button>

              </div>

            </form>

          </div>

        </div>

      </div>
    </section>
  );
};

export default Newsletter;