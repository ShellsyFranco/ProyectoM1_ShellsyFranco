console.log("JavaScript de Colorfly Studio conectado");

// HTML
const selectTamano = document.getElementById("tamano-paleta");
const selectFormato = document.getElementById("formato-codigo");
const selectRegla = document.getElementById("regla-cromatica");
const botonGenerar = document.getElementById("btn-generar");
const botonGuardar = document.getElementById("btn-guardar");
const contenedorPaleta = document.getElementById("contenedor-paleta");
const contenedorBase = document.getElementById("contenedor-base");
const zonaTextoGuia = document.getElementById("imagen-fondo");

// COLORES BASE (POSITIVO Y NEGATIVO)
const coloresBase = [
  {
    nombre: "Blanco (Positivo)",
    hex: "#FFFFFF",
    rgb: "rgb(255, 255, 255)",
    hsl: "hsl(0, 0%, 100%)"
  },
  {
    nombre: "Negro (Negativo)",
    hex: "#000000",
    rgb: "rgb(0, 0, 0)",
    hsl: "hsl(0, 0%, 0%)"
  }
];

// Aviso sutil en la parte inferior de la página
const avisoInferior = document.createElement("p");
avisoInferior.className = "aviso-copiado";
document.body.appendChild(avisoInferior);

let temporizadorMensaje;
let ultimaPaletaGenerada = [];

// AUX
function numeroAleatorio(min, max) {
  return Math.floor(Math.random() * (max - min + 1)) + min;
}

function hslAColores(h, s, l) {
  const sat = s / 100;
  const lum = l / 100;

  const c = (1 - Math.abs(2 * lum - 1)) * sat;
  const x = c * (1 - Math.abs(((h / 60) % 2) - 1));
  const m = lum - c / 2;

  let r1 = 0;
  let g1 = 0;
  let b1 = 0;

  if (h >= 0 && h < 60) {
    r1 = c;
    g1 = x;
    b1 = 0;
  } else if (h >= 60 && h < 120) {
    r1 = x;
    g1 = c;
    b1 = 0;
  } else if (h >= 120 && h < 180) {
    r1 = 0;
    g1 = c;
    b1 = x;
  } else if (h >= 180 && h < 240) {
    r1 = 0;
    g1 = x;
    b1 = c;
  } else if (h >= 240 && h < 300) {
    r1 = x;
    g1 = 0;
    b1 = c;
  } else {
    r1 = c;
    g1 = 0;
    b1 = x;
  }

  const r = Math.round((r1 + m) * 255);
  const g = Math.round((g1 + m) * 255);
  const b = Math.round((b1 + m) * 255);

  let rHex = r.toString(16).toUpperCase();
  let gHex = g.toString(16).toUpperCase();
  let bHex = b.toString(16).toUpperCase();

  if (rHex.length === 1) {
    rHex = "0" + rHex;
  }
  if (gHex.length === 1) {
    gHex = "0" + gHex;
  }
  if (bHex.length === 1) {
    bHex = "0" + bHex;
  }

  return {
    hex: "#" + rHex + gHex + bHex,
    rgb: "rgb(" + r + ", " + g + ", " + b + ")",
    hsl: "hsl(" + h + ", " + s + "%, " + l + "%)",
    h: h,
    l: l,
    luminosidad: l
  };
}

function obtenerTextoFormato(colorObjeto, formato) {
  if (formato === "rgb") {
    return colorObjeto.rgb;
  } else if (formato === "hsl") {
    return colorObjeto.hsl;
  } else {
    return colorObjeto.hex;
  }
}

// Genera el array de colores procurando que se vean distintos entre sí
function generarPaleta(cantidad, regla) {
  const listaColores = [];
  const matizBase = numeroAleatorio(0, 359);
  const matizComplementario = (matizBase + 180) % 360;
  const escalasLuz = [26, 48, 72];

  for (let i = 0; i < cantidad; i++) {
    let h = matizBase;
    let s = numeroAleatorio(60, 88);
    let l = escalasLuz[i % escalasLuz.length];

    if (regla === "random") {
      h = numeroAleatorio(0, 359);
      l = numeroAleatorio(28, 74);

      if (i > 0) {
        const anterior = listaColores[i - 1];
        const diferenciaMatiz = Math.abs(h - anterior.h);
        const diferenciaLuz = Math.abs(l - anterior.l);

        if (diferenciaMatiz < 30 && diferenciaLuz < 20) {
          h = (h + 95) % 360;
          l = l > 50 ? 32 : 68;
        }
      }
    } else if (regla === "monocromatica") {
      h = matizBase;
      s = numeroAleatorio(50, 82);
      if (cantidad > 1) {
        l = Math.round(22 + (i * 58) / (cantidad - 1));
      } else {
        l = 50;
      }
    } else if (regla === "complementaria") {
      if (i % 2 === 0) {
        h = matizBase;
      } else {
        h = matizComplementario;
      }
      l = escalasLuz[i % escalasLuz.length];
    } else if (regla === "analoga") {
      const variaciones = [-40, -18, 0, 18, 40];
      const desplazamiento = variaciones[i % variaciones.length];
      h = (matizBase + desplazamiento + 360) % 360;
      l = escalasLuz[i % escalasLuz.length];
    }

    const nuevoColor = hslAColores(h, s, l);
    listaColores.push(nuevoColor);
  }

  return listaColores;
}

