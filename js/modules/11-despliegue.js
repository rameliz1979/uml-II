/* ══════════════════════════════════════════════════════════════
   MÓDULO 11 — Diagramas de Despliegue
   ══════════════════════════════════════════════════════════════ */

const MODULE_DESPLIEGUE = {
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
              <polygon points="12,120 26,106 134,106 120,120" fill="#d1d5db" stroke="#374151" stroke-width="1.5"/>
              <polygon points="120,120 134,106 134,196 120,210" fill="#9ca3af" stroke="#374151" stroke-width="1.5"/>
              <rect x="12" y="120" width="108" height="90" fill="#f8fafc" stroke="#374151" stroke-width="1.5"/>
              <rect x="12" y="120" width="108" height="18" fill="#475569"/>
              <text x="66" y="133" text-anchor="middle" font-size="9" fill="white" font-weight="700">«device»</text>
              <text x="66" y="153" text-anchor="middle" font-size="10" font-weight="700" fill="#1e293b">Navegador</text>
              <rect x="22" y="159" width="88" height="22" fill="white" stroke="#64748b" stroke-width="1"/>
              <text x="66" y="174" text-anchor="middle" font-size="8" fill="#374151">app.js + CSS</text>
              <!-- ══ CONEXIÓN 1: HTTPS ══ -->
              <line x1="120" y1="165" x2="198" y2="135" stroke="#374151" stroke-width="1.5"/>
              <text x="157" y="143" text-anchor="middle" font-size="9" font-weight="600" fill="#374151">HTTPS</text>
              <!-- ══ NODO 2: WEB SERVER (server) ══ -->
              <polygon points="198,55 212,41 352,41 338,55" fill="#d1d5db" stroke="#374151" stroke-width="1.5"/>
              <polygon points="338,55 352,41 352,201 338,215" fill="#9ca3af" stroke="#374151" stroke-width="1.5"/>
              <rect x="198" y="55" width="140" height="160" fill="#f8fafc" stroke="#374151" stroke-width="1.5"/>
              <rect x="198" y="55" width="140" height="18" fill="#475569"/>
              <text x="268" y="68" text-anchor="middle" font-size="9" fill="white" font-weight="700">«server»</text>
              <text x="268" y="92" text-anchor="middle" font-size="10" font-weight="700" fill="#1e293b">Web Server</text>
              <rect x="210" y="100" width="116" height="26" fill="white" stroke="#64748b" stroke-width="1"/>
              <text x="268" y="117" text-anchor="middle" font-size="8" fill="#374151">nginx:latest</text>
              <rect x="210" y="135" width="116" height="36" fill="white" stroke="#64748b" stroke-width="1"/>
              <text x="268" y="150" text-anchor="middle" font-size="8" fill="#374151">api-service</text>
              <text x="268" y="162" text-anchor="middle" font-size="8" fill="#374151">.jar (Spring)</text>
              <!-- ══ CONEXIÓN 2: JDBC ══ -->
              <line x1="338" y1="135" x2="415" y2="140" stroke="#374151" stroke-width="1.5"/>
              <text x="376" y="130" text-anchor="middle" font-size="9" font-weight="600" fill="#374151">JDBC</text>
              <!-- ══ NODO 3: DB SERVER (server) ══ -->
              <polygon points="415,75 429,61 549,61 535,75" fill="#d1d5db" stroke="#374151" stroke-width="1.5"/>
              <polygon points="535,75 549,61 549,191 535,205" fill="#9ca3af" stroke="#374151" stroke-width="1.5"/>
              <rect x="415" y="75" width="120" height="130" fill="#f8fafc" stroke="#374151" stroke-width="1.5"/>
              <rect x="415" y="75" width="120" height="18" fill="#475569"/>
              <text x="475" y="88" text-anchor="middle" font-size="9" fill="white" font-weight="700">«server»</text>
              <text x="475" y="112" text-anchor="middle" font-size="10" font-weight="700" fill="#1e293b">DB Server</text>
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
};
