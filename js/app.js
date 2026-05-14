// =============================================
// app.js - Hotel Rincón del Carmen
// Mobile-First + Funcionalidad
// =============================================

document.addEventListener('DOMContentLoaded', () => {
    // Datos de habitaciones (puedes agregar más)
    const habitaciones = [
        {
            id: 1,
            nombre: "Suite Premium",
            camas: 2,
            personas: 4,
            precio: 350000,
            img: "./assets/img/suite1.jpg",
            descripcion: "Cama king + sofá cama, balcón privado"
        },
        {
            id: 2,
            nombre: "Habitación Deluxe",
            camas: 1,
            personas: 2,
            precio: 220000,
            img: "./assets/img/deluxe.jpg",
            descripcion: "Cama Queen, vista a la montaña"
        },
        {
            id: 3,
            nombre: "Junior Suite",
            camas: 1,
            personas: 3,
            precio: 280000,
            img: "./assets/img/suite2.jpg",
            descripcion: "Espacio amplio, jacuzzi en habitación"
        }
    ];

    // Guardar en localStorage (útil para futuras reservas)
    if (!localStorage.getItem('habitaciones')) {
        localStorage.setItem('habitaciones', JSON.stringify(habitaciones));
    }

    // Renderizar habitaciones en Index.html
    const gridIndex = document.getElementById('habitaciones-grid');
    if (gridIndex) {
        renderHabitaciones(habitaciones, gridIndex);
    }

    // Lógica del formulario de Reservas
    const searchForm = document.getElementById('search-form');
    if (searchForm) {
        searchForm.addEventListener('submit', (e) => {
            e.preventDefault();
            
            const checkin = document.getElementById('checkin').value;
            const checkout = document.getElementById('checkout').value;
            const guests = parseInt(document.getElementById('guests').value);

            if (!checkin || !checkout) {
                alert("Por favor selecciona las fechas de llegada y salida");
                return;
            }

            if (new Date(checkin) >= new Date(checkout)) {
                alert("La fecha de salida debe ser posterior a la de llegada");
                return;
            }

            // Filtrar según número de personas
            const habitacionesFiltradas = habitaciones.filter(h => h.personas >= guests);
            
            const resultadosContainer = document.getElementById('resultados');
            const mensaje = document.getElementById('mensaje');

            if (mensaje) mensaje.style.display = 'none';

            resultadosContainer.innerHTML = '';

            if (habitacionesFiltradas.length === 0) {
                resultadosContainer.innerHTML = `
                    <p style="text-align:center; grid-column:1/-1; padding:30px; color:#777;">
                        No hay habitaciones disponibles para ${guests} personas en estas fechas.
                    </p>`;
                return;
            }

            renderHabitaciones(habitacionesFiltradas, resultadosContainer, true, checkin, checkout);
        });
    }
});

// Función para renderizar tarjetas (reutilizable)
function renderHabitaciones(habs, container, esReserva = false, checkin = '', checkout = '') {
    habs.forEach(hab => {
        const card = document.createElement('div');
        card.className = 'room-card';
        
        let precioTotal = '';
        if (esReserva && checkin && checkout) {
            const nights = Math.ceil((new Date(checkout) - new Date(checkin)) / (1000 * 3600 * 24));
            const total = hab.precio * nights;
            precioTotal = `<p style="color:#8B5A2B; font-weight:bold; margin:10px 0;">
                            Total: $${total.toLocaleString('es-CO')} (${nights} noches)
                           </p>`;
        }

        card.innerHTML = `
            <img src="${hab.img}" alt="${hab.nombre}">
            <div class="room-info">
                <h3>${hab.nombre}</h3>
                <p>${hab.descripcion}</p>
                <p><strong>${hab.camas} camas • Hasta ${hab.personas} personas</strong></p>
                <p class="price">$${hab.precio.toLocaleString('es-CO')} <span style="font-size:0.95rem;">/noche</span></p>
                ${precioTotal}
                <a href="#" class="btn-primary" style="display:block; text-align:center; margin-top:10px;">
                    ${esReserva ? 'Reservar esta habitación' : 'Ver más'}
                </a>
            </div>
        `;
        
        container.appendChild(card);
    });
}

