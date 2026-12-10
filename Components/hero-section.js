
class HeroSection extends HTMLElement {
    constructor() {
        super();

        this.attachShadow({ mode: "open" });

        this.shadowRoot.innerHTML = `
            <style>
                .hero {
                    display: flex;
                    min-height: 440px;
                    padding: 65px 9%;
                    align-items: center;
                    justify-content: space-between;
                    background: #29201f;
                    color: #eee2ce;
                    box-sizing: border-box;
                }

                .small-text {
                    color: #d6ff62;
                    font-size: 12px;
                    letter-spacing: 2px;
                }

                h1 {
                    font-family: Georgia, serif;
                    font-size: clamp(55px, 8vw, 90px);
                    line-height: .95;
                    margin: 20px 0;
                    color: #f5e7d0;
                }

                h1 span {
                    color: #ff7664;
                }

                .hero-desc {
                    max-width: 350px;
                    line-height: 1.8;
                    color: #c5b6a8;
                }

                .menu-link {
                    display: inline-block;
                    background: #d6ff62;
                    color: #171515;
                    padding: 14px 20px;
                    text-decoration: none;
                    margin-top: 20px;
                    transform: rotate(-2deg);
                    font-weight: bold;
                    font-size: 13px;
                }

                .hero-right {
                    width: 300px;
                    height: 270px;
                    background: #7850a8;
                    border-radius: 48% 52% 40% 60%;
                    position: relative;
                    transform: rotate(4deg);
                }

                .moon {
                    position: absolute;
                    top: 15px;
                    right: 25px;
                    font-size: 55px;
                }

                .ghost {
                    position: absolute;
                    font-size: 100px;
                    top: 65px;
                    left: 75px;
                    transform: rotate(-10deg);
                }

                .hero-food {
                    position: absolute;
                    font-size: 65px;
                    bottom: 5px;
                    left: 15px;
                }

                .hero-sticker {
                    position: absolute;
                    right: -35px;
                    bottom: 25px;
                    background: #ffcf56;
                    color: #26201c;
                    padding: 15px;
                    font-size: 12px;
                    text-align: center;
                    transform: rotate(12deg);
                }

                @media(max-width: 850px) {
                    .hero-right {
                        width: 220px;
                        height: 220px;
                    }
                }

                @media(max-width: 600px) {
                    .hero {
                        padding: 45px 25px;
                        flex-direction: column;
                        align-items: flex-start;
                        gap: 40px;
                    }

                    .hero-right {
                        align-self: center;
                    }
                }
            </style>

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
