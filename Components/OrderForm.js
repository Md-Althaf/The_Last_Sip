class OrderForm extends HTMLElement {
    connectedCallback() {
        this.innerHTML = `
            <div class="form-box">
                <h3>PLACE YOUR ORDER</h3>

                <form id="order-form">
                    <label for="customer-name">Your name</label>
                    <input
                        type="text"
                        id="customer-name"
                        placeholder="Your name"
                        required
                    >

                    <label for="customer-email">Your email</label>
                    <input
                        type="email"
                        id="customer-email"
                        placeholder="Your email"
                        required
                    >

                    <label for="table-select">Where should we bring it?</label>
                    <select id="table-select">
                        <option value="Counter Pickup">Counter Pickup</option>
                        <option value="Table 1">Table 1</option>
                        <option value="Table 2">Table 2</option>
                        <option value="Table 3">Table 3</option>
                        <option value="Table 4">Table 4</option>
                        <option value="Table 5">Table 5</option>
                        <option value="Table 6">Table 6</option>
                        <option value="Table 7">Table 7</option>
                        <option value="Table 8">Table 8</option>
                        <option value="Table 9">Table 9</option>
                        <option value="Table 10">Table 10</option>
                    </select>

                    <p id="form-error"></p>

                    <button class="order-button" type="submit">
                        PLACE ORDER
                    </button>
                </form>
            </div>
        `;
    }
}

customElements.define("order-form", OrderForm);