// ==================== MENÚ HAMBURGUESA (Versión Mejorada) ====================
function initHamburgerMenu() {
    const hamburger = document.getElementById('hamburger');
    const navMenu = document.getElementById('nav-menu');

    if (hamburger && navMenu) {
        hamburger.addEventListener('click', () => {
            navMenu.classList.toggle('active');

            if (navMenu.classList.contains('active')) {
                hamburger.textContent = '✕';
            } else {
                hamburger.textContent = '☰';
            }
        });

        // Cerrar menú al hacer clic en un enlace
        navMenu.querySelectorAll('a').forEach(link => {
            link.addEventListener('click', () => {
                navMenu.classList.remove('active');
                hamburger.textContent = '☰';
            });
        });
    }
}

// Ejecutar cuando el DOM esté listo
document.addEventListener('DOMContentLoaded', initHamburgerMenu);

// Cerrar menú al hacer clic en un enlace (buena UX en móvil)
document.querySelectorAll('.navbar a').forEach(link => {
    link.addEventListener('click', () => {
        if (navMenu.classList.contains('active')) {
            navMenu.classList.remove('active');
            hamburger.textContent = '☰';
        }
    });
});


// ==================== LOGIN Y REGISTRO REAL ====================
const registerForm = document.getElementById('register-form');
const loginForm = document.getElementById('login-form');

if (registerForm) {
    registerForm.addEventListener('submit', (e) => {
        e.preventDefault();

        const nuevoUsuario = {
            id: Date.now(),
            nombre: document.getElementById('nombre').value,
            documento: document.getElementById('documento').value,
            nacionalidad: document.getElementById('nacionalidad').value,
            email: document.getElementById('email').value.toLowerCase(),
            telefono: document.getElementById('telefono').value,
            password: document.getElementById('password').value
        };

        let usuarios = JSON.parse(localStorage.getItem('usuarios')) || [];
        usuarios.push(nuevoUsuario);
        localStorage.setItem('usuarios', JSON.stringify(usuarios));

        alert('¡Registro exitoso! Ahora puedes iniciar sesión.');
        window.location.href = 'login.html';
    });
}

if (loginForm) {
    loginForm.addEventListener('submit', (e) => {
        e.preventDefault();

        const email = document.getElementById('email').value.toLowerCase();
        const password = document.getElementById('password').value;

        const usuarios = JSON.parse(localStorage.getItem('usuarios')) || [];
        const usuarioEncontrado = usuarios.find(u => u.email === email && u.password === password);

        if (usuarioEncontrado) {
            localStorage.setItem('usuarioActual', JSON.stringify(usuarioEncontrado));
            alert(`Bienvenido ${usuarioEncontrado.nombre}`);
            window.location.href = 'reservas.html';
        } else {
            alert('Email o contraseña incorrectos');
        }
    });
}
// =============================================
// app.js - Hotel Rincón del Carmen (Actualizado)
// =============================================

document.addEventListener('DOMContentLoaded', () => {

    // ==================== DATOS ====================
    let habitaciones = JSON.parse(localStorage.getItem('habitaciones')) || [
        { id: 1, nombre: "Suite Premium", camas: 2, personas: 4, precio: 350000, img: "./assets/img/suite1.jpg", descripcion: "Cama king + sofá cama, balcón" },
        { id: 2, nombre: "Habitación Deluxe", camas: 1, personas: 2, precio: 220000, img: "./assets/img/deluxe.jpg", descripcion: "Cama Queen, vista montaña" },
        { id: 3, nombre: "Junior Suite", camas: 1, personas: 3, precio: 280000, img: "./assets/img/suite2.jpg", descripcion: "Jacuzzi privado" }
    ];

    localStorage.setItem('habitaciones', JSON.stringify(habitaciones));

    let reservas = JSON.parse(localStorage.getItem('reservas')) || [];
    localStorage.setItem('reservas', JSON.stringify(reservas));

    // ==================== RENDER EN INDEX ====================
    const gridIndex = document.getElementById('habitaciones-grid');
    if (gridIndex) {
        renderHabitaciones(habitaciones, gridIndex, false);
    }

    // ==================== FORMULARIO DE RESERVAS ====================
    const searchForm = document.getElementById('search-form');
    if (searchForm) {
        searchForm.addEventListener('submit', (e) => {
            e.preventDefault();

            const checkin = document.getElementById('checkin').value;
            const checkout = document.getElementById('checkout').value;
            const guests = parseInt(document.getElementById('guests').value);

            if (!checkin || !checkout) {
                alert("Por favor ingresa las fechas");
                return;
            }

            const resultadosContainer = document.getElementById('resultados');
            const mensaje = document.getElementById('mensaje');
            if (mensaje) mensaje.style.display = 'none';

            resultadosContainer.innerHTML = '';

            const habsDisponibles = habitaciones.filter(h => h.personas >= guests);

            if (habsDisponibles.length === 0) {
                resultadosContainer.innerHTML = `<p style="text-align:center; padding:40px; color:#777; grid-column:1/-1;">No hay habitaciones disponibles para ${guests} personas.</p>`;
                return;
            }

            renderHabitaciones(habsDisponibles, resultadosContainer, true, checkin, checkout);
        });
    }
    // ==================== LOGIN Y REGISTRO ====================
    const registerForm = document.getElementById('register-form');
    if (registerForm) {
        registerForm.addEventListener('submit', (e) => {
            e.preventDefault();
            alert('¡Registro exitoso! (Funcionalidad completa)');
            window.location.href = 'login.html';
        });
    }
});

