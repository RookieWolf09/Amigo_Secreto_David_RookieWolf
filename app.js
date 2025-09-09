// Rookie's David Wolf
// Estado
let amigos = [];

// Utilidades
const $ = (id) => document.getElementById(id);

function normalizaNombre(nombre) {
    return nombre.trim().replace(/\s+/g, " ");
}

function mostrarMensaje(msg, tipo = "info") {
    const ul = $("resultado");
    const color = tipo === "error" ? "red" : "green";
    ul.innerHTML = `<li style="color:${color}">${msg}</li>`;
}

function actualizarContador() {
    const lista = $("listaAmigos");
    const count = amigos.length;
    let contador = lista.querySelector("li[data-role='contador']");
    if (!contador) {
        contador = document.createElement("li");
        contador.setAttribute("data-role", "contador");
        contador.style.fontWeight = "bold";
        lista.prepend(contador);
    }
    contador.textContent = `Total: ${count}`;
}

function persistir() {
    try { localStorage.setItem("amigos", JSON.stringify(amigos)); } catch (_) {}
}

function cargar() {
    try {
        const data = JSON.parse(localStorage.getItem("amigos") || "[]");
        if (Array.isArray(data)) amigos = data.map(normalizaNombre).filter(Boolean);
    } catch (_) { amigos = []; }
}

// Render
function mostrarLista() {
    const ul = $("listaAmigos");
    const preservaContador = ul.querySelector("li[data-role='contador']");
    ul.innerHTML = "";
    if (preservaContador) ul.appendChild(preservaContador);

    amigos.forEach((amigo, index) => {
        const li = document.createElement("li");
        li.style.display = "flex";
        li.style.alignItems = "center";
        li.style.gap = "8px";

        const nombre = document.createElement("span");
        nombre.textContent = amigo;

        const btnEliminar = document.createElement("button");
        btnEliminar.textContent = "Eliminar";
        btnEliminar.style.marginLeft = "10px";
        btnEliminar.onclick = () => eliminarAmigo(index);

        li.appendChild(nombre);
        li.appendChild(btnEliminar);
        ul.appendChild(li);
    });

    actualizarContador();
    persistir();
    $("resultado").innerHTML = "";
}

// Acciones
function agregarAmigo() {
    const input = $("amigo");
    let nombre = normalizaNombre(input.value);

    if (nombre.length < 2) {
        mostrarMensaje("El nombre debe tener al menos 2 caracteres.", "error");
        return;
    }

    const existe = amigos.some(a => a.toLowerCase() === nombre.toLowerCase());
    if (existe) {
        mostrarMensaje("Ese nombre ya fue agregado.", "error");
        input.value = "";
        return;
    }

    amigos.push(nombre);
    mostrarLista();
    mostrarMensaje("Amigo agregado correctamente.");
    input.value = "";
    input.focus();
}

function eliminarAmigo(index) {
    amigos.splice(index, 1);
    mostrarLista();
    mostrarMensaje("Amigo eliminado correctamente.");
}

function limpiarLista() {
    amigos = [];
    mostrarLista();
    mostrarMensaje("Lista vacía.");
}

// Sorteo: uno al azar
function sortearAmigo() {
    if (amigos.length < 2) {
        mostrarMensaje("Necesitas al menos 2 amigos para hacer el sorteo.", "error");
        return;
    }
    const idx = Math.floor(Math.random() * amigos.length);
    const elegido = amigos[idx];
    $("resultado").innerHTML = `<li>Tu amigo secreto es: <strong>${elegido}</strong></li>`;
}

// Sorteo: emparejar a todos (sin autoasignación)
function emparejarTodos() {
    const n = amigos.length;
    if (n < 2) {
        mostrarMensaje("Necesitas al menos 2 amigos para emparejar.", "error");
        return;
    }

    const receptores = amigos.slice();
    for (let i = receptores.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [receptores[i], receptores[j]] = [receptores[j], receptores[i]];
    }

    for (let i = 0; i < n; i++) {
        if (receptores[i] === amigos[i]) {
            const j = (i + 1) % n;
            [receptores[i], receptores[j]] = [receptores[j], receptores[i]];
        }
    }

    for (let i = 0; i < n; i++) {
        if (receptores[i] === amigos[i]) return emparejarTodos();
    }

    const ul = $("resultado");
    ul.innerHTML = "";
    for (let i = 0; i < n; i++) {
        const li = document.createElement("li");
        li.innerHTML = `<strong>${amigos[i]}</strong> → ${receptores[i]}`;
        ul.appendChild(li);
    }
}

// UX: Enter para agregar y carga inicial
document.addEventListener("DOMContentLoaded", () => {
    cargar();
    mostrarLista();
    const input = $("amigo");
    input.addEventListener("keydown", (e) => {
        if (e.key === "Enter") agregarAmigo();
    });
});

// Exponer funciones globalmente
window.agregarAmigo = agregarAmigo;
window.sortearAmigo = sortearAmigo;
window.limpiarLista = limpiarLista;
window.emparejarTodos = emparejarTodos;
window.eliminarAmigo = eliminarAmigo;
