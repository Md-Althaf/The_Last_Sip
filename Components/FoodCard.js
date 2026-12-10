
class FoodCard extends HTMLElement {
    connectedCallback() {
        let index = Number(this.getAttribute("index"));
        let item = window.menu[index];

        this.innerHTML = `
            <div class="food-picture">
                <img src="${item.img}" alt="${item.name}">
            </div>

            <h3>${item.name}</h3>
            <p>${item.desc}</p>

            <div class="food-bottom">
                <span class="food-price">₹${item.price}</span>
                <button class="add-button">+ ADD</button>
            </div>
        `;

        this.querySelector(".add-button").addEventListener("click", function() {
            window.addToCart(index);
        });
    }
}

customElements.define("food-card", FoodCard);
