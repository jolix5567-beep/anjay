// script.js

// Fungsi untuk menambah ke keranjang (digunakan di shop.html)
function addToCart(id) {
    const products = [
        { id: 1, name: "Nike Kyrie 7", price: 1850000, img: "https://picsum.photos/id/201/400/400" },
        { id: 2, name: "Adidas Harden Vol. 7", price: 2100000, img: "https://picsum.photos/id/237/400/400" },
        { id: 3, name: "Jordan Luka 2", price: 1650000, img: "https://picsum.photos/id/180/400/400" },
        { id: 4, name: "Under Armour Curry 11", price: 1950000, img: "https://picsum.photos/id/201/400/400" },
        { id: 5, name: "Nike LeBron 21", price: 2450000, img: "https://picsum.photos/id/133/400/400" },
        { id: 6, name: "Puma All-Pro Nitro", price: 1450000, img: "https://picsum.photos/id/251/400/400" }
    ];

    const product = products.find(p => p.id === id);
    let cart = JSON.parse(localStorage.getItem('cart')) || [];

    const existing = cart.find(item => item.id === id);
    if (existing) {
        existing.quantity += 1;
    } else {
        cart.push({ ...product, quantity: 1, size: "42" });
    }

    localStorage.setItem('cart', JSON.stringify(cart));
    updateCartCount();

    // Notifikasi
    showNotification(product.name + " berhasil ditambahkan!");
}

function updateCartCount() {
    let cart = JSON.parse(localStorage.getItem('cart')) || [];
    const countEl = document.getElementById('cart-count');
    if (countEl) {
        countEl.textContent = cart.reduce((sum, item) => sum + item.quantity, 0);
    }
}

function showNotification(message) {
    const notif = document.createElement('div');
    notif.style.position = 'fixed';
    notif.style.bottom = '20px';
    notif.style.right = '20px';
    notif.style.backgroundColor = '#22c55e';
    notif.style.color = 'white';
    notif.style.padding = '16px 24px';
    notif.style.borderRadius = '16px';
    notif.style.boxShadow = '0 10px 15px -3px rgb(0 0 0 / 0.3)';
    notif.style.zIndex = '9999';
    notif.textContent = message;
    document.body.appendChild(notif);

    setTimeout(() => {
        notif.style.transition = 'all 0.3s';
        notif.style.opacity = '0';
        setTimeout(() => notif.remove(), 300);
    }, 2500);
}