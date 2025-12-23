document.addEventListener("DOMContentLoaded", () => {

    // PRODUCTOS DISPONIBLES
    const productos = [
        { nombre: "Leche", precio: 0.95, img: "img/leche.jpg" },
        { nombre: "Pan", precio: 1.00, img: "img/pan.jpg" },
        { nombre: "Huevos", precio: 3.95, img: "img/huevos.jpg" },
        { nombre: "Queso", precio: 4.50, img: "img/queso.jpg" },
        { nombre: "Manzanas", precio: 2.30, img: "img/manzanas.jpg" },
        { nombre: "Plátanos", precio: 1.80, img: "img/platanos.jpg" },
        { nombre: "Pollo", precio: 5.75, img: "img/pollo.jpg" },
        { nombre: "Pasta", precio: 1.50, img: "img/pasta.jpg" },
        { nombre: "Tomates", precio: 2.00, img: "img/tomates.jpg" }
    ];

    let carrito = JSON.parse(localStorage.getItem("carrito")) || [];


    // Mensaje confirmación formulario en pag. contacto
    const form = document.getElementById("form-contacto");
    const confirmacion = document.getElementById("confirmacion");

    if(form){
        form.addEventListener("submit", (e) => {
            e.preventDefault();
            // Aquí podrías enviar datos a un backend
            confirmacion.style.display = "block";
            form.reset();
        });
    }

    // Guardar carrito
    function guardarCarrito() {
        localStorage.setItem("carrito", JSON.stringify(carrito));
    }

    // Agregar producto
    function agregarAlCarrito(producto) {
        carrito.push(producto);
        guardarCarrito();
        alert(`${producto.nombre} añadido al carrito`);
    }

    // Cargar productos en index
    function cargarProductosIndex() {
        const contenedor = document.getElementById("lista-productos");
        if (!contenedor) return;

        contenedor.innerHTML = "";

        productos.forEach((p, index) => {
            const div = document.createElement("div");
            div.classList.add("producto");
            div.innerHTML = `
                <img src="${p.img}" alt="${p.nombre}">
                <h3>${p.nombre}</h3>
                <p>${p.precio.toFixed(2)} €</p>
                <button class="btn" data-index="${index}">Añadir al carrito</button>
            `;
            contenedor.appendChild(div);
        });

        document.querySelectorAll(".producto .btn").forEach(btn => {
            btn.addEventListener("click", () => {
                const index = btn.dataset.index;
                agregarAlCarrito(productos[index]);
            });
        });
    }

    // Cargar carrito en carrito.html
    function cargarCarritoPagina() {
        const lista = document.getElementById("lista-carrito");
        if (!lista) return;

        lista.innerHTML = "";

        carrito.forEach((producto, index) => {
            const item = document.createElement("div");
            item.classList.add("item-carrito");
            item.innerHTML = `
                <img src="${producto.img}" alt="${producto.nombre}">
                <div>
                    <h3>${producto.nombre}</h3>
                    <p>${producto.precio.toFixed(2)} €</p>
                </div>
                <button class="btn-eliminar" data-index="${index}">Eliminar</button>
            `;
            lista.appendChild(item);
        });

        actualizarTotal();
        activarBotonesEliminar();
    }

    // Actualizar total
    function actualizarTotal() {
        const totalElem = document.getElementById("total");
        if (!totalElem) return;
        const total = carrito.reduce((acc, p) => acc + p.precio, 0);
        totalElem.textContent = `Total: ${total.toFixed(2)} €`;
    }

    // Botones eliminar
    function activarBotonesEliminar() {
        document.querySelectorAll(".btn-eliminar").forEach(btn => {
            btn.addEventListener("click", () => {
                carrito.splice(btn.dataset.index, 1);
                guardarCarrito();
                cargarCarritoPagina();
            });
        });
    }

    // Vaciar carrito
    const btnVaciar = document.getElementById("vaciar");
    if (btnVaciar) {
        btnVaciar.addEventListener("click", () => {
            carrito = [];
            guardarCarrito();
            cargarCarritoPagina();
        });
    }

    // Menú móvil
    const menuBtn = document.getElementById("menu-btn");
    const navMenu = document.querySelector(".menu");
    if (menuBtn) {
        menuBtn.addEventListener("click", () => {
            navMenu.classList.toggle("activo");
        });
    }

    // Inicialización
    cargarProductosIndex();
    cargarCarritoPagina();

});
