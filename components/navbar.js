
// components/navbar.js
class HotelNavbar extends HTMLElement {
    constructor() {
        super();
    }

    connectedCallback() {
        this.innerHTML = 
            <nav class="navbar">
                <div class="container">
                    <h1>Rincón del Carmen</h1>
                    
                    <button class="hamburger" id="hamburger" aria-label="Menú">☰</button>
                    
                    <ul id="nav-menu">
                        <li><a href="index.html">Inicio</a></li>
                        <li><a href="reservas.html">Reservas</a></li>
                        <li><a href="contacto.html">Contacto</a></li>
                        <li><a href="login.html">Iniciar Sesión</a></li>
                        <li><a href="admin.html">Admin</a></li>
                    </ul>
                </div>
            </nav>
        ;

        // Inicializar menú hamburguesa
        setTimeout(() => {
            this.initHamburger();
        }, 100);
    }

    initHamburger() {
        const hamburger = this.querySelector('#hamburger');
        const navMenu = this.querySelector('#nav-menu');

        if (hamburger && navMenu) {
            hamburger.addEventListener('click', () => {
                navMenu.classList.toggle('active');
                hamburger.textContent = navMenu.classList.contains('active') ? '✕' : '☰';
            });

            navMenu.querySelectorAll('a').forEach(link => {
                link.addEventListener('click', () => {
                    navMenu.classList.remove('active');
                    hamburger.textContent = '☰';
                });
            });
        }
    }
}

customElements.define('hotel-navbar', HotelNavbar);