/* ══════════════════════════════════════════════════════════════
   UML II — Aprendizaje Paso a Paso  |  app.js
   ══════════════════════════════════════════════════════════════ */

"use strict";

// ─────────────────────────────────────────────
//  COURSE DATA
// ─────────────────────────────────────────────
const MODULES = [
  /* ═══════════════════ 1. DISEÑO OO ═══════════════════ */
  {
    id: "oo",
    title: "Diseño Orientado a Objetos",
    icon: "🧱",
    color: "#2563eb",
    desc: "Fundamentos del paradigma orientado a objetos: cohesión, acoplamiento, encapsulamiento y más.",
    steps: [
      {
        title: "Introducción al Diseño OO",
        quiz: {
          q: "¿Cuál es el principal objetivo del Diseño Orientado a Objetos?",
          opts: [
            "Escribir el código más corto posible",
            "Modelar el mundo real mediante objetos con estado y comportamiento",
            "Usar únicamente funciones matemáticas",
            "Diseñar bases de datos relacionales",
          ],
          ans: 1,
          exp: "El DOO busca representar entidades del mundo real como objetos que encapsulan estado (atributos) y comportamiento (métodos), facilitando la reutilización y el mantenimiento.",
        },
        html: () => `<div class="step-content">
          <div class="step-intro">El <strong>Diseño Orientado a Objetos (DOO)</strong> es el pilar del desarrollo de software moderno. Transforma requisitos en estructuras de clases y objetos que reflejan el dominio del problema.</div>
          <h3>¿Qué es el DOO?</h3>
          <p>El DOO es un paradigma que organiza el software como una colección de <strong>objetos</strong> que interactúan entre sí. Cada objeto combina datos (<em>atributos</em>) con funciones (<em>métodos</em>).</p>
          <div class="box-grid">
            <div class="concept-box info"><h4>📦 Objeto</h4><p>Instancia de una clase. Tiene identidad, estado y comportamiento propios.</p></div>
            <div class="concept-box info"><h4>📐 Clase</h4><p>Plantilla o molde que define la estructura y el comportamiento de sus objetos.</p></div>
            <div class="concept-box info"><h4>🔗 Mensaje</h4><p>Mecanismo por el que los objetos se comunican invocando métodos entre sí.</p></div>
          </div>
          <h3>Pilares del DOO</h3>
          <div class="tag-row">
            <span class="tag tag-blue">Abstracción</span><span class="tag tag-green">Encapsulamiento</span>
            <span class="tag tag-orange">Herencia</span><span class="tag tag-purple">Polimorfismo</span>
          </div>
          <div class="keypoints"><h4>🔑 Puntos clave</h4><ul>
            <li>Los objetos son la unidad fundamental de diseño y reutilización.</li>
            <li>El DOO facilita el mantenimiento porque los cambios se localizan en clases concretas.</li>
            <li>UML es el lenguaje estándar para modelar diseños OO.</li>
            <li>El buen diseño OO reduce el costo total del software.</li>
          </ul></div>
        </div>`,
      },
      {
        title: "Cohesión y Acoplamiento",
        quiz: {
          q: "Una clase que se encarga de guardar datos, enviar correos y generar PDFs tiene...",
          opts: [
            "Alta cohesión",
            "Bajo acoplamiento",
            "Baja cohesión",
            "Alta abstracción",
          ],
          ans: 2,
          exp: "La baja cohesión ocurre cuando una clase asume responsabilidades no relacionadas entre sí. Cada clase debería tener una sola razón para cambiar (Principio de Responsabilidad Única).",
        },
        html: () => `<div class="step-content">
          <div class="step-intro"><strong>Cohesión</strong> y <strong>Acoplamiento</strong> son métricas clave de calidad. El objetivo siempre es: <em>alta cohesión, bajo acoplamiento</em>.</div>
          <div class="box-grid">
            <div class="concept-box good"><h4>✅ Alta Cohesión</h4><ul><li>Cada clase tiene <strong>una</strong> responsabilidad clara.</li><li>Fácil de entender y mantener.</li><li>Favorece la reutilización.</li></ul></div>
            <div class="concept-box bad"><h4>❌ Baja Cohesión</h4><ul><li>Clases con múltiples responsabilidades no relacionadas.</li><li>Difícil de mantener y probar.</li><li>Cambios en cascada.</li></ul></div>
          </div>
          <div class="box-grid">
            <div class="concept-box good"><h4>✅ Bajo Acoplamiento</h4><ul><li>Clases independientes entre sí.</li><li>Cambios en A no afectan a B.</li><li>Facilita pruebas unitarias.</li></ul></div>
            <div class="concept-box bad"><h4>❌ Alto Acoplamiento</h4><ul><li>Clases muy dependientes.</li><li>Modificar una rompe otras.</li><li>Sistema frágil.</li></ul></div>
          </div>
          <h3>Analogía Visual</h3>
          <div class="diagram-wrap"><h4>Diagrama de Cohesión</h4>
            <svg viewBox="0 0 520 200" class="diagram-svg" role="img" aria-label="Comparación cohesión">
              <rect x="10" y="30" width="220" height="140" rx="12" fill="#fef2f2" stroke="#ef4444" stroke-width="1.5"/>
              <text x="120" y="22" text-anchor="middle" font-size="13" font-weight="700" fill="#ef4444">❌ Baja Cohesión</text>
              <rect x="30" y="55" width="180" height="28" rx="6" fill="#fee2e2"/><text x="120" y="74" text-anchor="middle" font-size="11" fill="#991b1b">Guardar usuario</text>
              <rect x="30" y="91" width="180" height="28" rx="6" fill="#fee2e2"/><text x="120" y="110" text-anchor="middle" font-size="11" fill="#991b1b">Enviar email</text>
              <rect x="30" y="127" width="180" height="28" rx="6" fill="#fee2e2"/><text x="120" y="146" text-anchor="middle" font-size="11" fill="#991b1b">Generar PDF</text>
              <!-- Good -->
              <rect x="290" y="30" width="80" height="55" rx="8" fill="#f0fdf4" stroke="#10b981" stroke-width="1.5"/>
              <text x="330" y="62" text-anchor="middle" font-size="10" fill="#065f46">Usuario</text>
              <rect x="390" y="30" width="80" height="55" rx="8" fill="#f0fdf4" stroke="#10b981" stroke-width="1.5"/>
              <text x="430" y="62" text-anchor="middle" font-size="10" fill="#065f46">EmailService</text>
              <rect x="340" y="115" width="80" height="55" rx="8" fill="#f0fdf4" stroke="#10b981" stroke-width="1.5"/>
              <text x="380" y="147" text-anchor="middle" font-size="10" fill="#065f46">PdfGenerator</text>
              <text x="390" y="22" text-anchor="middle" font-size="13" font-weight="700" fill="#10b981">✅ Alta Cohesión</text>
            </svg>
          </div>
          <div class="keypoints"><h4>🔑 Regla de oro</h4><ul>
            <li>Si no puedes describir la clase en una oración, tiene baja cohesión.</li>
            <li>Si cambiar la clase requiere conocer detalles de otras, hay alto acoplamiento.</li>
            <li>Usa interfaces para desacoplar implementaciones concretas.</li>
          </ul></div>
        </div>`,
      },
      {
        title: "Encapsulamiento, Herencia y Polimorfismo",
        quiz: {
          q: "¿Qué permite el polimorfismo en el diseño OO?",
          opts: [
            "Ocultar los atributos de una clase",
            "Que diferentes clases respondan al mismo mensaje de forma distinta",
            "Heredar múltiples clases simultáneamente",
            "Declarar variables globales",
          ],
          ans: 1,
          exp: "El polimorfismo permite tratar objetos de distintas clases a través de una interfaz común, siendo cada clase libre de definir su propia implementación del método.",
        },
        html: () => `<div class="step-content">
          <div class="step-intro">Los tres pilares clásicos del DOO: <strong>encapsulamiento</strong>, <strong>herencia</strong> y <strong>polimorfismo</strong> trabajan juntos para crear sistemas flexibles y robustos.</div>
          <h3>Encapsulamiento</h3>
          <p>Ocultar el estado interno y exponer solo una interfaz pública. Los atributos se prefijan con <code>__</code> (privado) y se acceden via propiedades o métodos.</p>
          <div class="code-block"><div class="code-block-header"><span class="code-lang">Python</span></div><pre><code><span class="kw">class</span> <span class="cl">CuentaBancaria</span>:
    <span class="kw">def</span> <span class="fn">__init__</span>(self):
        self.__saldo = <span class="st">0.0</span>  <span class="cm"># atributo encapsulado</span>

    <span class="kw">def</span> <span class="fn">depositar</span>(self, monto):
        <span class="kw">if</span> monto &gt; 0:
            self.__saldo += monto

    <span class="kw">def</span> <span class="fn">get_saldo</span>(self):
        <span class="kw">return</span> self.__saldo</code></pre></div>
          <h3>Herencia</h3>
          <p>Una clase hija extiende la clase padre, reutilizando y especializando su comportamiento. Modelada en UML con una flecha de generalización.</p>
          <div class="box-grid">
            <div class="concept-box info"><h4>🔼 Generalización</h4><p>La clase padre define el contrato común. Ejemplo: <code>Vehículo</code> → <code>Auto</code>, <code>Moto</code>.</p></div>
            <div class="concept-box tip"><h4>⚠️ Regla is-a</h4><p>Solo usar herencia cuando la relación es genuinamente "es-un". Para "tiene-un", usar composición.</p></div>
          </div>
          <h3>Polimorfismo</h3>
          <div class="code-block"><div class="code-block-header"><span class="code-lang">Python</span></div><pre><code><span class="kw">from</span> abc <span class="kw">import</span> ABC, abstractmethod
<span class="kw">import</span> math

<span class="kw">class</span> <span class="cl">Forma</span>(ABC):
    <span class="kw">@abstractmethod</span>
    <span class="kw">def</span> <span class="fn">area</span>(self): ...

<span class="kw">class</span> <span class="cl">Circulo</span>(<span class="cl">Forma</span>):
    <span class="kw">def</span> <span class="fn">__init__</span>(self, r): self.r = r
    <span class="kw">def</span> <span class="fn">area</span>(self): <span class="kw">return</span> math.pi * self.r ** 2

<span class="kw">class</span> <span class="cl">Rectangulo</span>(<span class="cl">Forma</span>):
    <span class="kw">def</span> <span class="fn">__init__</span>(self, w, h): self.w = w; self.h = h
    <span class="kw">def</span> <span class="fn">area</span>(self): <span class="kw">return</span> self.w * self.h

<span class="cm"># Uso polimórfico</span>
formas = [<span class="cl">Circulo</span>(5), <span class="cl">Rectangulo</span>(4, 6)]
<span class="kw">for</span> f <span class="kw">in</span> formas:
    print(f.<span class="fn">area</span>())</code></pre></div>
          <div class="keypoints"><h4>🔑 Puntos clave</h4><ul>
            <li>Encapsulamiento protege la integridad del estado.</li>
            <li>Herencia permite reutilización jerárquica de código.</li>
            <li>Polimorfismo permite extensión sin modificar el código cliente.</li>
            <li>Prefiere composición sobre herencia cuando sea posible.</li>
          </ul></div>
        </div>`,
      },
      {
        title: "Interfaces y Composición",
        quiz: {
          q: "¿Cuál es la ventaja principal de usar composición sobre herencia?",
          opts: [
            "Permite usar más clases abstractas",
            "Genera mayor acoplamiento entre clases",
            "Permite cambiar comportamiento en tiempo de ejecución sin modificar la clase",
            "Elimina la necesidad de constructores",
          ],
          ans: 2,
          exp: "La composición delega comportamiento a objetos colaboradores que pueden sustituirse en tiempo de ejecución, haciendo el diseño mucho más flexible que la herencia estática.",
        },
        html: () => `<div class="step-content">
          <div class="step-intro">Las <strong>interfaces</strong> definen contratos sin implementación. La <strong>composición</strong> construye objetos complejos combinando objetos simples — un patrón más flexible que la herencia.</div>
          <h3>Interfaces como Contratos (ABC)</h3>
          <div class="code-block"><div class="code-block-header"><span class="code-lang">Python</span></div><pre><code><span class="kw">from</span> abc <span class="kw">import</span> ABC, abstractmethod

<span class="kw">class</span> <span class="cl">Notificable</span>(ABC):  <span class="cm"># interfaz / contrato</span>
    <span class="kw">@abstractmethod</span>
    <span class="kw">def</span> <span class="fn">enviar_notificacion</span>(self, mensaje: str): ...

<span class="kw">class</span> <span class="cl">NotifEmail</span>(<span class="cl">Notificable</span>):
    <span class="kw">def</span> <span class="fn">enviar_notificacion</span>(self, m):
        print(<span class="st">f"Email: {m}"</span>)

<span class="kw">class</span> <span class="cl">NotifSMS</span>(<span class="cl">Notificable</span>):
    <span class="kw">def</span> <span class="fn">enviar_notificacion</span>(self, m):
        print(<span class="st">f"SMS: {m}"</span>)</code></pre></div>
          <h3>Composición — "Tiene-Un"</h3>
          <div class="code-block"><div class="code-block-header"><span class="code-lang">Python</span></div><pre><code><span class="kw">class</span> <span class="cl">Pedido</span>:
    <span class="kw">def</span> <span class="fn">__init__</span>(self, notificador: <span class="cl">Notificable</span>):
        self.__notificador = notificador  <span class="cm"># composición</span>

    <span class="kw">def</span> <span class="fn">confirmar</span>(self):
        <span class="cm"># lógica del pedido...</span>
        self.__notificador.<span class="fn">enviar_notificacion</span>(<span class="st">"Pedido confirmado"</span>)</code></pre></div>
          <table class="compare-table"><tr><th>Criterio</th><th>Herencia</th><th>Composición</th></tr>
            <tr><td>Acoplamiento</td><td>Alto (en tiempo de compilación)</td><td>Bajo (en tiempo de ejecución)</td></tr>
            <tr><td>Flexibilidad</td><td>Rígido</td><td>Muy flexible</td></tr>
            <tr><td>Reutilización</td><td>Reutiliza código padre</td><td>Reutiliza comportamiento delegado</td></tr>
            <tr><td>Regla</td><td>"es-un"</td><td>"tiene-un"</td></tr>
          </table>
          <div class="keypoints"><h4>🔑 Puntos clave</h4><ul>
            <li>Las interfaces permiten el polimorfismo sin acoplamiento a implementaciones concretas.</li>
            <li>Favorece composición sobre herencia para mayor flexibilidad.</li>
            <li>Una clase puede implementar múltiples interfaces pero solo heredar una clase.</li>
          </ul></div>
        </div>`,
      },
    ],
  },

  /* ═══════════════════ 2. PRINCIPIOS ═══════════════════ */
  {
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
            <div class="concept-box info"><h4>📝 Logging & Monitoring</h4><p>Observabilidad total del sistema para detectar y resolver problemas rápidamente.</p></div>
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
  },

  /* ═══════════════════ 3. DIAGRAMAS DE CLASES ═══════════════════ */
  {
    id: "clases",
    title: "Diagramas de Clases",
    icon: "📐",
    color: "#06b6d4",
    desc: "Notación UML para clases, atributos, métodos y las relaciones entre ellos.",
    steps: [
      {
        title: "Clases, Atributos y Métodos",
        quiz: {
          q: "¿Qué símbolo UML representa un atributo o método PRIVADO?",
          opts: ["+ (más)", "# (hash)", "- (menos)", "~ (tilde)"],
          ans: 2,
          exp: "En UML: - indica privado, + indica público, # indica protegido y ~ indica visibilidad de paquete.",
        },
        html: () => `<div class="step-content">
          <div class="step-intro">El <strong>Diagrama de Clases</strong> es el diagrama estructural más usado en UML. Muestra la estructura estática del sistema.</div>
          <h3>Notación de una Clase UML</h3>
          <div class="diagram-wrap"><h4>Estructura de una Clase</h4>
            <svg viewBox="0 0 320 200" class="diagram-svg" role="img" aria-label="Notación clase UML">
              <rect x="60" y="20" width="200" height="160" rx="6" fill="white" stroke="#2563eb" stroke-width="2"/>
              <!-- Name -->
              <rect x="60" y="20" width="200" height="40" rx="6" fill="#dbeafe"/>
              <text x="160" y="33" text-anchor="middle" font-size="11" fill="#1e40af" font-weight="700">«Nombre Clase»</text>
              <text x="160" y="52" text-anchor="middle" font-size="10" fill="#3b82f6">NombreClase</text>
              <!-- Attributes -->
              <line x1="60" y1="60" x2="260" y2="60" stroke="#2563eb" stroke-width="1.5"/>
              <text x="70" y="80" font-size="10" fill="#374151">- atributo1: Tipo</text>
              <text x="70" y="98" font-size="10" fill="#374151">+ atributo2: Tipo</text>
              <text x="70" y="116" font-size="10" fill="#374151"># atributo3: Tipo</text>
              <!-- Methods -->
              <line x1="60" y1="125" x2="260" y2="125" stroke="#2563eb" stroke-width="1.5"/>
              <text x="70" y="145" font-size="10" fill="#374151">+ metodo1(): void</text>
              <text x="70" y="163" font-size="10" fill="#374151">- metodo2(p: Tipo): Tipo</text>
              <!-- Labels -->
              <text x="270" y="45" font-size="9" fill="#6b7280" font-style="italic">Nombre</text>
              <text x="270" y="95" font-size="9" fill="#6b7280" font-style="italic">Atributos</text>
              <text x="270" y="155" font-size="9" fill="#6b7280" font-style="italic">Métodos</text>
            </svg>
          </div>
          <h3>Visibilidad</h3>
          <table class="compare-table">
            <tr><th>Símbolo</th><th>Visibilidad</th><th>Acceso</th></tr>
            <tr><td><strong>+</strong></td><td>Public</td><td>Cualquier clase</td></tr>
            <tr><td><strong>-</strong></td><td>Private</td><td>Solo la propia clase</td></tr>
            <tr><td><strong>#</strong></td><td>Protected</td><td>Clase y subclases</td></tr>
            <tr><td><strong>~</strong></td><td>Package</td><td>Clases del mismo paquete</td></tr>
          </table>
          <div class="keypoints"><h4>🔑 Puntos clave</h4><ul>
            <li>Los atributos van en la segunda sección, los métodos en la tercera.</li>
            <li>Los métodos estáticos se subrayan en UML.</li>
            <li>Las clases abstractas se escriben en <em>cursiva</em> o con «abstract».</li>
            <li>Los constructores se representan como métodos con el mismo nombre de la clase.</li>
          </ul></div>
        </div>`,
      },
      {
        title: "Relaciones entre Clases",
        quiz: {
          q: 'En un diagrama de clases, ¿qué tipo de relación representa que un Pedido "contiene" Líneas de Pedido y si el Pedido se elimina, las líneas también se eliminan?',
          opts: [
            "Asociación simple",
            "Dependencia",
            "Agregación",
            "Composición",
          ],
          ans: 3,
          exp: "La composición es una asociación fuerte donde el ciclo de vida de las partes depende del todo. Si el contenedor se destruye, sus partes también desaparecen.",
        },
        html: () => `<div class="step-content">
          <div class="step-intro">Las relaciones entre clases son el corazón del diagrama de clases. Hay cinco tipos principales y cada uno tiene una notación UML específica.</div>
          <div class="diagram-wrap"><h4>Tipos de Relaciones UML</h4>
            <svg viewBox="0 0 560 340" class="diagram-svg" role="img" aria-label="Tipos de relaciones UML">
              <!-- Asociación -->
              <rect x="30" y="20" width="90" height="40" rx="5" fill="#dbeafe" stroke="#2563eb" stroke-width="1.5"/>
              <text x="75" y="44" text-anchor="middle" font-size="11" fill="#1e40af" font-weight="600">Clase A</text>
              <line x1="120" y1="40" x2="200" y2="40" stroke="#374151" stroke-width="1.5"/>
              <rect x="200" y="20" width="90" height="40" rx="5" fill="#dbeafe" stroke="#2563eb" stroke-width="1.5"/>
              <text x="245" y="44" text-anchor="middle" font-size="11" fill="#1e40af" font-weight="600">Clase B</text>
              <text x="160" y="15" text-anchor="middle" font-size="10" fill="#6b7280">Asociación (línea simple)</text>
              <!-- Agregación -->
              <rect x="30" y="90" width="90" height="40" rx="5" fill="#fef3c7" stroke="#d97706" stroke-width="1.5"/>
              <text x="75" y="114" text-anchor="middle" font-size="11" fill="#92400e" font-weight="600">Todo</text>
              <line x1="120" y1="110" x2="200" y2="110" stroke="#374151" stroke-width="1.5"/>
              <polygon points="120,110 132,104 144,110 132,116" fill="white" stroke="#374151" stroke-width="1.5"/>
              <rect x="200" y="90" width="90" height="40" rx="5" fill="#fef3c7" stroke="#d97706" stroke-width="1.5"/>
              <text x="245" y="114" text-anchor="middle" font-size="11" fill="#92400e" font-weight="600">Parte</text>
              <text x="160" y="85" text-anchor="middle" font-size="10" fill="#6b7280">Agregación (rombo vacío)</text>
              <!-- Composición -->
              <rect x="30" y="160" width="90" height="40" rx="5" fill="#dcfce7" stroke="#16a34a" stroke-width="1.5"/>
              <text x="75" y="184" text-anchor="middle" font-size="11" fill="#14532d" font-weight="600">Pedido</text>
              <line x1="120" y1="180" x2="200" y2="180" stroke="#374151" stroke-width="1.5"/>
              <polygon points="120,180 132,174 144,180 132,186" fill="#374151" stroke="#374151" stroke-width="1.5"/>
              <rect x="200" y="160" width="90" height="40" rx="5" fill="#dcfce7" stroke="#16a34a" stroke-width="1.5"/>
              <text x="245" y="184" text-anchor="middle" font-size="11" fill="#14532d" font-weight="600">LineaPedido</text>
              <text x="160" y="155" text-anchor="middle" font-size="10" fill="#6b7280">Composición (rombo relleno)</text>
              <!-- Herencia -->
              <rect x="30" y="230" width="90" height="40" rx="5" fill="#ede9fe" stroke="#7c3aed" stroke-width="1.5"/>
              <text x="75" y="254" text-anchor="middle" font-size="11" fill="#4c1d95" font-weight="600">Animal</text>
              <line x1="120" y1="250" x2="200" y2="250" stroke="#374151" stroke-width="1.5"/>
              <polygon points="200,250 188,244 188,256" fill="white" stroke="#374151" stroke-width="1.5"/>
              <rect x="200" y="230" width="90" height="40" rx="5" fill="#ede9fe" stroke="#7c3aed" stroke-width="1.5"/>
              <text x="245" y="254" text-anchor="middle" font-size="11" fill="#4c1d95" font-weight="600">Perro</text>
              <text x="160" y="225" text-anchor="middle" font-size="10" fill="#6b7280">Herencia (flecha vacía)</text>
              <!-- Dependencia -->
              <rect x="30" y="300" width="90" height="30" rx="5" fill="#fee2e2" stroke="#dc2626" stroke-width="1.5"/>
              <text x="75" y="319" text-anchor="middle" font-size="11" fill="#7f1d1d" font-weight="600">Clase X</text>
              <line x1="120" y1="315" x2="200" y2="315" stroke="#374151" stroke-width="1.5" stroke-dasharray="5,3"/>
              <polygon points="200,315 188,310 188,320" fill="#374151"/>
              <rect x="200" y="300" width="90" height="30" rx="5" fill="#fee2e2" stroke="#dc2626" stroke-width="1.5"/>
              <text x="245" y="319" text-anchor="middle" font-size="11" fill="#7f1d1d" font-weight="600">Clase Y</text>
              <text x="160" y="295" text-anchor="middle" font-size="10" fill="#6b7280">Dependencia (flecha punteada)</text>
            </svg>
          </div>
          <div class="keypoints"><h4>🔑 Puntos clave</h4><ul>
            <li><strong>Asociación:</strong> relación estructural genérica entre dos clases.</li>
            <li><strong>Agregación:</strong> "contiene" pero las partes pueden existir solas.</li>
            <li><strong>Composición:</strong> "contiene" y las partes no existen sin el todo.</li>
            <li><strong>Herencia/Generalización:</strong> relación "es-un".</li>
            <li><strong>Dependencia:</strong> una clase usa temporalmente a otra.</li>
          </ul></div>
        </div>`,
      },
    ],
  },

  /* ═══════════════════ 4. PATRONES GOF ═══════════════════ */
  {
    id: "gof",
    title: "Patrones de Diseño GOF",
    icon: "🧩",
    color: "#f97316",
    desc: "Los 23 patrones clásicos de Gang of Four: Singleton, Factory, Strategy, Command y más.",
    steps: [
      {
        title: "Patrones Creacionales: Singleton y Factory",
        quiz: {
          q: "¿Cuál es el propósito del patrón Singleton?",
          opts: [
            "Crear múltiples instancias de una clase de forma eficiente",
            "Garantizar que una clase tenga exactamente una instancia y proporcionar acceso global a ella",
            "Separar la creación de objetos de su implementación concreta",
            "Definir una interfaz para crear familias de objetos",
          ],
          ans: 1,
          exp: "Singleton asegura que solo exista una instancia de la clase en toda la aplicación y provee un punto de acceso global a ella, útil para configuraciones, conexiones y logs.",
        },
        html: () => `<div class="step-content">
          <div class="step-intro">Los <strong>Patrones Creacionales</strong> abstraen el proceso de instanciación de objetos, haciéndolo independiente de la representación concreta.</div>
          <h3>Singleton</h3>
          <p>Garantiza que solo exista <strong>una instancia</strong> de una clase y provee acceso global a ella.</p>
          <div class="code-block"><div class="code-block-header"><span class="code-lang">Python</span></div><pre><code><span class="kw">class</span> <span class="cl">Configuracion</span>:
    _instancia = <span class="kw">None</span>

    <span class="kw">def</span> <span class="fn">__new__</span>(cls):
        <span class="kw">if</span> cls._instancia <span class="kw">is None</span>:
            cls._instancia = <span class="kw">super</span>().<span class="fn">__new__</span>(cls)
        <span class="kw">return</span> cls._instancia

<span class="cm"># Uso</span>
a = <span class="cl">Configuracion</span>()
b = <span class="cl">Configuracion</span>()
print(a <span class="kw">is</span> b)  <span class="cm"># True — misma instancia</span></code></pre></div>
          <h3>Factory Method</h3>
          <p>Define una interfaz para crear objetos, pero deja a las subclases decidir qué clase instanciar.</p>
          <div class="code-block"><div class="code-block-header"><span class="code-lang">Python</span></div><pre><code><span class="kw">from</span> abc <span class="kw">import</span> ABC, abstractmethod

<span class="kw">class</span> <span class="cl">Transporte</span>(ABC):
    <span class="kw">@abstractmethod</span>
    <span class="kw">def</span> <span class="fn">entregar</span>(self): ...

<span class="kw">class</span> <span class="cl">Camion</span>(<span class="cl">Transporte</span>):
    <span class="kw">def</span> <span class="fn">entregar</span>(self): print(<span class="st">"Entrega terrestre"</span>)

<span class="kw">class</span> <span class="cl">Barco</span>(<span class="cl">Transporte</span>):
    <span class="kw">def</span> <span class="fn">entregar</span>(self): print(<span class="st">"Entrega marítima"</span>)

<span class="kw">class</span> <span class="cl">Logistica</span>(ABC):
    <span class="kw">@abstractmethod</span>
    <span class="kw">def</span> <span class="fn">crear_transporte</span>(self): ...  <span class="cm"># Factory Method</span>

<span class="kw">class</span> <span class="cl">LogisticaTerrestre</span>(<span class="cl">Logistica</span>):
    <span class="kw">def</span> <span class="fn">crear_transporte</span>(self): <span class="kw">return</span> <span class="cl">Camion</span>()</code></pre></div>
          <div class="keypoints"><h4>🔑 Puntos clave</h4><ul>
            <li>Singleton es útil para configuraciones, logs y conexiones a BD.</li>
            <li>Singleton debe implementarse con cuidado en entornos multi-hilo (usar <code>synchronized</code> o lazy holder).</li>
            <li>Factory Method desacopla la creación del uso del objeto.</li>
            <li>Abstract Factory crea familias de objetos relacionados.</li>
          </ul></div>
        </div>`,
      },
      {
        title: "Patrones de Comportamiento: Strategy, Command, Iterator",
        quiz: {
          q: "¿Qué patrón permite cambiar el algoritmo de ordenación de una lista en tiempo de ejecución sin modificar la clase que la ordena?",
          opts: ["Command", "Iterator", "Facade", "Strategy"],
          ans: 3,
          exp: "Strategy define una familia de algoritmos, los encapsula en clases separadas y los hace intercambiables. La clase cliente delega el trabajo al objeto Strategy actual.",
        },
        html: () => `<div class="step-content">
          <div class="step-intro">Los <strong>Patrones de Comportamiento</strong> se enfocan en la comunicación y asignación de responsabilidades entre objetos.</div>
          <h3>Strategy — Algoritmos Intercambiables</h3>
          <div class="code-block"><div class="code-block-header"><span class="code-lang">Python</span></div><pre><code><span class="kw">from</span> abc <span class="kw">import</span> ABC, abstractmethod

<span class="kw">class</span> <span class="cl">OrdenStrategy</span>(ABC):
    <span class="kw">@abstractmethod</span>
    <span class="kw">def</span> <span class="fn">ordenar</span>(self, datos: list): ...

<span class="kw">class</span> <span class="cl">BubbleSort</span>(<span class="cl">OrdenStrategy</span>):
    <span class="kw">def</span> <span class="fn">ordenar</span>(self, datos): ...

<span class="kw">class</span> <span class="cl">QuickSort</span>(<span class="cl">OrdenStrategy</span>):
    <span class="kw">def</span> <span class="fn">ordenar</span>(self, datos): ...

<span class="kw">class</span> <span class="cl">Sorter</span>:
    <span class="kw">def</span> <span class="fn">__init__</span>(self): self.estrategia = <span class="kw">None</span>
    <span class="kw">def</span> <span class="fn">set_estrategia</span>(self, e: <span class="cl">OrdenStrategy</span>): self.estrategia = e
    <span class="kw">def</span> <span class="fn">ejecutar</span>(self, datos): self.estrategia.<span class="fn">ordenar</span>(datos)</code></pre></div>
          <h3>Command — Encapsulación de Acciones</h3>
          <p>Encapsula una solicitud como un objeto, permitiendo parametrizar, encolar y deshacer operaciones.</p>
          <div class="box-grid">
            <div class="concept-box info"><h4>📋 Componentes</h4><ul><li><strong>Command</strong>: interfaz con <code>execute()</code></li><li><strong>ConcreteCommand</strong>: implementa la acción</li><li><strong>Invoker</strong>: ejecuta el comando</li><li><strong>Receiver</strong>: realiza el trabajo real</li></ul></div>
            <div class="concept-box good"><h4>✅ Usos</h4><ul><li>Deshacer/Rehacer (undo/redo)</li><li>Colas de transacciones</li><li>Macros y scripts</li><li>Operaciones asíncronas</li></ul></div>
          </div>
          <h3>Facade — Interfaz Simplificada</h3>
          <p>Proporciona una interfaz simple a un subsistema complejo, reduciendo la dependencia de los clientes con los componentes internos.</p>
          <div class="code-block"><div class="code-block-header"><span class="code-lang">Python</span></div><pre><code><span class="kw">class</span> <span class="cl">SistemaPago</span>:  <span class="cm"># Facade</span>
    <span class="kw">def</span> <span class="fn">__init__</span>(self):
        self.__validador = <span class="cl">Validador</span>()
        self.__banco = <span class="cl">Banco</span>()
        self.__notif = <span class="cl">Notificador</span>()

    <span class="kw">def</span> <span class="fn">pagar</span>(self, tarjeta: str, monto: float):
        self.__validador.<span class="fn">validar</span>(tarjeta)
        self.__banco.<span class="fn">cobrar</span>(tarjeta, monto)
        self.__notif.<span class="fn">confirmar</span>(monto)</code></pre></div>
          <div class="keypoints"><h4>🔑 Puntos clave</h4><ul>
            <li>Strategy es el patrón más usado para eliminar condicionales tipo if/switch.</li>
            <li>Command facilita la implementación de undo/redo en editores.</li>
            <li>Iterator abstrae el recorrido de colecciones.</li>
            <li>Facade reduce el acoplamiento entre capas del sistema.</li>
          </ul></div>
        </div>`,
      },
    ],
  },

  /* ═══════════════════ 5. ARQUITECTURA DE SOFTWARE ═══════════════════ */
  {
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
  },

  /* ═══════════════════ 6. SOA ═══════════════════ */
  {
    id: "soa",
    title: "Arquitectura Orientada a Servicios",
    icon: "🔌",
    color: "#0ea5e9",
    desc: "SOA, REST, GraphQL, APIs y servicios distribuidos.",
    steps: [
      {
        title: "SOA, REST y GraphQL",
        quiz: {
          q: "¿Cuál es la principal diferencia entre REST y GraphQL?",
          opts: [
            "REST es más rápido que GraphQL",
            "GraphQL permite al cliente especificar exactamente qué datos necesita, evitando over-fetching",
            "REST usa JSON y GraphQL usa XML",
            "GraphQL no soporta autenticación",
          ],
          ans: 1,
          exp: "GraphQL permite que el cliente defina la forma exacta de la respuesta en la consulta, lo que elimina el over-fetching (recibir datos de más) y el under-fetching (necesitar varias peticiones).",
        },
        html: () => `<div class="step-content">
          <div class="step-intro"><strong>SOA</strong> (Service-Oriented Architecture) organiza el software como un conjunto de servicios interoperables. <strong>REST</strong> y <strong>GraphQL</strong> son los estilos dominantes para exponer APIs.</div>
          <h3>SOA — Principios</h3>
          <div class="box-grid">
            <div class="concept-box info"><h4>📦 Contrato</h4><p>El servicio define su interfaz (WSDL, OpenAPI) de forma independiente a la implementación.</p></div>
            <div class="concept-box info"><h4>🔌 Acoplamiento débil</h4><p>Los consumidores dependen del contrato, no de la implementación.</p></div>
            <div class="concept-box info"><h4>♻️ Reusabilidad</h4><p>Un servicio puede ser consumido por múltiples clientes.</p></div>
            <div class="concept-box info"><h4>🔍 Descubrimiento</h4><p>Los servicios se registran en un repositorio para ser encontrados.</p></div>
          </div>
          <h3>REST vs GraphQL</h3>
          <table class="compare-table">
            <tr><th>Aspecto</th><th>REST</th><th>GraphQL</th></tr>
            <tr><td>Endpoints</td><td>Múltiples (/usuarios, /pedidos)</td><td>Un solo endpoint (/graphql)</td></tr>
            <tr><td>Over-fetching</td><td>Común</td><td>Eliminado</td></tr>
            <tr><td>Versionado</td><td>/v1/, /v2/</td><td>Deprecación de campos</td></tr>
            <tr><td>Caché</td><td>HTTP nativo</td><td>Requiere configuración</td></tr>
            <tr><td>Curva de aprendizaje</td><td>Baja</td><td>Media</td></tr>
          </table>
          <h3>Ejemplo REST vs GraphQL</h3>
          <div class="code-block"><div class="code-block-header"><span class="code-lang">GraphQL Query</span></div><pre><code><span class="cm"># Solicita exactamente lo que necesitas</span>
query {
  usuario(id: <span class="st">"42"</span>) {
    nombre
    email
    pedidos {
      id
      total
    }
  }
}</code></pre></div>
          <div class="keypoints"><h4>🔑 Puntos clave</h4><ul>
            <li>REST es el estándar para APIs públicas por su simplicidad y caché HTTP.</li>
            <li>GraphQL es ideal para clientes con necesidades variables (apps móviles, SPAs).</li>
            <li>SOA y microservicios no son lo mismo: SOA tiende a usar ESB centralizado.</li>
            <li>Todas las APIs deben estar aseguradas con autenticación (OAuth2/JWT) y autorización.</li>
          </ul></div>
        </div>`,
      },
    ],
  },

  /* ═══════════════════ 7. MICROSERVICIOS ═══════════════════ */
  {
    id: "micro",
    title: "Microservicios y Serverless",
    icon: "⚡",
    color: "#f59e0b",
    desc: "Arquitectura de microservicios, contenedores Docker y funciones serverless.",
    steps: [
      {
        title: "Microservicios: Conceptos y Contenedores",
        quiz: {
          q: "¿Qué tecnología permite empaquetar un microservicio con todas sus dependencias para ejecutarlo en cualquier entorno?",
          opts: ["Maven", "Docker", "Jenkins", "Kubernetes"],
          ans: 1,
          exp: "Docker crea contenedores que empaquetan la aplicación con todas sus dependencias (SO, librerías, configuración), garantizando que el servicio funcione igual en desarrollo, pruebas y producción.",
        },
        html: () => `<div class="step-content">
          <div class="step-intro">Los <strong>microservicios</strong> descomponen una aplicación en servicios pequeños e independientes. Cada servicio tiene su propia base de datos y se despliega de forma autónoma.</div>
          <h3>Principios de Microservicios</h3>
          <div class="box-grid">
            <div class="concept-box good"><h4>✅ Ventajas</h4><ul><li>Despliegue independiente</li><li>Tecnologías heterogéneas</li><li>Escalado selectivo</li><li>Fallos aislados</li></ul></div>
            <div class="concept-box bad"><h4>⚠️ Desafíos</h4><ul><li>Complejidad operacional</li><li>Latencia de red</li><li>Consistencia de datos distribuidos</li><li>Monitoreo más complejo</li></ul></div>
          </div>
          <h3>Docker y Contenedores</h3>
          <div class="code-block"><div class="code-block-header"><span class="code-lang">Dockerfile</span></div><pre><code><span class="kw">FROM</span> openjdk:17-alpine
<span class="kw">WORKDIR</span> /app
<span class="kw">COPY</span> target/servicio-usuario.jar app.jar
<span class="kw">EXPOSE</span> 8080
<span class="kw">ENTRYPOINT</span> [<span class="st">"java"</span>, <span class="st">"-jar"</span>, <span class="st">"app.jar"</span>]</code></pre></div>
          <h3>Serverless — Functions as a Service</h3>
          <div class="box-grid">
            <div class="concept-box info"><h4>☁️ Concepto</h4><p>El proveedor cloud gestiona la infraestructura. El desarrollador solo escribe funciones que se ejecutan bajo demanda.</p></div>
            <div class="concept-box info"><h4>📋 Casos de Uso</h4><p>Procesamiento de eventos, webhooks, tareas programadas, transformación de datos.</p></div>
          </div>
          <div class="keypoints"><h4>🔑 Puntos clave</h4><ul>
            <li>Cada microservicio debe tener una única responsabilidad de negocio.</li>
            <li>La comunicación entre microservicios puede ser síncrona (REST/gRPC) o asíncrona (mensajes).</li>
            <li>Kubernetes orquesta contenedores a escala.</li>
            <li>Serverless reduce costos en cargas de trabajo variables.</li>
          </ul></div>
        </div>`,
      },
    ],
  },

  /* ═══════════════════ 8. DEVOPS ═══════════════════ */
  {
    id: "devops",
    title: "DevOps e Integración Continua",
    icon: "🔄",
    color: "#ef4444",
    desc: "CI/CD, automatización, control de versiones, Docker y despliegue continuo.",
    steps: [
      {
        title: "CI/CD y Pipeline DevOps",
        quiz: {
          q: "¿Qué significa CD en el contexto de DevOps?",
          opts: [
            "Código Dinámico",
            "Continuous Deployment / Continuous Delivery",
            "Central Database",
            "Configuration Design",
          ],
          ans: 1,
          exp: "CD puede significar Continuous Delivery (entrega continua: código listo para producción en cualquier momento) o Continuous Deployment (despliegue automático a producción cuando pasan todas las pruebas).",
        },
        html: () => `<div class="step-content">
          <div class="step-intro"><strong>DevOps</strong> es la cultura y práctica que une Desarrollo (Dev) y Operaciones (Ops) para entregar software de forma rápida, confiable y continua.</div>
          <h3>Pipeline CI/CD</h3>
          <div class="diagram-wrap"><h4>Etapas del Pipeline</h4>
            <svg viewBox="0 0 520 100" class="diagram-svg" role="img" aria-label="Pipeline CI/CD">
              <defs><marker id="arr" markerWidth="8" markerHeight="8" refX="6" refY="3" orient="auto"><path d="M0,0 L0,6 L8,3 z" fill="#374151"/></marker></defs>
              <rect x="10" y="30" width="75" height="40" rx="8" fill="#dbeafe" stroke="#2563eb" stroke-width="1.5"/>
              <text x="47" y="53" text-anchor="middle" font-size="10" fill="#1e40af" font-weight="600">Commit</text>
              <line x1="85" y1="50" x2="105" y2="50" stroke="#374151" stroke-width="1.5" marker-end="url(#arr)"/>
              <rect x="105" y="30" width="75" height="40" rx="8" fill="#dcfce7" stroke="#16a34a" stroke-width="1.5"/>
              <text x="142" y="53" text-anchor="middle" font-size="10" fill="#14532d" font-weight="600">Build</text>
              <line x1="180" y1="50" x2="200" y2="50" stroke="#374151" stroke-width="1.5" marker-end="url(#arr)"/>
              <rect x="200" y="30" width="75" height="40" rx="8" fill="#fef3c7" stroke="#d97706" stroke-width="1.5"/>
              <text x="237" y="53" text-anchor="middle" font-size="10" fill="#92400e" font-weight="600">Test</text>
              <line x1="275" y1="50" x2="295" y2="50" stroke="#374151" stroke-width="1.5" marker-end="url(#arr)"/>
              <rect x="295" y="30" width="75" height="40" rx="8" fill="#ede9fe" stroke="#7c3aed" stroke-width="1.5"/>
              <text x="332" y="53" text-anchor="middle" font-size="10" fill="#4c1d95" font-weight="600">Deploy</text>
              <line x1="370" y1="50" x2="390" y2="50" stroke="#374151" stroke-width="1.5" marker-end="url(#arr)"/>
              <rect x="390" y="30" width="120" height="40" rx="8" fill="#dcfce7" stroke="#16a34a" stroke-width="1.5"/>
              <text x="450" y="48" text-anchor="middle" font-size="10" fill="#14532d" font-weight="600">Producción</text>
              <text x="450" y="62" text-anchor="middle" font-size="9" fill="#16a34a">🚀 Live</text>
            </svg>
          </div>
          <h3>Herramientas DevOps</h3>
          <table class="compare-table">
            <tr><th>Categoría</th><th>Herramientas</th></tr>
            <tr><td>Control de versiones</td><td>Git, GitHub, GitLab, Bitbucket</td></tr>
            <tr><td>CI/CD</td><td>GitHub Actions, Jenkins, GitLab CI, CircleCI</td></tr>
            <tr><td>Contenedores</td><td>Docker, Podman</td></tr>
            <tr><td>Orquestación</td><td>Kubernetes, Docker Swarm</td></tr>
            <tr><td>Monitoreo</td><td>Prometheus, Grafana, Datadog</td></tr>
            <tr><td>IaC</td><td>Terraform, Ansible, Pulumi</td></tr>
          </table>
          <div class="keypoints"><h4>🔑 Puntos clave</h4><ul>
            <li>CI: integrar cambios frecuentemente (al menos una vez al día) con pruebas automatizadas.</li>
            <li>CD: garantizar que el código siempre esté en estado desplegable.</li>
            <li>Infrastructure as Code (IaC) permite versionar la infraestructura igual que el código.</li>
            <li>Shift Left: mover las pruebas y seguridad más cerca del desarrollo.</li>
          </ul></div>
        </div>`,
      },
    ],
  },

  /* ═══════════════════ 9. CLIENTE/SERVIDOR Y MVC ═══════════════════ */
  {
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
  },

  /* ═══════════════════ 10. COMPONENTES ═══════════════════ */
  {
    id: "componentes",
    title: "Diagramas de Componentes",
    icon: "🔧",
    color: "#6366f1",
    desc: "Componentes UML, interfaces requeridas/provistas, dependencias y organización modular.",
    steps: [
      {
        title: "Notación y Relaciones de Componentes",
        quiz: {
          q: '¿Qué representa una interfaz "requerida" en un diagrama de componentes UML?',
          opts: [
            "Un servicio que el componente ofrece a otros",
            "Una dependencia que el componente necesita de otro para funcionar",
            "Una clase abstracta interna del componente",
            "Un puerto de comunicación bidireccional",
          ],
          ans: 1,
          exp: "Una interfaz requerida (representada con un semicírculo o socket) indica que el componente necesita que otro componente le provea ese servicio para poder funcionar correctamente.",
        },
        html: () => `<div class="step-content">
          <div class="step-intro">El <strong>Diagrama de Componentes</strong> muestra la organización física del software en módulos desplegables, sus interfaces y dependencias.</div>
          <h3>Simbología del Diagrama</h3>
          <div class="sym-tabs">
            <div class="sym-tab-bar">
              <button class="sym-tab-btn active" data-tab="elementos">🧩 Elementos</button>
              <button class="sym-tab-btn" data-tab="interfaces">🔌 Interfaces</button>
              <button class="sym-tab-btn" data-tab="relaciones">🔗 Relaciones</button>
              <button class="sym-tab-btn" data-tab="estereotipos">🏷️ Estereotipos</button>
            </div>
            <!-- Panel 1: Elementos Básicos -->
            <div class="sym-tab-panel active" data-tab="elementos">
              <div class="sym-grid">
                <div class="sym-item">
                  <svg viewBox="0 0 120 70" class="sym-svg">
                    <rect x="20" y="10" width="85" height="50" rx="5" fill="#ede9fe" stroke="#7c3aed" stroke-width="2"/>
                    <rect x="8" y="22" width="16" height="10" rx="2" fill="#7c3aed"/>
                    <rect x="8" y="38" width="16" height="10" rx="2" fill="#7c3aed"/>
                    <text x="65" y="31" text-anchor="middle" font-size="8" fill="#4c1d95">«component»</text>
                    <text x="65" y="47" text-anchor="middle" font-size="9" font-weight="700" fill="#4c1d95">MiComponente</text>
                  </svg>
                  <span class="sym-name">Componente</span>
                  <span class="sym-desc">Módulo desplegable con una responsabilidad definida. Lleva el estereotipo «component» y el ícono de dos rectángulos en la esquina.</span>
                </div>
                <div class="sym-item">
                  <svg viewBox="0 0 120 70" class="sym-svg">
                    <rect x="15" y="12" width="85" height="50" rx="5" fill="#ede9fe" stroke="#7c3aed" stroke-width="2"/>
                    <rect x="5" y="24" width="14" height="10" rx="2" fill="#7c3aed"/>
                    <rect x="5" y="40" width="14" height="10" rx="2" fill="#7c3aed"/>
                    <rect x="90" y="30" width="14" height="14" rx="2" fill="white" stroke="#7c3aed" stroke-width="2"/>
                    <text x="52" y="42" text-anchor="middle" font-size="9" fill="#4c1d95">Componente</text>
                  </svg>
                  <span class="sym-name">Puerto</span>
                  <span class="sym-desc">Cuadrado sobre el borde del componente. Punto de interacción formal; puede tener interfaces provistas o requeridas asociadas.</span>
                </div>
                <div class="sym-item">
                  <svg viewBox="0 0 120 70" class="sym-svg">
                    <rect x="20" y="18" width="85" height="45" rx="5" fill="#fef3c7" stroke="#d97706" stroke-width="2"/>
                    <rect x="20" y="6" width="32" height="16" rx="3" fill="#fef3c7" stroke="#d97706" stroke-width="2"/>
                    <rect x="8" y="29" width="14" height="10" rx="2" fill="#d97706"/>
                    <rect x="8" y="45" width="14" height="10" rx="2" fill="#d97706"/>
                    <text x="65" y="33" text-anchor="middle" font-size="8" fill="#92400e">«subsystem»</text>
                    <text x="65" y="48" text-anchor="middle" font-size="9" font-weight="700" fill="#92400e">Subsistema</text>
                  </svg>
                  <span class="sym-name">Subsistema</span>
                  <span class="sym-desc">Agrupa componentes relacionados en una unidad funcional. Tiene la "pestaña" en la esquina superior y el estereotipo «subsystem».</span>
                </div>
                <div class="sym-item">
                  <svg viewBox="0 0 120 70" class="sym-svg">
                    <ellipse cx="60" cy="16" rx="48" ry="12" fill="#dbeafe" stroke="#2563eb" stroke-width="2"/>
                    <rect x="12" y="16" width="96" height="32" fill="#dbeafe" stroke="#2563eb" stroke-width="2"/>
                    <ellipse cx="60" cy="48" rx="48" ry="12" fill="#dbeafe" stroke="#2563eb" stroke-width="2"/>
                    <text x="60" y="38" text-anchor="middle" font-size="9" font-weight="700" fill="#1e40af">«database»</text>
                  </svg>
                  <span class="sym-name">Base de Datos</span>
                  <span class="sym-desc">Cilindro que representa almacenamiento persistente. Usa los estereotipos «database» o «storage» según el contexto.</span>
                </div>
              </div>
            </div>
            <!-- Panel 2: Interfaces -->
            <div class="sym-tab-panel" data-tab="interfaces">
              <div class="sym-grid">
                <div class="sym-item">
                  <svg viewBox="0 0 130 70" class="sym-svg">
                    <rect x="10" y="20" width="60" height="30" rx="5" fill="#ede9fe" stroke="#7c3aed" stroke-width="2"/>
                    <line x1="70" y1="35" x2="95" y2="35" stroke="#374151" stroke-width="2"/>
                    <circle cx="106" cy="35" r="11" fill="none" stroke="#10b981" stroke-width="2.5"/>
                    <text x="106" y="58" text-anchor="middle" font-size="8" fill="#10b981">IServicio</text>
                  </svg>
                  <span class="sym-name">Interfaz Provista</span>
                  <span class="sym-desc">Círculo completo (lollipop). El componente <strong>ofrece</strong> este servicio. Otros componentes pueden conectarse a él.</span>
                </div>
                <div class="sym-item">
                  <svg viewBox="0 0 130 70" class="sym-svg">
                    <rect x="60" y="20" width="60" height="30" rx="5" fill="#fef3c7" stroke="#d97706" stroke-width="2"/>
                    <line x1="60" y1="35" x2="35" y2="35" stroke="#374151" stroke-width="2"/>
                    <path d="M 35 25 A 10 10 0 0 0 35 45" fill="none" stroke="#ef4444" stroke-width="2.5"/>
                    <text x="22" y="58" text-anchor="middle" font-size="8" fill="#ef4444">IServicio</text>
                  </svg>
                  <span class="sym-name">Interfaz Requerida</span>
                  <span class="sym-desc">Semicírculo abierto (socket). El componente <strong>necesita</strong> este servicio de otro componente para poder funcionar.</span>
                </div>
                <div class="sym-item">
                  <svg viewBox="0 0 130 70" class="sym-svg">
                    <rect x="5" y="20" width="42" height="28" rx="4" fill="#ede9fe" stroke="#7c3aed" stroke-width="1.5"/>
                    <line x1="47" y1="34" x2="58" y2="34" stroke="#374151" stroke-width="2"/>
                    <circle cx="67" cy="34" r="9" fill="none" stroke="#10b981" stroke-width="2"/>
                    <path d="M 76 25 A 9 9 0 0 1 76 43" fill="none" stroke="#ef4444" stroke-width="2"/>
                    <line x1="76" y1="34" x2="87" y2="34" stroke="#374151" stroke-width="2"/>
                    <rect x="87" y="20" width="36" height="28" rx="4" fill="#fef3c7" stroke="#d97706" stroke-width="1.5"/>
                  </svg>
                  <span class="sym-name">Conector Ensamblaje</span>
                  <span class="sym-desc">Lollipop encajado en socket. Conecta la interfaz provista de un componente con la requerida de otro, cerrando la dependencia.</span>
                </div>
                <div class="sym-item">
                  <svg viewBox="0 0 130 70" class="sym-svg">
                    <rect x="10" y="18" width="42" height="28" rx="4" fill="#ede9fe" stroke="#7c3aed" stroke-width="1.5"/>
                    <rect x="43" y="27" width="12" height="12" rx="2" fill="white" stroke="#7c3aed" stroke-width="2"/>
                    <line x1="55" y1="33" x2="73" y2="33" stroke="#374151" stroke-width="1.5"/>
                    <rect x="73" y="27" width="12" height="12" rx="2" fill="white" stroke="#d97706" stroke-width="2"/>
                    <rect x="85" y="18" width="35" height="28" rx="4" fill="#fef3c7" stroke="#d97706" stroke-width="1.5"/>
                  </svg>
                  <span class="sym-name">Puerto con Interfaz</span>
                  <span class="sym-desc">Puerto (cuadrado en el borde) conectado mediante una interfaz. Define el contrato exacto del punto de entrada/salida.</span>
                </div>
              </div>
            </div>
            <!-- Panel 3: Relaciones -->
            <div class="sym-tab-panel" data-tab="relaciones">
              <div class="sym-grid">
                <div class="sym-item">
                  <svg viewBox="0 0 130 56" class="sym-svg">
                    <line x1="10" y1="28" x2="100" y2="28" stroke="#374151" stroke-width="2" stroke-dasharray="6,3"/>
                    <polygon points="100,28 88,22 88,34" fill="#374151"/>
                  </svg>
                  <span class="sym-name">Dependencia</span>
                  <span class="sym-desc">Flecha punteada. El componente origen depende del destino. Si el destino cambia, el origen puede verse afectado.</span>
                </div>
                <div class="sym-item">
                  <svg viewBox="0 0 130 56" class="sym-svg">
                    <line x1="10" y1="28" x2="100" y2="28" stroke="#374151" stroke-width="2" stroke-dasharray="6,3"/>
                    <polygon points="100,28 88,22 88,34" fill="#374151"/>
                    <text x="55" y="20" text-anchor="middle" font-size="9" fill="#7c3aed">«use»</text>
                  </svg>
                  <span class="sym-name">Uso</span>
                  <span class="sym-desc">Dependencia con estereotipo «use». Un componente utiliza los servicios de otro sin acoplamiento estructural fuerte.</span>
                </div>
                <div class="sym-item">
                  <svg viewBox="0 0 130 56" class="sym-svg">
                    <line x1="10" y1="28" x2="95" y2="28" stroke="#374151" stroke-width="2" stroke-dasharray="6,3"/>
                    <polygon points="95,28 83,22 83,34" fill="white" stroke="#374151" stroke-width="2"/>
                    <text x="55" y="20" text-anchor="middle" font-size="9" fill="#2563eb">«realize»</text>
                  </svg>
                  <span class="sym-name">Realización</span>
                  <span class="sym-desc">Flecha punteada con triángulo vacío. El componente <strong>implementa</strong> (realiza) una interfaz o especificación abstracta.</span>
                </div>
                <div class="sym-item">
                  <svg viewBox="0 0 130 56" class="sym-svg">
                    <line x1="10" y1="28" x2="110" y2="28" stroke="#374151" stroke-width="2"/>
                    <text x="14" y="22" font-size="10" fill="#374151">1</text>
                    <text x="102" y="22" font-size="10" fill="#374151">*</text>
                  </svg>
                  <span class="sym-name">Asociación con Multiplicidad</span>
                  <span class="sym-desc">Línea sólida con valores (1, *, 0..1, 1..*). Indica cuántas instancias del componente participan en la relación.</span>
                </div>
              </div>
            </div>
            <!-- Panel 4: Estereotipos -->
            <div class="sym-tab-panel" data-tab="estereotipos">
              <div class="sym-grid">
                <div class="sym-item">
                  <svg viewBox="0 0 120 62" class="sym-svg">
                    <rect x="16" y="10" width="88" height="42" rx="5" fill="#ede9fe" stroke="#7c3aed" stroke-width="2"/>
                    <rect x="4" y="22" width="14" height="10" rx="2" fill="#7c3aed"/>
                    <rect x="4" y="38" width="14" height="10" rx="2" fill="#7c3aed"/>
                    <text x="64" y="29" text-anchor="middle" font-size="8" fill="#4c1d95">«component»</text>
                    <text x="64" y="43" text-anchor="middle" font-size="9" fill="#4c1d95">MiComp</text>
                  </svg>
                  <span class="sym-name">«component»</span>
                  <span class="sym-desc">Elemento modular con interfaz bien definida. Base del diagrama. Puede ser un servicio, librería, módulo o microservicio.</span>
                </div>
                <div class="sym-item">
                  <svg viewBox="0 0 120 62" class="sym-svg">
                    <rect x="16" y="10" width="88" height="42" rx="5" fill="#fef3c7" stroke="#d97706" stroke-width="2"/>
                    <rect x="4" y="22" width="14" height="10" rx="2" fill="#d97706"/>
                    <rect x="4" y="38" width="14" height="10" rx="2" fill="#d97706"/>
                    <text x="64" y="29" text-anchor="middle" font-size="8" fill="#92400e">«subsystem»</text>
                    <text x="64" y="43" text-anchor="middle" font-size="9" fill="#92400e">Facturación</text>
                  </svg>
                  <span class="sym-name">«subsystem»</span>
                  <span class="sym-desc">Agrupación de componentes que forman una unidad funcional mayor. Puede expandirse para mostrar su estructura interna.</span>
                </div>
                <div class="sym-item">
                  <svg viewBox="0 0 120 62" class="sym-svg">
                    <rect x="16" y="10" width="88" height="42" rx="5" fill="#dcfce7" stroke="#16a34a" stroke-width="2"/>
                    <rect x="4" y="22" width="14" height="10" rx="2" fill="#16a34a"/>
                    <rect x="4" y="38" width="14" height="10" rx="2" fill="#16a34a"/>
                    <text x="64" y="29" text-anchor="middle" font-size="8" fill="#14532d">«artifact»</text>
                    <text x="64" y="43" text-anchor="middle" font-size="9" fill="#14532d">app.war</text>
                  </svg>
                  <span class="sym-name">«artifact»</span>
                  <span class="sym-desc">Archivo físico desplegable: .jar, .war, .dll, .exe. Se asocia al diagrama de despliegue para indicar qué artefacto se instala.</span>
                </div>
                <div class="sym-item">
                  <svg viewBox="0 0 120 62" class="sym-svg">
                    <rect x="16" y="10" width="88" height="42" rx="5" fill="#fee2e2" stroke="#dc2626" stroke-width="2"/>
                    <rect x="4" y="22" width="14" height="10" rx="2" fill="#dc2626"/>
                    <rect x="4" y="38" width="14" height="10" rx="2" fill="#dc2626"/>
                    <text x="64" y="29" text-anchor="middle" font-size="8" fill="#7f1d1d">«interface»</text>
                    <text x="64" y="43" text-anchor="middle" font-size="9" fill="#7f1d1d">IServicio</text>
                  </svg>
                  <span class="sym-name">«interface»</span>
                  <span class="sym-desc">Define el contrato que un componente provee o requiere. Puede representarse con esta notación o con el símbolo lollipop.</span>
                </div>
                <div class="sym-item">
                  <svg viewBox="0 0 120 62" class="sym-svg">
                    <rect x="16" y="10" width="88" height="42" rx="5" fill="#dbeafe" stroke="#2563eb" stroke-width="2"/>
                    <rect x="4" y="22" width="14" height="10" rx="2" fill="#2563eb"/>
                    <rect x="4" y="38" width="14" height="10" rx="2" fill="#2563eb"/>
                    <text x="64" y="29" text-anchor="middle" font-size="8" fill="#1e40af">«database»</text>
                    <text x="64" y="43" text-anchor="middle" font-size="9" fill="#1e40af">UsuariosDB</text>
                  </svg>
                  <span class="sym-name">«database»</span>
                  <span class="sym-desc">Componente de almacenamiento persistente (SQL, NoSQL). A menudo representado también como cilindro en el diagrama.</span>
                </div>
                <div class="sym-item">
                  <svg viewBox="0 0 120 62" class="sym-svg">
                    <rect x="16" y="10" width="88" height="42" rx="5" fill="#f1f5f9" stroke="#475569" stroke-width="2"/>
                    <rect x="4" y="22" width="14" height="10" rx="2" fill="#475569"/>
                    <rect x="4" y="38" width="14" height="10" rx="2" fill="#475569"/>
                    <text x="64" y="29" text-anchor="middle" font-size="8" fill="#0f172a">«service»</text>
                    <text x="64" y="43" text-anchor="middle" font-size="9" fill="#0f172a">AuthService</text>
                  </svg>
                  <span class="sym-name">«service»</span>
                  <span class="sym-desc">Servicio sin estado que expone funcionalidad de negocio. Común en arquitecturas SOA y microservicios.</span>
                </div>
              </div>
            </div>
          </div>
          <h3>Ejemplo: Componentes e Interfaces</h3>
          <div class="diagram-wrap"><h4>Interfaz Provista y Requerida</h4>
            <svg viewBox="0 0 480 200" class="diagram-svg" role="img" aria-label="Diagrama de componentes">
              <!-- Componente A -->
              <rect x="30" y="60" width="130" height="80" rx="8" fill="#ede9fe" stroke="#7c3aed" stroke-width="2"/>
              <rect x="20" y="75" width="18" height="12" rx="2" fill="#7c3aed"/>
              <rect x="20" y="103" width="18" height="12" rx="2" fill="#7c3aed"/>
              <text x="95" y="105" text-anchor="middle" font-size="13" fill="#4c1d95" font-weight="700">«component»</text>
              <text x="95" y="122" text-anchor="middle" font-size="11" fill="#4c1d95">ServicioUsuario</text>
              <!-- Interfaz provista -->
              <line x1="160" y1="100" x2="190" y2="100" stroke="#374151" stroke-width="1.5"/>
              <circle cx="198" cy="100" r="10" fill="none" stroke="#10b981" stroke-width="2"/>
              <text x="198" y="125" text-anchor="middle" font-size="9" fill="#10b981">IUsuario</text>
              <text x="175" y="92" font-size="8" fill="#10b981">provista</text>
              <!-- Componente B -->
              <rect x="280" y="60" width="130" height="80" rx="8" fill="#fef3c7" stroke="#d97706" stroke-width="2"/>
              <rect x="270" y="75" width="18" height="12" rx="2" fill="#d97706"/>
              <rect x="270" y="103" width="18" height="12" rx="2" fill="#d97706"/>
              <text x="345" y="105" text-anchor="middle" font-size="13" fill="#92400e" font-weight="700">«component»</text>
              <text x="345" y="122" text-anchor="middle" font-size="11" fill="#92400e">Facturación</text>
              <!-- Interfaz requerida -->
              <line x1="280" y1="100" x2="258" y2="100" stroke="#374151" stroke-width="1.5"/>
              <path d="M 258 90 A 10 10 0 0 0 258 110" fill="none" stroke="#ef4444" stroke-width="2"/>
              <text x="248" y="125" text-anchor="middle" font-size="9" fill="#ef4444">IUsuario</text>
              <text x="264" y="92" font-size="8" fill="#ef4444">requerida</text>
            </svg>
          </div>
          <div class="keypoints"><h4>🔑 Puntos clave</h4><ul>
            <li>Los componentes son unidades desplegables y reemplazables.</li>
            <li>Las interfaces provistas y requeridas hacen explícitas las dependencias.</li>
            <li>Los subsistemas agrupan componentes relacionados.</li>
            <li>Un componente puede contener otros componentes (composición).</li>
          </ul></div>
        </div>`,
      },
    ],
  },

  /* ═══════════════════ 11. DESPLIEGUE ═══════════════════ */
  {
    id: "despliegue",
    title: "Diagramas de Despliegue",
    icon: "🚀",
    color: "#14b8a6",
    desc: "Nodos, artefactos, infraestructura física, distribución del software y ambientes.",
    steps: [
      {
        title: "Nodos, Artefactos y Despliegue",
        quiz: {
          q: '¿Qué representa un "Nodo" en un diagrama de despliegue UML?',
          opts: [
            "Una clase del sistema",
            "Un recurso de hardware o entorno de ejecución de software",
            "Un archivo JAR o WAR",
            "Una base de datos",
          ],
          ans: 1,
          exp: "Un Nodo en UML representa un recurso computacional: un servidor físico, una máquina virtual, un contenedor Docker o cualquier entorno donde se ejecutan artefactos de software.",
        },
        html: () => `<div class="step-content">
          <div class="step-intro">El <strong>Diagrama de Despliegue</strong> muestra cómo el software se distribuye en la infraestructura física o virtual: servidores, contenedores, nubes y dispositivos.</div>
          <h3>Simbología del Diagrama</h3>
          <div class="sym-tabs">
            <div class="sym-tab-bar">
              <button class="sym-tab-btn active" data-tab="nodos">🖥️ Nodos</button>
              <button class="sym-tab-btn" data-tab="artefactos">📦 Artefactos</button>
              <button class="sym-tab-btn" data-tab="relaciones">🔗 Relaciones</button>
              <button class="sym-tab-btn" data-tab="estereotipos">🏷️ Estereotipos</button>
            </div>

            <!-- Panel 1: Nodos -->
            <div class="sym-tab-panel active" data-tab="nodos">
              <div class="sym-grid">
                <div class="sym-item">
                  <svg viewBox="0 0 120 72" class="sym-svg">
                    <polygon points="20,20 100,20 110,10 30,10" fill="#cbd5e1" stroke="#475569" stroke-width="1.5"/>
                    <polygon points="100,20 110,10 110,60 100,70" fill="#94a3b8" stroke="#475569" stroke-width="1.5"/>
                    <rect x="20" y="20" width="80" height="50" rx="3" fill="#f1f5f9" stroke="#475569" stroke-width="1.5"/>
                    <text x="60" y="50" text-anchor="middle" font-size="9" font-weight="700" fill="#1e293b">Servidor</text>
                  </svg>
                  <span class="sym-name">Nodo (genérico)</span>
                  <span class="sym-desc">Cubo 3D que representa cualquier recurso de ejecución: servidor físico, VM, contenedor o dispositivo.</span>
                </div>
                <div class="sym-item">
                  <svg viewBox="0 0 120 72" class="sym-svg">
                    <polygon points="20,20 100,20 110,10 30,10" fill="#bfdbfe" stroke="#2563eb" stroke-width="1.5"/>
                    <polygon points="100,20 110,10 110,60 100,70" fill="#93c5fd" stroke="#2563eb" stroke-width="1.5"/>
                    <rect x="20" y="20" width="80" height="50" rx="3" fill="#dbeafe" stroke="#2563eb" stroke-width="1.5"/>
                    <text x="60" y="36" text-anchor="middle" font-size="7" fill="#1e40af">«device»</text>
                    <text x="60" y="52" text-anchor="middle" font-size="9" font-weight="700" fill="#1e40af">PC / Móvil</text>
                  </svg>
                  <span class="sym-name">Dispositivo «device»</span>
                  <span class="sym-desc">Nodo físico con hardware real: computadora, smartphone, tablet, sensor IoT o cualquier aparato con capacidad de ejecución.</span>
                </div>
                <div class="sym-item">
                  <svg viewBox="0 0 120 72" class="sym-svg">
                    <polygon points="20,20 100,20 110,10 30,10" fill="#d8b4fe" stroke="#7c3aed" stroke-width="1.5"/>
                    <polygon points="100,20 110,10 110,60 100,70" fill="#c084fc" stroke="#7c3aed" stroke-width="1.5"/>
                    <rect x="20" y="20" width="80" height="50" rx="3" fill="#ede9fe" stroke="#7c3aed" stroke-width="1.5"/>
                    <text x="60" y="36" text-anchor="middle" font-size="7" fill="#4c1d95">«executionEnv»</text>
                    <text x="60" y="52" text-anchor="middle" font-size="9" font-weight="700" fill="#4c1d95">JVM / Node</text>
                  </svg>
                  <span class="sym-name">Entorno de Ejecución</span>
                  <span class="sym-desc">«executionEnvironment» — software que hospeda y ejecuta artefactos: JVM, Node.js, Tomcat, IIS. Va anidado dentro de un nodo físico.</span>
                </div>
                <div class="sym-item">
                  <svg viewBox="0 0 120 72" class="sym-svg">
                    <polygon points="20,20 100,20 110,10 30,10" fill="#a7f3d0" stroke="#059669" stroke-width="1.5"/>
                    <polygon points="100,20 110,10 110,60 100,70" fill="#6ee7b7" stroke="#059669" stroke-width="1.5"/>
                    <rect x="20" y="20" width="80" height="50" rx="3" fill="#d1fae5" stroke="#059669" stroke-width="1.5"/>
                    <text x="60" y="36" text-anchor="middle" font-size="7" fill="#064e3b">«container»</text>
                    <text x="60" y="52" text-anchor="middle" font-size="9" font-weight="700" fill="#064e3b">Docker</text>
                  </svg>
                  <span class="sym-name">Contenedor «container»</span>
                  <span class="sym-desc">Unidad de despliegue ligera (Docker, Podman). Incluye código, dependencias y configuración. Portátil entre entornos.</span>
                </div>
                <div class="sym-item">
                  <svg viewBox="0 0 120 72" class="sym-svg">
                    <polygon points="20,20 100,20 110,10 30,10" fill="#fde68a" stroke="#d97706" stroke-width="1.5"/>
                    <polygon points="100,20 110,10 110,60 100,70" fill="#fcd34d" stroke="#d97706" stroke-width="1.5"/>
                    <rect x="20" y="20" width="80" height="50" rx="3" fill="#fef3c7" stroke="#d97706" stroke-width="1.5"/>
                    <text x="60" y="36" text-anchor="middle" font-size="7" fill="#92400e">«cloud»</text>
                    <text x="60" y="52" text-anchor="middle" font-size="9" font-weight="700" fill="#92400e">AWS / Azure</text>
                  </svg>
                  <span class="sym-name">Nodo Nube «cloud»</span>
                  <span class="sym-desc">Infraestructura cloud: AWS, Azure, GCP. Agrupa servicios gestionados (bases de datos, colas, funciones serverless).</span>
                </div>
                <div class="sym-item">
                  <svg viewBox="0 0 120 72" class="sym-svg">
                    <polygon points="20,20 100,20 110,10 30,10" fill="#fecaca" stroke="#dc2626" stroke-width="1.5"/>
                    <polygon points="100,20 110,10 110,60 100,70" fill="#fca5a5" stroke="#dc2626" stroke-width="1.5"/>
                    <rect x="20" y="20" width="80" height="50" rx="3" fill="#fee2e2" stroke="#dc2626" stroke-width="1.5"/>
                    <text x="60" y="36" text-anchor="middle" font-size="7" fill="#7f1d1d">«server»</text>
                    <text x="60" y="52" text-anchor="middle" font-size="9" font-weight="700" fill="#7f1d1d">AppServer</text>
                  </svg>
                  <span class="sym-name">Servidor «server»</span>
                  <span class="sym-desc">Máquina física o virtual dedicada a alojar servicios: servidores web, de aplicaciones, de bases de datos o de mensajería.</span>
                </div>
              </div>
            </div>

            <!-- Panel 2: Artefactos -->
            <div class="sym-tab-panel" data-tab="artefactos">
              <div class="sym-grid">
                <div class="sym-item">
                  <svg viewBox="0 0 120 72" class="sym-svg">
                    <polygon points="72,10 90,28 90,65 30,65 30,10" fill="#dbeafe" stroke="#2563eb" stroke-width="1.5"/>
                    <polygon points="72,10 90,28 72,28" fill="#93c5fd" stroke="#2563eb" stroke-width="1.5"/>
                    <text x="60" y="44" text-anchor="middle" font-size="7" fill="#1e40af">«artifact»</text>
                    <text x="60" y="56" text-anchor="middle" font-size="8" font-weight="700" fill="#1e40af">app.jar</text>
                  </svg>
                  <span class="sym-name">Artefacto «artifact»</span>
                  <span class="sym-desc">Archivo físico desplegable: .jar, .war, .dll, .exe, .zip. Se ubica dentro del nodo donde se despliega.</span>
                </div>
                <div class="sym-item">
                  <svg viewBox="0 0 120 72" class="sym-svg">
                    <polygon points="72,10 90,28 90,65 30,65 30,10" fill="#d1fae5" stroke="#059669" stroke-width="1.5"/>
                    <polygon points="72,10 90,28 72,28" fill="#6ee7b7" stroke="#059669" stroke-width="1.5"/>
                    <text x="60" y="38" text-anchor="middle" font-size="7" fill="#064e3b">«artifact»</text>
                    <text x="60" y="50" text-anchor="middle" font-size="8" font-weight="700" fill="#064e3b">Dockerfile</text>
                    <text x="60" y="61" text-anchor="middle" font-size="7" fill="#064e3b">image:1.0</text>
                  </svg>
                  <span class="sym-name">Imagen Docker</span>
                  <span class="sym-desc">Artefacto de imagen de contenedor. Identifica la versión exacta de la imagen desplegada en cada nodo de contenedor.</span>
                </div>
                <div class="sym-item">
                  <svg viewBox="0 0 120 72" class="sym-svg">
                    <polygon points="72,10 90,28 90,65 30,65 30,10" fill="#fef3c7" stroke="#d97706" stroke-width="1.5"/>
                    <polygon points="72,10 90,28 72,28" fill="#fcd34d" stroke="#d97706" stroke-width="1.5"/>
                    <text x="60" y="38" text-anchor="middle" font-size="7" fill="#92400e">«artifact»</text>
                    <text x="60" y="50" text-anchor="middle" font-size="8" font-weight="700" fill="#92400e">schema.sql</text>
                    <text x="60" y="61" text-anchor="middle" font-size="7" fill="#92400e">script</text>
                  </svg>
                  <span class="sym-name">Script / Configuración</span>
                  <span class="sym-desc">Archivos de configuración o scripts de base de datos (.sql, .yaml, .json, .properties) que se despliegan junto al sistema.</span>
                </div>
                <div class="sym-item">
                  <svg viewBox="0 0 120 72" class="sym-svg">
                    <ellipse cx="60" cy="18" rx="42" ry="10" fill="#ede9fe" stroke="#7c3aed" stroke-width="1.5"/>
                    <rect x="18" y="18" width="84" height="30" fill="#ede9fe" stroke="#7c3aed" stroke-width="1.5"/>
                    <ellipse cx="60" cy="48" rx="42" ry="10" fill="#ede9fe" stroke="#7c3aed" stroke-width="1.5"/>
                    <text x="60" y="37" text-anchor="middle" font-size="8" font-weight="700" fill="#4c1d95">«database»</text>
                  </svg>
                  <span class="sym-name">Base de Datos</span>
                  <span class="sym-desc">Cilindro que representa almacenamiento persistente. Puede ser relacional (PostgreSQL, MySQL) o NoSQL (MongoDB, Redis).</span>
                </div>
              </div>
            </div>

            <!-- Panel 3: Relaciones -->
            <div class="sym-tab-panel" data-tab="relaciones">
              <div class="sym-grid">
                <div class="sym-item">
                  <svg viewBox="0 0 130 60" class="sym-svg">
                    <line x1="10" y1="30" x2="110" y2="30" stroke="#374151" stroke-width="2"/>
                    <circle cx="10" cy="30" r="3" fill="#374151"/>
                    <circle cx="110" cy="30" r="3" fill="#374151"/>
                    <text x="65" y="20" text-anchor="middle" font-size="9" fill="#6b7280">HTTP / TCP</text>
                  </svg>
                  <span class="sym-name">Asociación / Enlace</span>
                  <span class="sym-desc">Línea sólida entre nodos. Representa un canal de comunicación. Se etiqueta con el protocolo usado (HTTP, HTTPS, TCP, JDBC, AMQP).</span>
                </div>
                <div class="sym-item">
                  <svg viewBox="0 0 130 60" class="sym-svg">
                    <line x1="10" y1="30" x2="100" y2="30" stroke="#374151" stroke-width="2" stroke-dasharray="6,3"/>
                    <polygon points="100,30 88,24 88,36" fill="#374151"/>
                    <text x="55" y="20" text-anchor="middle" font-size="9" fill="#7c3aed">«deploy»</text>
                  </svg>
                  <span class="sym-name">Despliegue «deploy»</span>
                  <span class="sym-desc">Flecha punteada de artefacto a nodo. Indica que el artefacto se despliega y ejecuta dentro de ese nodo o entorno de ejecución.</span>
                </div>
                <div class="sym-item">
                  <svg viewBox="0 0 130 60" class="sym-svg">
                    <line x1="10" y1="30" x2="100" y2="30" stroke="#374151" stroke-width="2" stroke-dasharray="6,3"/>
                    <polygon points="100,30 88,24 88,36" fill="white" stroke="#374151" stroke-width="2"/>
                    <text x="55" y="20" text-anchor="middle" font-size="9" fill="#2563eb">«manifest»</text>
                  </svg>
                  <span class="sym-name">Manifestación «manifest»</span>
                  <span class="sym-desc">Relaciona un artefacto con el elemento del modelo que implementa (ej. un .jar manifiesta un componente lógico del diseño).</span>
                </div>
                <div class="sym-item">
                  <svg viewBox="0 0 130 60" class="sym-svg">
                    <rect x="8" y="16" width="40" height="28" rx="4" fill="#ede9fe" stroke="#7c3aed" stroke-width="1.5"/>
                    <text x="28" y="34" text-anchor="middle" font-size="8" fill="#4c1d95">NodoA</text>
                    <rect x="78" y="16" width="40" height="28" rx="4" fill="#dcfce7" stroke="#16a34a" stroke-width="1.5"/>
                    <text x="98" y="34" text-anchor="middle" font-size="8" fill="#14532d">NodoB</text>
                    <line x1="48" y1="30" x2="78" y2="30" stroke="#374151" stroke-width="1.5"/>
                    <text x="63" y="22" text-anchor="middle" font-size="8" fill="#374151">1</text>
                    <text x="63" y="44" text-anchor="middle" font-size="8" fill="#374151">*</text>
                  </svg>
                  <span class="sym-name">Multiplicidad</span>
                  <span class="sym-desc">Valor en los extremos de una asociación: cuántas instancias del nodo participan. Ej. 1 balanceador → * servidores de aplicación.</span>
                </div>
                <div class="sym-item">
                  <svg viewBox="0 0 130 60" class="sym-svg">
                    <rect x="8" y="18" width="50" height="26" rx="4" fill="#fef3c7" stroke="#d97706" stroke-width="1.5"/>
                    <text x="33" y="35" text-anchor="middle" font-size="8" fill="#92400e">NodoA</text>
                    <rect x="72" y="18" width="50" height="26" rx="4" fill="#fef3c7" stroke="#d97706" stroke-width="1.5"/>
                    <text x="97" y="35" text-anchor="middle" font-size="8" fill="#92400e">NodoB</text>
                    <rect x="50" y="22" width="22" height="18" rx="2" fill="white" stroke="#d97706" stroke-width="1.5"/>
                    <text x="61" y="34" text-anchor="middle" font-size="7" fill="#92400e">ruta</text>
                  </svg>
                  <span class="sym-name">Asociación con Puerto</span>
                  <span class="sym-desc">Cuando la comunicación pasa por un puerto específico del nodo (ej. puerto 443, 5432). Se dibuja el cuadrado del puerto en el extremo.</span>
                </div>
              </div>
            </div>

            <!-- Panel 4: Estereotipos -->
            <div class="sym-tab-panel" data-tab="estereotipos">
              <div class="sym-grid">
                <div class="sym-item">
                  <svg viewBox="0 0 120 66" class="sym-svg">
                    <polygon points="20,18 100,18 108,10 28,10" fill="#cbd5e1" stroke="#475569" stroke-width="1.5"/>
                    <polygon points="100,18 108,10 108,55 100,63" fill="#94a3b8" stroke="#475569" stroke-width="1.5"/>
                    <rect x="20" y="18" width="80" height="45" rx="3" fill="#f1f5f9" stroke="#475569" stroke-width="1.5"/>
                    <text x="60" y="33" text-anchor="middle" font-size="7" fill="#334155">«server»</text>
                    <text x="60" y="48" text-anchor="middle" font-size="9" font-weight="700" fill="#334155">WebServer</text>
                  </svg>
                  <span class="sym-name">«server»</span>
                  <span class="sym-desc">Máquina física o virtual que provee servicios a otros nodos. Ej: servidor web, servidor de aplicaciones, servidor de BD.</span>
                </div>
                <div class="sym-item">
                  <svg viewBox="0 0 120 66" class="sym-svg">
                    <polygon points="20,18 100,18 108,10 28,10" fill="#bfdbfe" stroke="#2563eb" stroke-width="1.5"/>
                    <polygon points="100,18 108,10 108,55 100,63" fill="#93c5fd" stroke="#2563eb" stroke-width="1.5"/>
                    <rect x="20" y="18" width="80" height="45" rx="3" fill="#dbeafe" stroke="#2563eb" stroke-width="1.5"/>
                    <text x="60" y="33" text-anchor="middle" font-size="7" fill="#1e40af">«device»</text>
                    <text x="60" y="48" text-anchor="middle" font-size="9" font-weight="700" fill="#1e40af">Smartphone</text>
                  </svg>
                  <span class="sym-name">«device»</span>
                  <span class="sym-desc">Dispositivo de hardware que interactúa con el sistema: celular, tablet, sensor, cámara, impresora o terminal de punto de venta.</span>
                </div>
                <div class="sym-item">
                  <svg viewBox="0 0 120 66" class="sym-svg">
                    <polygon points="20,18 100,18 108,10 28,10" fill="#d8b4fe" stroke="#7c3aed" stroke-width="1.5"/>
                    <polygon points="100,18 108,10 108,55 100,63" fill="#c084fc" stroke="#7c3aed" stroke-width="1.5"/>
                    <rect x="20" y="18" width="80" height="45" rx="3" fill="#ede9fe" stroke="#7c3aed" stroke-width="1.5"/>
                    <text x="60" y="30" text-anchor="middle" font-size="6" fill="#4c1d95">«executionEnvironment»</text>
                    <text x="60" y="46" text-anchor="middle" font-size="9" font-weight="700" fill="#4c1d95">Tomcat 10</text>
                  </svg>
                  <span class="sym-name">«executionEnvironment»</span>
                  <span class="sym-desc">Entorno de software que hospeda artefactos: JVM, Node.js, Tomcat, IIS, Apache. Siempre va anidado dentro de un nodo físico.</span>
                </div>
                <div class="sym-item">
                  <svg viewBox="0 0 120 66" class="sym-svg">
                    <polygon points="20,18 100,18 108,10 28,10" fill="#a7f3d0" stroke="#059669" stroke-width="1.5"/>
                    <polygon points="100,18 108,10 108,55 100,63" fill="#6ee7b7" stroke="#059669" stroke-width="1.5"/>
                    <rect x="20" y="18" width="80" height="45" rx="3" fill="#d1fae5" stroke="#059669" stroke-width="1.5"/>
                    <text x="60" y="33" text-anchor="middle" font-size="7" fill="#064e3b">«container»</text>
                    <text x="60" y="48" text-anchor="middle" font-size="9" font-weight="700" fill="#064e3b">api:v2.1</text>
                  </svg>
                  <span class="sym-name">«container»</span>
                  <span class="sym-desc">Contenedor de software (Docker/OCI). Encapsula una aplicación con todas sus dependencias. Portable y reproducible.</span>
                </div>
                <div class="sym-item">
                  <svg viewBox="0 0 120 66" class="sym-svg">
                    <polygon points="20,18 100,18 108,10 28,10" fill="#fde68a" stroke="#d97706" stroke-width="1.5"/>
                    <polygon points="100,18 108,10 108,55 100,63" fill="#fcd34d" stroke="#d97706" stroke-width="1.5"/>
                    <rect x="20" y="18" width="80" height="45" rx="3" fill="#fef3c7" stroke="#d97706" stroke-width="1.5"/>
                    <text x="60" y="33" text-anchor="middle" font-size="7" fill="#92400e">«cloud»</text>
                    <text x="60" y="48" text-anchor="middle" font-size="9" font-weight="700" fill="#92400e">AWS VPC</text>
                  </svg>
                  <span class="sym-name">«cloud»</span>
                  <span class="sym-desc">Región o servicio de nube pública. Agrupa recursos gestionados: S3, RDS, Lambda, ECS. Delimita la frontera del proveedor cloud.</span>
                </div>
                <div class="sym-item">
                  <svg viewBox="0 0 120 66" class="sym-svg">
                    <polygon points="20,18 100,18 108,10 28,10" fill="#fee2e2" stroke="#dc2626" stroke-width="1.5"/>
                    <polygon points="100,18 108,10 108,55 100,63" fill="#fca5a5" stroke="#dc2626" stroke-width="1.5"/>
                    <rect x="20" y="18" width="80" height="45" rx="3" fill="#fff1f2" stroke="#dc2626" stroke-width="1.5"/>
                    <text x="60" y="33" text-anchor="middle" font-size="7" fill="#7f1d1d">«loadBalancer»</text>
                    <text x="60" y="48" text-anchor="middle" font-size="9" font-weight="700" fill="#7f1d1d">Nginx LB</text>
                  </svg>
                  <span class="sym-name">«loadBalancer»</span>
                  <span class="sym-desc">Distribuye el tráfico entrante entre múltiples instancias de un servidor. Clave para alta disponibilidad y escalabilidad horizontal.</span>
                </div>
              </div>
            </div>
          </div>

          <h3>Ejemplo: Arquitectura 3-Tier</h3>
          <div class="diagram-wrap"><h4>Notación Clásica UML — Cubos 3D</h4>
            <svg viewBox="0 0 570 240" class="diagram-svg" role="img" aria-label="Diagrama de despliegue UML notación clásica">
              <!-- ══ NODO 1: CLIENTE (device) ══ -->
              <!-- cara superior -->
              <polygon points="12,120 26,106 134,106 120,120" fill="#d1d5db" stroke="#374151" stroke-width="1.5"/>
              <!-- cara derecha -->
              <polygon points="120,120 134,106 134,196 120,210" fill="#9ca3af" stroke="#374151" stroke-width="1.5"/>
              <!-- cara frontal -->
              <rect x="12" y="120" width="108" height="90" fill="#f8fafc" stroke="#374151" stroke-width="1.5"/>
              <!-- barra de estereotipo -->
              <rect x="12" y="120" width="108" height="18" fill="#475569"/>
              <text x="66" y="133" text-anchor="middle" font-size="9" fill="white" font-weight="700">«device»</text>
              <!-- nombre del nodo -->
              <text x="66" y="153" text-anchor="middle" font-size="10" font-weight="700" fill="#1e293b">Navegador</text>
              <!-- artefacto interno -->
              <rect x="22" y="159" width="88" height="22" fill="white" stroke="#64748b" stroke-width="1"/>
              <text x="66" y="174" text-anchor="middle" font-size="8" fill="#374151">app.js + CSS</text>

              <!-- ══ CONEXIÓN 1: HTTPS ══ -->
              <line x1="120" y1="165" x2="198" y2="135" stroke="#374151" stroke-width="1.5"/>
              <text x="157" y="143" text-anchor="middle" font-size="9" font-weight="600" fill="#374151">HTTPS</text>

              <!-- ══ NODO 2: WEB SERVER (server) ══ -->
              <!-- cara superior -->
              <polygon points="198,55 212,41 352,41 338,55" fill="#d1d5db" stroke="#374151" stroke-width="1.5"/>
              <!-- cara derecha -->
              <polygon points="338,55 352,41 352,201 338,215" fill="#9ca3af" stroke="#374151" stroke-width="1.5"/>
              <!-- cara frontal -->
              <rect x="198" y="55" width="140" height="160" fill="#f8fafc" stroke="#374151" stroke-width="1.5"/>
              <!-- barra de estereotipo -->
              <rect x="198" y="55" width="140" height="18" fill="#475569"/>
              <text x="268" y="68" text-anchor="middle" font-size="9" fill="white" font-weight="700">«server»</text>
              <!-- nombre del nodo -->
              <text x="268" y="92" text-anchor="middle" font-size="10" font-weight="700" fill="#1e293b">Web Server</text>
              <!-- artefacto 1: nginx -->
              <rect x="210" y="100" width="116" height="26" fill="white" stroke="#64748b" stroke-width="1"/>
              <text x="268" y="117" text-anchor="middle" font-size="8" fill="#374151">nginx:latest</text>
              <!-- artefacto 2: api-service -->
              <rect x="210" y="135" width="116" height="36" fill="white" stroke="#64748b" stroke-width="1"/>
              <text x="268" y="150" text-anchor="middle" font-size="8" fill="#374151">api-service</text>
              <text x="268" y="162" text-anchor="middle" font-size="8" fill="#374151">.jar (Spring)</text>

              <!-- ══ CONEXIÓN 2: JDBC ══ -->
              <line x1="338" y1="135" x2="415" y2="140" stroke="#374151" stroke-width="1.5"/>
              <text x="376" y="130" text-anchor="middle" font-size="9" font-weight="600" fill="#374151">JDBC</text>

              <!-- ══ NODO 3: DB SERVER (server) ══ -->
              <!-- cara superior -->
              <polygon points="415,75 429,61 549,61 535,75" fill="#d1d5db" stroke="#374151" stroke-width="1.5"/>
              <!-- cara derecha -->
              <polygon points="535,75 549,61 549,191 535,205" fill="#9ca3af" stroke="#374151" stroke-width="1.5"/>
              <!-- cara frontal -->
              <rect x="415" y="75" width="120" height="130" fill="#f8fafc" stroke="#374151" stroke-width="1.5"/>
              <!-- barra de estereotipo -->
              <rect x="415" y="75" width="120" height="18" fill="#475569"/>
              <text x="475" y="88" text-anchor="middle" font-size="9" fill="white" font-weight="700">«server»</text>
              <!-- nombre del nodo -->
              <text x="475" y="112" text-anchor="middle" font-size="10" font-weight="700" fill="#1e293b">DB Server</text>
              <!-- cilindro de base de datos -->
              <ellipse cx="475" cy="155" rx="28" ry="7" fill="#d1fae5" stroke="#374151" stroke-width="1.2"/>
              <rect x="447" y="120" width="56" height="35" fill="#d1fae5" stroke="none"/>
              <line x1="447" y1="120" x2="447" y2="155" stroke="#374151" stroke-width="1.2"/>
              <line x1="503" y1="120" x2="503" y2="155" stroke="#374151" stroke-width="1.2"/>
              <ellipse cx="475" cy="120" rx="28" ry="7" fill="#d1fae5" stroke="#374151" stroke-width="1.2"/>
              <text x="475" y="140" text-anchor="middle" font-size="8" fill="#14532d">PostgreSQL</text>
              <text x="475" y="151" text-anchor="middle" font-size="8" fill="#14532d">15.0</text>
            </svg>
          </div>
          <h3>Ambientes de Software</h3>
          <div class="box-grid">
            <div class="concept-box info"><h4>💻 Desarrollo</h4><p>Entorno local del desarrollador. Configuración mínima, datos de prueba.</p></div>
            <div class="concept-box info"><h4>🧪 Pruebas/QA</h4><p>Entorno integrado para pruebas funcionales, de regresión y rendimiento.</p></div>
            <div class="concept-box good"><h4>🚀 Producción</h4><p>Entorno real de usuarios. Alta disponibilidad, monitoreo 24/7, backups automáticos.</p></div>
          </div>
          <div class="keypoints"><h4>🔑 Puntos clave</h4><ul>
            <li>El diagrama de despliegue conecta el software con la infraestructura.</li>
            <li>Especifica multiplicidad en nodos: cuántas instancias hay de cada uno.</li>
            <li>Los artefactos se despliegan "dentro" de los nodos.</li>
            <li>Documenta protocolos de comunicación en las líneas de asociación.</li>
          </ul></div>
        </div>`,
      },
    ],
  },
];

