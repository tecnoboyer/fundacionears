'use client';

import { useState } from 'react';
import Link from 'next/link';

export default function CalculationExplanationPage() {
  const [editing, setEditing] = useState(false);
  const [formula, setFormula] = useState(
    'kg_per_car = (kg_sbe_pigm * 6000 / 91900000'
  );
    const [formula2, setFormula2] = useState(
    'sack_week = (Kg_per_car  * max_cap_day *7 ) '
  );
      const [formula3, setFormula3] = useState(
    'pigm_form_fact = elimining the first and secund factors and  ) '
  );
   const [formula4, setFormula4 ]= useState(
    'How it affect the week  = 43.7 *200/306.4 car/day' 
  );
  

  return (
    <div className="min-h-screen bg-gray-100 p-6">
      <h1 className="text-3xl font-bold text-ark-blue mb-6">📐 Calculation Logic</h1>
<p className="text-gray-700 mb-4">
  This section explains how adding a production contrains is handled.
  </p>

<p className="text-gray-700 mb-4">
   After fully understanding the maximum of 100 cars, the formula is affected only by multiplying by the fraction <sup>200</sup>&frasl;<sub>306.4</sub>. This fraction comes from reducing the theoretical 43.7 cars per week to a maximum of 200 cars per week (worst-case scenario).
</p>

      {/* <div className="bg-white p-4 rounded shadow">
        <h2 className="text-xl font-semibold text-olive-branch mb-2">Deducting KG (pigment) per Car </h2>
        {!editing ? (
          <div className="flex justify-between items-center">
            <code className="bg-gray-100 px-3 py-1 rounded text-sm text-gray-800">{formula}</code>
            <button
              onClick={() => setEditing(true)}
              className="ml-4 bg-ark-blue text-white px-3 py-1 rounded hover:bg-new-earth transition"
            >
              Edit Formula
            </button>
          </div>
        ) : (
          <div>
            <textarea
              className="w-full p-2 border rounded text-sm text-gray-800"
              rows={3}
              value={formula}
              onChange={(e) => setFormula(e.target.value)}
            />
            <div className="mt-2 flex justify-end">
              <button
                onClick={() => setEditing(false)}
                className="bg-ark-blue text-white px-4 py-1 rounded hover:bg-olive-branch transition"
              >
                Save
              </button>
            </div>
          </div>
        )}
      </div>

            <div className="bg-white p-4 rounded shadow">
        <h2 className="text-xl font-semibold text-olive-branch mb-2">Deducting sack per week</h2>

        {!editing ? (
          <div className="flex justify-between items-center">
            <code className="bg-gray-100 px-3 py-1 rounded text-sm text-gray-800">{formula2}</code>
            <button
              onClick={() => setEditing(true)}
              className="ml-4 bg-ark-blue text-white px-3 py-1 rounded hover:bg-new-earth transition"
            >
              Edit Formula
            </button>
          </div>
        ) : (
          <div>
            <textarea
              className="w-full p-2 border rounded text-sm text-gray-800"
              rows={3}
              value={formula2}
              onChange={(e) => setFormula(e.target.value)}
            />
            <div className="mt-2 flex justify-end">
              <button
                onClick={() => setEditing(false)}
                className="bg-ark-blue text-white px-4 py-1 rounded hover:bg-olive-branch transition"
              >
                Save
              </button>
            </div>
          </div>
        )}
      </div> */}


            <div className="bg-white p-4 rounded shadow">
        <h2 className="text-xl font-semibold text-olive-branch mb-2">Restricted to 100 car per week</h2>

          <div className="flex justify-between items-center">
            <code className="bg-gray-100 px-3 py-1 rounded text-sm text-gray-800">{formula4}</code>

          </div>
      </div>





      <div className="mt-10">
        <Link href="/dashboard" className="text-ark-blue hover:underline">
          ← Back to Dashboard
        </Link>
      </div>
    </div>
  );
}
