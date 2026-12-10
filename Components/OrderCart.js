class OrderCart extends HTMLElement {
    connectedCallback() {
        this.innerHTML = `
            <div class="cart-box">
                <h3>YOUR ORDER</h3>

                <div id="cart-items">
                    <p class="empty-cart">Nothing here yet. Go eat something.</p>
                </div>

                <div class="total-line">
                    <span>Subtotal</span>
                    <span id="subtotal-price">₹0</span>
                </div>

                <div class="total-line">
                    <span>Tax (8%)</span>
                    <span id="tax-price">₹0</span>
                </div>

                <div class="total-line grand-total">
                    <span>Total</span>
                    <span id="total-price">₹0</span>
                </div>
            </div>
        `;
    }
}

customElements.define("order-cart", OrderCart);
