/* ══════════════════════════════════════════════════════════════
   MÓDULO 5 — Arquitectura de Software
   ══════════════════════════════════════════════════════════════ */

const MODULE_ARQUITECTURA = {
  id: "arquitectura",
  title: "Arquitectura de Software",
  icon: "🏛️",
  color: "#10b981",
  desc: "Conceptos generales, tipos de arquitectura, capas, calidad y vistas arquitectónicas.",
  steps: [
    {
      title: "Conceptos, Tipos y Capas",
      quiz: {
        q: "¿Cuál de las siguientes NO es una vista arquitectónica del modelo 4+1?",
        opts: [
          "Vista lógica",
          "Vista de procesos",
          "Vista de algoritmos",
          "Vista de despliegue",
        ],
        ans: 2,
        exp: 'El modelo 4+1 de Philippe Kruchten incluye: Vista Lógica, Vista de Procesos, Vista de Desarrollo, Vista de Despliegue, y Vista de Casos de Uso ("+1"). No existe la "Vista de Algoritmos".',
      },
      html: () => `<div class="step-content">
        <div class="step-intro">La <strong>Arquitectura de Software</strong> define la estructura de alto nivel del sistema: componentes, sus responsabilidades y cómo interactúan.</div>
        <h3>¿Qué es la Arquitectura?</h3>
        <p>Es el conjunto de decisiones de diseño significativas que moldean la estructura del sistema, sus propiedades de calidad y las restricciones que guían su evolución.</p>
        <div class="box-grid">
          <div class="concept-box info"><h4>🏗️ Monolítica</h4><p>Todo el sistema en un único desplegable. Simple de desarrollar, difícil de escalar.</p></div>
          <div class="concept-box info"><h4>🔀 En Capas</h4><p>División en niveles (Presentación, Negocio, Datos). Separación clara de responsabilidades.</p></div>
          <div class="concept-box info"><h4>⚡ Microservicios</h4><p>Servicios independientes, desplegados por separado. Alto desacoplamiento.</p></div>
          <div class="concept-box info"><h4>🎯 Dirigida por Eventos</h4><p>Componentes se comunican mediante eventos asíncronos.</p></div>
        </div>
        <h3>Modelo de Vistas 4+1</h3>
        <table class="compare-table">
          <tr><th>Vista</th><th>Audiencia</th><th>Contenido</th></tr>
          <tr><td>Lógica</td><td>Analistas/Diseñadores</td><td>Clases, objetos, paquetes</td></tr>
          <tr><td>Procesos</td><td>Integradores</td><td>Hilos, procesos, concurrencia</td></tr>
          <tr><td>Desarrollo</td><td>Programadores</td><td>Módulos, bibliotecas, subsistemas</td></tr>
          <tr><td>Despliegue</td><td>Operaciones</td><td>Nodos, artefactos, infraestructura</td></tr>
          <tr><td>Casos de Uso (+1)</td><td>Todos</td><td>Escenarios de uso del sistema</td></tr>
        </table>
        <div class="keypoints"><h4>🔑 Puntos clave</h4><ul>
          <li>No hay arquitectura perfecta: cada una es un balance entre atributos de calidad.</li>
          <li>Las decisiones arquitectónicas son costosas de cambiar.</li>
          <li>El modelo 4+1 permite comunicar la arquitectura a distintas audiencias.</li>
          <li>Documenta el ADR (Architecture Decision Record) para cada decisión importante.</li>
        </ul></div>
      </div>`,
    },
  ],
};
