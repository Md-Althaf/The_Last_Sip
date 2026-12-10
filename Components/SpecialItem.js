class SpecialItem extends HTMLElement {
    connectedCallback() {
        this.innerHTML = `
            <section class="special-section">
                <div>
                    <p>THE NIGHT'S SPECIAL</p>
                    <h2>Something Strange Is Cooking...</h2>
                    <p>
                        Not everything on our menu should be eaten.
                        But where is the fun in that?
                    </p>
                </div>

                <div class="special-price">☠</div>
            </section>
        `;
    }
}

customElements.define("special-item", SpecialItem);
