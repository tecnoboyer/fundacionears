// app/platform/resume/page.tsx
'use client';

import { useEffect, useState } from 'react';

export default function ResumePage() {
  const [resume, setResume] = useState<any>(null);

  useEffect(() => {
    const fetchResume = async () => {
      const res = await fetch('/api/resume');
      const data = await res.json();
      setResume(data.resume);
    };
    fetchResume();
  }, []);

  if (!resume) return <p className="p-6">Loading your resume...</p>;

  const {
    Name,
    Surname,
    Location,
    PostalCode,
    Contact,
    summary,
    Experience = [],
    Education,
    Certifications = []
  } = resume.extracted_data || {};

  return (
    <div className="p-6 max-w-4xl mx-auto space-y-6">
      <div className="border-b pb-4">
        <h1 className="text-3xl font-bold text-gray-800">
          {Name} {Surname}
        </h1>
        <p className="text-gray-600">{Location} {PostalCode}</p>
        <div className="text-sm text-gray-600 mt-2">
          <p>Phone: {Contact?.Phone || 'N/A'}</p>
          <p>Email: {Contact?.Email || 'N/A'}</p>
          <p>LinkedIn: {Contact?.LinkedIn || 'N/A'}</p>
        </div>
      </div>

      {summary && (
        <div>
          <h2 className="text-xl font-semibold text-gray-800 mb-1">Summary</h2>
          <p className="text-gray-700 whitespace-pre-line">{summary}</p>
        </div>
      )}

      {Experience.length > 0 && (
        <div>
          <h2 className="text-xl font-semibold text-gray-800 mb-2">Experience</h2>
          <div className="space-y-4">
            {Experience.map((job: any, i: number) => (
              <div key={i} className="border-l-4 border-blue-500 pl-4">
                <h3 className="font-semibold text-lg">{job.Position} at {job.Company}</h3>
                <p className="text-sm text-gray-600">{job.Location} | {job.Dates}</p>
                <ul className="list-disc pl-5 text-gray-700 mt-1 space-y-1">
                  {(job.Responsibilities || []).map((resp: any, j: number) => (
                    <li key={j}>{[resp.activity, resp.accomplishment].filter(Boolean).join(' - ')}</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      )}

{Array.isArray(Education) && Education.length > 0 && (
  <div>
    <h2 className="text-xl font-semibold text-gray-800 mb-2">Education</h2>
    <div className="space-y-3">
      {Education.map((edu: any, i: number) => (
        <div key={i} className="text-gray-700">
          <p className="font-medium">{edu.Degree}</p>
          <p>{edu.University}</p>
          {edu.Canada_validator && (
            <p className="text-sm text-gray-600">
              Canada Validation: {edu.Canada_validator}
            </p>
          )}
        </div>
      ))}
    </div>
  </div>
)}


      {Certifications.length > 0 && (
        <div>
          <h2 className="text-xl font-semibold text-gray-800 mb-2">Certifications</h2>
          <ul className="list-disc pl-5 text-gray-700">
            {Certifications.map((cert: string, i: number) => (
              <li key={i}>{cert}</li>
            ))}
          </ul>
        </div>
      )}
    </div>
  );
}





// 'use client';

// import { useEffect, useState } from 'react';

// export default function ResumePage() {
//   const [resume, setResume] = useState<any>(null);
//   const [isSaving, setIsSaving] = useState(false);

//   useEffect(() => {
//     const fetchResume = async () => {
//       const res = await fetch('/api/resume');
//       const data = await res.json();
//       setResume(data.resume?.extracted_data || {});
//     };
//     fetchResume();
//   }, []);

//   const handleChange = (field: string, value: any) => {
//     setResume((prev: any) => ({ ...prev, [field]: value }));
//   };

//   const handleSave = async () => {
//     setIsSaving(true);
//     const res = await fetch('/api/resume', {
//       method: 'PUT',
//       headers: { 'Content-Type': 'application/json' },
//       body: JSON.stringify(resume)
//     });
//     setIsSaving(false);
//     if (!res.ok) alert('Failed to save');
//   };

//   if (!resume) return <p className="p-6">Loading your resume...</p>;

//   return (
//     <div className="p-6 max-w-4xl mx-auto space-y-6">
//       {/* Summary */}
//       <div>
//         <h2 className="text-xl font-semibold">Summary</h2>
//         <textarea
//           value={resume.summary || ''}
//           onChange={(e) => handleChange('summary', e.target.value)}
//           className="w-full border p-2 mt-1 rounded"
//           rows={5}
//         />
//       </div>

//       {/* Experience */}
//       <div>
//         <h2 className="text-xl font-semibold">Experience</h2>
//         {(resume.Experience || []).map((job: any, i: number) => (
//           <div key={i} className="border p-4 mb-3 rounded space-y-2">
//             <input
//               className="w-full border-b p-1"
//               placeholder="Position"
//               value={job.Position}
//               onChange={(e) => {
//                 const updated = [...resume.Experience];
//                 updated[i].Position = e.target.value;
//                 handleChange('Experience', updated);
//               }}
//             />
//             <input
//               className="w-full border-b p-1"
//               placeholder="Company"
//               value={job.Company}
//               onChange={(e) => {
//                 const updated = [...resume.Experience];
//                 updated[i].Company = e.target.value;
//                 handleChange('Experience', updated);
//               }}
//             />
//             <textarea
//               className="w-full border p-1 mt-1"
//               rows={2}
//               placeholder="Responsibilities"
//               value={job.Responsibilities?.map((r: any) => r.activity || '').join('\n')}
//               onChange={(e) => {
//                 const lines = e.target.value.split('\n').map((line) => ({ activity: line }));
//                 const updated = [...resume.Experience];
//                 updated[i].Responsibilities = lines;
//                 handleChange('Experience', updated);
//               }}
//             />
//           </div>
//         ))}
//       </div>

//       {/* Education */}
//       <div>
//         <h2 className="text-xl font-semibold">Education</h2>
//         {(resume.Education || []).map((edu: any, i: number) => (
//           <div key={i} className="border p-4 mb-3 rounded space-y-1">
//             <input
//               className="w-full border-b p-1"
//               placeholder="Degree"
//               value={edu.Degree}
//               onChange={(e) => {
//                 const updated = [...resume.Education];
//                 updated[i].Degree = e.target.value;
//                 handleChange('Education', updated);
//               }}
//             />
//             <input
//               className="w-full border-b p-1"
//               placeholder="University"
//               value={edu.University}
//               onChange={(e) => {
//                 const updated = [...resume.Education];
//                 updated[i].University = e.target.value;
//                 handleChange('Education', updated);
//               }}
//             />
//           </div>
//         ))}
//       </div>

//       {/* Certifications */}
//       <div>
//         <h2 className="text-xl font-semibold">Certifications</h2>
//         <textarea
//           className="w-full border p-2"
//           value={(resume.Certifications || []).join('\n')}
//           onChange={(e) => handleChange('Certifications', e.target.value.split('\n'))}
//           rows={4}
//         />
//       </div>

//       <button
//         onClick={handleSave}
//         className="bg-blue-600 text-white px-6 py-2 rounded hover:bg-blue-700 transition"
//         disabled={isSaving}
//       >
//         {isSaving ? 'Saving...' : 'Save Changes'}
//       </button>
//     </div>
//   );
// }