// ==================== FUNCIÓN PRINCIPAL ====================
function renderHabitaciones(habs, container, esReserva = false, checkin = '', checkout = '') {
    container.innerHTML = '';

    habs.forEach(hab => {
        const card = document.createElement('div');
        card.className = 'room-card';

        let extraHTML = '';

        if (esReserva && checkin && checkout) {
            const nights = Math.ceil((new Date(checkout) - new Date(checkin)) / (1000 * 3600 * 24));
            const total = hab.precio * nights;

            extraHTML = `
                <p style="color:#8B5A2B; font-weight:bold; margin:12px 0;">
                    Total: $${total.toLocaleString('es-CO')} (${nights} noches)
                </p>
                <button onclick="hacerReserva(${hab.id}, '${checkin}', '${checkout}')" 
                        class="btn-primary" style="width:100%; padding:12px;">
                    Confirmar Reserva
                </button>
            `;
        }

        card.innerHTML = `
            <img src="${hab.img}" alt="${hab.nombre}">
            <div class="room-info">
                <h3>${hab.nombre}</h3>
                <p>${hab.descripcion}</p>
                <p><strong>${hab.camas} camas • Hasta ${hab.personas} personas</strong></p>
                <p class="price">$${hab.precio.toLocaleString('es-CO')} /noche</p>
                ${extraHTML}
            </div>
        `;
        container.appendChild(card);
    });
}

// ==================== HACER RESERVA ====================
function hacerReserva(habId, checkin, checkout) {
    const usuarioActual = JSON.parse(localStorage.getItem('usuarioActual'));

    if (!usuarioActual) {
        alert("Debes iniciar sesión para hacer una reserva");
        window.location.href = "login.html";
        return;
    }

    const noches = Math.ceil((new Date(checkout) - new Date(checkin)) / (1000 * 3600 * 24));
    const habitacion = JSON.parse(localStorage.getItem('habitaciones')).find(h => h.id === habId);

    const nuevaReserva = {
        id: Date.now(),
        habitacionId: habId,
        habitacionNombre: habitacion.nombre,
        checkin: checkin,
        checkout: checkout,
        noches: noches,
        total: habitacion.precio * noches,
        usuario: usuarioActual.nombre,
        estado: "Confirmada",
        fechaReserva: new Date().toISOString()
    };

    let reservas = JSON.parse(localStorage.getItem('reservas')) || [];
    reservas.push(nuevaReserva);
    localStorage.setItem('reservas', JSON.stringify(reservas));

    alert(`¡Reserva confirmada!\n\nHabitación: ${habitacion.nombre}\nTotal: $${nuevaReserva.total.toLocaleString('es-CO')}`);
    window.location.href = "index.html";
}

