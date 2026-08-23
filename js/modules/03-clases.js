/* ══════════════════════════════════════════════════════════════
   MÓDULO 3 — Diagramas de Clases
   ══════════════════════════════════════════════════════════════ */

const MODULE_CLASES = {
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
            <rect x="60" y="20" width="200" height="40" rx="6" fill="#dbeafe"/>
            <text x="160" y="33" text-anchor="middle" font-size="11" fill="#1e40af" font-weight="700">«Nombre Clase»</text>
            <text x="160" y="52" text-anchor="middle" font-size="10" fill="#3b82f6">NombreClase</text>
            <line x1="60" y1="60" x2="260" y2="60" stroke="#2563eb" stroke-width="1.5"/>
            <text x="70" y="80" font-size="10" fill="#374151">- atributo1: Tipo</text>
            <text x="70" y="98" font-size="10" fill="#374151">+ atributo2: Tipo</text>
            <text x="70" y="116" font-size="10" fill="#374151"># atributo3: Tipo</text>
            <line x1="60" y1="125" x2="260" y2="125" stroke="#2563eb" stroke-width="1.5"/>
            <text x="70" y="145" font-size="10" fill="#374151">+ metodo1(): void</text>
            <text x="70" y="163" font-size="10" fill="#374151">- metodo2(p: Tipo): Tipo</text>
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
        opts: ["Asociación simple", "Dependencia", "Agregación", "Composición"],
        ans: 3,
        exp: "La composición es una asociación fuerte donde el ciclo de vida de las partes depende del todo. Si el contenedor se destruye, sus partes también desaparecen.",
      },
      html: () => `<div class="step-content">
        <div class="step-intro">Las relaciones entre clases son el corazón del diagrama de clases. Hay cinco tipos principales con notación UML específica y multiplicidades que indican cuántas instancias participan.</div>

        <!-- ══ MULTIPLICIDADES ══ -->
        <h3>Signos de Multiplicidad</h3>
        <table class="compare-table">
          <tr><th>Notación</th><th>Significado</th><th>Ejemplo</th></tr>
          <tr><td><strong>1</strong></td><td>Exactamente uno</td><td>Un Empleado tiene exactamente 1 Contrato</td></tr>
          <tr><td><strong>0..1</strong></td><td>Cero o uno (opcional)</td><td>Un Cliente puede tener 0 o 1 CuentaPremium</td></tr>
          <tr><td><strong>*</strong> o <strong>0..*</strong></td><td>Cero o muchos</td><td>Un Autor puede tener 0 o más Libros</td></tr>
          <tr><td><strong>1..*</strong></td><td>Uno o muchos</td><td>Un Pedido tiene 1 o más Líneas de pedido</td></tr>
          <tr><td><strong>n</strong></td><td>Exactamente n</td><td>Un Cuadrado tiene exactamente 4 Vértices</td></tr>
          <tr><td><strong>m..n</strong></td><td>Entre m y n</td><td>Un Equipo tiene entre 5 y 11 Jugadores</td></tr>
        </table>

        <!-- ══ 1. ASOCIACIÓN ══ -->
        <h3>1 · Asociación — <em>Empleados trabajan en Departamentos</em></h3>
        <p class="step-intro" style="margin-top:0">Relación estructural bidireccional. Las clases se conocen entre sí pero sus ciclos de vida son independientes.</p>
        <div class="diagram-wrap">
          <svg viewBox="0 0 560 160" class="diagram-svg" role="img" aria-label="Asociación Empleados-Departamentos">
            <!-- Empleados -->
            <rect x="20" y="20" width="180" height="120" rx="6" fill="white" stroke="#2563eb" stroke-width="2"/>
            <rect x="20" y="20" width="180" height="28" rx="6" fill="#dbeafe"/>
            <text x="110" y="39" text-anchor="middle" font-size="12" fill="#1e40af" font-weight="700">Empleados</text>
            <line x1="20" y1="48" x2="200" y2="48" stroke="#2563eb" stroke-width="1"/>
            <text x="30" y="66" font-size="10" fill="#374151">- empleadoId: int</text>
            <text x="30" y="82" font-size="10" fill="#374151">- nombreCompleto: String</text>
            <text x="30" y="98" font-size="10" fill="#374151">- correo: String</text>
            <text x="30" y="114" font-size="10" fill="#374151">- salario: double</text>
            <text x="30" y="130" font-size="10" fill="#374151">+ getSalario(): double</text>
            <!-- línea asociación -->
            <line x1="200" y1="80" x2="340" y2="80" stroke="#374151" stroke-width="2"/>
            <!-- multiplicidades -->
            <text x="208" y="72" font-size="11" fill="#dc2626" font-weight="700">*</text>
            <text x="318" y="72" font-size="11" fill="#dc2626" font-weight="700">1</text>
            <!-- roles -->
            <text x="210" y="96" font-size="10" fill="#6b7280" font-style="italic">trabaja en</text>
            <!-- Departamentos -->
            <rect x="340" y="20" width="200" height="120" rx="6" fill="white" stroke="#2563eb" stroke-width="2"/>
            <rect x="340" y="20" width="200" height="28" rx="6" fill="#dbeafe"/>
            <text x="440" y="39" text-anchor="middle" font-size="12" fill="#1e40af" font-weight="700">Departamentos</text>
            <line x1="340" y1="48" x2="540" y2="48" stroke="#2563eb" stroke-width="1"/>
            <text x="350" y="66" font-size="10" fill="#374151">- departamentoId: int</text>
            <text x="350" y="82" font-size="10" fill="#374151">- nombreDpto: String</text>
            <text x="350" y="98" font-size="10" fill="#374151">- ubicacion: String</text>
            <text x="350" y="114" font-size="10" fill="#374151">+ getEmpleados(): List</text>
            <text x="350" y="130" font-size="10" fill="#374151">+ getNombre(): String</text>
          </svg>
        </div>
        <div class="concept-box info" style="margin-bottom:1rem">
          <strong>Lectura:</strong> Muchos <em>Empleados</em> (*) trabajan en exactamente 1 <em>Departamento</em>. Un departamento puede tener muchos empleados.
        </div>

        <!-- ══ 2. AGREGACIÓN ══ -->
        <h3>2 · Agregación — <em>Equipos tienen Jugadores</em></h3>
        <p class="step-intro" style="margin-top:0">Relación "todo-parte" débil. Las partes pueden existir sin el todo (rombo vacío en el lado del todo).</p>
        <div class="diagram-wrap">
          <svg viewBox="0 0 560 160" class="diagram-svg" role="img" aria-label="Agregación Equipos-Jugadores">
            <!-- Equipos -->
            <rect x="20" y="20" width="180" height="120" rx="6" fill="white" stroke="#d97706" stroke-width="2"/>
            <rect x="20" y="20" width="180" height="28" rx="6" fill="#fef3c7"/>
            <text x="110" y="39" text-anchor="middle" font-size="12" fill="#92400e" font-weight="700">Equipos</text>
            <line x1="20" y1="48" x2="200" y2="48" stroke="#d97706" stroke-width="1"/>
            <text x="30" y="66" font-size="10" fill="#374151">- equipoId: int</text>
            <text x="30" y="82" font-size="10" fill="#374151">- nombreEquipo: String</text>
            <text x="30" y="98" font-size="10" fill="#374151">- ciudad: String</text>
            <text x="30" y="114" font-size="10" fill="#374151">+ agregarJugador(j)</text>
            <text x="30" y="130" font-size="10" fill="#374151">+ getJugadores(): List</text>
            <!-- rombo vacío (agregación) en lado Equipos -->
            <polygon points="200,80 214,73 228,80 214,87" fill="white" stroke="#374151" stroke-width="2"/>
            <line x1="228" y1="80" x2="340" y2="80" stroke="#374151" stroke-width="2"/>
            <!-- multiplicidades -->
            <text x="232" y="72" font-size="11" fill="#dc2626" font-weight="700">5..11</text>
            <text x="316" y="72" font-size="11" fill="#dc2626" font-weight="700">0..*</text>
            <!-- roles -->
            <text x="240" y="96" font-size="10" fill="#6b7280" font-style="italic">tiene</text>
            <!-- Jugadores -->
            <rect x="340" y="20" width="200" height="120" rx="6" fill="white" stroke="#d97706" stroke-width="2"/>
            <rect x="340" y="20" width="200" height="28" rx="6" fill="#fef3c7"/>
            <text x="440" y="39" text-anchor="middle" font-size="12" fill="#92400e" font-weight="700">Jugadores</text>
            <line x1="340" y1="48" x2="540" y2="48" stroke="#d97706" stroke-width="1"/>
            <text x="350" y="66" font-size="10" fill="#374151">- jugadorId: int</text>
            <text x="350" y="82" font-size="10" fill="#374151">- nombreJugador: String</text>
            <text x="350" y="98" font-size="10" fill="#374151">- posicion: String</text>
            <text x="350" y="114" font-size="10" fill="#374151">- numeroCamiseta: int</text>
            <text x="350" y="130" font-size="10" fill="#374151">+ getPosicion(): String</text>
          </svg>
        </div>
        <div class="concept-box info" style="margin-bottom:1rem">
          <strong>Lectura:</strong> Un <em>Equipo</em> tiene entre 5 y 11 <em>Jugadores</em>. Un <em>Jugador</em> puede pertenecer a 0 o más equipos (préstamos). Si el equipo desaparece, los jugadores siguen existiendo.
        </div>

        <!-- ══ 3. COMPOSICIÓN ══ -->
        <h3>3 · Composición — <em>Pedidos contienen Líneas de Pedido</em></h3>
        <p class="step-intro" style="margin-top:0">Relación "todo-parte" fuerte. Las partes no pueden existir sin el todo (rombo relleno en el lado del todo).</p>
        <div class="diagram-wrap">
          <svg viewBox="0 0 560 180" class="diagram-svg" role="img" aria-label="Composición Pedidos-LineasPedidos">
            <!-- Pedidos -->
            <rect x="20" y="20" width="185" height="140" rx="6" fill="white" stroke="#16a34a" stroke-width="2"/>
            <rect x="20" y="20" width="185" height="28" rx="6" fill="#dcfce7"/>
            <text x="112" y="39" text-anchor="middle" font-size="12" fill="#14532d" font-weight="700">Pedidos</text>
            <line x1="20" y1="48" x2="205" y2="48" stroke="#16a34a" stroke-width="1"/>
            <text x="30" y="66" font-size="10" fill="#374151">- pedidoId: int</text>
            <text x="30" y="82" font-size="10" fill="#374151">- fechaPedido: Date</text>
            <text x="30" y="98" font-size="10" fill="#374151">- estadoPedido: String</text>
            <text x="30" y="114" font-size="10" fill="#374151">- totalPedido: double</text>
            <text x="30" y="130" font-size="10" fill="#374151">+ calcularTotal(): double</text>
            <text x="30" y="146" font-size="10" fill="#374151">+ confirmar(): void</text>
            <!-- rombo relleno (composición) en lado Pedidos -->
            <polygon points="205,90 219,83 233,90 219,97" fill="#374151" stroke="#374151" stroke-width="1.5"/>
            <line x1="233" y1="90" x2="345" y2="90" stroke="#374151" stroke-width="2"/>
            <!-- multiplicidades -->
            <text x="237" y="82" font-size="11" fill="#dc2626" font-weight="700">1..*</text>
            <text x="318" y="82" font-size="11" fill="#dc2626" font-weight="700">1</text>
            <!-- roles -->
            <text x="240" y="106" font-size="10" fill="#6b7280" font-style="italic">contiene</text>
            <!-- LineasPedidos -->
            <rect x="345" y="20" width="195" height="140" rx="6" fill="white" stroke="#16a34a" stroke-width="2"/>
            <rect x="345" y="20" width="195" height="28" rx="6" fill="#dcfce7"/>
            <text x="442" y="39" text-anchor="middle" font-size="12" fill="#14532d" font-weight="700">LineasPedidos</text>
            <line x1="345" y1="48" x2="540" y2="48" stroke="#16a34a" stroke-width="1"/>
            <text x="355" y="66" font-size="10" fill="#374151">- lineaId: int</text>
            <text x="355" y="82" font-size="10" fill="#374151">- cantidad: int</text>
            <text x="355" y="98" font-size="10" fill="#374151">- precioUnitario: double</text>
            <text x="355" y="114" font-size="10" fill="#374151">- descuento: double</text>
            <text x="355" y="130" font-size="10" fill="#374151">+ getSubtotal(): double</text>
            <text x="355" y="146" font-size="10" fill="#374151">+ aplicarDescuento(p)</text>
          </svg>
        </div>
        <div class="concept-box good" style="margin-bottom:1rem">
          <strong>Lectura:</strong> Un <em>Pedido</em> contiene 1 o más <em>LineasPedidos</em>. Cada línea pertenece a exactamente 1 pedido. Si el pedido se elimina, sus líneas se eliminan también (ciclo de vida dependiente).
        </div>

        <!-- ══ 4. HERENCIA ══ -->
        <h3>4 · Herencia — <em>Cuentas Bancarias</em></h3>
        <p class="step-intro" style="margin-top:0">Relación "es-un". La subclase hereda atributos y métodos de la superclase (flecha con triángulo vacío apuntando al padre).</p>
        <div class="diagram-wrap">
          <svg viewBox="0 0 600 280" class="diagram-svg" role="img" aria-label="Herencia Cuentas bancarias">
            <!-- Cuentas (padre) centrado arriba -->
            <rect x="195" y="10" width="210" height="130" rx="6" fill="white" stroke="#7c3aed" stroke-width="2"/>
            <rect x="195" y="10" width="210" height="28" rx="6" fill="#ede9fe"/>
            <text x="300" y="29" text-anchor="middle" font-size="12" fill="#4c1d95" font-weight="700">Cuentas</text>
            <text x="260" y="22" font-size="9" fill="#7c3aed" font-style="italic">«abstract»</text>
            <line x1="195" y1="38" x2="405" y2="38" stroke="#7c3aed" stroke-width="1"/>
            <text x="205" y="56" font-size="10" fill="#374151"># cuentaId: int</text>
            <text x="205" y="72" font-size="10" fill="#374151"># numeroCuenta: String</text>
            <text x="205" y="88" font-size="10" fill="#374151"># saldoActual: double</text>
            <text x="205" y="104" font-size="10" fill="#374151">+ depositar(monto): void</text>
            <text x="205" y="120" font-size="10" fill="#374151">+ retirar(monto): void</text>
            <text x="205" y="136" font-size="10" fill="#374151" font-style="italic">+ calcularInteres(): double</text>
            <!-- flecha herencia izquierda -->
            <line x1="245" y1="140" x2="140" y2="198" stroke="#374151" stroke-width="2"/>
            <polygon points="140,198 154,194 150,208" fill="white" stroke="#374151" stroke-width="2"/>
            <!-- flecha herencia derecha -->
            <line x1="355" y1="140" x2="458" y2="198" stroke="#374151" stroke-width="2"/>
            <polygon points="458,198 444,194 448,208" fill="white" stroke="#374151" stroke-width="2"/>
            <!-- CuentasCorrientes -->
            <rect x="20" y="200" width="210" height="70" rx="6" fill="white" stroke="#7c3aed" stroke-width="2"/>
            <rect x="20" y="200" width="210" height="28" rx="6" fill="#ede9fe"/>
            <text x="125" y="219" text-anchor="middle" font-size="12" fill="#4c1d95" font-weight="700">CuentasCorrientes</text>
            <line x1="20" y1="228" x2="230" y2="228" stroke="#7c3aed" stroke-width="1"/>
            <text x="30" y="246" font-size="10" fill="#374151">- limiteSobregiro: double</text>
            <text x="30" y="262" font-size="10" fill="#374151">+ calcularInteres(): double</text>
            <!-- CuentasAhorros -->
            <rect x="370" y="200" width="210" height="70" rx="6" fill="white" stroke="#7c3aed" stroke-width="2"/>
            <rect x="370" y="200" width="210" height="28" rx="6" fill="#ede9fe"/>
            <text x="475" y="219" text-anchor="middle" font-size="12" fill="#4c1d95" font-weight="700">CuentasAhorros</text>
            <line x1="370" y1="228" x2="580" y2="228" stroke="#7c3aed" stroke-width="1"/>
            <text x="380" y="246" font-size="10" fill="#374151">- tasaInteresMensual: double</text>
            <text x="380" y="262" font-size="10" fill="#374151">+ calcularInteres(): double</text>
          </svg>
        </div>
        <div class="concept-box info" style="margin-bottom:1rem">
          <strong>Lectura:</strong> <em>CuentasCorrientes</em> y <em>CuentasAhorros</em> son tipos de <em>Cuentas</em>. Heredan <code>cuentaId</code>, <code>saldoActual</code>, <code>depositar()</code> y <code>retirar()</code>, y cada una sobreescribe <code>calcularInteres()</code>. La multiplicidad en herencia siempre es implícita (1 a 1).
        </div>

        <!-- ══ 5. DEPENDENCIA ══ -->
        <h3>5 · Dependencia — <em>Facturas usan el Servicio de Correo</em></h3>
        <p class="step-intro" style="margin-top:0">Relación de uso temporal. Una clase depende de otra solo mientras ejecuta un método (flecha punteada). No hay referencia almacenada.</p>
        <div class="diagram-wrap">
          <svg viewBox="0 0 560 160" class="diagram-svg" role="img" aria-label="Dependencia Facturas-ServicioCorreo">
            <!-- Facturas -->
            <rect x="20" y="20" width="190" height="120" rx="6" fill="white" stroke="#dc2626" stroke-width="2"/>
            <rect x="20" y="20" width="190" height="28" rx="6" fill="#fee2e2"/>
            <text x="115" y="39" text-anchor="middle" font-size="12" fill="#7f1d1d" font-weight="700">Facturas</text>
            <line x1="20" y1="48" x2="210" y2="48" stroke="#dc2626" stroke-width="1"/>
            <text x="30" y="66" font-size="10" fill="#374151">- facturaId: int</text>
            <text x="30" y="82" font-size="10" fill="#374151">- numeroFactura: String</text>
            <text x="30" y="98" font-size="10" fill="#374151">- fechaEmision: Date</text>
            <text x="30" y="114" font-size="10" fill="#374151">- totalFactura: double</text>
            <text x="30" y="130" font-size="10" fill="#374151">+ enviarPorCorreo(srv): void</text>
            <!-- flecha dependencia «use» -->
            <line x1="210" y1="80" x2="338" y2="80" stroke="#374151" stroke-width="2" stroke-dasharray="7,4"/>
            <polygon points="338,80 325,74 325,86" fill="#374151"/>
            <text x="268" y="68" text-anchor="middle" font-size="10" fill="#7c3aed" font-weight="600">«use»</text>
            <!-- ServiciosCorreo -->
            <rect x="338" y="20" width="200" height="120" rx="6" fill="white" stroke="#dc2626" stroke-width="2"/>
            <rect x="338" y="20" width="200" height="28" rx="6" fill="#fee2e2"/>
            <text x="438" y="39" text-anchor="middle" font-size="12" fill="#7f1d1d" font-weight="700">ServiciosCorreo</text>
            <line x1="338" y1="48" x2="538" y2="48" stroke="#dc2626" stroke-width="1"/>
            <text x="348" y="66" font-size="10" fill="#374151">- servidorSmtp: String</text>
            <text x="348" y="82" font-size="10" fill="#374151">- puerto: int</text>
            <text x="348" y="98" font-size="10" fill="#374151">+ enviar(dest, asunto)</text>
            <text x="348" y="114" font-size="10" fill="#374151">+ adjuntarPdf(ruta)</text>
            <text x="348" y="130" font-size="10" fill="#374151">+ verificarConexion()</text>
          </svg>
        </div>
        <div class="concept-box info" style="margin-bottom:1rem">
          <strong>Lectura:</strong> <em>Facturas</em> <strong>usa</strong> <em>ServiciosCorreo</em> únicamente dentro del método <code>enviarPorCorreo(srv)</code>. El servicio llega como parámetro, no se almacena como atributo. Si <em>ServiciosCorreo</em> cambia su firma, <em>Facturas</em> puede verse afectada.
        </div>

        <!-- ══ RESUMEN ══ -->
        <h3>Resumen de Relaciones y Notación</h3>
        <div class="diagram-wrap">
          <svg viewBox="0 0 560 200" class="diagram-svg" role="img" aria-label="Resumen relaciones UML">
            <!-- Fila headers -->
            <rect x="0" y="0" width="560" height="28" fill="#f1f5f9"/>
            <text x="90" y="19" text-anchor="middle" font-size="11" fill="#374151" font-weight="700">Relación</text>
            <text x="280" y="19" text-anchor="middle" font-size="11" fill="#374151" font-weight="700">Notación</text>
            <text x="460" y="19" text-anchor="middle" font-size="11" fill="#374151" font-weight="700">Regla de oro</text>
            <line x1="0" y1="28" x2="560" y2="28" stroke="#cbd5e1" stroke-width="1"/>
            <!-- Asociación -->
            <text x="90" y="51" text-anchor="middle" font-size="11" fill="#2563eb" font-weight="600">Asociación</text>
            <line x1="200" y1="46" x2="360" y2="46" stroke="#374151" stroke-width="2"/>
            <text x="460" y="51" text-anchor="middle" font-size="10" fill="#374151">Se conocen, no dependen</text>
            <line x1="0" y1="60" x2="560" y2="60" stroke="#e2e8f0" stroke-width="1"/>
            <!-- Agregación -->
            <text x="90" y="83" text-anchor="middle" font-size="11" fill="#d97706" font-weight="600">Agregación</text>
            <polygon points="200,78 213,72 226,78 213,84" fill="white" stroke="#374151" stroke-width="2"/>
            <line x1="226" y1="78" x2="360" y2="78" stroke="#374151" stroke-width="2"/>
            <text x="460" y="83" text-anchor="middle" font-size="10" fill="#374151">Partes viven sin el todo</text>
            <line x1="0" y1="92" x2="560" y2="92" stroke="#e2e8f0" stroke-width="1"/>
            <!-- Composición -->
            <text x="90" y="115" text-anchor="middle" font-size="11" fill="#16a34a" font-weight="600">Composición</text>
            <polygon points="200,110 213,104 226,110 213,116" fill="#374151" stroke="#374151" stroke-width="1.5"/>
            <line x1="226" y1="110" x2="360" y2="110" stroke="#374151" stroke-width="2"/>
            <text x="460" y="115" text-anchor="middle" font-size="10" fill="#374151">Partes mueren con el todo</text>
            <line x1="0" y1="124" x2="560" y2="124" stroke="#e2e8f0" stroke-width="1"/>
            <!-- Herencia -->
            <text x="90" y="147" text-anchor="middle" font-size="11" fill="#7c3aed" font-weight="600">Herencia</text>
            <line x1="200" y1="142" x2="346" y2="142" stroke="#374151" stroke-width="2"/>
            <polygon points="346,142 334,136 334,148" fill="white" stroke="#374151" stroke-width="2"/>
            <text x="460" y="147" text-anchor="middle" font-size="10" fill="#374151">"es-un" / extiende</text>
            <line x1="0" y1="156" x2="560" y2="156" stroke="#e2e8f0" stroke-width="1"/>
            <!-- Dependencia -->
            <text x="90" y="179" text-anchor="middle" font-size="11" fill="#dc2626" font-weight="600">Dependencia</text>
            <line x1="200" y1="174" x2="346" y2="174" stroke="#374151" stroke-width="2" stroke-dasharray="6,3"/>
            <polygon points="346,174 334,168 334,180" fill="#374151"/>
            <text x="460" y="179" text-anchor="middle" font-size="10" fill="#374151">Usa temporalmente</text>
          </svg>
        </div>

        <div class="keypoints"><h4>🔑 Puntos clave</h4><ul>
          <li><strong>Asociación (*  ↔  1):</strong> Muchos <em>Empleados</em> pertenecen a 1 <em>Departamento</em>.</li>
          <li><strong>Agregación (5..11  ◇—  0..*):</strong> Un <em>Equipo</em> tiene entre 5 y 11 <em>Jugadores</em>; los jugadores sobreviven al equipo.</li>
          <li><strong>Composición (1  ◆—  1..*):</strong> Un <em>Pedido</em> contiene 1 o más <em>LineasPedidos</em>; las líneas no existen sin el pedido.</li>
          <li><strong>Herencia:</strong> <em>CuentasCorrientes</em> y <em>CuentasAhorros</em> extienden <em>Cuentas</em> y sobrescriben <code>calcularInteres()</code>.</li>
          <li><strong>Dependencia «use»:</strong> <em>Facturas</em> recibe <em>ServiciosCorreo</em> como parámetro; relación efímera, sin atributo almacenado.</li>
          <li>Los nombres de clases usan <strong>PascalCase plural</strong> (Empleados, LineasPedidos) y los atributos <strong>camelCase</strong> (empleadoId, fechaEmision).</li>
        </ul></div>
      </div>`,
    },
  ],
};
