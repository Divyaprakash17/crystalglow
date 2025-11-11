const ContactSection = () => {
  const contactInfo = [
    {
      title: "Contact",
      details: "07383710887",
    },
    {
      title: "Email Us",
      details: "info@crystalglow.com",
    },
    {
      title: "Address",
      details: "Sarang Society, Near By Bank Of Maharashtra, Tulsibagwale Colony, Parvati-411009",
    },
  ];

  return (
    <section id="contact" className="py-24 bg-gradient-accent">
      <div className="container mx-auto px-4">
        <div className="mb-20 rounded-2xl overflow-hidden shadow-elevated">
          <iframe
            width="100%"
            height="400"
            style={{ border: 0 }}
            loading="lazy"
            allowFullScreen
            referrerPolicy="no-referrer-when-downgrade"
            src="https://www.google.com/maps?q=Sarang+Society+Parvati+Pune+411009&output=embed"
            title="Crystal Glow Location"
          ></iframe>
        </div>

        <div className="text-center mb-20 animate-fade-in">
          <h2 className="text-5xl md:text-6xl font-bold mb-6 text-gradient leading-tight">
            Contact Us
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto leading-relaxed">
            Get in touch with Crystal Glow for all your uPVC solutions and inquiries. We're here to help!
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8 mb-20">
          {contactInfo.map((item, index) => (
            <div
              key={index}
              className="bg-card p-8 rounded-2xl shadow-soft text-center hover:shadow-elevated transition-all duration-500 hover:-translate-y-2 group animate-scale-in border border-border/50"
              style={{ animationDelay: `${index * 100}ms` }}
            >
              <h3 className="text-lg font-bold mb-3 text-card-foreground">
                {item.title}
              </h3>
              <p className="text-muted-foreground">{item.details}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ContactSection;