// ─────────────────────────────────────────────
//  STATE
// ─────────────────────────────────────────────
let state = {
  currentModule: null,
  currentStep: 0,
  progress: {}, // { modId: { completed: Set([stepIndexes]) } }
  quizAnswers: {}, // { `${modId}-${stepIdx}`: boolean }
};

// ─────────────────────────────────────────────
//  PERSISTENCE
// ─────────────────────────────────────────────
const STORAGE_KEY = "uml2_progress_v2";

function saveState() {
  const serial = {
    progress: Object.fromEntries(
      Object.entries(state.progress).map(([k, v]) => [
        k,
        { completed: [...v.completed] },
      ]),
    ),
    quizAnswers: state.quizAnswers,
  };
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(serial));
  } catch (_) {}
}

function loadState() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return;
    const parsed = JSON.parse(raw);
    state.progress = Object.fromEntries(
      Object.entries(parsed.progress || {}).map(([k, v]) => [
        k,
        { completed: new Set(v.completed) },
      ]),
    );
    state.quizAnswers = parsed.quizAnswers || {};
  } catch (_) {}
}

// ─────────────────────────────────────────────
//  PROGRESS HELPERS
// ─────────────────────────────────────────────
function getModProgress(mod) {
  const p = state.progress[mod.id];
  if (!p) return 0;
  return (p.completed.size / mod.steps.length) * 100;
}

