// app/services/efficiency-project/page.tsx
'use client'

import Link from "next/link";
import {
  FaIndustry, FaChartLine, FaListOl, FaEye,
  FaCogs, FaRocket
} from "react-icons/fa";
import {
  GiFactory, GiSandsOfTime, GiProcessor
} from "react-icons/gi";
import {
  MdOutlineInventory, MdMotionPhotosOn
} from "react-icons/md";
import { RiErrorWarningFill } from "react-icons/ri";
import { BsPersonFill } from "react-icons/bs";
import { motion } from "framer-motion";

export default function EfficiencyProject() {
  const fadeIn = {
    hidden: { opacity: 0 },
    visible: { opacity: 1, transition: { duration: 0.8 } }
  };

  const slideUp = {
    hidden: { y: 50, opacity: 0 },
    visible: { y: 0, opacity: 1, transition: { duration: 0.6 } }
  };

  return (
    <motion.div
      initial="hidden"
      animate="visible"
      variants={fadeIn}
      className="max-w-7xl mx-auto px-6 py-10 text-gray-800"
    >
      {/* Back Link */}
      <Link href="/services" className="inline-block mb-6 text-sm text-white bg-ark-blue px-4 py-2 rounded hover:bg-new-earth transition">
        ← Back to Services
      </Link>

      {/* Header */}
      <div className="text-center bg-white/90 p-6 rounded-xl shadow-md mb-12">
        <h1 className="text-3xl font-bold text-ark-blue flex justify-center items-center gap-2 mb-2">
          <FaIndustry className="text-olive-branch" /> Intelligent Efficiency Framework
        </h1>
        <p className="text-gray-600">AI-Powered Performance Optimization for Industry 5.0</p>
      </div>

      {/* Framework Grid */}
      <div className="grid md:grid-cols-2 gap-8 mb-16">
        {[
          {
            icon: <FaChartLine />,
            title: "1. UNDERSTAND FIRST",
            subtitle: "Data-Driven Process Understanding",
            description: "You can't enhance what you don't understand",
            points: [
              "Deploy data-driven analysis tools",
              "Remove human perception bias",
              "Create process visibility through metrics",
              "Identify real improvement opportunities"
            ],
            highlight: "🔧 Tools: Process mining, IoT sensors, data loggers"
          },
          {
            icon: <FaListOl />,
            title: "2. CREATE CLARITY",
            subtitle: "Strategic Improvement Planning",
            description: "Sort overwhelming to-do lists by identifying real goals",
            points: [
              "Rank improvements by impact and feasibility",
              "Implement one reliable improvement at a time",
              "Create data collection mechanisms",
              "Establish clear success metrics"
            ],
            highlight: "🎮 RICE Score: Reach × Impact × Confidence ÷ Effort"
          },
          {
            icon: <div className="relative">
              <FaEye className="absolute -top-2 left-0" />
              <FaCogs className="absolute top-3 left-3" />
            </div>,
            title: "3. VISUALIZE & STANDARDIZE",
            subtitle: "Digital Process Clarity",
            description: "Clear targets and consistent execution drive efficiency",
            points: [
              "Dashboards & visual management",
              "Automated workflows & SOPs",
              "Performance tracking & compliance"
            ],
            highlight: "🌐 Tools: Red Tag Web, SOP dashboards"
          },
          {
            icon: <FaRocket />,
            title: "4. HARVEST AND MORE",
            subtitle: "Continuous Improvement",
            description: "Leadership needs information, metrics, and next targets",
            points: [
              "Executive dashboards",
              "ROI tracking and reporting",
              "Target identification & resource planning"
            ],
            highlight: "🔍 Root Cause: 5W Analysis"
          }
        ].map((section, idx) => (
          <motion.div
            key={idx}
            className="bg-white p-6 rounded-xl shadow hover:shadow-lg transition"
            variants={slideUp}
            whileHover={{ scale: 1.02 }}
          >
            <div className="flex items-center gap-4 mb-4 text-ark-blue text-2xl">
              <div className="bg-olive-branch p-3 rounded-xl text-white">{section.icon}</div>
              <div>
                <h3 className="font-semibold">{section.title}</h3>
                <small className="text-sm text-gray-500">{section.subtitle}</small>
              </div>
            </div>
            <p className="mb-2 text-sm font-medium">{section.description}</p>
            <ul className="list-disc ml-5 text-sm text-gray-600 space-y-1 mb-4">
              {section.points.map((point, i) => <li key={i}>{point}</li>)}
            </ul>
            <div className="bg-olive-branch/10 border-l-4 border-olive-branch p-3 text-sm text-gray-700 font-medium rounded">
              {section.highlight}
            </div>
          </motion.div>
        ))}
      </div>

      {/* 8 Wastes */}
      <div className="mb-12">
        <h2 className="text-xl font-semibold mb-4 text-center text-ark-blue">🗑️ 8 Wastes Identification System</h2>
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {[
            ["Transportation", "Unnecessary movement of materials", <GiFactory />],
            ["Inventory", "Excess stock and materials", <MdOutlineInventory />],
            ["Motion", "Unnecessary human movement", <MdMotionPhotosOn />],
            ["Waiting", "Idle time and delays", <GiSandsOfTime />],
            ["Overproduction", "Making more than needed", <GiProcessor />],
            ["Over-processing", "Unnecessary process steps", <RiErrorWarningFill />],
            ["Defects", "Errors and rework", <RiErrorWarningFill />],
            ["Skills", "Underutilized talent and creativity", <BsPersonFill />],
          ].map(([label, detail, icon], i) => (
            <div key={i} className="bg-gradient-to-tr from-pink-200 to-pink-100 p-4 rounded-lg shadow flex items-start gap-3">
              <div className="text-2xl text-ark-blue">{icon}</div>
              <div>
                <p className="font-semibold text-sm">{label}</p>
                <p className="text-xs text-gray-600">{detail}</p>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* CTA */}
      <motion.div
        variants={slideUp}
        whileHover={{ scale: 1.02 }}
        className="bg-gradient-to-r from-indigo-600 to-purple-700 text-white text-center py-10 px-6 rounded-xl shadow"
      >
        <h3 className="text-xl font-bold mb-3">🚀 Ready to Embrace Intelligent Efficiency?</h3>
        <p className="text-sm max-w-2xl mx-auto">
          Analog processes won’t scale in the AI era. Let's design, automate, and scale intelligently.
        </p>
      </motion.div>
    </motion.div>
  );
}
