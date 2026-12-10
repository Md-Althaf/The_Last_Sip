
class NightHeader extends HTMLElement {
    constructor() {
        super();

        this.attachShadow({ mode: "open" });

        this.shadowRoot.innerHTML = `
            <style>
                .top-note {
                    background: #d6ff62;
                    color: #171515;
                    text-align: center;
                    padding: 8px;
                    font-size: 12px;
                    letter-spacing: 3px;
                    font-weight: bold;
                }

                header {
                    display: flex;
                    justify-content: space-between;
                    align-items: center;
                    padding: 22px 7%;
                    border-bottom: 1px dashed #62504a;
                    background: #171515;
                }

                .logo {
                    font-family: Georgia, serif;
                    font-size: 25px;
                    color: #ff7664;
                }

                .logo span {
                    color: #d6ff62;
                }

                .header-right {
                    display: flex;
                    gap: 25px;
                }

                a {
                    color: #eee2ce;
                    text-decoration: none;
                    font-size: 13px;
                }

                a:hover {
                    color: #ff7664;
                }
            </style>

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