function isStepDone(modId, stepIdx) {
  return state.progress[modId]?.completed.has(stepIdx) ?? false;
}

function markStepDone(modId, stepIdx) {
  if (!state.progress[modId]) state.progress[modId] = { completed: new Set() };
  state.progress[modId].completed.add(stepIdx);
  saveState();
}

function globalStats() {
  const totalSteps = MODULES.reduce((s, m) => s + m.steps.length, 0);
  const doneSteps = MODULES.reduce((s, m) => {
    return s + (state.progress[m.id]?.completed.size || 0);
  }, 0);
  const totalQuiz = MODULES.reduce(
    (s, m) => s + m.steps.filter((st) => st.quiz).length,
    0,
  );
  const doneQuiz = Object.keys(state.quizAnswers).length;
  const pct = totalSteps ? Math.round((doneSteps / totalSteps) * 100) : 0;
  return { totalSteps, doneSteps, totalQuiz, doneQuiz, pct };
}

// ─────────────────────────────────────────────
//  DOM HELPERS
// ─────────────────────────────────────────────
const $ = (id) => document.getElementById(id);
const show = (el) => el.classList.remove("hidden");
const hide = (el) => el.classList.add("hidden");

function showView(name) {
  document
    .querySelectorAll(".view")
    .forEach((v) => v.classList.remove("active"));
  const v = name === "welcome" ? $("viewWelcome") : $("viewLearn");
  v.classList.add("active");
}

