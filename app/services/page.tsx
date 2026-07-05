import Link from 'next/link';

export default function ServicesPage() {
  const services = [
    {
      title: "AI Literacy",
      desc: "Understand the coming changes",
      icon: "🧠",
      path: "/services/ai-literacy"
    },
    {
      title: "Career Ark",
      desc: "Job transition pathways", 
      icon: "🛟",
      path: "/services/career-ark"
    },
    {
      title: "Industry Framework",
      desc: "IoT/AI integration systems",
      icon: "🏗️",
      path: "/services/industry-framework"
    },
    {
      title: "Efficiency Inside",
      desc: "More than never",
      icon: "👓",
      path: "/services/efficiency"
    }
  ];

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="bg-gradient-to-b from-ark-blue to-new-earth py-20 text-white">
          <div className="absolute top-4 right-6">
    <Link
      href="/"
      className="text-sm bg-white text-ark-blue px-4 py-2 rounded hover:bg-gray-100 transition"
    >
      ← Home
    </Link>
  </div>
        <div className="container mx-auto px-6 text-center">
          <h1 className="text-4xl md:text-6xl font-bold mb-6">
            <span className="text-olive-branch">Transformation</span> Services
          </h1>
          <p className="text-xl max-w-3xl mx-auto">
            Navigate the AI revolution with  specialized guidance
          </p>
        </div>
      </section>

      {/* Services Grid */}
      <section className="bg-white py-16">
        <div className="container mx-auto px-6">
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {services.map((service, index) => (
              <Link 
                key={index} 
                href={service.path}
                className="bg-gray-50 p-8 rounded-xl hover:shadow-lg transition-all duration-300 hover:-translate-y-1"
              >
                <span className="text-4xl mb-4 block">{service.icon}</span>
                <h3 className="text-xl font-semibold text-ark-blue mb-2">
                  {service.title}
                </h3>
                <p className="text-gray-600">{service.desc}</p>
                <div className="mt-4 text-olive-branch font-medium">
                  Learn more →
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}