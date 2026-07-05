"use client";

import Link from "next/link";
import {
  FaServer,
  FaCloud,
  FaCodeBranch,
  FaChartBar,
} from "react-icons/fa";
import { AiOutlineApi } from "react-icons/ai";

export default function IndustrialAIPlatform() {
  return (
    <div className="max-w-6xl mx-auto p-6 text-gray-800">
      <Link href="/services" className="text-ark-blue hover:underline font-medium">← Back to Overview</Link>

      <div className="text-center bg-gray-100 rounded-xl py-10 px-6 my-8">
        <h1 className="text-3xl font-bold text-ark-blue flex justify-center items-center gap-2">
          <FaChartBar className="text-new-earth" /> AI-Driven Industrial Process Optimization
        </h1>
        <p className="mt-2 text-gray-600">An End-to-End Platform for Data-Driven Manufacturing</p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-2 gap-8">
        {/* Section 1 */}
        <div className="bg-white p-6 rounded-lg shadow hover:shadow-lg transition">
          <div className="flex items-center gap-4 mb-4">
            <div className="bg-teal-500 text-white p-3 rounded-md">
              <FaServer size={24} />
            </div>
            <div>
              <h2 className="text-lg font-semibold text-ark-blue">1. DATA ACQUISITION (EDGE)</h2>
              <small className="text-gray-500">On-Premise Data Ingestion</small>
            </div>
          </div>
          <p><strong>Principle:</strong> Capture high-fidelity data directly from industrial assets at the source.</p>
          <ul className="list-disc list-inside mt-2 space-y-1 text-sm">
            <li><strong>PLCs & Robots:</strong> Stream operational data via industrial protocols.</li>
            <li><strong>Cameras & Sensors:</strong> Visual/environmental capture (GigE Vision, MQTT).</li>
            <li><strong>Edge Processing:</strong> Pre-process data locally for resilience.</li>
          </ul>
          <div className="bg-gray-50 p-3 mt-4 text-sm border-l-4 border-gray-300">
            <strong>🤖 Edge Stack:</strong> IoT Gateways, Edge AI Processors, PLCs, Robotic Arms.
          </div>
        </div>

        {/* Section 2 */}
        <div className="bg-white p-6 rounded-lg shadow hover:shadow-lg transition">
          <div className="flex items-center gap-4 mb-4">
            <div className="bg-blue-500 text-white p-3 rounded-md">
              <FaCloud size={24} />
            </div>
            <div>
              <h2 className="text-lg font-semibold text-ark-blue">2. MULTI-CLOUD PLATFORM</h2>
              <small className="text-gray-500">Centralized Data & AI Hub</small>
            </div>
          </div>
          <p><strong>Principle:</strong> Aggregate and process data at scale using robust cloud infrastructure.</p>
          <ul className="list-disc list-inside mt-2 space-y-1 text-sm">
            <li><strong>Ingestion & Storage:</strong> Kafka + Data Lake (S3, GCS).</li>
            <li><strong>Databases:</strong> Time-Series + Relational (PostgreSQL, InfluxDB).</li>
            <li><strong>Hybrid Cloud:</strong> AWS, Azure, Google Cloud.</li>
          </ul>
          <div className="bg-gray-50 p-3 mt-4 text-sm border-l-4 border-gray-300">
            <strong>☁️ Cloud Services:</strong> Kafka, Kinesis, S3, Blob Storage, InfluxDB, PostgreSQL.
          </div>
        </div>

        {/* Section 3 */}
        <div className="bg-white p-6 rounded-lg shadow hover:shadow-lg transition">
          <div className="flex items-center gap-4 mb-4">
            <div className="bg-purple-500 text-white p-3 rounded-md">
              <FaCodeBranch size={24} />
            </div>
            <div>
              <h2 className="text-lg font-semibold text-ark-blue">3. AI & ANALYTICS</h2>
              <small className="text-gray-500">Insight Generation Engine</small>
            </div>
          </div>
          <p><strong>Principle:</strong> Transform raw data into actionable intelligence and predictive models.</p>
          <ul className="list-disc list-inside mt-2 space-y-1 text-sm">
            <li><strong>ML Training:</strong> Predictive maintenance & quality control.</li>
            <li><strong>Optimization:</strong> AI recommends optimal parameters.</li>
            <li><strong>Digital Twin:</strong> Simulate outcomes before action.</li>
          </ul>
          <div className="bg-gray-50 p-3 mt-4 text-sm border-l-4 border-gray-300">
            <strong>🧠 Platforms:</strong> SageMaker, Azure ML, Vertex AI, Custom Python.
          </div>
        </div>

        {/* Section 4 */}
        <div className="bg-white p-6 rounded-lg shadow hover:shadow-lg transition">
          <div className="flex items-center gap-4 mb-4">
            <div className="bg-orange-500 text-white p-3 rounded-md">
              <AiOutlineApi size={24} />
            </div>
            <div>
              <h2 className="text-lg font-semibold text-ark-blue">4. IT SERVICES INTEGRATION</h2>
              <small className="text-gray-500">Insights to Operations</small>
            </div>
          </div>
          <p><strong>Principle:</strong> Embed AI-driven insights into existing enterprise workflows.</p>
          <ul className="list-disc list-inside mt-2 space-y-1 text-sm">
            <li><strong>ERP & MES:</strong> Update schedules & inventory via AI.</li>
            <li><strong>CMMS:</strong> Generate predictive maintenance tickets.</li>
            <li><strong>SCADA/HMI:</strong> Recommend operator adjustments in real-time.</li>
          </ul>
          <div className="bg-gray-50 p-3 mt-4 text-sm border-l-4 border-gray-300">
            <strong>⚙️ Tech:</strong> REST APIs, GraphQL, SDKs for SAP, Oracle.
          </div>
        </div>
      </div>

      <div className="mt-12 text-center bg-gradient-to-r from-ark-blue to-new-earth p-8 rounded-xl text-white">
        <h3 className="text-2xl font-bold">🏭 Build a Smarter Factory with Integrated AI</h3>
        <p className="mt-2 text-sm max-w-2xl mx-auto">
          This platform provides a complete feedback loop from industrial asset to cloud insight and back to operational control.
        </p>
      </div>
    </div>
  );
}