// ─────────────────────────────────────────────
//  SIDEBAR RENDER
// ─────────────────────────────────────────────
function renderSidebar() {
  const nav = $("sidebarNav");
  nav.innerHTML = "";
  MODULES.forEach((mod) => {
    const pct = getModProgress(mod);
    const done = pct === 100;
    const active = state.currentModule?.id === mod.id;
    const item = document.createElement("div");
    item.className = `mod-nav-item${active ? " active" : ""}${done ? " completed" : ""}`;
    item.innerHTML = `
      <span class="mod-nav-icon">${mod.icon}</span>
      <span class="mod-nav-label">${mod.title}</span>
      <span class="mod-nav-check">✓</span>
      <div class="mod-nav-mini-bar"><div class="mod-nav-mini-fill" style="width:${pct}%"></div></div>
    `;
    item.addEventListener("click", () => {
      openModule(mod);
      closeSidebar();
    });
    nav.appendChild(item);
  });
}

// ─────────────────────────────────────────────
//  WELCOME RENDER
// ─────────────────────────────────────────────
function renderWelcome() {
  const { totalSteps, doneSteps, totalQuiz, doneQuiz, pct } = globalStats();
  $("hTotalSteps").textContent = totalSteps;
  $("hTotalQuiz").textContent = totalQuiz;
  $("hDone").textContent = pct + " %";
  $("globalPct").textContent = pct + " %";
  $("globalFill").style.width = pct + "%";
  $("globalStepsTxt").textContent =
    `${doneSteps} / ${totalSteps} pasos completados`;

  const grid = $("modsGrid");
  grid.innerHTML = "";
  MODULES.forEach((mod, idx) => {
    const pctMod = Math.round(getModProgress(mod));
    const card = document.createElement("div");
    card.className = "mod-card";
    card.style.setProperty("--card-color", mod.color);
    card.innerHTML = `
      <div class="mod-card-head">
        <div class="mod-card-icon">${mod.icon}</div>
        <div class="mod-card-meta">
          <div class="mod-card-num">Módulo ${String(idx + 1).padStart(2, "0")}</div>
          <div class="mod-card-title">${mod.title}</div>
        </div>
      </div>
      <p class="mod-card-desc">${mod.desc}</p>
      <div class="mod-card-footer">
        <div class="mod-card-progress">
          <div class="mcp-track"><div class="mcp-fill" style="width:${pctMod}%"></div></div>
          <span class="mcp-pct">${pctMod}%</span>
        </div>
        <span class="mod-card-badge">${mod.steps.length} pasos</span>
      </div>
    `;
    card.addEventListener("click", () => openModule(mod));
    grid.appendChild(card);
  });
}

