/* ══════════════════════════════════════════════════════════════
   ENGINE — Tooltip (glosario de términos técnicos)
   Muestra una ventana emergente al pasar el mouse por primera vez
   sobre una sigla o palabra propia del desarrollo de software.
   ══════════════════════════════════════════════════════════════ */
"use strict";

// ─────────────────────────────────────────────
//  GLOSARIO COMPLETO
// ─────────────────────────────────────────────
const GLOSSARY = {
  // ── Paradigmas y Diseño ──────────────────────
  DOO: "Diseño Orientado a Objetos: paradigma que organiza el software como una colección de objetos que interactúan, cada uno con estado (atributos) y comportamiento (métodos).",
  POO: "Programación Orientada a Objetos: paradigma de programación basado en la creación de clases y objetos para modelar entidades del mundo real.",
  UML: "Unified Modeling Language (Lenguaje Unificado de Modelado): estándar internacional para visualizar, especificar y documentar diseños de sistemas de software.",

  // ── Principios ───────────────────────────────
  SOLID:
    "Acrónimo de 5 principios de diseño OO: S=Single Responsibility, O=Open/Closed, L=Liskov Substitution, I=Interface Segregation, D=Dependency Inversion.",
  SRP: "Single Responsibility Principle (Principio de Responsabilidad Única): una clase debe tener una única razón para cambiar, es decir, una sola responsabilidad.",
  OCP: "Open/Closed Principle: las entidades de software deben estar abiertas para extensión pero cerradas para modificación de su código fuente.",
  LSP: "Liskov Substitution Principle: los objetos de una subclase deben poder sustituir a los de su superclase sin alterar el comportamiento correcto del programa.",
  ISP: "Interface Segregation Principle: es mejor tener varias interfaces específicas y pequeñas que una interfaz general con muchos métodos.",
  DIP: "Dependency Inversion Principle: los módulos de alto nivel no deben depender de módulos de bajo nivel; ambos deben depender de abstracciones.",
  DRY: "Don't Repeat Yourself (No te repitas): cada pieza de lógica o conocimiento debe tener una única representación en el sistema, sin duplicación.",
  KISS: "Keep It Simple, Stupid (Mantenlo simple): prefiere siempre la solución más sencilla que resuelva correctamente el problema.",
  YAGNI:
    "You Aren't Gonna Need It (No lo vas a necesitar): no implementes funcionalidades hasta que realmente sean necesarias; evita el sobre-diseño.",

  // ── Patrones de Diseño (GOF) ─────────────────
  GOF: "Gang of Four: los cuatro autores (Gamma, Helm, Johnson, Vlissides) del libro clásico 'Design Patterns' (1994) que documentó 23 patrones de diseño reutilizables.",
  Singleton:
    "Patrón de diseño creacional que garantiza que una clase tenga una única instancia en toda la aplicación y provee un punto de acceso global a ella.",
  Factory:
    "Patrón de diseño creacional que define una interfaz para crear objetos, delegando a las subclases la decisión de qué clase concreta instanciar.",
  Strategy:
    "Patrón de diseño conductual que define una familia de algoritmos intercambiables, encapsulados en clases separadas, para cambiarlos en tiempo de ejecución.",
  Command:
    "Patrón de diseño conductual que encapsula una acción y sus parámetros como un objeto, permitiendo deshacer/rehacer operaciones y encolarlas.",
  Facade:
    "Patrón de diseño estructural que provee una interfaz simplificada y unificada a un conjunto complejo de clases o subsistemas.",
  Observer:
    "Patrón de diseño conductual donde un objeto (sujeto) notifica automáticamente a una lista de dependientes (observadores) cuando cambia su estado.",
  Decorator:
    "Patrón de diseño estructural que agrega responsabilidades adicionales a un objeto dinámicamente, como alternativa flexible a crear subclases.",
  Adapter:
    "Patrón de diseño estructural que convierte la interfaz de una clase en otra interfaz que el cliente espera, permitiendo compatibilidad entre clases incompatibles.",

  // ── Arquitecturas ────────────────────────────
  MVC: "Model-View-Controller: patrón arquitectónico que separa la aplicación en tres capas: Model (datos y lógica de negocio), View (presentación) y Controller (coordinación).",
  MVP: "Model-View-Presenter: variante del MVC donde el Presenter maneja toda la lógica de presentación y la View es completamente pasiva.",
  SOA: "Service-Oriented Architecture (Arquitectura Orientada a Servicios): estilo arquitectónico donde la funcionalidad del sistema se expone como servicios interoperables y reutilizables.",
  DDD: "Domain-Driven Design (Diseño Guiado por el Dominio): enfoque de diseño que centra el modelo del software en el dominio del negocio y su vocabulario compartido.",

  // ── Protocolos y Formatos de Datos ───────────
  REST: "Representational State Transfer: estilo arquitectónico para diseñar APIs web que usa HTTP, identifica recursos con URLs y opera con verbos estándar (GET, POST, PUT, DELETE).",
  API: "Application Programming Interface (Interfaz de Programación de Aplicaciones): contrato que define cómo dos aplicaciones se comunican entre sí de forma estandarizada.",
  HTTP: "HyperText Transfer Protocol: protocolo de comunicación base de la Web para transferir datos entre cliente (navegador) y servidor.",
  HTTPS:
    "HTTP Secure: versión cifrada de HTTP que usa TLS para proteger la comunicación entre cliente y servidor, evitando interceptaciones.",
  JSON: "JavaScript Object Notation: formato ligero y legible de intercambio de datos, ampliamente usado en APIs web para enviar y recibir información.",
  XML: "eXtensible Markup Language: lenguaje de marcado para almacenar y transportar datos estructurados de forma autodescriptiva, usando etiquetas personalizadas.",
  GraphQL:
    "Graph Query Language: lenguaje de consulta para APIs creado por Facebook que permite al cliente solicitar exactamente los datos que necesita, ni más ni menos.",
  JWT: "JSON Web Token: estándar abierto para transmitir información de forma segura entre partes como un objeto JSON firmado digitalmente (usado para autenticación).",
  TCP: "Transmission Control Protocol: protocolo de red orientado a conexión que garantiza la entrega ordenada, confiable y sin errores de los paquetes de datos.",

  // ── DevOps e Infraestructura ──────────────────
  "CI/CD":
    "Continuous Integration / Continuous Deployment: prácticas que automatizan la integración de código (CI) y su despliegue continuo a producción (CD) mediante pipelines.",
  DevOps:
    "Development + Operations: cultura y prácticas que unen los equipos de desarrollo de software y operaciones de infraestructura para entregar software más rápido y con mayor calidad.",
  Docker:
    "Plataforma de contenedores que empaqueta una aplicación junto con todas sus dependencias en una unidad portátil, aislada y reproducible llamada contenedor.",
  Kubernetes:
    "Sistema de orquestación de contenedores (también K8s) que automatiza el despliegue, escalado y gestión de aplicaciones contenerizadas en clústeres de servidores.",
  nginx:
    "Servidor web de alto rendimiento y proxy inverso de código abierto, ampliamente usado para balanceo de carga, servir archivos estáticos y redirigir tráfico.",
  Serverless:
    "Modelo de computación en la nube donde el proveedor gestiona toda la infraestructura; el desarrollador solo escribe funciones que se ejecutan bajo demanda.",
  Pipeline:
    "Flujo automatizado de etapas (compilar, probar, desplegar) que el código recorre automáticamente desde que se sube al repositorio hasta producción.",

  // ── Datos y Almacenamiento ───────────────────
  SQL: "Structured Query Language (Lenguaje de Consulta Estructurado): lenguaje estándar para crear, consultar y manipular bases de datos relacionales (ej: MySQL, PostgreSQL).",
  NoSQL:
    "Not Only SQL: categoría de bases de datos no relacionales diseñadas para escalar horizontalmente y manejar datos no estructurados o semiestructurados (ej: MongoDB, Redis).",
  ORM: "Object-Relational Mapping (Mapeo Objeto-Relacional): técnica que permite interactuar con una base de datos relacional usando objetos del lenguaje de programación, sin escribir SQL.",
  CRUD: "Create, Read, Update, Delete: las cuatro operaciones básicas de gestión de datos en cualquier sistema de almacenamiento persistente.",

  // ── Web y Frontend ───────────────────────────
  HTML: "HyperText Markup Language: lenguaje de marcado estándar para crear la estructura y el contenido de las páginas web.",
  CSS: "Cascading Style Sheets (Hojas de Estilo en Cascada): lenguaje que define la presentación visual (colores, tipografía, layout) de documentos HTML.",
  DOM: "Document Object Model: representación en memoria del documento HTML como un árbol de nodos, que puede ser consultado y modificado con JavaScript.",
  AJAX: "Asynchronous JavaScript and XML: técnica para actualizar partes de una página web de forma asíncrona sin necesidad de recargarla completamente.",

  // ── Herramientas y Entornos ──────────────────
  IDE: "Integrated Development Environment (Entorno de Desarrollo Integrado): aplicación que combina editor de código, depurador y herramientas de construcción en una sola interfaz (ej: VS Code, IntelliJ).",
  SDK: "Software Development Kit (Kit de Desarrollo de Software): conjunto de herramientas, librerías y documentación para desarrollar aplicaciones en una plataforma específica.",
  ABC: "Abstract Base Classes: módulo de Python (paquete 'abc') que permite definir clases abstractas e interfaces formales con métodos obligatorios de implementar.",

  // ── Comunicación ─────────────────────────────
  SMTP: "Simple Mail Transfer Protocol: protocolo estándar de Internet para el envío de correos electrónicos entre servidores de correo.",
  PDF: "Portable Document Format: formato de archivo creado por Adobe que preserva el diseño exacto del documento en cualquier dispositivo o sistema operativo.",
  SMS: "Short Message Service: servicio de mensajes de texto cortos (máx. 160 caracteres) transmitidos entre dispositivos de telefonía móvil.",

  // ── Calidad, Pruebas y UX ─────────────────────
  UI: "User Interface (Interfaz de Usuario): componente visual e interactivo de una aplicación con el que el usuario interactúa directamente (botones, formularios, pantallas).",
  UX: "User Experience (Experiencia de Usuario): experiencia completa de una persona al interactuar con un producto digital, abarcando usabilidad, accesibilidad y satisfacción.",
  POC: "Proof of Concept (Prueba de Concepto): prototipo mínimo que valida la viabilidad técnica o de negocio de una idea antes de invertir recursos en su desarrollo completo.",
  TDD: "Test-Driven Development (Desarrollo Guiado por Pruebas): práctica de escribir primero las pruebas automatizadas y luego el código mínimo que las haga pasar.",
  BDD: "Behavior-Driven Development (Desarrollo Guiado por Comportamiento): extensión del TDD que describe el comportamiento del sistema en lenguaje natural comprensible por todos.",

  // ── Metodologías Ágiles ───────────────────────
  Scrum:
    "Marco de trabajo ágil que organiza el trabajo en ciclos cortos llamados sprints, con roles definidos: Scrum Master, Product Owner y Development Team.",
  Agile:
    "Conjunto de valores y principios para el desarrollo de software (Manifiesto Ágil, 2001) que prioriza entregas iterativas, colaboración y respuesta al cambio.",
  sprint:
    "Período de tiempo fijo (1 a 4 semanas) en Scrum durante el cual el equipo completa un conjunto de tareas definidas al inicio del ciclo.",

  // ── Protocolos de Servicios Web ──────────────
  WSDL: "Web Services Description Language: lenguaje basado en XML que describe formalmente la interfaz de un servicio web SOAP, indicando las operaciones disponibles, tipos de datos y cómo invocarlos.",
  OpenAPI:
    "Especificación estándar (antes Swagger) que describe de forma legible por máquinas las operaciones, parámetros y respuestas de una API REST, permitiendo generar documentación y clientes automáticamente.",
  ESB: "Enterprise Service Bus (Bus de Servicio Empresarial): componente centralizado en SOA que actúa como intermediario para enrutar, transformar y coordinar mensajes entre distintos servicios.",
  gRPC: "Google Remote Procedure Call: framework de comunicación de alto rendimiento que usa HTTP/2 y Protocol Buffers para la comunicación eficiente entre microservicios, especialmente útil para streaming bidireccional.",
  OAuth:
    "Open Authorization: estándar abierto que permite a una aplicación acceder a recursos de otra en nombre del usuario, sin compartir contraseñas (delegación de acceso).",
  OAuth2:
    "Versión 2.0 de OAuth: protocolo de autorización ampliamente adoptado que define flujos seguros para que aplicaciones web y móviles accedan a APIs protegidas usando tokens de acceso.",
  WebSocket:
    "Protocolo de comunicación bidireccional y en tiempo real sobre una sola conexión TCP persistente, ideal para chats, notificaciones en vivo y actualizaciones instantáneas.",
  TLS: "Transport Layer Security: protocolo criptográfico que proporciona comunicación segura y cifrada sobre redes. Es la base de HTTPS y reemplaza al obsoleto SSL.",
  SSL: "Secure Sockets Layer: predecesor de TLS. Protocolo de seguridad que cifraba las comunicaciones en Internet; hoy reemplazado por TLS, aunque el término sigue usándose coloquialmente.",

  // ── Control de versiones y herramientas ──────
  Git: "Sistema de control de versiones distribuido que registra el historial de cambios del código fuente, permite trabajar en ramas paralelas y fusionar cambios entre equipos.",
  GitHub:
    "Plataforma web para alojar repositorios Git en la nube, que añade herramientas de colaboración: pull requests, issues, revisión de código y GitHub Actions para CI/CD.",
  Jenkins:
    "Servidor de automatización de código abierto usado para construir pipelines de CI/CD: compila, prueba y despliega aplicaciones automáticamente al detectar cambios en el repositorio.",
  Maven:
    "Herramienta de gestión de proyectos y construcción para Java que gestiona dependencias, compila el código, ejecuta pruebas y genera artefactos usando un archivo de configuración pom.xml.",

  // ── Infraestructura como Código ───────────────
  IaC: "Infrastructure as Code (Infraestructura como Código): práctica de gestionar y aprovisionar infraestructura (servidores, redes, bases de datos) mediante archivos de configuración versionables, no manualmente.",
  Terraform:
    "Herramienta de IaC de HashiCorp que permite definir y aprovisionar infraestructura en múltiples proveedores de nube (AWS, Azure, GCP) usando un lenguaje declarativo (HCL).",
  Ansible:
    "Herramienta de automatización de TI que configura servidores, despliega aplicaciones y orquesta tareas usando archivos YAML llamados playbooks, sin necesidad de agentes en los nodos.",
  YAML: "YAML Ain't Markup Language: formato de serialización de datos legible por humanos, usado extensamente en archivos de configuración de Docker Compose, Kubernetes, CI/CD y más.",

  // ── Modelos de servicio en la nube ────────────
  IaaS: "Infrastructure as a Service: modelo de nube donde el proveedor ofrece infraestructura virtualizada (servidores, redes, almacenamiento). El usuario gestiona el SO y el software (ej: AWS EC2, Azure VMs).",
  PaaS: "Platform as a Service: modelo de nube donde el proveedor gestiona la infraestructura y el sistema operativo; el usuario solo despliega su aplicación y datos (ej: Heroku, Google App Engine).",
  SaaS: "Software as a Service: modelo donde el software completo se entrega como servicio por Internet sin instalación; el usuario solo accede vía navegador (ej: Gmail, Salesforce, Office 365).",
  FaaS: "Function as a Service: modelo serverless donde el desarrollador despliega funciones individuales que se ejecutan bajo demanda y escalan automáticamente (ej: AWS Lambda, Azure Functions).",

  // ── Mensajería y streaming ─────────────────────
  Kafka:
    "Apache Kafka: plataforma de streaming de eventos distribuida que permite publicar, suscribirse, almacenar y procesar flujos de datos en tiempo real entre microservicios.",
  RabbitMQ:
    "Broker de mensajería de código abierto que implementa el protocolo AMQP; actúa como intermediario encolando y enrutando mensajes entre productores y consumidores de forma asíncrona.",

  // ── Convenciones de nomenclatura ─────────────
  PascalCase:
    "Convención de nombres donde cada palabra inicia con mayúscula y no hay separadores. Usada para nombres de clases y tipos: MiClase, ServicioCorreo, LineasPedidos.",
  camelCase:
    "Convención de nombres donde la primera palabra va en minúscula y las siguientes inician con mayúscula. Usada para atributos y métodos: empleadoId, fechaEmision, calcularTotal().",

  // ── Prácticas y conceptos adicionales ─────────
  "Shift Left":
    "Práctica de mover las pruebas, revisiones de seguridad y análisis de calidad lo más temprano posible en el ciclo de desarrollo, para detectar y corregir errores antes de que sean costosos.",

  // ── Términos ingleses usados en español ───────
  framework:
    "Marco de trabajo: conjunto de librerías, convenciones y herramientas que proveen la estructura base para desarrollar una aplicación sin partir de cero.",
  deploy:
    "Despliegue: proceso de poner en marcha una nueva versión de una aplicación en un entorno de producción o servidor accesible por los usuarios.",
  refactoring:
    "Refactorización: proceso de reestructurar código existente sin cambiar su comportamiento externo, para mejorar legibilidad, mantenibilidad y eliminar deuda técnica.",
  middleware:
    "Software intermediario que actúa como puente entre el sistema operativo o la base de datos y las aplicaciones, gestionando la comunicación entre capas.",
  endpoint:
    "URL específica de una API a la que se puede enviar una petición HTTP para obtener, crear, modificar o eliminar un recurso.",
  plugin:
    "Componente de software que agrega funcionalidad específica a una aplicación principal sin modificar su código fuente original.",
  mock: "Objeto simulado que imita el comportamiento de un componente real (base de datos, servicio externo) durante las pruebas automatizadas.",
  cluster:
    "Grupo de servidores o nodos que trabajan coordinados como si fueran una sola unidad para lograr mayor rendimiento, disponibilidad y tolerancia a fallos.",
  container:
    "Unidad estándar de software que empaqueta el código de una aplicación y sus dependencias para que se ejecute de forma idéntica en cualquier entorno.",
};

