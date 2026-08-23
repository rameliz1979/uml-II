/* ══════════════════════════════════════════════════════════════
   MÓDULO 6 — Arquitectura Orientada a Servicios (SOA)
   ══════════════════════════════════════════════════════════════ */

const MODULE_SOA = {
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
};