// ─────────────────────────────────────────────
//  MODULE / STEP NAVIGATION
// ─────────────────────────────────────────────
function openModule(mod, stepIdx = 0) {
  state.currentModule = mod;
  state.currentStep = stepIdx;
  showView("learn");
  renderLearnHeader();
  renderStep();
  renderSidebar();
}

function renderLearnHeader() {
  const mod = state.currentModule;
  $("bcMod").textContent = mod.title;
}

function renderStep() {
  const mod = state.currentModule;
  const step = mod.steps[state.currentStep];
  const total = mod.steps.length;
  const idx = state.currentStep;

  $("bcStep").textContent = step.title;
  $("learnTitle").textContent = step.title;
  $("stepNum").textContent = `${idx + 1} / ${total}`;
  $("stepFill").style.width = ((idx + 1) / total) * 100 + "%";

  // Render content
  const body = $("learnBody");
  body.innerHTML = step.html();
  window.scrollTo({ top: 0, behavior: "instant" });

  // Init symbol tabs (used in componentes module)
  body.querySelectorAll(".sym-tab-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      const group = btn.closest(".sym-tabs");
      group
        .querySelectorAll(".sym-tab-btn")
        .forEach((b) => b.classList.remove("active"));
      group
        .querySelectorAll(".sym-tab-panel")
        .forEach((p) => p.classList.remove("active"));
      btn.classList.add("active");
      group
        .querySelector(`.sym-tab-panel[data-tab="${btn.dataset.tab}"]`)
        .classList.add("active");
    });
  });

  // Attach quiz trigger if step has quiz
  if (step.quiz) {
    const quizDone = state.quizAnswers[`${mod.id}-${idx}`] !== undefined;
    const trigger = document.createElement("button");
    trigger.className = `quiz-trigger${quizDone ? " done" : ""}`;
    trigger.setAttribute("aria-label", "Abrir quiz de verificación");
    trigger.innerHTML = `
      <div class="qt-left">
        <div class="qt-icon">${quizDone ? "✅" : "🎯"}</div>
        <div class="qt-text">
          <strong>${quizDone ? "¡Quiz completado!" : "Verificar comprensión"}</strong>
          <small>${quizDone ? "Haz clic para repasar" : "Responde la pregunta antes de continuar"}</small>
        </div>
      </div>
      <span class="qt-arrow">→</span>
    `;
    trigger.addEventListener("click", () => openQuiz(mod, idx));
    body.querySelector(".step-content").appendChild(trigger);
  }

  // Dots
  const dots = $("stepDots");
  dots.innerHTML = "";
  mod.steps.forEach((_, i) => {
    const d = document.createElement("div");
    const done = isStepDone(mod.id, i);
    d.className = `s-dot${i === idx ? " current" : ""}${done ? " done" : ""}`;
    d.setAttribute("aria-label", `Paso ${i + 1}`);
    d.addEventListener("click", () => {
      state.currentStep = i;
      renderStep();
    });
    dots.appendChild(d);
  });

  // Prev/Next
  const prev = $("btnPrev");
  const next = $("btnNext");
  prev.disabled = idx === 0;
  if (idx === total - 1) {
    next.textContent = "Finalizar Módulo ✓";
  } else {
    next.textContent = "Siguiente →";
  }
}

