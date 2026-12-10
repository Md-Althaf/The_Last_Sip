
class MenuSection extends HTMLElement {
    connectedCallback() {
        this.innerHTML = `
            <section id="menu">
                <h2>THE MENU</h2>

                <div class="categories">
                    <button class="category active" data-type="all">ALL</button>
                    <button class="category" data-type="food">FOOD</button>
                    <button class="category" data-type="drinks">DRINKS</button>
                    <button class="category" data-type="items">HAUNTED ITEMS</button>
                </div>

                <div id="menu-grid"></div>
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

        window.showMenu(window.menu);
    }
}

customElements.define("menu-section", MenuSection);
