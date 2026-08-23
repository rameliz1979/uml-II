/* ══════════════════════════════════════════════════════════════
   MÓDULO 9 — Arquitectura Cliente/Servidor y MVC
   ══════════════════════════════════════════════════════════════ */

const MODULE_MVC = {
  id: "mvc",
  title: "Arquitectura Cliente/Servidor y MVC",
  icon: "🖥️",
  color: "#ec4899",
  desc: "Arquitecturas de 2, 3 y N capas, patrón MVC y aplicaciones móviles/web.",
  steps: [
    {
      title: "Capas y Patrón MVC",
      quiz: {
        q: "¿Cuál es el rol del Controlador en el patrón MVC?",
        opts: [
          "Almacenar los datos de la aplicación",
          "Renderizar la interfaz de usuario",
          "Actuar como intermediario entre el Modelo y la Vista, procesando la entrada del usuario",
          "Gestionar la conexión a la base de datos",
        ],
        ans: 2,
        exp: "El Controlador recibe la entrada del usuario desde la Vista, procesa la lógica de la solicitud, actualiza el Modelo y selecciona la Vista adecuada para responder.",
      },
      html: () => `<div class="step-content">
        <div class="step-intro">La arquitectura <strong>Cliente/Servidor</strong> separa las responsabilidades entre quien solicita servicios (cliente) y quien los provee (servidor). El patrón <strong>MVC</strong> organiza el código en tres capas funcionales.</div>
        <h3>Evolución de Arquitecturas</h3>
        <div class="box-grid">
          <div class="concept-box info"><h4>2 Capas</h4><p><strong>Cliente ↔ Servidor</strong>. El cliente tiene lógica de negocio y UI. Simple pero difícil de mantener.</p></div>
          <div class="concept-box info"><h4>3 Capas</h4><p><strong>Presentación ↔ Lógica ↔ Datos</strong>. Separación clara de responsabilidades. Arquitectura más común.</p></div>
          <div class="concept-box info"><h4>N Capas</h4><p>Múltiples capas especializadas. Máxima flexibilidad y escalabilidad para sistemas complejos.</p></div>
        </div>
        <h3>Patrón MVC</h3>
        <div class="diagram-wrap"><h4>Flujo MVC</h4>
          <img src="assets/image/mvc.png" alt="Diagrama Patrón MVC" class="diagram-img">
        </div>
        <div class="keypoints"><h4>🔑 Puntos clave</h4><ul>
          <li>MVC separa la presentación (Vista) de la lógica (Controlador) y los datos (Modelo).</li>
          <li>Variantes: MVP (Model-View-Presenter) para Android/iOS, MVVM para WPF/Vue/Angular.</li>
          <li>La arquitectura de 3 capas es el estándar en aplicaciones empresariales.</li>
          <li>En aplicaciones web modernas, el cliente es una SPA (React, Angular, Vue) y el servidor expone una API REST.</li>
        </ul></div>
      </div>`,
    },
  ],
};
