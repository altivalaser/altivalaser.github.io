// Página de detalle: Bases Rectangulares para Repostería.
// Todo lo de este archivo es nuevo. Usa showTab() de script.js sin modificarla.
(function () {
    const WHATSAPP = '573013609709';
    const ENLACE = '#bases-rectangulares';
    const PESTANA = 'detalle-bases-rectangulares';

    const pagina = document.getElementById(PESTANA);
    const cantidad = document.getElementById('detalleCantidad');
    const precio = document.getElementById('detallePrecio');
    const botonPedir = document.getElementById('detallePedir');
    const botonVerMas = document.querySelector('.btn-ver-mas');
    let posicionCatalogo = 0;
    let vinoDelCatalogo = false;

    function leerCantidad() {
        return Math.max(1, parseInt(cantidad.value, 10) || 1);
    }

    // Actualiza el precio y el mensaje de WhatsApp según lo elegido
    function actualizar() {
        const tamano = pagina.querySelector('input[name="tamano"]:checked');
        const unidades = leerCantidad();
        const valor = tamano.dataset.precio;

        precio.textContent = valor ? valor + ' und' : 'Precio por confirmar';

        const cuantas = unidades === 1 ? 'sería 1 unidad' : 'serían ' + unidades + ' unidades';
        const pregunta = valor ? '¿Cómo hago para pedirlas?' : '¿Me confirman el precio?';
        const mensaje = 'Hola, buenas! Me interesan las bases rectangulares de ' +
            tamano.value + ', ' + cuantas + '. ' + pregunta;
        botonPedir.href = 'https://wa.me/' + WHATSAPP + '?text=' + encodeURIComponent(mensaje);
    }

    function cambiarCantidad(cambio) {
        cantidad.value = Math.max(1, leerCantidad() + cambio);
        actualizar();
    }

    // Abre o cierra la página del producto según el enlace del navegador
    function revisarEnlace() {
        if (location.hash === ENLACE) {
            showTab(PESTANA);
            window.scrollTo(0, 0);
        } else if (pagina.classList.contains('active')) {
            showTab('catalogo');
            window.scrollTo(0, posicionCatalogo);
            vinoDelCatalogo = false;
        }
    }

    botonVerMas.addEventListener('click', () => {
        posicionCatalogo = window.scrollY;
        vinoDelCatalogo = true;
    });

    document.getElementById('detalleVolver').addEventListener('click', evento => {
        evento.preventDefault();
        if (vinoDelCatalogo) {
            history.back();
        } else {
            history.replaceState(null, '', location.pathname + location.search);
            revisarEnlace();
        }
    });

    // Al usar el menú de arriba, se quita el enlace del producto
    document.querySelectorAll('.nav-links a').forEach(enlace => {
        enlace.addEventListener('click', () => {
            if (location.hash === ENLACE) {
                history.replaceState(null, '', location.pathname + location.search);
                vinoDelCatalogo = false;
                window.scrollTo(0, 0);
            }
        });
    });

    pagina.querySelectorAll('input[name="tamano"]').forEach(opcion => {
        opcion.addEventListener('change', actualizar);
    });
    document.getElementById('detalleMenos').addEventListener('click', () => cambiarCantidad(-1));
    document.getElementById('detalleMas').addEventListener('click', () => cambiarCantidad(1));
    cantidad.addEventListener('input', actualizar);
    cantidad.addEventListener('change', () => cambiarCantidad(0));
    window.addEventListener('hashchange', revisarEnlace);

    actualizar();
    revisarEnlace();
})();
