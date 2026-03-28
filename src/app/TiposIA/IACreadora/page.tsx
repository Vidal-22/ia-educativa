import Link from "next/link";

type IA = {
  nombre: string;
  descripcion: string;
  imagen: string;
  link: string;
};

const herramientas: IA[] = [
  {
    nombre: "ChatGPT",
    descripcion:
      "Es un asistente conversacional de IA desarrollado por OpenAI, especialmente útil para la creación de contenido creativo y educativo. Puede generar cuentos, poemas, guiones, textos didácticos, ejercicios y actividades adaptadas a diferentes edades, niveles de comprensión y estilos de aprendizaje.",
    imagen: "/img/Chat.jpeg",
    link: "https://chat.openai.com"
  },
  {
    nombre: "Sudowrite",
    descripcion:
      "Es una herramienta de escritura creativa basada en inteligencia artificial, diseñada para apoyar a autores y creadores de contenido narrativo. Facilita la generación de ideas, el desarrollo de historias, la construcción de personajes y la mejora de descripciones, diálogos y estilos narrativos.",
    imagen: "/img/Sudowrite.jpeg",
    link: "https://sudowrite.com/"
  },
  {
    nombre: "Writesonic",
    descripcion:
      "Es una plataforma de escritura asistida por inteligencia artificial que permite generar textos creativos, educativos y publicitarios. Ofrece herramientas para redactar, reformular, ampliar y mejorar contenido, facilitando la creación de materiales escritos de manera rápida y eficiente.",
    imagen: "/img/Write.jpeg",
    link: "https://writesonic.com/"
  },
  {
    nombre: "Rytr",
    descripcion:
      "Es un asistente de escritura basado en inteligencia artificial, orientado a la generación de textos breves y contenido creativo. Resulta útil para redactar historias cortas, desarrollar ideas, crear descripciones y producir textos sencillos de manera rápida y guiada.",
    imagen: "/img/Rytr.jpeg",
    link: "https://rytre.me/es/"
  },
  {
    nombre: "Copy.ai",
    descripcion:
      "Es una plataforma de escritura asistida por inteligencia artificial que facilita la creación de textos creativos y estructurados. Permite generar contenido de forma rápida, ofreciendo plantillas y herramientas para redactar, reformular y mejorar distintos tipos de textos.",
    imagen: "/img/Copy.jpeg",
    link: "https://sidekicker.ai/es?utm_source=bing&utm_medium=cpc&utm_campaign=486925382&utm_content=1241349845621855&utm_adset_id=1241349845621855&utm_term=copy%20ai&utm_network=o&utm_matchtype=e&msclkid=1dc2e6556dcf1ecba55a8f93c9504a9e"
  }
];

export default function IACreadora() {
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

      <h1 className="conv-title">IA DE CREADORA DE TEXTO </h1>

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