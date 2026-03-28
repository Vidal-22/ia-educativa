import Link from "next/link";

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
          <li><Link href="/ia-conversacion">IA</Link></li>
        </ul>
      </nav>

      {/* HERO */}
      <section className="home-hero">

        <h1>BIENVENIDOS</h1>

        <img src="/img/Avatar.png" alt="avatar" />

        <p>
          Aquí encontrarás información clara, herramientas interactivas y recursos diseñados
          para aprender y explorar la IA de forma sencilla y responsable.
        </p>

        <p>
          Nuestro propósito es brindarte un espacio seguro y accesible donde puedas comprender
          los beneficios de la Inteligencia Artificial y desarrollar un pensamiento crítico
          frente a los avances tecnológicos.
        </p>

      </section>

      {/* GRID */}
      <section className="home-grid">

        <div className="home-card">
        <img src="/img/IA_CONVERSACION.webp" alt="tema" />

        <h3>IA DE CONVERSACIÓN</h3>

        <Link href="/TiposIA/IAConversacion" className="home-btn">
          IR
        </Link>
        </div>

        <div className="home-card">
          <img src="/img/IA_Creativa.jpg" alt="tema" />
          <h3>IA CREADORA DE IMAGEN</h3>
          <Link href="/TiposIA/IACreadora" className="home-btn">
          IR</Link>
        </div>

        <div className="home-card">
          <img src="/img/IA_EDUCATIVA.jpg" alt="tema" />
          <h3>IA EDUCATIVA</h3>
          <Link href="/TiposIA/IAEducativa" className="home-btn">IR</Link>
        </div>

        <div className="home-card">
          <img src="/img/IA_GENERADORA.png" alt="tema" />
          <h3>IA GENERADORA DE IMAGEN</h3>
          <Link href="/TiposIA/IAGeneradora" className="home-btn">IR</Link>
        </div>

        <div className="home-card">
          <img src="/img/IA_Productividad.jpg" alt="tema" />
          <h3>IA DE PRODUCTIVIDAD</h3>
          <Link href="/TiposIA/IAProductividad" className="home-btn">IR</Link>
        </div>

        <div className="home-card">
          <img src="/img/IA_PROGRAMACION.jpeg" alt="tema" />
          <h3>IA DE PROGRAMACION</h3>
          <Link href="/TiposIA/IAProgramacion" className="home-btn">IR</Link>
        </div>

      </section>

    </main>
  );
}