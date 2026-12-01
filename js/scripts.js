// BASE DE DATOS DEL MENÚ DE LUIGI'S
const menuData = [
  {
    id: 1,
    nombre: "Margherita Verace",
    categoria: "clasicas",
    precio: 220,
    descripcion: "Salsa de tomate San Marzano D.O.P., mozzarella fior di latte fresca, hojas de albahaca y aceite de oliva extra virgen.",
    imagen: "https://images.unsplash.com/photo-1574071318508-1cdbab80d002?auto=format&fit=crop&w=700&q=80"
  },
  {
    id: 2,
    nombre: "Diavola Calabrese",
    categoria: "clasicas",
    precio: 265,
    descripcion: "Base de tomate italiano, mozzarella fior di latte, salami picante artesanal de Calabria, aceitunas negras y un toque de peperoncino.",
    imagen: "https://images.unsplash.com/photo-1628840042765-356cda07504e?auto=format&fit=crop&w=700&q=80"
  },
  {
    id: 3,
    nombre: "Quattro Formaggi",
    categoria: "clasicas",
    precio: 275,
    descripcion: "Fusión cremosa de mozzarella fior di latte, gorgonzola dulce, parmesano reggiano añejado 24 meses y queso fontina.",
    imagen: "https://images.unsplash.com/photo-1513104890138-7c749659a591?auto=format&fit=crop&w=700&q=80"
  },
  {
    id: 4,
    nombre: "La Speciale del Nonno Luigi",
    categoria: "especialidades",
    precio: 310,
    descripcion: "Prosciutto di Parma curado 18 meses, arúgula silvestre fresca, lascas de Parmigiano Reggiano y reducción de aceto balsámico.",
    imagen: "https://images.unsplash.com/photo-1595854341625-f33ee10dbf94?auto=format&fit=crop&w=700&q=80"
  },
  {
    id: 5,
    nombre: "Tartufata & Funghi",
    categoria: "especialidades",
    precio: 325,
    descripcion: "Crema de trufa negra de Umbría, mezcla de hongos portobello y cremini salteados al ajo, mozzarella y tomillo fresco.",
    imagen: "https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?auto=format&fit=crop&w=700&q=80"
  },
  {
    id: 6,
    nombre: "Bruschetta al Pomodoro & Tiramisú",
    categoria: "entradas",
    precio: 165,
    descripcion: "Pan rústico tostado a la leña con tomates cherry marinados en ajo y albahaca, acompañado de nuestro tiramisú clásico de la casa.",
    imagen: "https://images.unsplash.com/photo-1572695157366-5e585ab2b69f?auto=format&fit=crop&w=700&q=80"
  }
];

// ESTADO DEL CARRITO
let carrito = [];

// ELEMENTOS DEL DOM
const menuGrid = document.getElementById("menuGrid");
const filterBtns = document.querySelectorAll(".filter-btn");
const cartDrawer = document.getElementById("cartDrawer");
const cartBackdrop = document.getElementById("cartBackdrop");
const openCartBtn = document.getElementById("openCartBtn");
const closeCartBtn = document.getElementById("closeCartBtn");
const cartItemsContainer = document.getElementById("cartItems");
const cartCount = document.getElementById("cartCount");
const cartTotal = document.getElementById("cartTotal");
const checkoutBtn = document.getElementById("checkoutBtn");
const reservaForm = document.getElementById("reservaForm");
const mobileMenuBtn = document.getElementById("mobileMenuBtn");
const navLinks = document.getElementById("navLinks");
const toastNotification = document.getElementById("toastNotification");

// RENDERIZAR PLATILLOS EN EL MENÚ
function renderMenu(categoria = "todos") {
  menuGrid.innerHTML = "";

  const filtrados = categoria === "todos"
    ? menuData
    : menuData.filter(item => item.categoria === categoria);

  filtrados.forEach(item => {
    const card = document.createElement("article");
    card.className = "menu-card";
    card.innerHTML = `
      <img src="${item.imagen}" alt="${item.nombre}">
      <div class="menu-card-body">
        <div class="menu-card-top">
          <h3>${item.nombre}</h3>
          <span class="menu-price">$${item.precio.toFixed(2)}</span>
        </div>
        <p class="menu-desc">${item.descripcion}</p>
        <button class="add-to-cart-btn" onclick="agregarAlCarrito(${item.id})">
          + Agregar a la Orden
        </button>
      </div>
    `;
    menuGrid.appendChild(card);
  });
}

