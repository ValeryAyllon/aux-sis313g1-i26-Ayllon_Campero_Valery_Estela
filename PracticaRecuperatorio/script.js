const diapositivas = [
  {
    imagen: "imagenes/imagen 2.png",
    texto: "1 de 4"
  },
  {
    imagen: "imagenes/imagen 2.png",
    texto: "2 de 4"
  },
  {
    imagen: "imagenes/imagen 2.png",
    texto: "3 de 4"
  },
  {
    imagen: "imagenes/imagen 2.png",
    texto: "4 de 4"
  }
];

let indiceSlide = 1;

const menuSeccion3 = [
  { titulo: "PRINCIPAL", opciones: ["Inicio / Escudo", "Datos Generales"] },
  { titulo: "BECAS", opciones: ["Convocatorias", "Estado de Beca"] },
  { titulo: "EXTENSION LIBRE", opciones: ["Cursos Disponibles", "Mis Inscripciones"] },
  { titulo: "MATRICULAS", opciones: ["Matrícula Gestión", "Comprobante"] },
  { titulo: "TRAMITES", opciones: ["Solicitudes", "Seguimiento"] },
  { titulo: "OTROS", opciones: ["Ayuda", "Soporte"] }
];

const estadoFlujo = {
  seccion1Completa: true,
  seccion2Completa: false,
  usuarioActual: ""
};

function renderizarSlide() {
  const actual = diapositivas[indiceSlide];
  const imgEl = document.getElementById("slide-img");
  const contadorEl = document.getElementById("contador-slide");

  if (!actual) return;
  if (imgEl) {
    imgEl.src = actual.imagen;
    imgEl.alt = "imagen 2 - Vista panorámica";
  }
  if (contadorEl) contadorEl.textContent = actual.texto;
}

function seleccionarVistaS3(categoria, opcion) {
  const tituloEl = document.getElementById("s3-titulo-vista");
  const vistaPrincipal = document.getElementById("s3-vista-principal");
  const vistaDinamica = document.getElementById("s3-vista-dinamica");

  if (tituloEl) tituloEl.textContent = categoria;
  if (!vistaPrincipal || !vistaDinamica) return;

  if (categoria === "PRINCIPAL" && opcion === "Inicio / Escudo") {
    vistaPrincipal.classList.remove("oculto");
    vistaDinamica.classList.add("oculto");
    vistaDinamica.innerHTML = "";
    return;
  }

  vistaPrincipal.classList.add("oculto");
  vistaDinamica.classList.remove("oculto");

  vistaDinamica.innerHTML = "";
  const h2 = document.createElement("h2");
  h2.textContent = `${categoria} - ${opcion}`;

  const p = document.createElement("p");
  p.textContent = `Usuario activo: ${estadoFlujo.usuarioActual || "Invitado"}`;

  vistaDinamica.append(h2, p);
}

function renderizarMenuSeccion3() {
  const nav = document.getElementById("s3-menu-acordeon");
  if (!nav) return;

  nav.innerHTML = "";

  menuSeccion3.forEach((grupo) => {
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = "s3-grupo-btn";

    const textoGrupo = document.createElement("span");
    textoGrupo.textContent = grupo.titulo;

    const flecha = document.createElement("span");
    flecha.innerHTML = "&#9662;";

    btn.append(textoGrupo, flecha);

    const sublista = document.createElement("div");
    sublista.className = "s3-sublista";

    grupo.opciones.forEach((op) => {
      const subBtn = document.createElement("button");
      subBtn.type = "button";
      subBtn.className = "s3-subitem";
      subBtn.textContent = op;
      subBtn.addEventListener("click", () => seleccionarVistaS3(grupo.titulo, op));
      sublista.appendChild(subBtn);
    });

    btn.addEventListener("click", () => {
      sublista.classList.toggle("abierta");
      if (grupo.titulo === "PRINCIPAL" && !sublista.classList.contains("abierta")) {
        seleccionarVistaS3("PRINCIPAL", "Inicio / Escudo");
      }
    });

    nav.append(btn, sublista);
  });
}

function irASeccion(idSeccion) {
  if (idSeccion === "seccion-2" && !estadoFlujo.seccion1Completa) return;
  if (idSeccion === "seccion-3" && !estadoFlujo.seccion2Completa) {
    irASeccion("seccion-2");
    return;
  }

  document.querySelectorAll(".seccion").forEach((sec) => {
    sec.classList.remove("activa");
  });

  const destino = document.getElementById(idSeccion);
  if (destino) {
    destino.classList.add("activa");
    window.scrollTo({ top: 0, behavior: "smooth" });
  }
}

function inicializarEventos() {
  const btnPrev = document.getElementById("btn-prev");
  const btnNext = document.getElementById("btn-next");
  const irS2 = document.getElementById("ir-a-seccion-2");
  const volverS1 = document.getElementById("volver-s1");
  const formLogin = document.getElementById("form-login-s2");
  const btnToggleMenu = document.getElementById("btn-toggle-menu");
  const btnCerrarSesion = document.getElementById("btn-cerrar-sesion");

  if (btnPrev) {
    btnPrev.addEventListener("click", () => {
      indiceSlide = (indiceSlide - 1 + diapositivas.length) % diapositivas.length;
      renderizarSlide();
    });
  }

  if (btnNext) {
    btnNext.addEventListener("click", () => {
      indiceSlide = (indiceSlide + 1) % diapositivas.length;
      renderizarSlide();
    });
  }

  document.querySelectorAll(".acceso-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      const destino = btn.dataset.destino || "seccion-2";
      irASeccion(destino);
    });
  });

  if (irS2) {
    irS2.addEventListener("click", (e) => {
      e.preventDefault();
      irASeccion("seccion-2");
    });
  }

  if (volverS1) {
    volverS1.addEventListener("click", () => {
      irASeccion("seccion-1");
    });
  }

  if (formLogin) {
    formLogin.addEventListener("submit", (e) => {
      e.preventDefault();
      const inputUsuario = document.getElementById("usuario-ru");
      const inputClave = document.getElementById("clave-pass");
      const mensaje = document.getElementById("mensaje-login");
      const usuarioActivoEl = document.getElementById("s3-usuario-activo");

      const usuario = inputUsuario ? inputUsuario.value.trim() : "";
      const clave = inputClave ? inputClave.value.trim() : "";

      if (!usuario || !clave) {
        if (mensaje) mensaje.textContent = "Completa ambos campos para continuar.";
        return;
      }

      if (mensaje) mensaje.textContent = "";
      estadoFlujo.seccion2Completa = true;
      estadoFlujo.usuarioActual = usuario;

      if (usuarioActivoEl) usuarioActivoEl.textContent = usuario.toUpperCase();
      seleccionarVistaS3("PRINCIPAL", "Inicio / Escudo");
      irASeccion("seccion-3");
    });
  }

  if (btnToggleMenu) {
    btnToggleMenu.addEventListener("click", () => {
      const sidebar = document.getElementById("s3-sidebar");
      if (sidebar) sidebar.classList.toggle("colapsado");
    });
  }

  if (btnCerrarSesion) {
    btnCerrarSesion.addEventListener("click", () => {
      estadoFlujo.seccion2Completa = false;
      estadoFlujo.usuarioActual = "";
      if (formLogin) formLogin.reset();
      irASeccion("seccion-2");
    });
  }
}

document.addEventListener("DOMContentLoaded", () => {
  renderizarSlide();
  renderizarMenuSeccion3();
  inicializarEventos();
});