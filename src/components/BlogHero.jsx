import { FaArrowRight } from "react-icons/fa";

const BlogHero = () => {
  return (
    <section className="bg-white border-b">

      <div className="max-w-7xl mx-auto px-6 py-14">

        <span className="inline-block bg-teal-100 text-teal-700 px-4 py-2 rounded-full text-sm font-semibold">
          Healthcare Insights
        </span>

        <h1 className="text-5xl lg:text-6xl font-extrabold text-slate-900 mt-6 leading-tight">
          Your Source for
          <span className="text-teal-600"> Clinical Excellence </span>
          & Daily Wellness.
        </h1>

        <p className="text-gray-600 mt-6 max-w-3xl text-lg leading-8">
          Expert medical perspectives, nutrition guidance,
          fitness tips, and wellness strategies curated by
          MediCare specialists.
        </p>

        <div className="mt-10 bg-white rounded-3xl overflow-hidden shadow-xl border">

          <div className="grid lg:grid-cols-2">

            <img
              src="https://images.unsplash.com/photo-1576091160550-2173dba999ef?w=1200"
              alt="Healthcare"
              className="w-full h-full object-cover"
            />

            <div className="p-10 flex flex-col justify-center">

              <span className="bg-rose-100 text-rose-600 w-fit px-4 py-2 rounded-full text-sm font-semibold">
                Featured Article
              </span>

              <h2 className="text-4xl font-bold mt-6 leading-tight">
                Advances in Cardiovascular Monitoring:
                What Patients Need to Know
              </h2>

              <p className="text-gray-600 mt-6 leading-8">
                Learn how AI-powered diagnostics and modern
                wearable devices are transforming heart care,
                improving early detection and saving lives.
              </p>

              <button className="mt-8 bg-teal-600 hover:bg-teal-700 text-white px-7 py-4 rounded-xl flex items-center gap-3 w-fit transition">
                Read Featured Article
                <FaArrowRight />
              </button>

            </div>

          </div>

        </div>

      </div>

    </section>
  );
};

export default BlogHero;