/* ══════════════════════════════════════════════════════════════
   MÓDULO 1 — Diseño Orientado a Objetos
   ══════════════════════════════════════════════════════════════ */

const MODULE_OO = {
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
        <div class="sym-tabs">
          <div class="sym-tab-bar">
            <button class="sym-tab-btn active" data-tab="abstraccion">🔍 Abstracción</button>
            <button class="sym-tab-btn" data-tab="encapsulamiento">🔒 Encapsulamiento</button>
            <button class="sym-tab-btn" data-tab="herencia">🔼 Herencia</button>
            <button class="sym-tab-btn" data-tab="polimorfismo">🎭 Polimorfismo</button>
          </div>
          <div class="sym-tab-panel active" data-tab="abstraccion">
            <div class="sym-grid">
              <div class="sym-item">
                <svg viewBox="0 0 120 80" class="sym-svg">
                  <rect x="15" y="8" width="90" height="22" rx="4" fill="#dbeafe" stroke="#2563eb" stroke-width="2"/>
                  <text x="60" y="23" text-anchor="middle" font-size="9" font-weight="700" fill="#1e40af">Vehículo</text>
                  <rect x="15" y="30" width="90" height="20" rx="0" fill="#eff6ff" stroke="#2563eb" stroke-width="1"/>
                  <text x="60" y="44" text-anchor="middle" font-size="8" fill="#1e40af">+ arrancar()</text>
                  <rect x="15" y="50" width="90" height="22" rx="0" fill="#eff6ff" stroke="#2563eb" stroke-width="1"/>
                  <text x="60" y="64" text-anchor="middle" font-size="8" fill="#6b7280">«oculto internamente»</text>
                </svg>
                <span class="sym-name">Abstracción</span>
                <span class="sym-desc">Exponer solo lo esencial al usuario: qué hace el objeto, no cómo lo hace. La clase <strong>Vehículo</strong> muestra <code>arrancar()</code> sin revelar la mecánica del motor.</span>
              </div>
              <div class="sym-item">
                <svg viewBox="0 0 120 80" class="sym-svg">
                  <rect x="10" y="10" width="45" height="60" rx="6" fill="#dbeafe" stroke="#2563eb" stroke-width="2"/>
                  <text x="32" y="28" text-anchor="middle" font-size="7" fill="#1e40af">Forma</text>
                  <text x="32" y="42" text-anchor="middle" font-size="7" fill="#6b7280">area()</text>
                  <rect x="65" y="10" width="45" height="28" rx="6" fill="#eff6ff" stroke="#2563eb" stroke-width="1.5"/>
                  <text x="87" y="28" text-anchor="middle" font-size="7" fill="#1e40af">Círculo</text>
                  <rect x="65" y="45" width="45" height="28" rx="6" fill="#eff6ff" stroke="#2563eb" stroke-width="1.5"/>
                  <text x="87" y="63" text-anchor="middle" font-size="7" fill="#1e40af">Rectángulo</text>
                  <line x1="55" y1="28" x2="65" y2="24" stroke="#2563eb" stroke-width="1.5" stroke-dasharray="3,2"/>
                  <line x1="55" y1="40" x2="65" y2="59" stroke="#2563eb" stroke-width="1.5" stroke-dasharray="3,2"/>
                </svg>
                <span class="sym-name">Interfaz común</span>
                <span class="sym-desc">La abstracción permite trabajar con una <strong>interfaz común</strong> (<code>Forma</code>) sin preocuparse por la implementación específica de cada subclase.</span>
              </div>
            </div>
          </div>
          <div class="sym-tab-panel" data-tab="encapsulamiento">
            <div class="sym-grid">
              <div class="sym-item">
                <svg viewBox="0 0 120 80" class="sym-svg">
                  <rect x="10" y="8" width="100" height="20" rx="4" fill="#d1fae5" stroke="#10b981" stroke-width="2"/>
                  <text x="60" y="22" text-anchor="middle" font-size="9" font-weight="700" fill="#065f46">CuentaBancaria</text>
                  <rect x="10" y="28" width="100" height="24" rx="0" fill="#ecfdf5" stroke="#10b981" stroke-width="1"/>
                  <text x="60" y="41" text-anchor="middle" font-size="8" fill="#ef4444">− __saldo: float</text>
                  <rect x="10" y="52" width="100" height="22" rx="0" fill="#ecfdf5" stroke="#10b981" stroke-width="1"/>
                  <text x="60" y="66" text-anchor="middle" font-size="8" fill="#065f46">+ depositar(monto)</text>
                </svg>
                <span class="sym-name">Atributo privado</span>
                <span class="sym-desc">El atributo <code>__saldo</code> solo puede modificarse a través de métodos controlados. El exterior nunca accede directamente al estado interno.</span>
              </div>
              <div class="sym-item">
                <svg viewBox="0 0 120 80" class="sym-svg">
                  <rect x="30" y="15" width="60" height="50" rx="8" fill="#d1fae5" stroke="#10b981" stroke-width="2"/>
                  <circle cx="60" cy="38" r="14" fill="#ecfdf5" stroke="#10b981" stroke-width="1.5"/>
                  <text x="60" y="42" text-anchor="middle" font-size="8" fill="#065f46">estado</text>
                  <path d="M20 38 Q28 38 30 38" stroke="#6b7280" stroke-width="1.5" fill="none" marker-end="url(#arr)"/>
                  <text x="14" y="34" text-anchor="middle" font-size="7" fill="#6b7280">✗</text>
                  <path d="M100 38 Q108 30 108 22" stroke="#10b981" stroke-width="1.5" fill="none"/>
                  <text x="108" y="18" text-anchor="middle" font-size="7" fill="#10b981">get</text>
                </svg>
                <span class="sym-name">Acceso controlado</span>
                <span class="sym-desc">Acceso directo <strong>bloqueado</strong>. Solo los métodos públicos (<code>get_saldo()</code>, <code>depositar()</code>) actúan como puertas de entrada seguras al estado interno.</span>
              </div>
            </div>
          </div>
          <div class="sym-tab-panel" data-tab="herencia">
            <div class="sym-grid">
              <div class="sym-item">
                <svg viewBox="0 0 120 80" class="sym-svg">
                  <rect x="30" y="5" width="60" height="22" rx="4" fill="#fed7aa" stroke="#ea580c" stroke-width="2"/>
                  <text x="60" y="20" text-anchor="middle" font-size="9" font-weight="700" fill="#7c2d12">Vehículo</text>
                  <line x1="60" y1="27" x2="60" y2="37" stroke="#ea580c" stroke-width="1.5"/>
                  <polygon points="60,37 55,47 65,47" fill="white" stroke="#ea580c" stroke-width="1.5"/>
                  <rect x="5" y="52" width="48" height="22" rx="4" fill="#ffedd5" stroke="#ea580c" stroke-width="1.5"/>
                  <text x="29" y="67" text-anchor="middle" font-size="8" fill="#7c2d12">Auto</text>
                  <rect x="67" y="52" width="48" height="22" rx="4" fill="#ffedd5" stroke="#ea580c" stroke-width="1.5"/>
                  <text x="91" y="67" text-anchor="middle" font-size="8" fill="#7c2d12">Moto</text>
                  <line x1="60" y1="47" x2="29" y2="52" stroke="#ea580c" stroke-width="1.5"/>
                  <line x1="60" y1="47" x2="91" y2="52" stroke="#ea580c" stroke-width="1.5"/>
                </svg>
                <span class="sym-name">Generalización</span>
                <span class="sym-desc"><strong>Auto</strong> y <strong>Moto</strong> heredan de <strong>Vehículo</strong>. La flecha hueca apunta al padre. Comparten atributos comunes y agregan los propios.</span>
              </div>
              <div class="sym-item">
                <svg viewBox="0 0 120 80" class="sym-svg">
                  <rect x="10" y="8" width="100" height="30" rx="5" fill="#fed7aa" stroke="#ea580c" stroke-width="2"/>
                  <text x="60" y="20" text-anchor="middle" font-size="8" fill="#7c2d12">Padre: arrancar(), frenar()</text>
                  <text x="60" y="34" text-anchor="middle" font-size="8" fill="#9a3412">velocidadMax: int</text>
                  <rect x="10" y="48" width="100" height="25" rx="5" fill="#ffedd5" stroke="#ea580c" stroke-width="1.5"/>
                  <text x="60" y="62" text-anchor="middle" font-size="8" fill="#7c2d12">Hijo: abrirCapota()</text>
                  <text x="60" y="74" text-anchor="middle" font-size="7" fill="#6b7280">← hereda + extiende</text>
                </svg>
                <span class="sym-name">Regla is-a</span>
                <span class="sym-desc">Usar herencia solo cuando la relación es genuinamente <strong>"es-un"</strong>. Un <em>Auto es-un Vehículo</em> ✅. Para "tiene-un" usar composición en su lugar.</span>
              </div>
            </div>
          </div>
          <div class="sym-tab-panel" data-tab="polimorfismo">
            <div class="sym-grid">
              <div class="sym-item">
                <svg viewBox="0 0 120 80" class="sym-svg">
                  <rect x="25" y="5" width="70" height="20" rx="4" fill="#ede9fe" stroke="#7c3aed" stroke-width="2"/>
                  <text x="60" y="19" text-anchor="middle" font-size="9" font-weight="700" fill="#4c1d95">Forma</text>
                  <text x="60" y="29" text-anchor="middle" font-size="7" fill="#7c3aed">«abstracto» area()</text>
                  <rect x="5" y="48" width="48" height="25" rx="4" fill="#f5f3ff" stroke="#7c3aed" stroke-width="1.5"/>
                  <text x="29" y="62" text-anchor="middle" font-size="8" fill="#4c1d95">Círculo</text>
                  <text x="29" y="72" text-anchor="middle" font-size="7" fill="#7c3aed">area()→π·r²</text>
                  <rect x="67" y="48" width="48" height="25" rx="4" fill="#f5f3ff" stroke="#7c3aed" stroke-width="1.5"/>
                  <text x="91" y="62" text-anchor="middle" font-size="8" fill="#4c1d95">Rectángulo</text>
                  <text x="91" y="72" text-anchor="middle" font-size="7" fill="#7c3aed">area()→w·h</text>
                  <line x1="60" y1="25" x2="29" y2="48" stroke="#7c3aed" stroke-width="1.5"/>
                  <line x1="60" y1="25" x2="91" y2="48" stroke="#7c3aed" stroke-width="1.5"/>
                </svg>
                <span class="sym-name">Mismo mensaje</span>
                <span class="sym-desc">Ambas clases responden a <code>area()</code>, pero cada una lo implementa diferente. El código cliente llama <code>forma.area()</code> sin saber el tipo concreto.</span>
              </div>
              <div class="sym-item">
                <svg viewBox="0 0 120 80" class="sym-svg">
                  <rect x="5" y="8" width="110" height="18" rx="4" fill="#ede9fe" stroke="#7c3aed" stroke-width="1.5"/>
                  <text x="60" y="21" text-anchor="middle" font-size="8" fill="#4c1d95">for f in formas: f.area()</text>
                  <line x1="20" y1="26" x2="20" y2="36" stroke="#7c3aed" stroke-width="1" stroke-dasharray="3,2"/>
                  <line x1="60" y1="26" x2="60" y2="36" stroke="#7c3aed" stroke-width="1" stroke-dasharray="3,2"/>
                  <line x1="100" y1="26" x2="100" y2="36" stroke="#7c3aed" stroke-width="1" stroke-dasharray="3,2"/>
                  <rect x="5" y="36" width="30" height="16" rx="3" fill="#f5f3ff" stroke="#7c3aed" stroke-width="1.5"/>
                  <text x="20" y="48" text-anchor="middle" font-size="7" fill="#4c1d95">78.5</text>
                  <rect x="45" y="36" width="30" height="16" rx="3" fill="#f5f3ff" stroke="#7c3aed" stroke-width="1.5"/>
                  <text x="60" y="48" text-anchor="middle" font-size="7" fill="#4c1d95">24</text>
                  <rect x="85" y="36" width="30" height="16" rx="3" fill="#f5f3ff" stroke="#7c3aed" stroke-width="1.5"/>
                  <text x="100" y="48" text-anchor="middle" font-size="7" fill="#4c1d95">50.2</text>
                  <text x="60" y="70" text-anchor="middle" font-size="7" fill="#6b7280">→ resultados distintos, interfaz igual</text>
                </svg>
                <span class="sym-name">Despacho dinámico</span>
                <span class="sym-desc">En tiempo de ejecución, Python decide qué <code>area()</code> invocar según el tipo real del objeto. Permite extender sin modificar el código existente.</span>
              </div>
            </div>
          </div>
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
        <p>Una clase hija extiende la clase padre, reutilizando y especializando su comportamiento.</p>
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

<span class="kw">class</span> <span class="cl">Notificable</span>(ABC):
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
        self.__notificador = notificador

    <span class="kw">def</span> <span class="fn">confirmar</span>(self):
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
};
