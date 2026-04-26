// ========== CONFIGURACIÓN DE AUTH0 ==========
const auth0Config = {
    domain: "dev-rozl7d4jijvmezdh.us.auth0.com",
    clientId: "EjtXSRTVzULhHWK9lEB4sR8SHV4ESNEF" 
};

let auth0Client = null;

// ========== DATOS DE PRODUCTOS ==========
const productos = [
    // Camisetas (3)
    {
        id: 1,
        nombre: "Camiseta DryFit Pro",
        categoria: "camisetas",
        descripcion: "Transpirable, ideal para entrenamiento intenso en gimnasio",
        precio: 29.99,
        imagen: "https://image.made-in-china.com/365f3j00gqEVWmNsMkbj/Camisetas-sin-mangas-con-capucha-al-por-mayor-ropa-de-gimnasio-camiseta-muscular-para-hombres-chaleco-de-secado-r-pido-para-fitness-de-verano-ropa-de-culturismo-para-hombres.webp"
    },
    {
        id: 2,
        nombre: "Camiseta Running Ligera",
        categoria: "camisetas",
        descripcion: "Ultraligera, perfecta para correr al aire libre",
        precio: 24.99,
        imagen: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSEsCqYBglrs0g60S9kn4yy3b_C43DqqTW0dg&s"
    },
    {
        id: 3,
        nombre: "Camiseta Compresión",
        categoria: "camisetas",
        descripcion: "Ajuste ceñido para máximo rendimiento deportivo",
        precio: 34.99,
        imagen: "https://images.puma.com/image/upload/f_auto,q_auto,b_rgb:fafafa/global/655920/03/mod05/fnd/CHL/w/1000/h/1000/fmt/png"
    },
    // Pantalones (3)
    {
        id: 4,
        nombre: "Pantalón Entrenamiento",
        categoria: "pantalones",
        descripcion: "Cómodo y flexible para entrenamiento en gimnasio",
        precio: 39.99,
        imagen: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQP_ZS3tH5E4F4AwIqDE1wof7DpciShn8YVFQ&s"
    },
    {
        id: 5,
        nombre: "Short Running 5\"",
        categoria: "pantalones",
        descripcion: "Ligero y ventilado, ideal para correr largas distancias",
        precio: 19.99,
        imagen: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQqZqKx6UkB9zXcg5s8-sF4_zz-_d-5wuuIDA&s"
    },
    {
        id: 6,
        nombre: "Leggings Deportivos",
        categoria: "pantalones",
        descripcion: "Elásticos, transpirables y de alto rendimiento",
        precio: 44.99,
        imagen: "https://m.media-amazon.com/images/I/61aDBRLdHCL._AC_UY1000_.jpg"
    },
    // Accesorios (3)
    {
        id: 7,
        nombre: "Botella Deportiva 750ml",
        categoria: "accesorios",
        descripcion: "Acero inoxidable, mantiene temperatura por horas",
        precio: 15.99,
        imagen: "https://muroideas.cl/cdn/shop/files/NEGRO_1f9ec6c6-6fff-471e-b399-237bb6b8d07c.jpg?v=1730406172"
    },
    {
        id: 8,
        nombre: "Toalla Microfibra",
        categoria: "accesorios",
        descripcion: "Secado rápido, compacta y antibacteriana",
        precio: 9.99,
        imagen: "https://assets.altaventa.cl/sherpa/1576599991_0.jpg"
    },
    {
        id: 9,
        nombre: "Banda Elástica Resistencia",
        categoria: "accesorios",
        descripcion: "Resistencia media, ideal para ejercicios funcionales",
        precio: 12.99,
        imagen: "https://http2.mlstatic.com/D_NQ_NP_753302-MLA99597163490_122025-O.webp"
    }
];

// ========== INICIALIZACIÓN ==========
document.addEventListener("DOMContentLoaded", async () => {
    await initAuth0();
    mostrarProductos();
    actualizarCarrito();
    configurarEventos();
});

