
const cart = [];

const cartButton = document.getElementById("cartButton");
const cartPanel = document.getElementById("cartPanel");
const closeCart = document.getElementById("closeCart");
const overlay = document.getElementById("overlay");
const cartItems = document.getElementById("cartItems");
const cartCount = document.getElementById("cartCount");
const cartTotal = document.getElementById("cartTotal");
const checkoutButton = document.getElementById("checkoutButton");
const menuButton = document.getElementById("menuButton");
const navigation = document.getElementById("navigation");

function formatPrice(price) {
    return price.toLocaleString("fr-FR") + " FCFA";
}

function updateCart() {
    cartCount.textContent = cart.reduce(
        (total, item) => total + item.quantity, 0
    );

    const total = cart.reduce(
        (sum, item) => sum + item.price * item.quantity, 0
    );

    cartTotal.textContent = formatPrice(total);

    if (cart.length === 0) {
        cartItems.textContent = "Votre panier est vide.";
        return;
    }

    cartItems.innerHTML = "";

    cart.forEach((item, index) => {
        const element = document.createElement("div");
        element.className = "cart-item";

        const info = document.createElement("span");
        info.textContent =
            `${item.name} × ${item.quantity} — ${formatPrice(item.price * item.quantity)}`;

        const remove = document.createElement("button");
        remove.className = "remove-item";
        remove.textContent = "Supprimer";
        remove.addEventListener("click", () => {
            cart.splice(index, 1);
            updateCart();
        });

        element.append(info, remove);
        cartItems.appendChild(element);
    });
}

function openCart() {
    cartPanel.classList.add("open");
    cartPanel.setAttribute("aria-hidden", "false");
    overlay.classList.add("show");
}

function hideCart() {
    cartPanel.classList.remove("open");
    cartPanel.setAttribute("aria-hidden", "true");
    overlay.classList.remove("show");
}

document.querySelectorAll(".add-button").forEach(button => {
    button.addEventListener("click", () => {
        const name = button.dataset.name;
        const price = Number(button.dataset.price);

        const existing = cart.find(item => item.name === name);

        if (existing) {
            existing.quantity++;
        } else {
            cart.push({ name, price, quantity: 1 });
        }

        updateCart();
        openCart();
    });
});

cartButton.addEventListener("click", openCart);
closeCart.addEventListener("click", hideCart);
overlay.addEventListener("click", hideCart);

menuButton.addEventListener("click", () => {
    navigation.classList.toggle("active");
});

navigation.querySelectorAll("a").forEach(link => {
    link.addEventListener("click", () => {
        navigation.classList.remove("active");
    });
});

checkoutButton.addEventListener("click", () => {
    if (cart.length === 0) {
        alert("Votre panier est vide !");
        return;
    }

    const phone = "221770000000";

    const order = cart.map(item =>
        `${item.name} x ${item.quantity} : ${formatPrice(item.price * item.quantity)}`
    ).join("\n");

    const total = cart.reduce(
        (sum, item) => sum + item.price * item.quantity, 0
    );

    const message =
        `Bonjour Boutique Élégance !\n\nJe souhaite commander :\n${order}\n\nTotal : ${formatPrice(total)}`;

    window.open(
        `https://wa.me/${phone}?text=${encodeURIComponent(message)}`,
        "_blank"
    );
});

updateCart();
