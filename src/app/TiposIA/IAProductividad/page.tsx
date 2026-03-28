import Link from "next/link";

type IA = {
  nombre: string;
  descripcion: string;
  imagen: string;
  link: string;
};

const herramientas: IA[] = [
  {
    nombre: "Notion IA",
    descripcion:
      "Es una función integrada dentro de Notion, diseñada para asistir en la organización y gestión de información. Permite estructurar apuntes, generar resúmenes, crear listas de tareas, redactar contenido y apoyar la planificación de proyectos de manera inteligente.",
    imagen: "/img/Notion.jpeg",
    link: "https://www.notion.com/es-es/product/ai"
  },
  {
    nombre: "ChatGPT",
    descripcion:
      "Es un asistente conversacional de IA desarrollado por OpenAI, útil para tareas de organización, estudio y productividad. Puede resumir textos, planear actividades, estructurar ideas, generar contenido y apoyar la toma de decisiones cotidianas mediante respuestas claras y adaptables al contexto del usuario.",
    imagen: "/img/chatgpt.jpg",
    link: "https://chat.openai.com"
  },
  {
    nombre: "Taskade",
    descripcion:
      "Es una plataforma de productividad que integra funciones de inteligencia artificial para organizar información y gestionar proyectos. Permite crear listas de tareas, mapas mentales, esquemas, notas y planes de trabajo de forma visual y colaborativa.",
    imagen: "/img/Build.jpeg",
    link: "https://www.taskade.com/"
  },
  {
    nombre: "ClickUp IA",
    descripcion:
      "Es una función integrada en la plataforma ClickUp, diseñada para optimizar la gestión de proyectos, tareas y tiempos. Utiliza inteligencia artificial para generar sugerencias, automatizar procesos, redactar contenido y mejorar la organización del trabajo.",
    imagen: "/img/Clickup.jpeg",
    link: "https://clickup.com/brain"
  },
  {
    nombre: "Trello",
    descripcion:
      "Es una herramienta de organización visual basada en tableros, listas y tarjetas, utilizada para gestionar tareas y proyectos de manera clara e intuitiva. Permite estructurar actividades, asignar responsabilidades y hacer seguimiento del progreso de forma sencilla.",
    imagen: "/img/Trello.jpeg",
    link: "https://trello.com/es"
  }
];

export default function IAProductividad() {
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

      <h1 className="conv-title">IA DE PRODUCTIVIDAD</h1>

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