// ─────────────────────────────────────────────
//  QUIZ
// ─────────────────────────────────────────────
let quizState = { modId: null, stepIdx: null, selected: null, locked: false };

function openQuiz(mod, stepIdx) {
  const step = mod.steps[stepIdx];
  const q = step.quiz;
  quizState = { modId: mod.id, stepIdx, selected: null, locked: false };

  $("quizQ").textContent = q.q;
  const opts = $("quizOpts");
  opts.innerHTML = "";
  const letters = ["A", "B", "C", "D"];
  q.opts.forEach((opt, i) => {
    const li = document.createElement("li");
    li.className = "quiz-opt";
    li.setAttribute("role", "radio");
    li.setAttribute("aria-checked", "false");
    li.dataset.i = i;
    li.innerHTML = `<span class="opt-letter">${letters[i]}</span><span>${opt}</span>`;
    li.addEventListener("click", () => selectOpt(li, i));
    opts.appendChild(li);
  });

  hide($("quizFb"));
  $("quizFb").className = "quiz-fb hidden";
  show($("btnVerify"));
  hide($("btnContinueQ"));

  show($("quizBd"));
  document.body.style.overflow = "hidden";
}

function selectOpt(el, idx) {
  if (quizState.locked) return;
  document.querySelectorAll(".quiz-opt").forEach((o) => {
    o.classList.remove("selected");
    o.setAttribute("aria-checked", "false");
  });
  el.classList.add("selected");
  el.setAttribute("aria-checked", "true");
  quizState.selected = idx;
}

