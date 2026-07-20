import Navbar from "../components/Navbar";
import Footer from "../components/Footer";

import ContactHero from "../components/ContactHero";
import ContactInfo from "../components/ContactInfo";
import ContactForm from "../components/ContactForm";
import ContactMap from "../components/ContactMap";
import Newsletter from "../components/Newsletter";

const Contact = () => {
  return (
    <>


      <main className="bg-slate-50 min-h-screen">
        <ContactHero />

        <section className="max-w-7xl mx-auto px-6 py-16">
          <div className="grid lg:grid-cols-3 gap-8">
            <ContactInfo />

            <div className="lg:col-span-2">
              <ContactForm />
            </div>
          </div>

          <ContactMap />
        </section>

        <Newsletter />
      </main>


    </>
  );
};

export default Contact;