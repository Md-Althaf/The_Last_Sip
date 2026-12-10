class OrderPopup extends HTMLElement {
    connectedCallback() {
        this.innerHTML = `
            <div id="confirmation-modal" class="modal">
                <div class="modal-box">
                    <button class="close-modal" id="close-modal">×</button>
                    <h2>ORDER CONFIRMED!</h2>

                    <p id="modal-order-id"></p>
                    <p id="modal-name"></p>
                    <p id="modal-location"></p>

                    <div id="modal-items-list"></div>

                    <h3 id="modal-total"></h3>
                </div>
            </div>
        `;

        this.querySelector("#close-modal").addEventListener("click", function() {
            window.closeModal();
        });
    }
}

customElements.define("order-popup", OrderPopup);
