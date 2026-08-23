/* ══════════════════════════════════════════════════════════════
   MÓDULO 2 — Principios de Diseño de Software
   ══════════════════════════════════════════════════════════════ */

const MODULE_PRINCIPIOS = {
  id: "principios",
  title: "Principios de Diseño de Software",
  icon: "⚖️",
  color: "#8b5cf6",
  desc: "Reusabilidad, escalabilidad, mantenibilidad, adaptabilidad, eficiencia y confiabilidad.",
  steps: [
    {
      title: "Reusabilidad y Escalabilidad",
      quiz: {
        q: "¿Qué principio de diseño indica que una clase debe estar abierta para extensión pero cerrada para modificación?",
        opts: [
          "Principio de Sustitución de Liskov",
          "Principio Abierto/Cerrado (OCP)",
          "Principio de Responsabilidad Única",
          "Inversión de Dependencias",
        ],
        ans: 1,
        exp: "El Principio Abierto/Cerrado (OCP) de SOLID indica que las entidades de software deben poder extenderse con nuevo comportamiento sin modificar su código fuente existente.",
      },
      html: () => `<div class="step-content">
        <div class="step-intro">Los buenos principios de diseño crean software que puede crecer y reutilizarse sin convertirse en una carga de mantenimiento.</div>
        <h3>Reusabilidad</h3>
        <p>Capacidad de usar componentes en múltiples contextos sin modificarlos. Se logra mediante:</p>
        <div class="box-grid">
          <div class="concept-box info"><h4>📦 Abstracción</h4><p>Define interfaces generales que múltiples implementaciones pueden satisfacer.</p></div>
          <div class="concept-box info"><h4>🔧 Parametrización</h4><p>Usa genéricos/templates para crear estructuras independientes del tipo.</p></div>
        </div>
        <h3>Principios SOLID</h3>
        <table class="compare-table">
          <tr><th>Sigla</th><th>Principio</th><th>Idea central</th></tr>
          <tr><td><strong>S</strong></td><td>Single Responsibility</td><td>Una sola razón para cambiar</td></tr>
          <tr><td><strong>O</strong></td><td>Open/Closed</td><td>Abierto a extensión, cerrado a modificación</td></tr>
          <tr><td><strong>L</strong></td><td>Liskov Substitution</td><td>Las subclases deben poder sustituir a sus padres</td></tr>
          <tr><td><strong>I</strong></td><td>Interface Segregation</td><td>Interfaces pequeñas y específicas</td></tr>
          <tr><td><strong>D</strong></td><td>Dependency Inversion</td><td>Depender de abstracciones, no de concretos</td></tr>
        </table>
        <h3>Escalabilidad</h3>
        <p>El sistema puede manejar más carga sin rediseño estructural. Tipos:</p>
        <div class="box-grid">
          <div class="concept-box good"><h4>⬆️ Escalabilidad Vertical</h4><p>Agregar más recursos (CPU/RAM) al mismo servidor.</p></div>
          <div class="concept-box good"><h4>↔️ Escalabilidad Horizontal</h4><p>Agregar más nodos/instancias del servicio.</p></div>
        </div>
        <div class="keypoints"><h4>🔑 Puntos clave</h4><ul>
          <li>SOLID es el conjunto de principios base para diseño OO de calidad.</li>
          <li>La reusabilidad reduce el tiempo de desarrollo de nuevas funcionalidades.</li>
          <li>Diseñar pensando en escalabilidad horizontal desde el inicio evita costosas refactorizaciones.</li>
        </ul></div>
      </div>`,
    },
    {
      title: "Mantenibilidad, Eficiencia y Confiabilidad",
      quiz: {
        q: "¿Qué característica describe un sistema que sigue funcionando correctamente ante fallos parciales?",
        opts: [
          "Eficiencia",
          "Escalabilidad",
          "Confiabilidad / Resiliencia",
          "Adaptabilidad",
        ],
        ans: 2,
        exp: "La confiabilidad (o resiliencia) es la capacidad del sistema de continuar operando correctamente incluso cuando algunos componentes fallan, usando redundancia, circuit breakers y reintentos.",
      },
      html: () => `<div class="step-content">
        <div class="step-intro">Un software de calidad debe ser fácil de mantener, eficiente en recursos y confiable ante condiciones adversas.</div>
        <h3>Mantenibilidad</h3>
        <div class="box-grid">
          <div class="concept-box info"><h4>🧹 Legibilidad</h4><p>Código claro, nombres expresivos, documentación apropiada.</p></div>
          <div class="concept-box info"><h4>🧪 Testabilidad</h4><p>Módulos desacoplados que pueden probarse en aislamiento.</p></div>
          <div class="concept-box info"><h4>🔧 Modularidad</h4><p>Separación en componentes con responsabilidades claras.</p></div>
        </div>
        <h3>Eficiencia</h3>
        <p>Uso óptimo de recursos computacionales. Hay dos dimensiones:</p>
        <div class="box-grid">
          <div class="concept-box good"><h4>⏱️ Temporal</h4><p>Tiempo de respuesta y throughput. Analizar con Big-O.</p></div>
          <div class="concept-box good"><h4>💾 Espacial</h4><p>Uso de memoria. Evitar fugas y estructuras innecesarias.</p></div>
        </div>
        <h3>Confiabilidad</h3>
        <p>Estrategias para sistemas confiables:</p>
        <div class="box-grid">
          <div class="concept-box info"><h4>🔄 Redundancia</h4><p>Componentes de respaldo listos si el principal falla.</p></div>
          <div class="concept-box info"><h4>⚡ Circuit Breaker</h4><p>Detecta fallos en cascada y los detiene automáticamente.</p></div>
          <div class="concept-box info"><h4>📝 Logging &amp; Monitoring</h4><p>Observabilidad total del sistema para detectar y resolver problemas rápidamente.</p></div>
        </div>
        <div class="keypoints"><h4>🔑 Puntos clave</h4><ul>
          <li>La mantenibilidad reduce el costo a largo plazo del software.</li>
          <li>La eficiencia debe medirse, no asumirse.</li>
          <li>La confiabilidad se diseña, no se agrega al final.</li>
          <li>Pruebas automatizadas son la base de la mantenibilidad y la confiabilidad.</li>
        </ul></div>
      </div>`,
    },
  ],
};
