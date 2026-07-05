export default function Products() {

const products = [

{

title:"INFRALAB",

subtitle:"Inteligencia Forense para la Reconstrucción",

description:

"Diagnóstico, inspección técnica, certificación de daños, levantamientos y apoyo a la reconstrucción.",

icon:"🏗️"

}

];

return(

<section
id="productos"
className="py-28 bg-slate-50">

<div className="max-w-7xl mx-auto px-8">

<h2 className="text-4xl font-bold mb-14">

Productos

</h2>

<div className="grid md:grid-cols-3 gap-10">

{products.map((item)=>(

<div
key={item.title}
className="bg-white rounded-3xl p-10 shadow">

<div className="text-5xl">

{item.icon}

</div>

<h3 className="text-2xl font-bold mt-8">

{item.title}

</h3>

<p className="text-blue-700 mt-2">

{item.subtitle}

</p>

<p className="mt-6 text-slate-600">

{item.description}

</p>

</div>

))}

</div>

</div>

</section>

)

}