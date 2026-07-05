"use client";

import Link from "next/link";
import Image from "next/image";

export default function Navbar() {
  return (
    <header className="fixed w-full bg-white/90 backdrop-blur-md border-b border-slate-200 z-50">

      <div className="max-w-7xl mx-auto px-8 h-20 flex items-center justify-between">

        <Link href="/" className="flex items-center gap-4">

          <Image
            src="/logo.png"
            alt="Desafío Venezuela"
            width={55}
            height={55}
          />

          <div>

            <h1 className="font-bold text-xl text-slate-900">
              Desafío Venezuela
            </h1>

            <p className="text-xs text-slate-500">
              Ingeniería para la reconstrucción
            </p>

          </div>

        </Link>

        <nav className="hidden lg:flex gap-10">

          <a href="#nosotros">Nosotros</a>

          <a href="#productos">Productos</a>

          <a href="#interes">Interés Público</a>

          <a href="#contacto">Contacto</a>

        </nav>

        <button className="bg-[#0B2545] text-white px-6 py-3 rounded-lg hover:bg-[#134074] transition">

          Solicitar evaluación

        </button>

      </div>

    </header>
  );
}