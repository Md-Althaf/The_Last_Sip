class HeroSection extends HTMLElement {
    connectedCallback() {
        this.innerHTML = `
            <section class="hero">
                <div class="hero-left">
                    <p class="small-text">
                        WELCOME TO OUR LITTLE NIGHTMARE
                    </p>

                    <h1>
                        Hungry?<br>
                        <span>Stay a little.</span>
                    </h1>

                    <p class="hero-desc">
                        Coffee, snacks, weird drinks and things we probably
                        shouldn't be serving. Made fresh every night.
                    </p>

                    <a href="#menu" class="menu-link">
                        LOOK AT THE MENU ↓
                    </a>
                </div>

                <div class="hero-right">
                    <div class="moon">🌙</div>
                    <div class="ghost">👻</div>

                    <div class="hero-sticker">
                        NO REFUNDS<br>
                        AFTER MIDNIGHT
                    </div>

                    <div class="hero-food">🍔</div>
                </div>
            </section>
        `;
    }
}

customElements.define("hero-section", HeroSection);
