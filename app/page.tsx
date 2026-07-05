"use client";

import Navbar from "@/components/layout/Navbar";
import Hero from "@/components/landing/Hero";
import About from "@/components/landing/About";
import Products from "@/components/landing/Products";
import PublicInterest from "@/components/landing/PublicInterest";
import Footer from "@/components/layout/Footer";

export default function Home() {
  return (
    <main className="bg-slate-50">

      <Navbar />

      <Hero />

      <About />

      <Products />

      <PublicInterest />

      <Footer />

    </main>
  );
}