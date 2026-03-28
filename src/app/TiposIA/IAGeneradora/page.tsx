import Link from "next/link";

type IA = {
  nombre: string;
  descripcion: string;
  imagen: string;
  link: string;
};

const herramientas: IA[] = [
  {
    nombre: "Bing Image Creator",
    descripcion:
      "Herramienta de generación de imágenes impulsada por tecnología de OpenAI, integrada en servicios de Microsoft. Permite crear imágenes a partir de descripciones en lenguaje natural, facilitando la producción de ilustraciones, conceptos visuales, arte digital y material gráfico sin necesidad de habilidades de diseño.",
    imagen: "/img/Bing.jpeg",
    link: "https://www.bing.com/images/create/ai-image-generator"
  },
  {
    nombre: "Leonardo AI",
    descripcion:
      "Es una plataforma de generación de imágenes con inteligencia artificial, especialmente popular para la creación de ilustraciones educativas, diseño de personajes, arte conceptual y contenido visual creativo. Permite producir gráficos detallados a partir de descripciones de texto, ofreciendo estilos variados que van desde lo realista hasta lo artístico o caricaturesco.",
    imagen: "/img/Leonardo.jpeg",
    link: "https://leonardo.ai/"
  },
  {
    nombre: "Craiyon",
    descripcion:
      "Es un generador de imágenes mediante inteligencia artificial caracterizado por su simplicidad y rapidez. Permite crear imágenes a partir de descripciones de texto sin configuraciones complejas, lo que lo hace accesible para principiantes y entornos educativos.",
    imagen: "/img/Craiyon.jpeg",
    link: "https://www.craiyon.com/es"
  },
  {
    nombre: "Playground AI",
    descripcion:
      "Es una plataforma de generación y edición de imágenes con inteligencia artificial que permite crear composiciones visuales a partir de texto e imágenes de referencia. Destaca por ofrecer múltiples estilos artísticos, desde ilustraciones hasta diseños más realistas o creativos.",
    imagen: "/img/Playground.jpeg",
    link: "https://www.playgroundai.io/"
  },
  {
    nombre: "NightCafe",
    descripcion:
      "Es una plataforma enfocada en la creación de imágenes artísticas mediante inteligencia artificial. Permite generar obras visuales en diversos estilos, desde arte digital y pintura hasta composiciones más abstractas o experimentales, a partir de descripciones de texto.",
    imagen: "/img/NightCafe.jpeg",
    link: "https://creator.nightcafe.studio/"
  }
];

export default function IAGeneradora() {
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

      <h1 className="conv-title">IA DE GENERADORA DE IMÁGENES</h1>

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