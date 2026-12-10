class NightHeader extends HTMLElement {
    connectedCallback() {
        this.innerHTML = `
            <div class="top-note">
                ⚠ OPEN AFTER DARK ONLY ⚠
            </div>

            <header>
                <div class="logo">THE LAST SIP <span>☠</span></div>

                <div class="header-right">
                    <a href="#menu">MENU</a>
                    <a href="#about">ABOUT</a>
                    <a href="#order">ORDER</a>
                </div>
            </header>
        `;
    }
}

customElements.define("night-header", NightHeader);
