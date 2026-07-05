import Link from 'next/link';
import { FaBrain, FaRobot, FaTools, FaLightbulb } from 'react-icons/fa';

export default function AILiteracyPage() {
  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="bg-gradient-to-b from-ark-blue to-new-earth py-24 text-white text-center relative">
        <div className="absolute top-6 left-6">
          <Link
            href="/services"
            className="bg-white text-ark-blue px-4 py-2 rounded font-semibold hover:bg-gray-100 transition"
          >
            ← Back to Overview
          </Link>
        </div>
        <div className="container mx-auto px-6">
          <h1 className="text-5xl md:text-7xl font-extrabold mb-6 leading-tight">
            <span className="text-olive-branch">AI Literacy</span> Program
          </h1>
          <p className="text-2xl max-w-2xl mx-auto">
            Equip yourself to lead in an AI-driven world
          </p>
        </div>
      </section>

      {/* Intro Section */}
      <section className="bg-white py-20">
        <div className="container mx-auto px-6 max-w-5xl text-center">
          <h2 className="text-4xl font-bold text-ark-blue mb-6">
            Understand the Changes Ahead
          </h2>
          <p className="text-lg text-gray-700 mb-12">
            This program is not just about learning what AI is — it's about gaining the confidence and skills to use it, build with it, and lead with it in your organization or personal life.
          </p>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-10">
            <div className="p-6 bg-gray-50 rounded-xl shadow hover:shadow-xl transition">
              <FaBrain className="text-4xl text-olive-branch mb-4 mx-auto" />
              <h3 className="text-xl font-semibold mb-2">AI Foundations</h3>
              <p className="text-gray-600">
                Learn key concepts like machine learning, neural networks, and how data powers AI systems.
              </p>
            </div>
            <div className="p-6 bg-gray-50 rounded-xl shadow hover:shadow-xl transition">
              <FaRobot className="text-4xl text-olive-branch mb-4 mx-auto" />
              <h3 className="text-xl font-semibold mb-2">Automation & Impact</h3>
              <p className="text-gray-600">
                Explore how AI will transform jobs, industries, and workflows — and how to adapt.
              </p>
            </div>
            <div className="p-6 bg-gray-50 rounded-xl shadow hover:shadow-xl transition">
              <FaTools className="text-4xl text-olive-branch mb-4 mx-auto" />
              <h3 className="text-xl font-semibold mb-2">Hands-On Tools</h3>
              <p className="text-gray-600">
                Get introduced to practical tools like ChatGPT, Midjourney, and open-source AI stacks.
              </p>
            </div>
            <div className="p-6 bg-gray-50 rounded-xl shadow hover:shadow-xl transition">
              <FaLightbulb className="text-4xl text-olive-branch mb-4 mx-auto" />
              <h3 className="text-xl font-semibold mb-2">Ethics & Innovation</h3>
              <p className="text-gray-600">
                Understand the societal implications and responsible design of intelligent systems.
              </p>
            </div>
          </div>
        </div>
      </section>
      {/* Mindset Kickoff Section */}
<section className="bg-gray-100 py-20">
  <div className="container mx-auto px-6 max-w-4xl text-center">
    <h2 className="text-4xl font-bold text-ark-blue mb-6">
      Your First Step: The Right Mindset
    </h2>
    <p className="text-lg text-gray-700 mb-10">
      Before diving into AI tools, remember: <span className="font-semibold text-olive-branch">you are already included</span>.  
      You don’t need to be a coder or a data scientist — you already have what it takes to use AI meaningfully.
    </p>

    <div className="relative rounded-xl overflow-hidden shadow-lg max-w-3xl mx-auto">
      {/* Replace the src with your actual video link (YouTube, Vimeo, or hosted mp4) */}
    <video className="w-full rounded-xl shadow-lg" controls>
      <source src="/videos/ParadigmChange.mp4" type="video/mp4" />
      Your browser does not support the video tag.
    </video>


    </div>

    <p className="text-gray-600 mt-6">
      This is the first mindset: <strong>You are included.</strong>  
      AI is for everyone — and with the right perspective, you’ll find it easier than you think to start using it.
    </p>
  </div>
</section>


      {/* Call to Action */}
      <section className="bg-olive-branch text-white py-20 text-center">
        <div className="container mx-auto px-6">
          <h2 className="text-4xl font-bold mb-6">Ready to Build Your AI Fluency?</h2>
          <p className="text-xl mb-8 max-w-2xl mx-auto">
            Whether you're a professional, educator, or student — understanding AI is your new literacy. Begin your journey now.
          </p>
        <Link
          href="/services/calendar"
          className="inline-block bg-white text-ark-blue px-6 py-3 rounded text-lg font-semibold shadow hover:shadow-md transition"
        >
          Start Learning →
        </Link>

        </div>
      </section>
    </div>
  );
}

