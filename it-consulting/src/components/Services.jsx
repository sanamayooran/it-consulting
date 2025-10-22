export default function Services() {
  const services = [
    {
      title: "Cloud Solutions",
      description: "Migrate and optimize your infrastructure with our cloud expertise",
      icon: "☁️"
    },
    {
      title: "Cybersecurity",
      description: "Protect your business with enterprise-grade security solutions",
      icon: "🔒"
    },
    {
      title: "Software Development",
      description: "Custom software solutions tailored to your business needs",
      icon: "💻"
    },
    {
      title: "IT Strategy",
      description: "Strategic planning to align technology with business goals",
      icon: "📊"
    }
  ];

  return (
    <section id="services" className="py-20 bg-gray-50">
      <div className="container mx-auto px-6">
        <h2 className="text-4xl font-bold text-center mb-12">Our Services</h2>
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {services.map((service, index) => (
            <div key={index} className="bg-white p-8 rounded-lg shadow-lg hover:shadow-xl transition">
              <div className="text-5xl mb-4">{service.icon}</div>
              <h3 className="text-xl font-bold mb-3">{service.title}</h3>
              <p className="text-gray-600">{service.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}