function verifyQuiz() {
  if (quizState.selected === null) return;
  const mod = state.currentModule;
  const step = mod.steps[quizState.stepIdx];
  const correct = quizState.selected === step.quiz.ans;
  quizState.locked = true;

  document.querySelectorAll(".quiz-opt").forEach((o, i) => {
    o.classList.add("locked");
    if (i === step.quiz.ans) o.classList.add("correct");
    else if (i === quizState.selected && !correct) o.classList.add("wrong");
  });

  const fb = $("quizFb");
  fb.className = `quiz-fb ${correct ? "correct-fb" : "wrong-fb"}`;
  $("fbIcon").textContent = correct ? "✅" : "❌";
  $("fbText").textContent = step.quiz.exp;
  show(fb);

  hide($("btnVerify"));
  show($("btnContinueQ"));

  // Save answer
  state.quizAnswers[`${mod.id}-${quizState.stepIdx}`] = correct;
  saveState();
}

function closeQuiz() {
  hide($("quizBd"));
  document.body.style.overflow = "";
  // Refresh quiz trigger state
  renderStep();
}

// ─────────────────────────────────────────────
//  MODULE COMPLETE
// ─────────────────────────────────────────────
function finishModule() {
  const mod = state.currentModule;
  // Mark all steps done
  mod.steps.forEach((_, i) => markStepDone(mod.id, i));
  renderSidebar();
  renderWelcome(); // update stats if returning

  const quizCount = mod.steps.filter((s) => s.quiz).length;
  const quizCorrect = mod.steps.filter(
    (s, i) => s.quiz && state.quizAnswers[`${mod.id}-${i}`] === true,
  ).length;

  $("completeTitle").textContent = `¡${mod.icon} ${mod.title} Completado!`;
  $("completeDesc").textContent =
    `Has recorrido todos los pasos de este módulo y reforzado tu aprendizaje.`;
  $("completeScore").textContent =
    quizCount > 0
      ? `🎯 Quiz: ${quizCorrect} / ${quizCount} correctas`
      : "¡Módulo completado!";

  const nextModIdx = MODULES.findIndex((m) => m.id === mod.id) + 1;
  const nextBtn = $("btnCompleteNext");
  if (nextModIdx < MODULES.length) {
    nextBtn.textContent = `Siguiente: ${MODULES[nextModIdx].title} →`;
    nextBtn.onclick = () => {
      hide($("completeBd"));
      document.body.style.overflow = "";
      openModule(MODULES[nextModIdx]);
    };
  } else {
    nextBtn.textContent = "🏆 Ver todos los módulos";
    nextBtn.onclick = () => {
      hide($("completeBd"));
      document.body.style.overflow = "";
      showView("welcome");
      renderWelcome();
      state.currentModule = null;
      renderSidebar();
    };
  }

  show($("completeBd"));
  document.body.style.overflow = "hidden";
}

