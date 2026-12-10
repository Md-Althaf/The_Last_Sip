class MenuSection extends HTMLElement {
    connectedCallback() {
        this.innerHTML = `
            <section id="menu" class="menu-section">
                <div class="section-heading">
                    <div>
                        <p class="small-text">FRESH FROM THE NIGHT SHIFT</p>
                        <h2>THE <span>MENU</span></h2>
                    </div>

                    <p class="menu-note">
                        Pick something. Don't ask what's inside.
                    </p>
                </div>

                <div class="category-list">
                    <button class="category active" data-type="all">ALL</button>
                    <button class="category" data-type="food">FOOD</button>
                    <button class="category" data-type="drinks">DRINKS</button>
                    <button class="category" data-type="items">HAUNTED ITEMS</button>
                </div>

                <div class="menu-grid" id="menu-grid"></div>
            </section>
        `;

        this.querySelectorAll(".category").forEach(function(button) {
            button.addEventListener("click", function() {
                document.querySelectorAll(".category").forEach(function(btn) {
                    btn.classList.remove("active");
                });

                button.classList.add("active");

                let type = button.dataset.type;
                let items = window.menu.filter(function(item) {
                    return type === "all" || item.type === type;
                });

                window.showMenu(items);
            });
        });
    }
}

customElements.define("menu-section", MenuSection);
