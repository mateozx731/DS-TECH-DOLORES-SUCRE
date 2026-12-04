
// =================================
// LISTA INTERACTIVA DE LIMPIEZA
// =================================

const tareas = document.querySelectorAll(".tarea");
const barra = document.getElementById("barra");
const resultado = document.getElementById("resultado");

function actualizarProgreso() {
    if (!tareas.length) return;

    let completadas = document.querySelectorAll(
        ".tarea:checked"
    ).length;

    let porcentaje = Math.round(
        completadas / tareas.length * 100
    );

    barra.style.width = porcentaje + "%";

    resultado.textContent =
        porcentaje === 100
        ? "¡Mantenimiento completado!"
        : "Progreso: " + porcentaje + "%";
}

tareas.forEach(tarea => {
    tarea.addEventListener("change", actualizarProgreso);
});

function reiniciar() {
    tareas.forEach(tarea => tarea.checked = false);
    actualizarProgreso();
}

// =================================
// ALMACENAMIENTO DE INFORMACIÓN
// =================================

function cargar(clave) {
    try {
        return JSON.parse(localStorage.getItem(clave)) || [];
    } catch {
        return [];
    }
}

let computadoras = cargar("computadorasDS");
let mantenimientos = cargar("mantenimientosDS");
let danios = cargar("daniosDS");

function guardar() {
    localStorage.setItem(
        "computadorasDS",
        JSON.stringify(computadoras)
    );

    localStorage.setItem(
        "mantenimientosDS",
        JSON.stringify(mantenimientos)
    );

    localStorage.setItem(
        "daniosDS",
        JSON.stringify(danios)
    );
}

// Evita introducir código HTML desde los formularios.
function seguro(texto) {
    return String(texto).replace(/[&<>"']/g, caracter => ({
        "&": "&amp;",
        "<": "&lt;",
        ">": "&gt;",
        '"': "&quot;",
        "'": "&#39;"
    })[caracter]);
}

// =================================
// INVENTARIO DE COMPUTADORAS
// =================================

const formPC = document.getElementById("formPC");

formPC.addEventListener("submit", function(e) {
    e.preventDefault();

    const codigo = document.getElementById("codigoPC").value.trim();

    if (computadoras.some(pc =>
        pc.codigo.toLowerCase() === codigo.toLowerCase()
    )) {
        alert("Ese código ya está registrado.");
        return;
    }

    computadoras.push({
        codigo,
        nombre: document.getElementById("nombrePC").value.trim(),
        ubicacion: document.getElementById("ubicacionPC").value.trim(),
        estado: document.getElementById("estadoPC").value
    });

    guardar();
    mostrarPC();
    formPC.reset();
});

function mostrarPC() {
    const tabla = document.getElementById("tablaPC");

    tabla.innerHTML = computadoras.map((pc, i) => `
        <tr>
            <td>${seguro(pc.codigo)}</td>
            <td>${seguro(pc.nombre)}</td>
            <td>${seguro(pc.ubicacion)}</td>
            <td class="estado">${seguro(pc.estado)}</td>
            <td>
                <button class="eliminar"
                onclick="eliminarPC(${i})">
                Eliminar
                </button>
            </td>
        </tr>
    `).join("");
    
    actualizarPanel();
}

function eliminarPC(i) {
    if (!confirm("¿Deseas eliminar este equipo?")) return;

    computadoras.splice(i, 1);
    guardar();
    mostrarPC();
}

// =================================
// REGISTRO DE MANTENIMIENTOS
// =================================

document.getElementById("formMant")
.addEventListener("submit", function(e) {
    e.preventDefault();

    mantenimientos.push({
        equipo: document.getElementById("equipoMant").value.trim(),
        tecnico: document.getElementById("tecnicoMant").value.trim(),
        tipo: document.getElementById("tipoMant").value,
        descripcion: document.getElementById("descripcionMant").value.trim(),
        fecha: new Date().toLocaleString("es-EC")
    });

    guardar();
    mostrarMant();
    this.reset();
});

function mostrarMant() {
    document.getElementById("listaMant").innerHTML =
        mantenimientos.map(m => `
        <div class="registro">
            <h3>${seguro(m.tipo)}</h3>
            <p><b>Equipo:</b> ${seguro(m.equipo)}</p>
            <p><b>Técnico:</b> ${seguro(m.tecnico)}</p>
            <p><b>Trabajo:</b> ${seguro(m.descripcion)}</p>
            <p><b>Fecha:</b> ${seguro(m.fecha)}</p>
        </div>
    `).join("");

    actualizarPanel();
}

// =================================
// REPORTES DE DAÑOS
// =================================

document.getElementById("formDanio")
.addEventListener("submit", function(e) {
    e.preventDefault();

    danios.push({
        equipo: document.getElementById("equipoDanio").value.trim(),
        problema: document.getElementById("problemaDanio").value.trim(),
        prioridad: document.getElementById("prioridadDanio").value,
        fecha: new Date().toLocaleString("es-EC")
    });

    guardar();
    mostrarDanios();
    this.reset();
});

function mostrarDanios() {
    document.getElementById("listaDanios").innerHTML =
        danios.map(d => `
        <div class="registro">
            <h3>Reporte de daño</h3>
            <p><b>Equipo:</b> ${seguro(d.equipo)}</p>
            <p><b>Problema:</b> ${seguro(d.problema)}</p>
            <p><b>Prioridad:</b> ${seguro(d.prioridad)}</p>
            <p><b>Fecha:</b> ${seguro(d.fecha)}</p>
        </div>
    `).join("");

    actualizarPanel();
}

// =================================
// ACTUALIZAR PANEL ADMINISTRATIVO
// =================================

function actualizarPanel() {
    document.getElementById("totalPC").textContent =
        computadoras.length;

    document.getElementById("totalMant").textContent =
        mantenimientos.length;

    document.getElementById("totalDanios").textContent =
        danios.length;
}

// =================================
// CARGAR DATOS AL ABRIR LA PÁGINA
// =================================

mostrarPC();
mostrarMant();
mostrarDanios();
actualizarProgreso();