// ========== AUTH0 ==========
async function initAuth0() {
    try {
        auth0Client = await auth0.createAuth0Client({
            domain: auth0Config.domain,
            clientId: auth0Config.clientId,
            authorizationParams: {
                redirect_uri: window.location.origin
            }
        });

        const query = window.location.search;
        if (query.includes("code=") && query.includes("state=")) {
            await auth0Client.handleRedirectCallback();
            window.history.replaceState({}, document.title, "/");
        }

        const isAuthenticated = await auth0Client.isAuthenticated();
        if (isAuthenticated) {
            const user = await auth0Client.getUser();
            mostrarUsuarioAutenticado(user);
        }
    } catch (error) {
        console.error("Error al inicializar Auth0:", error);
    }
}

async function login() {
    try {
        await auth0Client.loginWithRedirect();
    } catch (error) {
        console.error("Error al iniciar sesión:", error);
    }
}

async function logout() {
    sessionStorage.removeItem("carrito");
    actualizarCarrito();
    
    try {
        await auth0Client.logout({
            logoutParams: {
                returnTo: window.location.origin
            }
        });
    } catch (error) {
        console.error("Error al cerrar sesión:", error);
    }
}

function mostrarUsuarioAutenticado(user) {
    document.getElementById("loginBtn").style.display = "none";
    document.getElementById("logoutBtn").style.display = "inline-block";
    document.getElementById("userInfo").textContent = `👋 ${user.name || user.email}`;
    document.getElementById("welcomeBanner").style.display = "block";
    document.getElementById("welcomeBanner").innerHTML = `
        <p>¡Hola <strong>${user.name || user.email}</strong>! Nos alegra verte de nuevo en SportyStyle.</p>
    `;
    document.getElementById("btnPagar").style.display = "block";
}

// ========== PRODUCTOS ==========
function mostrarProductos() {
    const categorias = {
        camisetas: document.getElementById("camisetas"),
        pantalones: document.getElementById("pantalones"),
        accesorios: document.getElementById("accesorios")
    };

    productos.forEach(producto => {
        const card = crearTarjetaProducto(producto);
        if (categorias[producto.categoria]) {
            categorias[producto.categoria].appendChild(card);
        }
    });
}

function crearTarjetaProducto(producto) {
    const card = document.createElement("div");
    card.className = "producto-card";
    card.innerHTML = `
        <img src="${producto.imagen}" alt="${producto.nombre}" onerror="this.src='https://via.placeholder.com/300x200/FF6B35/FFFFFF?text=${producto.nombre}'">
        <h4>${producto.nombre}</h4>
        <p>${producto.descripcion}</p>
        <p class="precio">$${producto.precio.toFixed(2)}</p>
        <button class="btn-agregar" data-id="${producto.id}">Agregar al carrito</button>
    `;
    return card;
}

// ========== CARRITO (Session Storage) ==========
function agregarAlCarrito(idProducto) {
    const producto = productos.find(p => p.id === idProducto);
    if (!producto) return;

    let carrito = JSON.parse(sessionStorage.getItem("carrito")) || [];

    const index = carrito.findIndex(item => item.id === idProducto);
    if (index !== -1) {
        carrito[index].cantidad++;
    } else {
        carrito.push({
            id: producto.id,
            nombre: producto.nombre,
            precio: producto.precio,
            cantidad: 1
        });
    }

    sessionStorage.setItem("carrito", JSON.stringify(carrito));
    actualizarCarrito();
    
    // Pequeña animación de confirmación
    const btn = document.querySelector(`[data-id="${idProducto}"]`);
    if (btn) {
        const originalText = btn.textContent;
        btn.textContent = "✅ Agregado!";
        btn.style.backgroundColor = "#28a745";
        setTimeout(() => {
            btn.textContent = originalText;
            btn.style.backgroundColor = "";
        }, 1000);
    }
}