// ─────────────────────────────────────────────
//  MOBILE SIDEBAR
// ─────────────────────────────────────────────
function openSidebar() {
  $("sidebar").classList.add("open");
  $("overlay").classList.add("visible");
  $("hamburger").classList.add("open");
}
function closeSidebar() {
  $("sidebar").classList.remove("open");
  $("overlay").classList.remove("visible");
  $("hamburger").classList.remove("open");
}

// ─────────────────────────────────────────────
//  FIRST INCOMPLETE STEP
// ─────────────────────────────────────────────
function findFirstIncomplete() {
  for (const mod of MODULES) {
    for (let i = 0; i < mod.steps.length; i++) {
      if (!isStepDone(mod.id, i)) return { mod, stepIdx: i };
    }
  }
  return { mod: MODULES[0], stepIdx: 0 };
}

// ─────────────────────────────────────────────
//  INIT
// ─────────────────────────────────────────────
function init() {
  loadState();
  renderWelcome();
  renderSidebar();

  /* ── Welcome buttons ── */
  $("btnStart").addEventListener("click", () => openModule(MODULES[0], 0));
  $("btnContinue").addEventListener("click", () => {
    const { mod, stepIdx } = findFirstIncomplete();
    openModule(mod, stepIdx);
  });

  /* ── Back button ── */
  $("btnBack").addEventListener("click", () => {
    if (state.currentModule)
      markStepDone(state.currentModule.id, state.currentStep);
    showView("welcome");
    renderWelcome();
    state.currentModule = null;
    renderSidebar();
  });

  /* ── Prev / Next ── */
  $("btnPrev").addEventListener("click", () => {
    if (state.currentStep > 0) {
      markStepDone(state.currentModule.id, state.currentStep);
      state.currentStep--;
      renderStep();
      renderSidebar();
    }
  });

  $("btnNext").addEventListener("click", () => {
    const mod = state.currentModule;
    markStepDone(mod.id, state.currentStep);
    if (state.currentStep < mod.steps.length - 1) {
      state.currentStep++;
      renderStep();
      renderSidebar();
    } else {
      finishModule();
    }
  });

  /* ── Quiz controls ── */
  $("btnVerify").addEventListener("click", verifyQuiz);
  $("btnContinueQ").addEventListener("click", closeQuiz);
  $("btnCloseQuiz").addEventListener("click", closeQuiz);
  $("quizBd").addEventListener("click", (e) => {
    if (e.target === $("quizBd")) closeQuiz();
  });

  /* ── Complete modal ── */
  $("btnCompleteHome").addEventListener("click", () => {
    hide($("completeBd"));
    document.body.style.overflow = "";
    showView("welcome");
    renderWelcome();
    state.currentModule = null;
    renderSidebar();
  });

  /* ── Reset ── */
  $("btnReset").addEventListener("click", () => {
    if (
      !confirm("¿Reiniciar todo el progreso? Esta acción no se puede deshacer.")
    )
      return;
    state.progress = {};
    state.quizAnswers = {};
    saveState();
    renderWelcome();
    renderSidebar();
    if (state.currentModule) renderStep();
  });

  /* ── Hamburger / Overlay ── */
  $("hamburger").addEventListener("click", () => {
    $("sidebar").classList.contains("open") ? closeSidebar() : openSidebar();
  });
  $("overlay").addEventListener("click", closeSidebar);

  /* ── Keyboard accessibility ── */
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") {
      if (!$("quizBd").classList.contains("hidden")) closeQuiz();
      if (!$("completeBd").classList.contains("hidden")) {
        hide($("completeBd"));
        document.body.style.overflow = "";
      }
    }
    if (!$("viewLearn").classList.contains("active")) return;
    if (e.key === "ArrowRight") $("btnNext").click();
    if (e.key === "ArrowLeft" && !$("btnPrev").disabled) $("btnPrev").click();
  });
}

document.addEventListener("DOMContentLoaded", init);
