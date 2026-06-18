// Base de datos simulada (Demo)
let viajes = [
    { id: 1, conductor: "Carlos M.", origen: "Temuco", destino: "Santiago", fecha: "2026-06-25", asientos: 3, precio: 15000 },
    { id: 2, conductor: "Ana R.", origen: "Temuco", destino: "Chillán", fecha: "2026-06-25", asientos: 2, precio: 8000 },
    { id: 3, conductor: "Luis G.", origen: "Centro", destino: "UFRO", fecha: "2026-06-20", asientos: 4, precio: 1000 }
];

// Elementos del DOM
const btnBuscar = document.getElementById('btn-buscar');
const btnOfrecer = document.getElementById('btn-ofrecer');
const secBuscar = document.getElementById('seccion-buscar');
const secOfrecer = document.getElementById('seccion-ofrecer');
const listaViajes = document.getElementById('lista-viajes');

// Alternar entre pestañas
btnBuscar.addEventListener('click', () => {
    secBuscar.classList.remove('hidden');
    secOfrecer.classList.add('hidden');
    btnBuscar.classList.add('active');
    btnOfrecer.classList.remove('active');
});

btnOfrecer.addEventListener('click', () => {
    secOfrecer.classList.remove('hidden');
    secBuscar.classList.add('hidden');
    btnOfrecer.classList.add('active');
    btnBuscar.classList.remove('active');
});

// Renderizar viajes en pantalla
function mostrarViajes(filtroOrigen = "", filtroDestino = "") {
    listaViajes.innerHTML = ''; // Limpiar lista
    
    const resultados = viajes.filter(viaje => 
        viaje.origen.toLowerCase().includes(filtroOrigen.toLowerCase()) &&
        viaje.destino.toLowerCase().includes(filtroDestino.toLowerCase())
    );

    if (resultados.length === 0) {
        listaViajes.innerHTML = '<p style="text-align:center;">No se encontraron viajes para esta ruta.</p>';
        return;
    }

    resultados.forEach(viaje => {
        const div = document.createElement('div');
        div.classList.add('viaje-card');
        div.innerHTML = `
            <div class="viaje-info">
                <strong>🚙 Conductor: ${viaje.conductor}</strong>
                <p>📍 Ruta: ${viaje.origen} ➔ ${viaje.destino}</p>
                <p>📅 Fecha: ${viaje.fecha} | 💺 Asientos: ${viaje.asientos}</p>
            </div>
            <div class="viaje-precio">
                $${viaje.precio} <br>
                <button style="margin-top:10px; padding:5px 10px; cursor:pointer;">Reservar</button>
            </div>
        `;
        listaViajes.appendChild(div);
    });
}

// Evento: Buscar viaje
document.getElementById('form-buscar').addEventListener('submit', function(e) {
    e.preventDefault();
    const origen = document.getElementById('busqueda-origen').value;
    const destino = document.getElementById('busqueda-destino').value;
    mostrarViajes(origen, destino);
});

// Evento: Publicar un nuevo viaje
document.getElementById('form-ofrecer').addEventListener('submit', function(e) {
    e.preventDefault();
    
    const nuevoViaje = {
        id: viajes.length + 1,
        conductor: "Tú (Demo)",
        origen: document.getElementById('oferta-origen').value,
        destino: document.getElementById('oferta-destino').value,
        fecha: document.getElementById('oferta-fecha').value,
        asientos: document.getElementById('oferta-asientos').value,
        precio: document.getElementById('oferta-precio').value
    };

    viajes.unshift(nuevoViaje); // Agregar al inicio de la lista
    alert("¡Viaje publicado con éxito!");
    this.reset();
    
    // Volver a la pestaña de búsqueda para ver el viaje creado
    btnBuscar.click();
    mostrarViajes(); 
});

// Mostrar todos los viajes al cargar la página por primera vez
mostrarViajes();
