"use client";

import Image from "next/image";

export default function Footer() {
  return (
    <footer
      id="contacto"
      className="bg-[#0B2545] text-white py-16 mt-20"
    >
      <div className="max-w-7xl mx-auto px-8 grid md:grid-cols-3 gap-12">

        <div>
          <div className="flex items-center gap-4">
            <Image
              src="/logo.png"
              alt="Desafío Venezuela"
              width={50}
              height={50}
            />

            <div>
              <h3 className="font-bold text-xl">
                Desafío Venezuela
              </h3>

              <p className="text-sm text-slate-300">
                Ingeniería para la reconstrucción
              </p>
            </div>
          </div>
        </div>

        <div>
          <h4 className="font-semibold mb-4">
            Navegación
          </h4>

          <ul className="space-y-2 text-slate-300">
            <li><a href="#nosotros">Nosotros</a></li>
            <li><a href="#productos">Productos</a></li>
            <li><a href="#interes">Interés Público</a></li>
          </ul>
        </div>

        <div>
          <h4 className="font-semibold mb-4">
            Contacto
          </h4>

          <p className="text-slate-300">
            contacto@desafiovenezuela.org
          </p>

          <p className="text-slate-300 mt-2">
            Caracas, Venezuela
          </p>
        </div>

      </div>

      <div className="border-t border-slate-700 mt-12 pt-6 text-center text-slate-400">
        © {new Date().getFullYear()} Desafío Venezuela
      </div>
    </footer>
  );
}