/* ══════════════════════════════════════════════════════════════
   MÓDULO 7 — Microservicios y Serverless
   ══════════════════════════════════════════════════════════════ */

const MODULE_MICRO = {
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
};
