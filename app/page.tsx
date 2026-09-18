import Image from "next/image";

const apkFileName = "HomeWallet-v1.0.17.apk";
const apkDownloadUrl = `/download/${apkFileName}`;

const features = [
  {
    icon: "↙",
    title: "Ingresos, gastos y ahorros",
    text: "Registra cada movimiento, categorízalo y consulta el saldo consolidado del hogar.",
  },
  {
    icon: "⌂",
    title: "Finanzas compartidas",
    text: "Crea un hogar para tu familia, pareja o grupo y administra integrantes con roles.",
  },
  {
    icon: "◎",
    title: "Metas y presupuestos",
    text: "Separa dinero, define objetivos y controla cuánto puedes usar sin perder el rumbo.",
  },
  {
    icon: "↻",
    title: "Movimientos programados",
    text: "Automatiza pagos e ingresos recurrentes y elige si quieres revisarlos antes de registrarlos.",
  },
  {
    icon: "⇄",
    title: "Deudas y gastos divididos",
    text: "Calcula cuánto paga cada persona y mantén claras las cuentas compartidas.",
  },
  {
    icon: "▤",
    title: "Importación bancaria",
    text: "Procesa en el celular estados de cuenta compatibles en CSV, XLS, XLSX y PDF.",
  },
  {
    icon: "↗",
    title: "Reportes profesionales",
    text: "Exporta información financiera en Excel, PDF o CSV cuando necesites presentarla.",
  },
  {
    icon: "◇",
    title: "Alertas y notificaciones",
    text: "Recibe avisos sobre la actividad del hogar y mantente al día con tus compromisos.",
  },
];

const minimumRequirements = [
  ["Sistema", "Android 6.0 o posterior"],
  ["Procesador", "ARM de 64 bits (arm64-v8a)"],
  ["Memoria RAM", "2 GB"],
  ["Espacio libre", "150 MB"],
  ["Conexión", "Internet para iniciar sesión y sincronizar"],
  ["Pantalla", "5 pulgadas o superior"],
];

const recommendedRequirements = [
  ["Sistema", "Android 10 o posterior"],
  ["Procesador", "ARM de 64 bits, 4 núcleos o más"],
  ["Memoria RAM", "4 GB o más"],
  ["Espacio libre", "300 MB o más"],
  ["Conexión", "Wi-Fi o datos móviles estables"],
  ["Seguridad", "Biometría y Google Play Services actualizados"],
];

const securityItems = [
  "Cifrado AES-256-GCM antes de enviar la información financiera compartida.",
  "Claves protegidas por Android Keystore y acceso mediante biometría o bloqueo del dispositivo.",
  "Reglas de acceso por hogar, rol y correo verificado en Firebase.",
  "Archivos bancarios procesados localmente en el celular.",
];

function DownloadButton({ compact = false }: { compact?: boolean }) {
  return (
    <a
      className={compact ? "button button-small" : "button button-primary"}
      href={apkDownloadUrl}
      download={apkFileName}
    >
      <span aria-hidden="true">↓</span>
      Descargar para Android
    </a>
  );
}

