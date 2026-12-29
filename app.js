
"use strict";

// ============================================
// ATLANTIS NETWORK - SISTEMA PRINCIPAL
// ============================================

const $ = selector => document.querySelector(selector);
const $$ = selector => [...document.querySelectorAll(selector)];

const intro = $("#intro");
const entrar = $("#entrar");
const vista = $("#vista");
const nav = $("#nav");
const buscar = $("#buscar");
const zonaBusqueda = $("#zona-busqueda");
const progreso = $("#progreso");

const reducirMovimiento = window.matchMedia(
  "(prefers-reduced-motion: reduce)"
).matches;

// Año automático
$("#anio").textContent = new Date().getFullYear();

// ============================================
// INMERSIÓN
// ============================================

let inmersionIniciada = false;

entrar.addEventListener("click", () => {
  if (inmersionIniciada) return;

  inmersionIniciada = true;
  entrar.disabled = true;

  $(".boton-texto").textContent = "DESCENDIENDO...";

  intro.classList.add("saliendo");

  setTimeout(() => {
    intro.classList.add("oculto");
    document.body.classList.remove("bloqueado");

    setTimeout(() => {
      intro.style.display = "none";
    }, 900);
  }, reducirMovimiento ? 0 : 750);
});

// ============================================
// NAVEGACIÓN
// ============================================

const PAGINAS = {
  inicio: "Inicio",
  generales: "Generales",
  survival: "Survival",
  sanciones: "Sanciones",
  reportes: "Reportes"
};

const orden = Object.keys(PAGINAS);

function construirNav() {
  nav.innerHTML = orden.map(id => `
    <a href="#${id}" data-pagina="${id}">
      ${PAGINAS[id]}
    </a>
  `).join("");
}

function cambiarPagina() {
  const solicitada = location.hash.slice(1) || "inicio";
  const actual = PAGINAS[solicitada] ? solicitada : "inicio";

  $$("#nav a").forEach(enlace => {
    const activo = enlace.dataset.pagina === actual;

    enlace.classList.toggle("activo", activo);

    if (activo) {
      enlace.setAttribute("aria-current", "page");
    } else {
      enlace.removeAttribute("aria-current");
    }
  });

  buscar.value = "";

  zonaBusqueda.style.display =
    actual === "generales" || actual === "survival"
      ? "flex"
      : "none";

  switch (actual) {
    case "inicio":
      mostrarInicio();
      break;

    case "generales":
      mostrarReglas(GENERALES, "01", "Reglas generales");
      break;

    case "survival":
      mostrarReglas(SURVIVAL, "02", "Reglas de Survival");
      break;

    case "sanciones":
      mostrarSanciones();
      break;

    case "reportes":
      mostrarReportes();
      break;
  }

  window.scrollTo({
    top: 0,
    behavior: reducirMovimiento ? "auto" : "smooth"
  });
}

window.addEventListener("hashchange", cambiarPagina);

// ============================================
// SEGURIDAD HTML
// ============================================

function escaparHTML(texto) {
  return String(texto).replace(/[&<>"']/g, caracter => ({
    "&": "&amp;",
    "<": "&lt;",
    ">": "&gt;",
    '"': "&quot;",
    "'": "&#039;"
  })[caracter]);
}

// ============================================
// INICIO
// ============================================

function mostrarInicio() {
  vista.innerHTML = `
    <section class="pagina">

      <div class="pagina-intro">
        <span class="pagina-numero">BIENVENIDO A ATLANTIS</span>
        <h2>Tu aventura comienza aquí.</h2>
        <p>
          Antes de explorar nuestro mundo, conoce las normas
          que mantienen unida a nuestra comunidad.
        </p>
      </div>

      <div class="bienvenida-panel">
        <h3>Un mundo, una comunidad.</h3>
        <p>
          Atlantis Network es un espacio para disfrutar,
          construir y compartir aventuras. Queremos que cada
          jugador tenga una experiencia justa y divertida.
          Por eso, te invitamos a conocer nuestras normas
          y respetar a quienes forman parte de esta comunidad.
        </p>
      </div>

      <div class="accesos-grid">

        <a class="acceso-card" href="#generales">
          <span class="acceso-icono">01</span>
          <span class="acceso-texto">
            <strong>Reglas generales</strong>
            <small>Respeto, comunicación y seguridad.</small>
          </span>
          <span class="acceso-flecha">→</span>
        </a>

        <a class="acceso-card" href="#survival">
          <span class="acceso-icono">02</span>
          <span class="acceso-texto">
            <strong>Reglas de Survival</strong>
            <small>Construcción, PvP y economía.</small>
          </span>
          <span class="acceso-flecha">→</span>
        </a>

        <a class="acceso-card" href="#sanciones">
          <span class="acceso-icono">03</span>
          <span class="acceso-texto">
            <strong>Sanciones</strong>
            <small>Medidas ante incumplimientos.</small>
          </span>
          <span class="acceso-flecha">→</span>
        </a>

        <a class="acceso-card" href="#reportes">
          <span class="acceso-icono">04</span>
          <span class="acceso-texto">
            <strong>Reportes y ayuda</strong>
            <small>Soporte y asistencia del equipo.</small>
          </span>
          <span class="acceso-flecha">→</span>
        </a>

      </div>

      <div class="aviso">
        <strong>RECUERDA:</strong>
        Al jugar en Atlantis Network aceptas respetar las normas
        de nuestra comunidad. El desconocimiento del reglamento
        no justifica su incumplimiento.
      </div>

    </section>
  `;
}