// FILTROS DE CATEGORÍAS
filterBtns.forEach(btn => {
  btn.addEventListener("click", () => {
    filterBtns.forEach(b => b.classList.remove("active"));
    btn.classList.add("active");
    renderMenu(btn.dataset.filter);
  });
});

// FUNCIONES DEL CARRITO
function agregarAlCarrito(id) {
  const platillo = menuData.find(item => item.id === id);
  const existente = carrito.find(item => item.id === id);

  if (existente) {
    existente.cantidad++;
  } else {
    carrito.push({ ...platillo, cantidad: 1 });
  }

  actualizarCarrito();
  mostrarNotificacion(`"${platillo.nombre}" agregada a tu orden`);
}

function cambiarCantidad(id, delta) {
  const item = carrito.find(p => p.id === id);
  if (!item) return;

  item.cantidad += delta;
  if (item.cantidad <= 0) {
    carrito = carrito.filter(p => p.id !== id);
  }
  actualizarCarrito();
}

function actualizarCarrito() {
  const totalItems = carrito.reduce((acc, item) => acc + item.cantidad, 0);
  cartCount.textContent = totalItems;

  if (carrito.length === 0) {
    cartItemsContainer.innerHTML = `<p class="empty-cart-msg">Tu carrito está vacío. ¡Agrega una deliciosa pizza!</p>`;
    cartTotal.textContent = "$0.00";
    return;
  }

  cartItemsContainer.innerHTML = "";
  let totalPrecio = 0;

  carrito.forEach(item => {
    const subtotal = item.precio * item.cantidad;
    totalPrecio += subtotal;

    const div = document.createElement("div");
    div.className = "cart-item";
    div.innerHTML = `
      <div class="cart-item-info">
        <h4>${item.nombre}</h4>
        <span>$${subtotal.toFixed(2)}</span>
      </div>
      <div class="cart-qty-controls">
        <button class="qty-btn" onclick="cambiarCantidad(${item.id}, -1)">-</button>
        <span>${item.cantidad}</span>
        <button class="qty-btn" onclick="cambiarCantidad(${item.id}, 1)">+</button>
      </div>
    `;
    cartItemsContainer.appendChild(div);
  });

  cartTotal.textContent = `$${totalPrecio.toFixed(2)}`;
}

// ABRIR Y CERRAR PANEL DEL CARRITO
function toggleCart(abrir) {
  if (abrir) {
    cartDrawer.classList.add("open");
    cartBackdrop.classList.add("open");
  } else {
    cartDrawer.classList.remove("open");
    cartBackdrop.classList.remove("open");
  }
}

openCartBtn.addEventListener("click", () => toggleCart(true));
closeCartBtn.addEventListener("click", () => toggleCart(false));
cartBackdrop.addEventListener("click", () => toggleCart(false));

// FINALIZAR ORDEN
checkoutBtn.addEventListener("click", () => {
  if (carrito.length === 0) {
    mostrarNotificacion("Agrega al menos un platillo antes de ordenar.");
    return;
  }

  carrito = [];
  actualizarCarrito();
  toggleCart(false);
  mostrarNotificacion("¡Grazie! Tu orden ha sido enviada al horno de leña.");
});

// FORMULARIO DE RESERVACIÓN
reservaForm.addEventListener("submit", (e) => {
  e.preventDefault();
  const nombre = document.getElementById("nombre").value;
  const fecha = document.getElementById("fecha").value;
  const hora = document.getElementById("hora").value;

  mostrarNotificacion(`Mesa reservada para ${nombre} el ${fecha} a las ${hora}.`);
  reservaForm.reset();
});

// MENÚ MÓVIL
mobileMenuBtn.addEventListener("click", () => {
  navLinks.classList.toggle("active");
});

// SISTEMA DE NOTIFICACIONES TOAST
let toastTimeout;
function mostrarNotificacion(mensaje) {
  toastNotification.textContent = mensaje;
  toastNotification.classList.add("show");
  clearTimeout(toastTimeout);
  toastTimeout = setTimeout(() => {
    toastNotification.classList.remove("show");
  }, 3200);
}

// INICIALIZAR PÁGINA
renderMenu();