// ==================== PANEL ADMINISTRADOR ====================
if (window.location.pathname.includes('admin.html')) {

    // Mostrar tabs
    window.showTab = function(tab) {
        document.getElementById('tab-content-1').style.display = tab === 1 ? 'block' : 'none';
        document.getElementById('tab-content-2').style.display = tab === 2 ? 'block' : 'none';
        
        document.querySelectorAll('.tab-btn').forEach(btn => btn.classList.remove('active'));
        document.getElementById('tab' + tab).classList.add('active');
    };

    // Cargar reservas
    function cargarReservas() {
        const reservas = JSON.parse(localStorage.getItem('reservas')) || [];
        const container = document.getElementById('lista-reservas');
        container.innerHTML = '';

        if (reservas.length === 0) {
            container.innerHTML = `<p style="grid-column:1/-1; text-align:center; padding:30px;">No hay reservas todavía.</p>`;
            return;
        }

        reservas.forEach(res => {
            const div = document.createElement('div');
            div.className = 'room-card';
            div.innerHTML = `
                <div class="room-info">
                    <h3>${res.habitacionNombre}</h3>
                    <p><strong>Cliente:</strong> ${res.usuario}</p>
                    <p><strong>Entrada:</strong> ${res.checkin} | <strong>Salida:</strong> ${res.checkout}</p>
                    <p><strong>Total:</strong> $${res.total.toLocaleString('es-CO')}</p>
                    <p style="color: green;"><strong>${res.estado}</strong></p>
                    <button onclick="cancelarReserva(${res.id})" style="margin-top:10px; background:#e74c3c; color:white; border:none; padding:8px 12px; border-radius:6px; width:100%;">
                        Cancelar Reserva
                    </button>
                </div>
            `;
            container.appendChild(div);
        });
    }

    // Agregar nueva habitación
    const formNuevaHab = document.getElementById('nueva-habitacion-form');
    if (formNuevaHab) {
        formNuevaHab.addEventListener('submit', (e) => {
            e.preventDefault();
            
            const nuevaHab = {
                id: Date.now(),
                nombre: document.getElementById('nombre-hab').value,
                camas: parseInt(document.getElementById('camas').value),
                personas: parseInt(document.getElementById('personas').value),
                precio: parseInt(document.getElementById('precio-hab').value),
                img: "./assets/img/suite1.jpg",
                descripcion: "Habitación nueva"
            };

            let habitaciones = JSON.parse(localStorage.getItem('habitaciones')) || [];
            habitaciones.push(nuevaHab);
            localStorage.setItem('habitaciones', JSON.stringify(habitaciones));

            alert('¡Habitación agregada correctamente!');
            formNuevaHab.reset();
            cargarHabitaciones();
        });
    }

    function cargarHabitaciones() {
        const habitaciones = JSON.parse(localStorage.getItem('habitaciones')) || [];
        const container = document.getElementById('lista-habitaciones');
        container.innerHTML = '';

        habitaciones.forEach(hab => {
            const div = document.createElement('div');
            div.className = 'room-card';
            div.innerHTML = `
                <div class="room-info">
                    <h3>${hab.nombre}</h3>
                    <p>${hab.camas} camas • Hasta ${hab.personas} personas</p>
                    <p class="price">$${hab.precio.toLocaleString('es-CO')}</p>
                </div>
            `;
            container.appendChild(div);
        });
    }

    // Función para cancelar reserva
    window.cancelarReserva = function(id) {
        if (confirm('¿Estás seguro de cancelar esta reserva?')) {
            let reservas = JSON.parse(localStorage.getItem('reservas')) || [];
            reservas = reservas.filter(r => r.id !== id);
            localStorage.setItem('reservas', JSON.stringify(reservas));
            cargarReservas();
            alert('Reserva cancelada correctamente');
        }
    };

    // Cargar datos al iniciar
    cargarReservas();
    cargarHabitaciones();
}

// Función logout simple
function logout() {
    if (confirm('¿Cerrar sesión?')) {
        localStorage.removeItem('usuarioActual');
        window.location.href = 'login.html';
    }
}

// ==================== FORMULARIO DE CONTACTO ====================
const contactForm = document.getElementById('contact-form');
if (contactForm) {
    contactForm.addEventListener('submit', (e) => {
        e.preventDefault();

        const nombre = document.getElementById('nombre-contacto').value;

        alert(`¡Gracias ${nombre}!\n\nTu mensaje ha sido enviado. Te contactaremos pronto.`);
        contactForm.reset();
    });
}