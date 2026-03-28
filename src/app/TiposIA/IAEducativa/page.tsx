import Link from "next/link";

type IA = {
  nombre: string;
  descripcion: string;
  imagen: string;
  link: string;
};

const herramientas: IA[] = [
  {
    nombre: "Socratic",
    descripcion:
      "Es una aplicación educativa desarrollada por Google que ayuda a resolver tareas escolares mediante inteligencia artificial. Permite realizar consultas escribiendo preguntas o usando la cámara del dispositivo para analizar ejercicios, problemas o textos.",
    imagen: "/img/Socratic.jpeg",
    link: "https://play.google.com/store/apps/details?id=com.mathai.homeworkhelpersolver.tutor.questionanswer.education.android.free&pli=1"
  },
  {
    nombre: "Khanmigo",
    descripcion:
      "Khan Academy ofrece Khanmigo, un tutor inteligente basado en IA diseñado para acompañar el aprendizaje de los estudiantes. Su función principal es guiar, explicar conceptos, plantear preguntas y fomentar el razonamiento en lugar de simplemente dar respuestas directas.",
    imagen: "/img/Khanmigo.jpeg",
    link: "https://www.khanmigo.ai/"
  },
  {
    nombre: "ChatGPT",
    descripcion:
      "Es un asistente conversacional de IA desarrollado por OpenAI, diseñado para comprender y generar lenguaje natural. Es especialmente útil en contextos educativos, ya que puede explicar conceptos, resolver ejercicios paso a paso, ofrecer ejemplos claros y adaptar las explicaciones al nivel de comprensión del estudiante.",
    imagen: "/img/Chat.jpeg",
    link: "https://chatgpt.com/"
  },
  {
    nombre: "Ask AI",
    descripcion:
      "Es una plataforma de asistencia académica basada en inteligencia artificial, diseñada para responder preguntas y explicar conceptos de manera clara y sencilla. Se utiliza como herramienta de apoyo para estudiantes, facilitando la comprensión de temas, la resolución de dudas y el refuerzo del aprendizaje en distintas áreas.",
    imagen: "/img/Ask.jpeg",
    link: "https://iask.ai/"
  },
  {
    nombre: "Brainly",
    descripcion:
      "Es una comunidad educativa en línea donde estudiantes pueden realizar preguntas académicas y recibir ayuda de otros usuarios, incluyendo compañeros, docentes y colaboradores. La plataforma se centra en la resolución de dudas escolares, intercambio de conocimientos y aprendizaje colaborativo.",
    imagen: "/img/Brainly.jpeg",
    link: "https://brainly.com/"
  }
];

export default function IAEducativa() {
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

      <h1 className="conv-title">IA DE EDUCATIVA</h1>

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