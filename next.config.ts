import type { NextConfig } from "next";

// const nextConfig: NextConfig = {
//     experimental: {
//     allowedDevOrigins: [
//       'https://www.tecnoboyer.com', // allow this origin during dev
//     ],
//   },
// };

const nextConfig = {
  allowedDevOrigins: ['http://your-origin.com'],
  experimental: {
    // other flags
  },
};




export default nextConfig;
