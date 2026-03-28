import Link from "next/link";

type IA = {
  nombre: string;
  descripcion: string;
  imagen: string;
  link: string;
};

const herramientas: IA[] = [
  {
    nombre: "Copilot",
    descripcion:
      "Asistente de IA integrado con Microsoft. Permite obtener información actualizada, generar contenido y resolver consultas complejas.",
    imagen: "/img/copilot.jpg",
    link: "https://copilot.microsoft.com"
  },
  {
    nombre: "ChatGPT",
    descripcion:
      "IA conversacional de OpenAI diseñada para interactuar mediante lenguaje natural, resolver dudas y apoyar en tareas académicas.",
    imagen: "/img/chatgpt.jpg",
    link: "https://chat.openai.com"
  },
  {
    nombre: "Gemini",
    descripcion:
      "IA de Google orientada a la generación y comprensión de lenguaje natural. Permite crear textos y resolver preguntas.",
    imagen: "/img/gemini.jpg",
    link: "https://gemini.google.com"
  },
  {
    nombre: "Poe",
    descripcion:
      "Plataforma que integra múltiples modelos de IA en una sola interfaz, permitiendo comparar respuestas.",
    imagen: "/img/poe.jpg",
    link: "https://poe.com"
  },
  {
    nombre: "HuggingChat",
    descripcion:
      "Chat de IA basado en modelos open source, ideal para experimentar con diferentes modelos.",
    imagen: "/img/huggingchat.jpg",
    link: "https://huggingface.co/chat"
  }
];

export default function IAConversacion() {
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

      <h1 className="conv-title">IA DE CONVERSACIÓN</h1>

      <section className="conv-list">
        {herramientas.map((ia, index) => (
          <div key={index} className="conv-card">

            <img
              src={ia.imagen}
              alt={ia.nombre}
              className="conv-img"
            />

            <div className="conv-info">
              <h2>{ia.nombre}</h2>
              <p>{ia.descripcion}</p>

              {/* HIPERVÍNCULO EXTERNO */}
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