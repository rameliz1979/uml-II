/* ══════════════════════════════════════════════════════════════
   MÓDULO 10 — Diagramas de Componentes
   ══════════════════════════════════════════════════════════════ */

const MODULE_COMPONENTES = {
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
};