export default function Home() {
  return (
    <main>
      <header className="site-header">
        <a className="brand" href="#inicio" aria-label="HomeWallet, volver al inicio">
          <Image src="/assets/homewallet-logo.svg" alt="HomeWallet" width={202} height={48} priority />
        </a>
        <nav aria-label="Navegación principal">
          <a href="#funciones">Funciones</a>
          <a href="#seguridad">Seguridad</a>
          <a href="#requisitos">Requisitos</a>
          <a href="#preguntas">Preguntas</a>
        </nav>
        <DownloadButton compact />
      </header>

      <section className="hero" id="inicio">
        <div className="hero-copy">
          <div className="eyebrow"><span /> Versión 1.0.17 disponible</div>
          <h1>El dinero del hogar, <em>claro para todos.</em></h1>
          <p className="hero-lead">
            Organiza ingresos, gastos, ahorros y metas junto a las personas que más importan.
            HomeWallet convierte las finanzas compartidas en decisiones simples y seguras.
          </p>
          <div className="hero-actions">
            <DownloadButton />
            <a className="button button-secondary" href="#funciones">Conocer la app <span aria-hidden="true">→</span></a>
          </div>
          <div className="download-meta" aria-label="Información de la descarga">
            <span>✓ Android 6+</span>
            <span>✓ 98,0 MB</span>
            <span>✓ APK firmado</span>
          </div>
        </div>

        <div className="hero-visual" aria-label="Vista real de HomeWallet en Android">
          <div className="visual-glow" />
          <div className="floating-card card-balance">
            <span>Disponible para usar</span>
            <strong>Todo en un lugar</strong>
          </div>
          <div className="phone-shell">
            <div className="phone-speaker" />
            <Image
              src="/assets/homewallet-dashboard.png"
              alt="Pantalla de inicio real de HomeWallet mostrando el balance del hogar"
              width={945}
              height={2048}
              priority
            />
          </div>
          <div className="floating-card card-security">
            <span className="security-icon" aria-hidden="true">◆</span>
            <div><strong>Datos cifrados</strong><span>Protección en el dispositivo</span></div>
          </div>
        </div>
      </section>

      <section className="trust-strip" aria-label="Beneficios principales">
        <div><strong>AES-256</strong><span>Cifrado financiero</span></div>
        <div><strong>Tiempo real</strong><span>Sincronización del hogar</span></div>
        <div><strong>4 formatos</strong><span>CSV, XLS, XLSX y PDF</span></div>
        <div><strong>1 espacio</strong><span>Para toda la familia</span></div>
      </section>

      <section className="section intro-section">
        <div className="section-kicker">Finanzas que se entienden</div>
        <div className="intro-grid">
          <h2>Menos cuentas pendientes.<br />Más tranquilidad compartida.</h2>
          <p>
            HomeWallet reúne lo que normalmente está disperso entre notas, chats y hojas de cálculo.
            Cada integrante autorizado puede consultar la misma información, con permisos claros y
            datos actualizados.
          </p>
        </div>
      </section>

      <section className="section" id="funciones">
        <div className="section-heading centered">
          <div className="section-kicker">Todo lo que necesitas</div>
          <h2>Una app completa para organizar tu hogar</h2>
          <p>Desde el movimiento diario hasta los planes que construyen en familia.</p>
        </div>
        <div className="feature-grid">
          {features.map((feature) => (
            <article className="feature-card" key={feature.title}>
              <span className="feature-icon" aria-hidden="true">{feature.icon}</span>
              <h3>{feature.title}</h3>
              <p>{feature.text}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="section showcase">
        <div className="showcase-phone">
          <Image
            src="/assets/homewallet-onboarding.png"
            alt="Pantalla de bienvenida de HomeWallet"
            width={945}
            height={2048}
          />
        </div>
        <div className="showcase-copy">
          <div className="section-kicker">Diseñada para acompañarte</div>
          <h2>Clara desde el primer minuto</h2>
          <p>
            Una experiencia moderna, con tema claro u oscuro, accesos rápidos y explicaciones directas.
            Registra un gasto, programa un pago o revisa el estado de tu hogar sin perderte entre menús.
          </p>
          <ul className="check-list">
            <li><span>✓</span> Inicio guiado y navegación sencilla</li>
            <li><span>✓</span> Acceso con correo o cuenta de Google</li>
            <li><span>✓</span> Invitaciones seguras mediante QR o código</li>
            <li><span>✓</span> Perfil, roles y control de integrantes</li>
          </ul>
        </div>
      </section>

      <section className="security-section" id="seguridad">
        <div className="security-copy">
          <div className="section-kicker light">Privacidad desde el diseño</div>
          <h2>Tu información financiera merece protección real.</h2>
          <p>
            HomeWallet combina cifrado en el dispositivo, controles de acceso y servicios de seguridad
            de Firebase para que cada dato llegue protegido y solo lo vea quien corresponde.
          </p>
          <div className="security-list">
            {securityItems.map((item) => (
              <div key={item}><span aria-hidden="true">✓</span><p>{item}</p></div>
            ))}
          </div>
        </div>
        <div className="security-art" aria-hidden="true">
          <div className="shield"><span>✓</span></div>
          <div className="orbit orbit-one" />
          <div className="orbit orbit-two" />
          <div className="security-chip chip-one">AES<br /><strong>256</strong></div>
          <div className="security-chip chip-two">Acceso<br /><strong>seguro</strong></div>
        </div>
      </section>

      <section className="section requirements" id="requisitos">
        <div className="section-heading centered">
          <div className="section-kicker">Compatibilidad Android</div>
          <h2>¿Qué necesita tu celular?</h2>
          <p>La descarga actual está optimizada para teléfonos Android modernos con procesador ARM de 64 bits.</p>
        </div>
        <div className="requirements-grid">
          <article className="requirement-card">
            <div className="requirement-title">
              <span className="requirement-badge">Mínimo</span>
              <h3>Para usar HomeWallet</h3>
              <p>Configuración base compatible.</p>
            </div>
            <dl>
              {minimumRequirements.map(([label, value]) => (
                <div key={label}><dt>{label}</dt><dd>{value}</dd></div>
              ))}
            </dl>
          </article>
          <article className="requirement-card recommended">
            <div className="requirement-title">
              <span className="requirement-badge">Recomendado</span>
              <h3>Para una mejor experiencia</h3>
              <p>Mayor fluidez, seguridad y estabilidad.</p>
            </div>
            <dl>
              {recommendedRequirements.map(([label, value]) => (
                <div key={label}><dt>{label}</dt><dd>{value}</dd></div>
              ))}
            </dl>
          </article>
        </div>
        <p className="requirements-note">
          <strong>Importante:</strong> El archivo APK corresponde exclusivamente a la distribución para dispositivos Android. La versión de iOS fue validada de manera independiente mediante las pruebas funcionales correspondientes, verificando la correcta ejecución de HomeWallet en dicho entorno.
        </p>
      </section>

      <section className="section install-section">
        <div className="section-heading centered">
          <div className="section-kicker">Instalación directa</div>
          <h2>Empieza en tres pasos</h2>
        </div>
        <div className="steps">
          <article><span>01</span><h3>Descarga el APK</h3><p>Presiona el botón de descarga desde tu celular Android.</p></article>
          <article><span>02</span><h3>Autoriza la instalación</h3><p>Android puede pedir permiso para instalar apps desde tu navegador.</p></article>
          <article><span>03</span><h3>Abre HomeWallet</h3><p>Crea tu cuenta o inicia sesión y configura tu primer hogar.</p></article>
        </div>
        <div className="install-cta">
          <DownloadButton />
          <p>Versión 1.0.17 (compilación 18) · Android ARM64 · 98,0 MB</p>
        </div>
      </section>

      <section className="section faq" id="preguntas">
        <div className="section-kicker">Preguntas frecuentes</div>
        <h2>Antes de descargar</h2>
        <div className="faq-grid">
          <details open><summary>¿Por qué Android muestra una advertencia?</summary><p>Como la instalación se realiza desde esta web y no desde Google Play, Android solicita que confirmes la fuente. Descarga el archivo únicamente desde este sitio oficial.</p></details>
          <details><summary>¿Mis datos quedan visibles para otros?</summary><p>No. El acceso depende de tu cuenta, el hogar al que perteneces y tu rol. La información financiera compartida se cifra antes de sincronizarse.</p></details>
          <details><summary>¿La app funciona sin internet?</summary><p>Algunas pantallas pueden conservar información reciente, pero necesitas internet para iniciar sesión, sincronizar cambios, recibir invitaciones y mantener el hogar actualizado.</p></details>
          <details><summary>¿Puedo instalarla en iPhone?</summary><p>No con este archivo APK, ya que corresponde exclusivamente a Android. Los dispositivos iPhone utilizan una compilación específica para iOS, cuya versión de HomeWallet fue validada de manera independiente mediante las pruebas funcionales correspondientes.</p></details>
          <details><summary>¿Cómo recibiré futuras actualizaciones?</summary><p>Publicaremos nuevos APK firmados en esta misma web. Android podrá instalarlos sobre la versión actual sin borrar tus datos.</p></details>
          <details><summary>¿Qué pasa si mi celular es de 32 bits?</summary><p>Esta descarga es ARM64. Si el dispositivo es exclusivamente de 32 bits, necesitaremos entregarte la variante armeabi-v7a disponible para equipos antiguos.</p></details>
        </div>
      </section>

      <section className="final-cta">
        <div>
          <div className="section-kicker light">Tu hogar, una sola visión</div>
          <h2>Organicen hoy lo que quieren construir mañana.</h2>
          <p>Descarga HomeWallet y convierte cada movimiento en una decisión compartida.</p>
        </div>
        <DownloadButton />
      </section>

      <footer>
        <Image src="/assets/homewallet-logo.svg" alt="HomeWallet" width={184} height={44} />
        <p>Finanzas colaborativas, claras y seguras para hogares, parejas y grupos.</p>
        <div><span>Versión 1.0.17</span><span>Android</span><span>© 2026 HomeWallet</span></div>
      </footer>
    
      <section
        id="release-security"
        style={{
          maxWidth: "1100px",
          margin: "0 auto",
          padding: "48px 24px",
        }}
      >
        <div style={{ marginBottom: "32px" }}>
          <p style={{ fontWeight: 700, marginBottom: "8px" }}>
            DISTRIBUCIÓN SEGURA
          </p>

          <h2>Seguridad y control de la release</h2>

          <p>
            La versión publicada de HomeWallet cuenta con controles de
            integridad, trazabilidad y un procedimiento definido para el
            reemplazo de versiones.
          </p>
        </div>

        <div
          style={{
            display: "grid",
            gap: "24px",
            gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))",
          }}
        >
          <article>
            <h3>Verificación de integridad</h3>

            <p>
              <strong>Versión:</strong> 1.0.17
            </p>

            <p>
              <strong>Compilación:</strong> 18
            </p>

            <p>
              <strong>Archivo:</strong> HomeWallet-v1.0.17.apk
            </p>

            <p>
              <strong>Algoritmo:</strong> SHA-256
            </p>

            <p style={{ overflowWrap: "anywhere" }}>
              <strong>SHA-256:</strong><br />
              <code>
                3538FB4FB8E61293540F5FBCDDCB4C1BC28305A1F44698E12D204033240C9FB9
              </code>
            </p>

            <p>
              El APK fue firmado digitalmente y su firma fue verificada antes
              de su publicación. El valor SHA-256 permite comprobar que el
              archivo descargado no haya sido modificado.
            </p>
          </article>

          <article>
            <h3>Registro de cambios</h3>

            <p>
              <strong>HomeWallet 1.0.17 — Release final</strong>
            </p>

            <ul>
              <li>
                Incorporación de una guía interactiva inicial para nuevos
                usuarios.
              </li>
              <li>
                Ajustes derivados de las pruebas de aceptación de usuario.
              </li>
              <li>
                Verificaciones técnicas finales de la aplicación.
              </li>
              <li>
                Validación de reglas de seguridad de Cloud Firestore y
                Firebase Storage.
              </li>
              <li>
                Generación y verificación del APK final firmado.
              </li>
            </ul>

            <p>
              La versión 1.0.16 se conserva únicamente como antecedente
              histórico de etapas previas de validación.
            </p>
          </article>

          <article>
            <h3>Revocación y reemplazo</h3>

            <p>
              Si una versión publicada presenta un defecto crítico, una
              vulnerabilidad, una alteración del APK o cualquier problema que
              pueda comprometer a los usuarios, se aplicará el siguiente
              procedimiento:
            </p>

            <ol>
              <li>
                Retirar inmediatamente el APK afectado del sitio oficial.
              </li>
              <li>
                Identificar documentalmente la versión como retirada o
                reemplazada.
              </li>
              <li>
                Corregir la incidencia y generar una nueva versión con un
                número de versión y compilación superiores.
              </li>
              <li>
                Ejecutar nuevamente las pruebas técnicas y de seguridad
                correspondientes.
              </li>
              <li>
                Verificar la firma digital del nuevo APK.
              </li>
              <li>
                Calcular y publicar un nuevo SHA-256.
              </li>
              <li>
                Sustituir el APK anterior en el sitio oficial y actualizar el
                registro de cambios y la documentación de trazabilidad.
              </li>
            </ol>
          </article>
        </div>
      </section>

    </main>
  );
}




