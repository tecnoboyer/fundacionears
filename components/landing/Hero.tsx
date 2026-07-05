import Image from "next/image";

export default function Hero() {
  return (

<section className="pt-36 pb-24">

<div className="max-w-7xl mx-auto px-8 grid lg:grid-cols-2 gap-20 items-center">

<div>

<p className="uppercase tracking-[4px] text-blue-700 font-semibold">

DESAFÍO VENEZUELA

</p>

<h1 className="text-6xl font-bold mt-5 leading-tight text-slate-900">

Reconstruimos infraestructura.

<br/>

Recuperamos confianza.

</h1>

<p className="mt-8 text-xl text-slate-600 leading-9">

Desde 1999 desarrollamos proyectos de ingeniería civil,
rehabilitación de edificaciones, movimiento de tierras,
construcción e inspección técnica.

Hoy ponemos esa experiencia al servicio de la reconstrucción
de Venezuela.

</p>

<div className="flex gap-5 mt-10">

<button className="bg-[#0B2545] text-white px-8 py-4 rounded-lg">

Solicitar Inspección

</button>

<button className="border border-slate-300 px-8 py-4 rounded-lg">

Conocer el Proyecto

</button>

</div>

</div>

<div>

<Image

src="/hero-reconstruction.jpg"

alt="Reconstrucción"

width={700}

height={700}

className="rounded-3xl shadow-2xl"

/>

</div>

</div>

</section>

  );
}