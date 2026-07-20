const ContactMap = () => {
  return (
    <section className="mt-10">
      <div className="rounded-2xl overflow-hidden shadow-md">

        <iframe
          title="Google Map"
          src="https://www.google.com/maps?q=Rochester,NY&output=embed"
          width="100%"
          height="350"
          style={{ border: 0 }}
          loading="lazy"
          allowFullScreen
        />

      </div>
    </section>
  );
};

export default ContactMap;