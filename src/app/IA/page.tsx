"use client";

import { useEffect, useState } from "react";

type Mensaje = {
  texto: string;
  tipo: "usuario" | "ia";
};

export default function IAChat() {

  const [mensaje, setMensaje] = useState<string>("");
  const [chat, setChat] = useState<Mensaje[]>([]);
  const [mostrarBotones, setMostrarBotones] = useState<boolean>(true);

  const preguntas: string[] = [
    "Explícame qué es la inteligencia artificial de forma sencilla.",
    "¿Cómo funciona la inteligencia artificial?",
    "Dame un ejemplo simple de cómo se usa la IA.",
    "Ayúdame a entender este tema paso a paso."
  ];

  const palabrasBloqueadas: string[] = [
    "hack",
    "hackear",
    "xxx",
    "insulto"
  ];

  /* MENSAJE DE BIENVENIDA */
  useEffect(() => {
    setChat([
      {
        texto:
          "Hola 👋 soy tu asistente de inteligencia artificial. Puedes preguntarme sobre IA o usar los botones de ejemplo.",
        tipo: "ia"
      }
    ]);
  }, []);

  /* CLICK EN BOTONES */
  const handlePregunta = (texto: string) => {
    setMensaje(texto);
    setMostrarBotones(false);
  };

  /* ENVIAR MENSAJE */
  const enviarMensaje = async () => {

    if (mensaje.trim() === "") return;

    const mensajeLower = mensaje.toLowerCase();

    /* BLOQUEAR PALABRAS */
    for (const palabra of palabrasBloqueadas) {
      if (mensajeLower.includes(palabra)) {

        setChat((prev: Mensaje[]) => [
          ...prev,
          {
            texto: "Ese tipo de pregunta no está permitida.",
            tipo: "ia"
          }
        ]);

        setMensaje("");
        return;
      }
    }

    /* MOSTRAR MENSAJE USUARIO */
    setChat((prev: Mensaje[]) => [
      ...prev,
      {
        texto: mensaje,
        tipo: "usuario"
      }
    ]);

    const mensajeActual = mensaje;
    setMensaje("");

    try {

      const response = await fetch("http://127.0.0.1:8000/api/chat", {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify({
          mensaje: mensajeActual
        })
      });

      const data = await response.json();

      /* RESPUESTA IA */
      setChat((prev: Mensaje[]) => [
        ...prev,
        {
          texto: data.response,
          tipo: "ia"
        }
      ]);

    } catch (error) {

      setChat((prev: Mensaje[]) => [
        ...prev,
        {
          texto: "Error al conectar con el servidor.",
          tipo: "ia"
        }
      ]);

    }
  };

  return (
    <main className="ia-container">

      {/* BOTONES */}
      {mostrarBotones && (
        <div className="ia-botones">
          {preguntas.map((pregunta: string, index: number) => (
            <button
              key={index}
              className="ia-pregunta"
              onClick={() => handlePregunta(pregunta)}
            >
              {pregunta}
            </button>
          ))}
        </div>
      )}

      {/* CHAT */}
      <div className="ia-chat-box">
        {chat.map((msg: Mensaje, index: number) => (
          <div key={index} className={`ia-mensaje ${msg.tipo}`}>
            {msg.texto}
          </div>
        ))}
      </div>

      {/* INPUT */}
      <div className="ia-input-container">

        <input
          type="text"
          placeholder="Escribe tu pregunta..."
          value={mensaje}
          onChange={(e) => setMensaje(e.target.value)}
          className="ia-input"
        />

        <button
          onClick={enviarMensaje}
          className="ia-send-btn"
        >
          Enviar
        </button>

      </div>

    </main>
  );
}