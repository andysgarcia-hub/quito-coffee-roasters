// ==================== CONFIGURACIONES Y APIS ====================
const URL_CLIMA = "https://api.open-meteo.com/v1/forecast?latitude=-0.2298&longitude=-78.5258&current_weather=true";
const URL_DIVISA = "https://open.er-api.com/v6/latest/USD";

// Base de datos de nuestros cafés de especialidad (Criterio 3)
const CAFES_DATABASE = [
    { id: 1, nombre: "Pichincha Honey", origen: "Ecuador", notas: "Miel, naranja, jazmín", precio: 12.50 },
    { id: 2, nombre: "Loja Bourbon Sidra", origen: "Ecuador", notas: "Chocolate, frutas rojas", precio: 15.00 },
    { id: 3, nombre: "Huila Bourbon", origen: "Colombia", notas: "Caramelo, cítricos limpios", precio: 14.00 },
    { id: 4, nombre: "Cerrado Dulce", origen: "Brasil", notas: "Nuez moscada, vainilla dulce", precio: 10.00 },
    { id: 5, nombre: "Yirgacheffe Orgánico", origen: "Etiopía", notas: "Té negro, limón floral", precio: 16.50 }
];

// Carrito de compras en memoria
let carrito = [];

// ==================== SELECCIÓN DE ELEMENTOS DOM ====================
const catalogoContenedor = document.getElementById("catalogoCafes");
const buscador = document.getElementById("buscador");
const filtroOrigen = document.getElementById("filtroOrigen");

const itemsCarrito = document.getElementById("itemsCarrito");
const selectZona = document.getElementById("selectZona");
const subtotalTexto = document.getElementById("subtotal");
const costoEnvioTexto = document.getElementById("costoEnvio");
const totalPedidoTexto = document.getElementById("totalPedido");

const btnConvertir = document.getElementById("btnConvertir");
const totalEurTexto = document.getElementById("totalEur");

// ==================== LÓGICA 1: RENDERIZAR CATÁLOGO ====================
function renderizarCatalogo(listaCafes) {
    catalogoContenedor.innerHTML = "";
    if (listaCafes.length === 0) {
        catalogoContenedor.innerHTML = `<p style="grid-column: 1/-1; text-align: center;">No encontramos cafés con ese filtro.</p>`;
        return;
    }

    listaCafes.forEach(cafe => {
        const tarjeta = document.createElement("div");
        tarjeta.className = "tarjeta-item";
        tarjeta.innerHTML = `
            <div>
                <span style="font-size: 0.8rem; background: var(--cafe-medio); color: white; padding: 2px 6px; border-radius: 4px;">${cafe.origen}</span>
                <h3 style="margin-top: 5px;">${cafe.nombre}</h3>
                <p style="font-size: 0.9rem; color: #555; margin-bottom: 8px;"><em>${cafe.notas}</em></p>
            </div>
            <div>
                <strong style="font-size: 1.2rem; color: var(--cafe-oscuro);">$${cafe.precio.toFixed(2)}</strong>
                <button type="button" onclick="agregarAlPedido(${cafe.id})">Agregar al pedido</button>
            </div>
        `;
        catalogoContenedor.appendChild(tarjeta);
    });
}

// Filtrar y Buscar (Criterio 3 - map/filter)
function filtrarCatalogo() {
    const texto = buscador.value.toLowerCase();
    const origen = filtroOrigen.value;

    const filtrados = CAFES_DATABASE.filter(cafe => {
        const coincideNombre = cafe.nombre.toLowerCase().includes(texto);
        const coincideOrigen = origen === "todos" || cafe.origen === origen;
        return coincideNombre && coincideOrigen;
    });

    renderizarCatalogo(filtrados);
}

buscador.addEventListener("input", filtrarCatalogo);
filtroOrigen.addEventListener("change", filtrarCatalogo);

// ==================== LÓGICA 2: EL CARRITO DE COMPRAS ====================
window.agregarAlPedido = function(id) {
    const cafeSeleccionado = CAFES_DATABASE.find(c => c.id === id);
    if (cafeSeleccionado) {
        carrito.push(cafeSeleccionado);
        actualizarCarrito();
    }
};

window.eliminarDelCarrito = function(index) {
    carrito.splice(index, 1);
    actualizarCarrito();
};

function actualizarCarrito() {
    itemsCarrito.innerHTML = "";
    totalEurTexto.style.display = "none"; // Resetear conversión

    if (carrito.length === 0) {
        itemsCarrito.innerHTML = "<p>El carrito está vacío. ¡Elige un gran café del catálogo!</p>";
        subtotalTexto.textContent = "0.00";
        costoEnvioTexto.textContent = "0.00";
        totalPedidoTexto.textContent = "0.00";
        return;
    }

    // Dibujar los items agregados
    carrito.forEach((item, index) => {
        const itemDiv = document.createElement("div");
        itemDiv.style.display = "flex";
        itemDiv.style.justifyContent = "space-between";
        itemDiv.style.marginBottom = "8px";
        itemDiv.innerHTML = `
            <span>☕ ${item.nombre} - $${item.precio.toFixed(2)}</span>
            <button type="button" onclick="eliminarDelCarrito(${index})" style="background: #c62828; color: white; border: none; padding: 2px 6px; border-radius: 3px; cursor: pointer;">X</button>
        `;
        itemsCarrito.appendChild(itemDiv);
    });

    // Cálculos económicos
    const subtotal = carrito.reduce((acc, item) => acc + item.precio, 0);
    const costoEnvio = parseFloat(selectZona.value) || 0;
    const total = subtotal + costoEnvio;

    subtotalTexto.textContent = subtotal.toFixed(2);
    costoEnvioTexto.textContent = costoEnvio.toFixed(2);
    totalPedidoTexto.textContent = total.toFixed(2);
}

