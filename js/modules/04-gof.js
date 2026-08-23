/* ══════════════════════════════════════════════════════════════
   MÓDULO 4 — Patrones de Diseño GOF
   ══════════════════════════════════════════════════════════════ */

const MODULE_GOF = {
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
};
