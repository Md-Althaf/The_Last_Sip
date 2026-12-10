
class OrderCart extends HTMLElement {
    connectedCallback() {
        this.innerHTML = `
            <section class="cart-box">
                <h2>YOUR ORDER</h2>

                <div id="cart-items">
                    <p class="empty-cart">Nothing here yet. Go eat something.</p>
                </div>

                <div class="cart-total">
                    <p>Subtotal: <span id="subtotal-price">₹0</span></p>
                    <p>Tax (8%): <span id="tax-price">₹0</span></p>
                    <h3>Total: <span id="total-price">₹0</span></h3>
                </div>
            </section>
        `;
    }
}

customElements.define("order-cart", OrderCart);