selectZona.addEventListener("change", actualizarCarrito);

// ==================== API 1: EL CLIMA EN QUITO ====================
async function obtenerClimaQuito() {
    const contenedorClima = document.getElementById("contenedorClima");
    const mensajeClima = document.getElementById("mensajeClima");

    try {
        mensajeClima.textContent = "Buscando satélites climáticos...";
        contenedorClima.innerHTML = "";

        const respuesta = await fetch(URL_CLIMA);
        if (!respuesta.ok) throw new Error("La API no responde");

        const datos = await respuesta.json();
        const climaActual = datos.current_weather;

        mensajeClima.textContent = "";

        // Códigos de clima básicos de Open-Meteo
        let estadoCielo = "Parcialmente Nublado / Agradable";
        if (climaActual.weathercode >= 61 && climaActual.weathercode <= 65) {
            estadoCielo = "Lluvia Ligera / Moderada 🌧️";
        } else if (climaActual.weathercode === 0) {
            estadoCielo = "Despejado ☀️";
        }

        contenedorClima.innerHTML = `
            <div style="margin-top: 10px; font-size: 0.95rem;">
                <p>📍 Quito actual: <strong>${climaActual.temperature}°C</strong></p>
                <p>💨 Viento: ${climaActual.windspeed} km/h | ⛅ ${estadoCielo}</p>
            </div>
        `;

    } catch (error) {
        console.error("Error en Clima API:", error);
        mensajeClima.textContent = "No se pudo obtener el clima. Disfruta de un café caliente igual ☕";
    }
}
document.getElementById("btnClima").addEventListener("click", obtenerClimaQuito);

// ==================== API 2: CONVERSION DE DIVISAS (EUR) ====================
async function convertirDolaresAEuros() {
    const totalDolares = parseFloat(totalPedidoTexto.textContent);

    if (totalDolares === 0) {
        alert("Agrega por lo menos un café para cotizar la conversión.");
        return;
    }

    try {
        totalEurTexto.style.display = "block";
        totalEurTexto.textContent = "Obteniendo tipo de cambio actual...";

        const respuesta = await fetch(URL_DIVISA);
        if (!respuesta.ok) throw new Error("Error de conexión con tasas de cambio");

        const datos = await respuesta.json();
        const tasaEuro = datos.rates.EUR;
        const totalEuros = totalDolares * tasaEuro;

        totalEurTexto.innerHTML = `Total referencial en Euros: <strong>€${totalEuros.toFixed(2)}</strong> <br><span style="font-size: 0.8rem; font-weight: normal; color: #555;">(Tasa actual: 1 USD = ${tasaEuro.toFixed(4)} EUR)</span>`;

    } catch (error) {
        console.error("Error Divisas API:", error);
        totalEurTexto.textContent = "Error al intentar cotizar en Euros. Inténtalo más tarde.";
    }
}
btnConvertir.addEventListener("click", convertirDolaresAEuros);

// ==================== VALIDACIÓN DEL FORMULARIO ====================
const formulario = document.getElementById("formularioContacto");
const mensajeFeedback = document.getElementById("mensajeFeedback");

formulario.addEventListener("submit", function(event) {
    event.preventDefault(); // Evitamos que la página se recargue

    const nombre = document.getElementById("nombre").value.trim();
    const email = document.getElementById("email").value.trim();
    const telefono = document.getElementById("telefono").value.trim();
    const mensaje = document.getElementById("mensajeForm").value.trim();

    // Validaciones sencillas (Criterio 5)
    if (nombre.length < 3) {
        mensajeFeedback.style.color = "red";
        mensajeFeedback.textContent = "Por favor, escribe un nombre válido.";
        return;
    }

    if (telefono.length < 9 || isNaN(telefono)) {
        mensajeFeedback.style.color = "red";
        mensajeFeedback.textContent = "Por favor, ingresa un número de teléfono válido de mínimo 9 dígitos numéricos.";
        return;
    }

    // Feedback Visual Exitoso
    mensajeFeedback.style.color = "green";
    mensajeFeedback.textContent = `¡Gracias ${nombre}! Tu mensaje ha sido enviado exitosamente. Nos pondremos en contacto contigo pronto.`;
    
    // Limpiamos el formulario
    formulario.reset();
});

// Inicializamos el catálogo por primera vez al cargar la página
renderizarCatalogo(CAFES_DATABASE);