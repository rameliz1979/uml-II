/* ══════════════════════════════════════════════════════════════
   MÓDULO 8 — DevOps e Integración Continua
   ══════════════════════════════════════════════════════════════ */

const MODULE_DEVOPS = {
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
};