function mostrarMensaje(texto) {
  avisoInferior.textContent = texto;
  avisoInferior.classList.add("visible");
  clearTimeout(temporizadorMensaje);

  temporizadorMensaje = setTimeout(function () {
    avisoInferior.textContent = "";
    avisoInferior.classList.remove("visible");
  }, 1500);
}

function copiarCodigo(codigo) {
  navigator.clipboard.writeText(codigo);
  mostrarMensaje("Copiado: " + codigo);
}

function mostrarPaleta(colores, formato) {
  contenedorPaleta.innerHTML = "";

  if (zonaTextoGuia) {
    zonaTextoGuia.style.display = "none";
  }

  colores.forEach(function (color, indice) {
    const item = document.createElement("li");
    item.style.backgroundColor = color.hex;
    item.style.padding = "1.1rem 1.5rem";
    item.style.borderRadius = "999px";
    item.style.display = "flex";
    item.style.justifyContent = "space-between";
    item.style.alignItems = "center";
    item.style.fontWeight = "700";
    item.style.cursor = "pointer";

    if (color.luminosidad > 60) {
      item.style.color = "#111827";
    } else {
      item.style.color = "#FFFFFF";
    }

    const codigoVisible = obtenerTextoFormato(color, formato);

    const etiqueta = document.createElement("span");
    etiqueta.textContent = "Color " + (indice + 1);

    const valor = document.createElement("span");
    valor.textContent = codigoVisible;

    item.appendChild(etiqueta);
    item.appendChild(valor);

    item.addEventListener("click", function () {
      copiarCodigo(codigoVisible);
    });

    contenedorPaleta.appendChild(item);
  });
}

function mostrarColoresBase(formato) {
  contenedorBase.innerHTML = "";

  coloresBase.forEach(function (base) {
    const item = document.createElement("li");
    item.style.backgroundColor = base.hex;
    item.style.padding = "1rem 1.5rem";
    item.style.borderRadius = "999px";
    item.style.display = "flex";
    item.style.justifyContent = "space-between";
    item.style.alignItems = "center";
    item.style.fontWeight = "700";
    item.style.cursor = "pointer";

    if (base.hex === "#FFFFFF") {
      item.style.color = "#111827";
    } else {
      item.style.color = "#FFFFFF";
    }

    const codigoVisible = obtenerTextoFormato(base, formato);

    const etiqueta = document.createElement("span");
    etiqueta.textContent = base.nombre;

    const valor = document.createElement("span");
    valor.textContent = codigoVisible;

    item.appendChild(etiqueta);
    item.appendChild(valor);

    item.addEventListener("click", function () {
      copiarCodigo(codigoVisible);
    });

    contenedorBase.appendChild(item);
  });
}

// EVENTOS PRINCIPALES
botonGenerar.addEventListener("click", function () {
  const cantidad = Number(selectTamano.value);
  const formato = selectFormato.value;
  const regla = selectRegla.value;

  const paletaGenerada = generarPaleta(cantidad, regla);
  ultimaPaletaGenerada = paletaGenerada;
  console.log("Paleta generada:", paletaGenerada);

  mostrarPaleta(paletaGenerada, formato);
  mostrarColoresBase(formato);
});

botonGuardar.addEventListener("click", function () {
  const formato = selectFormato.value;
  const listaCodigos = [];

  for (let i = 0; i < ultimaPaletaGenerada.length; i++) {
    listaCodigos.push(obtenerTextoFormato(ultimaPaletaGenerada[i], formato));
  }

  for (let j = 0; j < coloresBase.length; j++) {
    listaCodigos.push(obtenerTextoFormato(coloresBase[j], formato));
  }

  const textoCompleto = listaCodigos.join(", ");
  navigator.clipboard.writeText(textoCompleto);
  mostrarMensaje("Copiado: " + textoCompleto);
});

mostrarColoresBase("hex");