import Link from "next/link";

type IA = {
  nombre: string;
  descripcion: string;
  imagen: string;
  link: string;
};

const herramientas: IA[] = [
  {
    nombre: "GitHub Copilot",
    descripcion:
      "Es un asistente de programación basado en inteligencia artificial que se integra directamente en editores como Visual Studio Code. Analiza lo que el desarrollador está escribiendo y sugiere automáticamente líneas o bloques completos de código en tiempo real.Ayuda a acelerar el desarrollo, reducir errores repetitivos y mejorar la productividad.",
    imagen: "/img/Github.jpeg",
    link: "https://github.com/features/copilot"
  },
  {
    nombre: "Amazon CodeWhisperer",
    descripcion:
      "Es un asistente de programación desarrollado por Amazon que genera recomendaciones de código en tiempo real. Está especialmente optimizado para trabajar con servicios en la nube y entornos de AWS.Ayuda a desarrollar aplicaciones más seguras y eficientes dentro del ecosistema de Amazon.",
    imagen: "/img/Amazon.jpeg",
    link: "https://keepcoding.io/blog/que-es-codewhisperer-y-como-funciona/"
  },
  {
    nombre: "Replit",
    descripcion:
      "Es una plataforma de programación en línea que permite escribir, ejecutar y compartir código desde el navegador. Integra funciones de inteligencia artificial para asistir en la generación y corrección de código.Es ideal para aprendizaje, pruebas rápidas y trabajo colaborativo sin necesidad de instalar software.",
    imagen: "/img/Replic.jpeg",
    link: "https://replit.com/ai"
  },
  {
    nombre: "Cursor",
    descripcion:
      "Es un editor de código con inteligencia artificial integrada que entiende el contexto completo del proyecto. Permite seleccionar partes del código para pedir mejoras, correcciones o nuevas funciones.Es especialmente útil en proyectos grandes donde se necesita análisis más profundo del sistema.",
    imagen: "/img/Cursor.jpeg",
    link: "https://replit.com/ai"
  },
  {
    nombre: "Kiro",
    descripcion:
      "Es una herramienta de inteligencia artificial enfocada en programación. Básicamente es un asistente que ayuda a los desarrolladores a crear código, entender proyectos y construir aplicaciones más rápido usando IA.",
    imagen: "/img/Kiro.jpeg",
    link: "https://replit.com/ai"
  }
];

export default function IAProgramacion() {
  return (
    
    <main className="conv-container">
      <nav className="home-nav">
        <div>🤖</div>

        <ul>
          <li><Link href="/">BIENVENIDOS</Link></li>
          <li><Link href="/QueEsIA">QUE ES IA</Link></li>
          <li><Link href="/Tipos">TIPOS DE IA</Link></li>
          <li><Link href="/IA">IA</Link></li>
        </ul>
      </nav>

      <h1 className="conv-title">IA DE PROGRAMACIÓN</h1>

      <section className="conv-list">
        {herramientas.map((ia, index) => (
          <div key={index} className="conv-card">

            <img src={ia.imagen} alt={ia.nombre} className="conv-img" />

            <div className="conv-info">
              <h2>{ia.nombre}</h2>
              <p>{ia.descripcion}</p>

              {/* 🔥 HIPERVÍNCULO EXTERNO */}
              <a 
                href={ia.link} 
                target="_blank" 
                rel="noopener noreferrer"
                className="conv-btn"
              >
                Ir IA
              </a>
            </div>

          </div>
        ))}
      </section>

    </main>
  );
}