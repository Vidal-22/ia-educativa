"use client";

import { useState } from "react";

export default function QueEsIA() {

const [prompt, setPrompt] = useState("");
const [resultado, setResultado] = useState("Aquí verás la evaluación...");
const [loading, setLoading] = useState(false);

const evaluarPrompt = async () => {

if(prompt.trim() === ""){
setResultado("⚠️ Escribe un prompt primero.");
return;
}

setLoading(true);
setResultado("⏳ Evaluando tu prompt...");

try{

const response = await fetch("http://127.0.0.1:8000/api/evaluar-prompt",{
method:"POST",
headers:{
"Content-Type":"application/json"
},
body:JSON.stringify({
mensaje:prompt
})
});

const data = await response.json();

setResultado(data.response);

}catch(error){

setResultado("❌ Error al conectar con la IA.");

}

setLoading(false);

};

return(

<main className="queia-container">
    
    <nav className="home-nav">
        <div>🤖</div>

        <ul>
          <li><Link href="/">BIENVENIDOS</Link></li>
          <li><Link href="/QueEsIA">QUE ES IA</Link></li>
          <li><Link href="/Tipos">TIPOS DE IA</Link></li>
          <li><Link href="/IA">IA</Link></li>
        </ul>
      </nav>

{/* TITULO */}

<h1 className="queia-title">QUE ES LA IA</h1>

<p className="queia-text">
La Inteligencia Artificial (IA) es una rama de la informática que permite a las máquinas 
simular capacidades humanas como el aprendizaje, el razonamiento y la toma de decisiones.
</p>


{/* SECCION 1 */}

<section className="queia-section">

<img src="/img/ia1.jpg" className="queia-img" />

<div>

<h2>PARA QUE SIRVE LA INTELIGENCIA ARTIFICIAL</h2>

<p>
La Inteligencia Artificial permite automatizar tareas, analizar grandes volúmenes de 
información y apoyar la toma de decisiones en múltiples contextos.
</p>

</div>

</section>


{/* SECCION 2 */}

<section className="queia-section reverse">

<div>

<h2>¿CÓMO FUNCIONA LA IA?</h2>

<p>
La IA funciona mediante algoritmos y modelos computacionales que aprenden a partir 
de datos. Estos sistemas analizan información, identifican patrones y utilizan dicho 
aprendizaje para generar respuestas o recomendaciones.
</p>

</div>

<img src="/img/ia2.jpg" className="queia-img" />

</section>


{/* PROMPTS */}

<h2 className="queia-subtitle">HAZ TU PROPIO PROMPT</h2>


<div className="queia-prompt-box">

<h3>Aprende a crear buenos prompts</h3>

<p>
Escribe tu prompt y la IA te dará una calificación y recomendaciones para mejorarlo.
</p>

<textarea
className="queia-textarea"
placeholder="Ej: Explícame la fotosíntesis..."
value={prompt}
onChange={(e)=>setPrompt(e.target.value)}
/>

<button
className="queia-btn"
onClick={evaluarPrompt}
>
Evaluar Prompt
</button>

<div className={`queia-resultado ${loading ? "loading" : ""}`}>
{resultado}
</div>

</div>

</main>

);
}