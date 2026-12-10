
class AboutSection extends HTMLElement {
    connectedCallback() {
        this.innerHTML = `
            <section id="about" class="about-section">
                <h2>ABOUT THE LAST SIP</h2>

                <p>
                    A little cafe for people who don't mind staying up late.
                    We serve strange food, weird drinks and things that
                    probably belong somewhere else.
                </p>

                <p>
                    Come hungry. Leave slightly haunted.
                </p>
            </section>
        `;
    }
}

customElements.define("about-section", AboutSection);
