
class SpecialItem extends HTMLElement {
    connectedCallback() {
        this.innerHTML = `
            <section class="special-item">
                <p>THE NIGHT'S SPECIAL</p>
                <h2>Something Strange Is Cooking...</h2>
                <p>
                    Not everything on our menu should be eaten.
                    But where is the fun in that?
                </p>
            </section>
        `;
    }
}

customElements.define("special-item", SpecialItem);
