function showTab(tabId) {
            const tabs = document.querySelectorAll('.tab-content');
            tabs.forEach(tab => tab.classList.remove('active'));

            const selectedTab = document.getElementById(tabId);
            if (selectedTab) {
                selectedTab.classList.add('active');
            }
        }

        let currentCategory = 'todos';
        let currentPage = 1;
        const itemsPerPage = 9; // Cantidad de productos por página (3 filas x 3 columnas)

        function filterCategory(category, btnElement) {
            currentCategory = category;
            currentPage = 1; // Volver a la página 1 al cambiar de categoría
            const buttons = document.querySelectorAll('.btn-filter');
            buttons.forEach(btn => btn.classList.remove('active'));
            btnElement.classList.add('active');
            filterProducts();
        }

        function filterProducts() {
            const searchInput = document.getElementById('catalogSearch');
            const searchText = searchInput ? searchInput.value.toLowerCase() : '';
            const cards = Array.from(document.querySelectorAll('.product-card'));

            // 1. Filtrar productos por búsqueda y categoría
            const matchingCards = cards.filter(card => {
                const cardCategories = card.getAttribute('data-category') || '';
                const cardName = card.getAttribute('data-name') || '';
                const matchesCategory = currentCategory === 'todos' || cardCategories.includes(currentCategory);
                const matchesSearch = cardName.includes(searchText);
                return matchesCategory && matchesSearch;
            });

            // 2. Ocultar todos los productos
            cards.forEach(card => card.style.display = 'none');

            // 3. Calcular total de páginas
            const totalPages = Math.ceil(matchingCards.length / itemsPerPage) || 1;
            if (currentPage > totalPages) currentPage = 1;

            // 4. Mostrar solo los 9 productos correspondientes a la página actual
            const startIndex = (currentPage - 1) * itemsPerPage;
            const endIndex = startIndex + itemsPerPage;
            const pageCards = matchingCards.slice(startIndex, endIndex);

            pageCards.forEach(card => {
                card.style.display = 'flex';
            });

            // 5. Renderizar los botones de numeración de páginas
            renderPagination(totalPages);
        }

        function renderPagination(totalPages) {
            const container = document.getElementById('paginationContainer');
            if (!container) return;

            if (totalPages <= 1) {
                container.innerHTML = '';
                return;
            }

            let html = '';

            // Botón Anterior
            html += `<button class="btn-page" ${currentPage === 1 ? 'disabled' : ''} onclick="changePage(${currentPage - 1})">❮</button>`;

            // Botones de Páginas (1, 2, 3...)
            for (let i = 1; i <= totalPages; i++) {
                html += `<button class="btn-page ${i === currentPage ? 'active' : ''}" onclick="changePage(${i})">${i}</button>`;
            }

            // Botón Siguiente
            html += `<button class="btn-page" ${currentPage === totalPages ? 'disabled' : ''} onclick="changePage(${currentPage + 1})">❯</button>`;

            container.innerHTML = html;
        }

        function changePage(page) {
            currentPage = page;
            filterProducts();
            
            // Desplazamiento suave al inicio de la lista de productos
            const catalogHeader = document.querySelector('.catalog-header');
            if (catalogHeader) {
                catalogHeader.scrollIntoView({ behavior: 'smooth' });
            }
        }

        // Ejecutar paginación inicial al cargar la página
        document.addEventListener('DOMContentLoaded', () => {
            filterProducts();
        });


// ===== NUEVO: página de detalle de Bases Rectangulares para Repostería =====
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