// ============================================
// REGLAS
// ============================================

function mostrarReglas(datos, numero, titulo) {
  vista.innerHTML = `
    <section class="pagina">

      <div class="pagina-intro">
        <span class="pagina-numero">SECCIÓN ${numero}</span>
        <h2>${escaparHTML(titulo)}</h2>
        <p>
          Explora las categorías y consulta las normas
          correspondientes a esta sección.
        </p>
      </div>

      <div class="bloques">

        ${datos.map((bloque, i) => `
          <article class="bloque">

            <button
              class="bloque-cabecera"
              type="button"
              aria-expanded="false"
            >
              <span class="bloque-numero">
                ${String(i + 1).padStart(2, "0")}
              </span>

              <span class="bloque-titulos">
                <strong>${escaparHTML(bloque[0])}</strong>
                <small>${escaparHTML(bloque[1])}</small>
              </span>

              <span class="bloque-flecha">⌄</span>
            </button>

            <div class="bloque-contenido">
              <ul>
                ${bloque[2].map(regla => `
                  <li>${escaparHTML(regla)}</li>
                `).join("")}
              </ul>
            </div>

          </article>
        `).join("")}

      </div>

    </section>
  `;
}

// ============================================
// SANCIONES
// ============================================

function mostrarSanciones() {
  vista.innerHTML = `
    <section class="pagina">

      <div class="pagina-intro">
        <span class="pagina-numero">SECCIÓN 03</span>
        <h2>Sistema de sanciones.</h2>
        <p>
          Las medidas buscan mantener el orden y proteger
          la experiencia de todos los jugadores.
        </p>
      </div>

      <div class="sanciones-lista">

        ${SANCIONES.map(s => `
          <article class="sancion">

            <div class="sancion-superior">
              <h3>${escaparHTML(s[0])}</h3>

              <span class="nivel ${escaparHTML(s[1])}">
                ${escaparHTML(s[1].toUpperCase())}
              </span>
            </div>

            <div class="sancion-pasos">

              ${s.slice(2).map((medida, i) => `
                <div class="sancion-paso">
                  <span>${i + 1}ª OCASIÓN</span>
                  <p>${escaparHTML(medida)}</p>
                </div>
              `).join("")}

            </div>

          </article>
        `).join("")}

      </div>

      <div class="aviso">
        <strong>IMPORTANTE:</strong>
        Las medidas pueden variar según la gravedad,
        las pruebas disponibles, los antecedentes y
        las circunstancias de cada situación.
        El equipo administrativo podrá revisar cada caso.
      </div>

    </section>
  `;
}

// ============================================
// REPORTES
// ============================================

function mostrarReportes() {
  vista.innerHTML = `
    <section class="pagina">

      <div class="pagina-intro">
        <span class="pagina-numero">SECCIÓN 04</span>
        <h2>Reportes y asistencia.</h2>
        <p>
          Tu participación ayuda a mantener Atlantis
          como un lugar seguro y agradable.
        </p>
      </div>

      <div class="reportes-grid">

        <article class="reporte-card">
          <div class="reporte-icono">◇</div>
          <h3>Reportar a un jugador</h3>
          <p>
            Informa sobre comportamientos que incumplan
            las normas. Adjunta capturas o vídeos si
            dispones de pruebas.
          </p>
        </article>

        <article class="reporte-card">
          <div class="reporte-icono">⌘</div>
          <h3>Informar de un error</h3>
          <p>
            Si encuentras un bug, no te aproveches de él.
            Comunícalo al equipo para que pueda solucionarlo.
          </p>
        </article>

        <article class="reporte-card">
          <div class="reporte-icono">✧</div>
          <h3>Apelar una sanción</h3>
          <p>
            Si consideras que una sanción fue incorrecta,
            solicita una revisión por los medios oficiales.
          </p>
        </article>

        <article class="reporte-card">
          <div class="reporte-icono">◎</div>
          <h3>Contactar al Staff</h3>
          <p>
            Para consultas generales, utiliza los canales
            de soporte de nuestra comunidad.
          </p>
        </article>

      </div>

      <div class="aviso">
        Recuerda realizar tus reportes con respeto
        y proporcionar información clara.
        Evita realizar acusaciones sin pruebas.
      </div>

    </section>
  `;
}

