const preguntas = [
  {
    id: "p1",
    texto: "1. ¿En qué continente se encuentra ubicada Rabat?",
    opciones: ["África", "Asia", "Europa"],
    correcta: "África"
  },
  {
    id: "p2",
    texto: "2. ¿Cuál es la moneda oficial de Marruecos?",
    opciones: ["Dírham marroquí", "Euro", "Libra egipcia"],
    correcta: "Dírham marroquí"
  },
  {
    id: "p3",
    texto: "3. ¿En la desembocadura de qué río se sitúa Rabat?",
    opciones: ["Río Nilo", "Río Bu Regreg", "Río Congo"],
    correcta: "Río Bu Regreg"
  },
  {
    id: "p4",
    texto: "4. ¿Cuál es el dominio de internet correspondiente a Marruecos?",
    opciones: [".rb", ".ma", ".mr"],
    correcta: ".ma"
  },
  {
    id: "p5",
    texto: "5. ¿Qué huso horario estándar corresponde a Rabat?",
    opciones: ["UTC+0", "UTC+3", "UTC-4"],
    correcta: "UTC+0"
  }
];

const renderizarFormulario = () => {
  const contenedor = document.getElementById("contenedor-preguntas");
  if (!contenedor) return;

  contenedor.innerHTML = preguntas
    .map(
      (pregunta) => `
      <div class="pregunta-bloque">
        <p>${pregunta.texto}</p>
        ${pregunta.opciones
          .map(
            (opcion) => `
            <label>
              <input type="radio" name="${pregunta.id}" value="${opcion}">
              ${opcion}
            </label>
          `
          )
          .join("")}
      </div>
    `
    )
    .join("");
};

// --- SECCIÓN NUEVA: limpia respuestas y oculta el resultado para reintentar ---
const reintentarEvaluacion = () => {
  const formulario = document.getElementById("form-evaluacion");
  const resultadoDiv = document.getElementById("resultado");

  if (formulario) {
    formulario.reset();
  }

  if (resultadoDiv) {
    resultadoDiv.innerHTML = "";
    resultadoDiv.classList.remove("resultado-visible");
  }

  window.scrollTo({ top: 0, behavior: "smooth" });
};
// --- FIN DE SECCIÓN NUEVA ---

const calcularPuntaje = (evento) => {
  evento.preventDefault();
  let puntos = 0;

  const detalleHTML = preguntas
    .map((pregunta) => {
      const seleccionada = document.querySelector(`input[name="${pregunta.id}"]:checked`);
      const respuestaUsuario = seleccionada ? seleccionada.value : "Sin responder";
      const esCorrecta = respuestaUsuario === pregunta.correcta;

      if (esCorrecta) {
        puntos += 1;
      }

      const claseEstado = esCorrecta ? "estado-correcta" : "estado-incorrecta";
      const textoEstado = esCorrecta
        ? "Correcta"
        : `Incorrecta (Correcta: ${pregunta.correcta})`;

      return `
        <li class="item-detalle ${claseEstado}">
          <p class="detalle-pregunta">${pregunta.texto}</p>
          <p class="detalle-respuesta">Tu respuesta: <strong>${respuestaUsuario}</strong> — <span>${textoEstado}</span></p>
        </li>
      `;
    })
    .join("");

  const total = preguntas.length;
  const porcentaje = Math.round((puntos / total) * 100);

  let nivel = "Necesita repaso";
  let mensaje = "Sigue repasando la información y el mapa de Rabat para mejorar tu resultado.";

  if (puntos === total) {
    nivel = "Experto en Rabat";
    mensaje = "¡Excelente! Respondiste todas las preguntas sobre Rabat y Marruecos.";
  } else if (puntos >= 3) {
    nivel = "Aprobado";
    mensaje = "¡Buen trabajo! Tienes claros los datos principales de la capital.";
  }

  // --- SECCIÓN MODIFICADA: incluye el botón de reintentar dentro de #resultado ---
  const resultadoDiv = document.getElementById("resultado");
  resultadoDiv.innerHTML = `
    <div class="resumen-puntaje">
      <div class="resumen-encabezado">
        <span class="puntaje-grande">${puntos} / ${total} (${porcentaje}%)</span>
        <span class="insignia-nivel">${nivel}</span>
      </div>
      <div class="barra-progreso-fondo">
        <div class="barra-progreso-relleno" style="width: ${porcentaje}%;"></div>
      </div>
      <p class="mensaje-nivel">${mensaje}</p>
    </div>
    <ul class="lista-detalle">
      ${detalleHTML}
    </ul>
    <div class="acciones-resultado">
      <button type="button" id="btn-reintentar" class="btn-secundario">Reintentar evaluación</button>
    </div>
  `;
  resultadoDiv.classList.add("resultado-visible");

  const btnReintentar = document.getElementById("btn-reintentar");
  if (btnReintentar) {
    btnReintentar.addEventListener("click", reintentarEvaluacion);
  }
  // --- FIN DE SECCIÓN MODIFICADA ---
};

document.addEventListener("DOMContentLoaded", () => {
  renderizarFormulario();
  const formulario = document.getElementById("form-evaluacion");
  if (formulario) {
    formulario.addEventListener("submit", calcularPuntaje);
  }
});