// ─────────────────────────────────────────────
//  PERSISTENCIA (localStorage)
// ─────────────────────────────────────────────
const _TT_KEY = "uml2_seen_terms_v1";

function _ttLoadSeen() {
  try {
    const raw = localStorage.getItem(_TT_KEY);
    return raw ? new Set(JSON.parse(raw)) : new Set();
  } catch {
    return new Set();
  }
}

function _ttSaveSeen(set) {
  try {
    localStorage.setItem(_TT_KEY, JSON.stringify([...set]));
  } catch {
    /* si localStorage no está disponible, no guardar */
  }
}

// ─────────────────────────────────────────────
//  TOOLTIP FLOTANTE (elemento global del DOM)
// ─────────────────────────────────────────────
let _ttEl = null;

function _ttGetEl() {
  if (!_ttEl) {
    _ttEl = document.createElement("div");
    _ttEl.id = "tt-global";
    _ttEl.setAttribute("role", "tooltip");
    _ttEl.setAttribute("aria-hidden", "true");
    _ttEl.style.display = "none";
    document.body.appendChild(_ttEl);
  }
  return _ttEl;
}

document.addEventListener("DOMContentLoaded", () => {
  _ttGetEl();

  // Mostrar tooltip al pasar el mouse sobre una palabra marcada
  document.addEventListener("mouseover", (e) => {
    const word = e.target.closest(".tt-word");
    if (!word) return;
    const el = _ttGetEl();
    el.innerHTML =
      `<span class="tt-term">${word.dataset.term}</span>` +
      `<span class="tt-def">${word.dataset.def}</span>`;
    el.style.display = "block";

    const r = word.getBoundingClientRect();
    const ttW = el.offsetWidth;
    const ttH = el.offsetHeight;
    const sX = window.scrollX;
    const sY = window.scrollY;

    let left = sX + r.left + r.width / 2 - ttW / 2;
    let top = sY + r.top - ttH - 12;

    // No salir por la izquierda ni la derecha
    left = Math.max(sX + 8, Math.min(left, sX + window.innerWidth - ttW - 8));
    // Si queda fuera por arriba, mostrarlo debajo
    if (top < sY + 4) top = sY + r.bottom + 12;

    el.style.left = left + "px";
    el.style.top = top + "px";
  });

  // Ocultar tooltip al quitar el mouse
  document.addEventListener("mouseout", (e) => {
    if (e.target.closest(".tt-word")) _ttGetEl().style.display = "none";
  });
});