// ============================================
// BUSCADOR
// ============================================

function normalizar(texto) {
  return String(texto)
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "");
}

function buscarReglas(consulta) {
  const termino = normalizar(consulta.trim());

  const pagina = location.hash.slice(1) || "generales";
  const datos = pagina === "survival" ? SURVIVAL : GENERALES;

  if (!termino) {
    mostrarReglas(
      datos,
      pagina === "survival" ? "02" : "01",
      pagina === "survival" ? "Reglas de Survival" : "Reglas generales"
    );
    return;
  }

  const resultados = [];

  datos.forEach(bloque => {
    bloque[2].forEach(regla => {
      const texto = normalizar(
        `${bloque[0]} ${bloque[1]} ${regla}`
      );

      if (texto.includes(termino)) {
        resultados.push({
          categoria: bloque[0],
          regla
        });
      }
    });
  });

  vista.innerHTML = `
    <section class="pagina">

      <div class="resultados-titulo">
        ${resultados.length}
        ${resultados.length === 1
          ? "RESULTADO ENCONTRADO"
          : "RESULTADOS ENCONTRADOS"}
      </div>

      ${
        resultados.length
          ? resultados.map(r => `
              <article class="resultado">
                <strong>${escaparHTML(r.categoria)}</strong>
                <p>${escaparHTML(r.regla)}</p>
                <small>REGLAMENTO ATLANTIS</small>
              </article>
            `).join("")
          : `
              <div class="sin-resultados">
                No encontramos resultados.
                Prueba con otra palabra o frase.
              </div>
            `
      }

    </section>
  `;
}

buscar.addEventListener("input", () => {
  buscarReglas(buscar.value);
});

// ============================================
// ACORDEONES
// ============================================

vista.addEventListener("click", evento => {
  const boton = evento.target.closest(".bloque-cabecera");

  if (!boton || boton.tagName !== "BUTTON") return;

  const bloque = boton.closest(".bloque");
  const abierto = bloque.classList.toggle("abierto");

  boton.setAttribute("aria-expanded", String(abierto));
});

// ============================================
// PROGRESO DE LECTURA
// ============================================

let progresoPendiente = false;

function actualizarProgreso() {
  const altura =
    document.documentElement.scrollHeight - window.innerHeight;

  const porcentaje = altura > 0
    ? (window.scrollY / altura) * 100
    : 0;

  progreso.style.width = `${porcentaje}%`;
  progresoPendiente = false;
}

window.addEventListener("scroll", () => {
  if (progresoPendiente) return;

  progresoPendiente = true;
  requestAnimationFrame(actualizarProgreso);
}, { passive: true });

// ============================================
// EFECTOS DEL OCÉANO
// ============================================

const canvas = $("#mar");
const ctx = canvas.getContext("2d");

let ancho = window.innerWidth;
let alto = window.innerHeight;
let burbujas = [];
let animacion = null;

function aleatorio(min, max) {
  return Math.random() * (max - min) + min;
}

function crearBurbujas() {
  burbujas = Array.from({ length: 35 }, () => ({
    x: aleatorio(0, ancho),
    y: aleatorio(0, alto),
    radio: aleatorio(1, 3),
    velocidad: aleatorio(.12, .38),
    opacidad: aleatorio(.08, .25),
    fase: aleatorio(0, Math.PI * 2)
  }));
}

function redimensionar() {
  const ratio = Math.min(window.devicePixelRatio || 1, 2);

  ancho = window.innerWidth;
  alto = window.innerHeight;

  canvas.width = Math.round(ancho * ratio);
  canvas.height = Math.round(alto * ratio);

  canvas.style.width = `${ancho}px`;
  canvas.style.height = `${alto}px`;

  ctx.setTransform(ratio, 0, 0, ratio, 0, 0);

  crearBurbujas();
}

function dibujarOcéano() {
  ctx.clearRect(0, 0, ancho, alto);

  burbujas.forEach(b => {
    b.y -= b.velocidad;
    b.x += Math.sin(b.y * .008 + b.fase) * .12;

    if (b.y < -10) {
      b.y = alto + 10;
      b.x = aleatorio(0, ancho);
    }

    ctx.beginPath();
    ctx.arc(b.x, b.y, b.radio, 0, Math.PI * 2);

    ctx.strokeStyle = `rgba(120, 225, 255, ${b.opacidad})`;
    ctx.lineWidth = 1;
    ctx.stroke();
  });

  if (!reducirMovimiento) {
    animacion = requestAnimationFrame(dibujarOcéano);
  }
}

redimensionar();

if (!reducirMovimiento) {
  dibujarOcéano();
}

window.addEventListener("resize", redimensionar);

// ============================================
// INICIALIZACIÓN
// ============================================

construirNav();
cambiarPagina();
actualizarProgreso();
