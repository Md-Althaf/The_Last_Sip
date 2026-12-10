
import "./Components/NightHeader.js";
import "./Components/HeroSection.js";
import "./Components/FoodCard.js";
import "./Components/MenuSection.js";
import "./Components/SpecialItem.js";
import "./Components/AboutSection.js";
import "./Components/OrderCart.js";
import "./Components/OrderForm.js";
import "./Components/OrderPopup.js";

window.menu = [
    { name: "Spooky_cake", price: 189, type: "food", img: "images/spooky_cake.jpg", desc: "A big burger with a little attitude." },
    { name: "Spooky Roll", price: 249, type: "food", img: "images/Spooky_roll.jpg", desc: "Cheese, sauce and a crispy base." },
    { name: "Cursed Fries", price: 89, type: "food", img: "images/Curesed_Fries.jpg", desc: "Fries with spicy seasoning." },
    { name: "Ghost Sandwich", price: 129, type: "food", img: "images/ghost_sanwhiches.jpg", desc: "A simple sandwich from the shadows." },
    { name: "Monster Hotdog", price: 149, type: "food", img: "images/monster-hotdog.jpg", desc: "Loaded with sauce and onions." },
    { name: "Midnight Noodles", price: 139, type: "food", img: "images/midnight-noodles.jpg", desc: "Hot noodles for late nights." },
    { name: "Skull Tacos", price: 169, type: "food", img: "images/skull-tacos.jpg", desc: "Crunchy and full of flavour." },
    { name: "Zombie Nuggets", price: 119, type: "food", img: "images/zombie-nuggets.jpg", desc: "Crispy chicken bites." },

    { name: "Not So Spooky Espresso", price: 99, type: "drinks", img: "images/witch-espresso.jpg", desc: "Small cup. Big energy." },
    { name: "Blood Moon Shake", price: 149, type: "drinks", img: "images/blood-moon-shake.jpg", desc: "Strawberry and vanilla shake." },
    { name: "Blue Ghost Soda", price: 79, type: "drinks", img: "images/blue.jpg", desc: "A strange blue fizzy drink." },
    { name: "Green Monster", price: 119, type: "drinks", img: "images/monster.jpg", desc: "Minty cold drink." },

    { name: "1 %", price: 129, type: "items", img: "images/1per.jpg", desc: "The Jump scare when there so electricity" },
    { name: "Exams", price: 139, type: "items", img: "images/exams.jpg", desc: "The most scary/Huanted Thing in this universe" },
    { name: "Anabella", price: 89, type: "items", img: "images/anabell.jpg", desc: "NO Description needed" },
    { name: "Mysterious Huanted Item", price: 159, type: "items", img: "images/myt_item.jpg", desc: "Its a Mystery" },
    { name: "Outsidious", price: 69, type: "items", img: "images/outsidious.jpg", desc: "Its Scarier then Insidious" },
    { name: "Creepy_Doll", price: 139, type: "items", img: "images/creepy_doll.jpg", desc: "Its A creepy Doll " },
    { name: "NUN-Not Huanted but scary", price: 99, type: "items", img: "images/nun.jpg", desc: "Nun-Photo Maybe Not Huanted" },
    { name: "Huanted Combo", price: 109, type: "items", img: "images/combo_items.jpg", desc: "Combo of Huanted Items So , u have 100% chance to get possesed" }
];

window.cart = [];

window.showMenu = function(items) {
    let grid = document.getElementById("menu-grid");

    grid.innerHTML = "";

    items.forEach(function(item) {
        let index = window.menu.indexOf(item);

        grid.innerHTML += `
            <food-card index="${index}" class="food-card"></food-card>
        `;
    });
};

window.addToCart = function(index) {
    let item = window.menu[index];

    let found = window.cart.find(function(food) {
        return food.name === item.name;
    });

    found ? found.qty++ : window.cart.push({
        name: item.name,
        price: item.price,
        qty: 1
    });

    window.updateCart();
};

window.changeQty = function(index, amount) {
    window.cart[index].qty += amount;

    window.cart = window.cart.filter(function(item) {
        return item.qty > 0;
    });

    window.updateCart();
};

window.updateCart = function() {
    let cartBox = document.getElementById("cart-items");
    let subtotal = 0;

    cartBox.innerHTML = "";

    window.cart.forEach(function(item, index) {
        subtotal += item.price * item.qty;

        cartBox.innerHTML += `
            <div class="cart-item">
                <div>
                    <strong>${item.name}</strong><br>
                    ₹${item.price} × ${item.qty}
                </div>

                <div>
                    <button onclick="changeQty(${index}, -1)">−</button>
                    <button onclick="changeQty(${index}, 1)">+</button>
                </div>
            </div>
        `;
    });

    cartBox.innerHTML = cartBox.innerHTML || '<p class="empty-cart">Nothing here yet. Go eat something.</p>';

    let tax = Math.round(subtotal * 0.08);
    let total = subtotal + tax;

    document.getElementById("subtotal-price").innerText = "₹" + subtotal;
    document.getElementById("tax-price").innerText = "₹" + tax;
    document.getElementById("total-price").innerText = "₹" + total;
};

window.placeOrder = function(event) {
    event.preventDefault();

    let name = document.getElementById("customer-name").value.trim();
    let email = document.getElementById("customer-email").value.trim();
    let location = document.getElementById("table-select").value;
    let error = document.getElementById("form-error");

    let valid = window.cart.length > 0 && name && email;

    error.innerText = [
        [false, "Your cart is empty. Add something first!"],
        [!name || !email, "Please fill in your details."]
    ].find(function(item) {
        return item[0];
    })?.[1] || "";

    if (!valid) return;

    let subtotal = window.cart.reduce(function(sum, item) {
        return sum + item.price * item.qty;
    }, 0);

    let total = subtotal + Math.round(subtotal * 0.08);
    let orderNumber = Math.floor(Math.random() * 9000) + 1000;

    document.getElementById("modal-order-id").innerText = "Order #" + orderNumber;
    document.getElementById("modal-name").innerText = "For: " + name;
    document.getElementById("modal-location").innerText = "Location: " + location;

    document.getElementById("modal-items-list").innerHTML = window.cart.map(function(item) {
        return `<p>${item.name} × ${item.qty}</p>`;
    }).join("");

    document.getElementById("modal-total").innerText = "Total: ₹" + total;

    document.getElementById("confirmation-modal").style.display = "flex";

    window.cart = [];
    window.updateCart();

    document.getElementById("order-form").reset();
};

window.closeModal = function() {
    document.getElementById("confirmation-modal").style.display = "none";
};
