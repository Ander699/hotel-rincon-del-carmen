// components/footer.js
class HotelFooter extends HTMLElement {
    constructor() {
        super();
    }

    connectedCallback() {
        this.innerHTML = 
            <footer>
                <div class="container">
                    <p><strong>Hotel Rincón del Carmen</strong></p>
                    <p>Cúcuta, Norte de Santander, Colombia</p>
                    <p>Tel: +57 300 123 4567</p>
                    <p>&copy; 2026 Todos los derechos reservados</p>
                </div>
            </footer>
        ;
    }
}

customElements.define('hotel-footer', HotelFooter);