// ─────────────────────────────────────────────
//  MAPA DE LOOKUP (clave lowercase → entrada)
// ─────────────────────────────────────────────
const _ttMap = (() => {
  const map = {};
  for (const [k, v] of Object.entries(GLOSSARY)) {
    map[k.toLowerCase()] = { term: k, def: v };
  }
  return map;
})();

// ─────────────────────────────────────────────
//  CONSTRUIR REGEX CON TÉRMINOS AÚN NO VISTOS
// ─────────────────────────────────────────────
function _ttBuildRegex(seenBefore) {
  const terms = Object.keys(GLOSSARY).filter(
    (t) => !seenBefore.has(t.toLowerCase()),
  );
  if (!terms.length) return null;
  // Ordenar por longitud descendente para que "CI/CD" se prefiera sobre "CI"
  terms.sort((a, b) => b.length - a.length);
  const parts = terms.map((t) => t.replace(/[.*+?^${}()|[\]\\]/g, "\\$&"));
  return new RegExp(`\\b(${parts.join("|")})\\b`, "gi");
}

// ─────────────────────────────────────────────
//  APLICAR TOOLTIPS A UN CONTENEDOR
// ─────────────────────────────────────────────
function applyTooltips(container) {
  if (!container) return;

  const seenBefore = _ttLoadSeen();
  const newlySeen = new Set();

  const regex = _ttBuildRegex(seenBefore);
  if (!regex) return; // todos los términos ya fueron vistos

  // Recoger nodos de texto, excluyendo <code>, <pre>, <script>, SVG y spans ya procesados
  const textNodes = [];
  const walker = document.createTreeWalker(container, NodeFilter.SHOW_TEXT, {
    acceptNode(node) {
      let el = node.parentElement;
      while (el && el !== container) {
        const tag = el.tagName.toUpperCase();
        // Excluir bloques de código, scripts y cualquier contenido SVG
        // (los <span> HTML no son válidos dentro de <svg> y romperían el texto)
        if (
          tag === "CODE" ||
          tag === "PRE" ||
          tag === "SCRIPT" ||
          tag === "SVG" ||
          el.namespaceURI === "http://www.w3.org/2000/svg"
        ) {
          return NodeFilter.FILTER_REJECT;
        }
        if (el.classList && el.classList.contains("tt-word")) {
          return NodeFilter.FILTER_REJECT;
        }
        el = el.parentElement;
      }
      return NodeFilter.FILTER_ACCEPT;
    },
  });

  let node;
  while ((node = walker.nextNode())) textNodes.push(node);

  let anyChanged = false;

  for (const textNode of textNodes) {
    const text = textNode.textContent;
    regex.lastIndex = 0;
    if (!regex.test(text)) {
      regex.lastIndex = 0;
      continue;
    }
    regex.lastIndex = 0;

    const frag = document.createDocumentFragment();
    let lastIdx = 0;
    let nodeChanged = false;
    let match;

    while ((match = regex.exec(text)) !== null) {
      const raw = match[0];
      const key = raw.toLowerCase();
      const entry = _ttMap[key];
      if (!entry) continue;

      // Texto antes del match
      if (match.index > lastIdx) {
        frag.appendChild(
          document.createTextNode(text.slice(lastIdx, match.index)),
        );
      }

      if (seenBefore.has(key) || newlySeen.has(key)) {
        // Ya fue explicado: texto plano sin tooltip
        frag.appendChild(document.createTextNode(raw));
      } else {
        // Primera vez: envolver con span de tooltip
        const span = document.createElement("span");
        span.className = "tt-word";
        span.dataset.term = entry.term;
        span.dataset.def = entry.def;
        span.textContent = raw;
        frag.appendChild(span);
        newlySeen.add(key);
        nodeChanged = true;
      }

      lastIdx = match.index + raw.length;
    }

    // Texto restante tras el último match
    if (lastIdx < text.length) {
      frag.appendChild(document.createTextNode(text.slice(lastIdx)));
    }

    if (nodeChanged) {
      textNode.parentNode.replaceChild(frag, textNode);
      anyChanged = true;
    }
  }

  if (anyChanged) {
    _ttSaveSeen(new Set([...seenBefore, ...newlySeen]));
  }
}
