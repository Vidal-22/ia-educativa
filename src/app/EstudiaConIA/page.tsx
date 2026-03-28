"use client";

import Link from "next/link";

type Tema = {
  titulo: string;
  imagen: string;
  ruta: string;
};

const temas: Tema[] = [
  { titulo: "APRENDIZAJE Y ESTUDIO", imagen: "/img/Aprendizaje.jpeg", ruta: "/aprendizaje" },
  { titulo: "LENGUAJE Y COMUNICACIÓN", imagen: "/img/Lenguaje.jpeg", ruta: "/lenguaje" },
  { titulo: "MATEMÁTICAS", imagen: "/img/Matematicas.jpeg", ruta: "/matematicas" },
  { titulo: "CIENCIAS NATURALES", imagen: "/img/CienciasN.jpeg", ruta: "/naturales" },
  { titulo: "INVESTIGACIÓN ESCOLAR", imagen: "/img/Investigacion.jpeg", ruta: "/investigacion" },
  { titulo: "CIENCIAS SOCIALES", imagen: "/img/CienciasS.jpeg", ruta: "/sociales" },
  { titulo: "PENSAMIENTO CRÍTICO", imagen: "/img/PensamientoC.jpeg", ruta: "/critico" },
  { titulo: "ORGANIZACIÓN ACADÉMICA", imagen: "/img/Organizacion.jpeg", ruta: "/organizacion" },
  { titulo: "CREATIVIDAD Y EXPRESIÓN", imagen: "/img/Creatividad.jpeg", ruta: "/creatividad" }
];

export default function Home() {
  return (
    <main className="home-container">

      {/* NAVBAR */}
      <nav className="home-nav">
        <div>🤖</div>

        <ul>
          <li><Link href="/">BIENVENIDOS</Link></li>
          <li><Link href="/que-es">QUE ES IA</Link></li>
          <li><Link href="/tipos">TIPOS DE IA</Link></li>
          <li><Link href="/ia">IA</Link></li>
        </ul>
      </nav>

      {/* HERO */}
      <section className="home-hero">
        <h1>ESTUDIA CON LA IA</h1>
        <img src="/img/robot.png" alt="robot" />

        <p>
          En este apartado puedes seleccionar uno de los 9 temas que tenemos 
          para ofrecerte y recibas apoyo para mejorar y desarrollar la temática 
          de manera clara y adecuada
        </p>
      </section>

      {/* GRID */}
      <section className="home-grid">
        {temas.map((tema, index) => (
          <div key={index} className="home-card">
            <img src={tema.imagen} alt={tema.titulo} />
            <h3>{tema.titulo}</h3>

            <Link href={tema.ruta} className="home-btn">
              IR
            </Link>
          </div>
        ))}
      </section>

    </main>
  );
}