function actualizarCarrito() {
    const carrito = JSON.parse(sessionStorage.getItem("carrito")) || [];
    const itemsContainer = document.getElementById("itemsCarrito");
    const totalContainer = document.getElementById("totalCarrito");

    if (carrito.length === 0) {
        itemsContainer.innerHTML = "<p>No hay productos en el carrito</p>";
        totalContainer.innerHTML = "<strong>Total: $0.00</strong>";
        return;
    }

    let html = "<ul>";
    let total = 0;

    carrito.forEach(item => {
        const subtotal = item.precio * item.cantidad;
        total += subtotal;
        html += `<li>${item.nombre} x${item.cantidad} - $${subtotal.toFixed(2)}</li>`;
    });

    html += "</ul>";
    itemsContainer.innerHTML = html;
    totalContainer.innerHTML = `<strong>Total: $${total.toFixed(2)}</strong>`;
}

// ========== PAGO ==========
function procesarPago(event) {
    event.preventDefault();

    const nombre = document.getElementById("nombre").value.trim();
    const direccion = document.getElementById("direccion").value.trim();
    const email = document.getElementById("email").value.trim();
    const telefono = document.getElementById("telefono").value.trim();

    // Validar campos vacíos
    if (!nombre || !direccion || !email || !telefono) {
        alert("Por favor, completa todos los campos.");
        return;
    }

    // Validar email
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
        alert("Por favor, ingresa un correo electrónico válido (ejemplo: usuario@dominio.com).");
        return;
    }

    // Validar teléfono (exactamente 9 dígitos)
    const telefonoRegex = /^\d{9}$/;
    if (!telefonoRegex.test(telefono)) {
        alert("El teléfono debe contener exactamente 9 dígitos numéricos (ejemplo: 912345678).");
        return;
    }

    const carrito = JSON.parse(sessionStorage.getItem("carrito")) || [];
    if (carrito.length === 0) {
        alert("El carrito está vacío. Agrega productos antes de pagar.");
        return;
    }

    const total = carrito.reduce((sum, item) => sum + item.precio * item.cantidad, 0);

    // Ocultar formulario y mostrar confirmación
    document.getElementById("seccionPago").style.display = "none";
    document.getElementById("confirmacion").style.display = "block";

    let detalleHTML = `
        <p><strong>Nombre:</strong> ${nombre}</p>
        <p><strong>Dirección de envío:</strong> ${direccion}</p>
        <p><strong>Email:</strong> ${email}</p>
        <p><strong>Teléfono:</strong> ${telefono}</p>
        <h3>📦 Productos comprados:</h3>
        <ul>
    `;

    carrito.forEach(item => {
        detalleHTML += `<li>${item.nombre} x${item.cantidad} - $${(item.precio * item.cantidad).toFixed(2)}</li>`;
    });

    detalleHTML += `
        </ul>
        <h3>💰 Total pagado: $${total.toFixed(2)}</h3>
        <p style="margin-top:1rem;">Recibirás un correo de confirmación en <strong>${email}</strong></p>
        <p>¡Gracias por confiar en SportyStyle!</p>
    `;

    document.getElementById("detallesConfirmacion").innerHTML = detalleHTML;

    // Limpiar carrito después de la compra
    sessionStorage.removeItem("carrito");
    actualizarCarrito();
    document.getElementById("btnPagar").style.display = "none";
}

// ========== EVENTOS ==========
function configurarEventos() {
    document.getElementById("loginBtn").addEventListener("click", login);
    document.getElementById("logoutBtn").addEventListener("click", logout);

    // Delegación de eventos para botones "Agregar al carrito"
    document.addEventListener("click", (e) => {
        if (e.target.classList.contains("btn-agregar")) {
            const id = parseInt(e.target.dataset.id);
            agregarAlCarrito(id);
        }
    });

    // Botón "Proceder al Pago"
    document.getElementById("btnPagar").addEventListener("click", () => {
        const carrito = JSON.parse(sessionStorage.getItem("carrito")) || [];
        if (carrito.length === 0) {
            alert("Agrega productos al carrito antes de proceder al pago.");
            return;
        }
        document.getElementById("seccionPago").style.display = "block";
        document.getElementById("confirmacion").style.display = "none";
        document.getElementById("seccionPago").scrollIntoView({ behavior: "smooth" });
    });

    // Formulario de pago
    document.getElementById("formularioPago").addEventListener("submit", procesarPago);
}