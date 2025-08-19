window.addEventListener("scroll", function() {
    const header = document.querySelector("header");
    header.classList.toggle("scrolled", window.scrollY > 20);
});

document.getElementById("contactForm")?.addEventListener("submit", function(e) {
    e.preventDefault();

    const messageStatus = document.getElementById("message-status");
    
    messageStatus.textContent = "Pesan berhasil dikirim! Kami akan segera membalasnya.";
    messageStatus.classList.add("message-success");

    setTimeout(() => {
        messageStatus.textContent = "";
        messageStatus.classList.remove("message-success");
        e.target.reset(); 
    }, 5000);
});

async function loadProducts() {
    const productGrid = document.getElementById("productGrid");
    if (!productGrid) return; 

    productGrid.innerHTML = "<p>Sedang memuat produk...</p>";

    try {
        const isHomePage = window.location.pathname === '/';
        const apiURL = isHomePage ? "https://fakestoreapi.com/products?limit=8" : "https://fakestoreapi.com/products";
        
        const res = await fetch(apiURL);
        const products = await res.json();

        productGrid.innerHTML = "";


        products.forEach(product => {

            const stars = Math.round(product.rating.rate);
            let ratingHTML = "";
            for (let i = 0; i < 5; i++) {
                ratingHTML += `<span>${i < stars ? "★" : "☆"}</span>`;
            }

            const shortDesc = product.description.length > 80 
                ? product.description.substring(0, 80) + "..." 
                : product.description;

            const card = document.createElement("div");
            card.className = "product-card";
            card.innerHTML = `
                <img src="${product.image}" alt="${product.title}" class="product-img">
                <h3 class="product-title">${product.title}</h3>
                <p class="product-category">${product.category}</p>
                <p class="product-desc">${shortDesc}</p>
                <p class="product-price">$${product.price}</p>
                <div class="product-rating">${ratingHTML}</div>
                <button class="add-to-cart">+ Add to Cart</button>
            `;

            card.dataset.product = JSON.stringify(product);
            productGrid.appendChild(card);
        });

        document.querySelectorAll(".product-card img, .product-card h3").forEach(el => {
            el.addEventListener("click", (e) => {
                const card = e.target.closest(".product-card");
                const product = JSON.parse(card.dataset.product);
                openModal(product);
            });
        });

        document.querySelectorAll(".add-to-cart").forEach(btn => {
            btn.addEventListener("click", () => {
                alert("Produk ditambahkan ke keranjang 🛒");
            });
        });

    } catch (err) {
        console.error("Gagal ambil data produk:", err);
        productGrid.innerHTML = "<p>⚠️ Gagal memuat produk. Coba lagi nanti.</p>";
    }
}

function openModal(product) {
    const modal = document.getElementById("productModal");
    if (!modal) {
        console.error("Elemen modal tidak ditemukan.");
        return;
    }
    
    document.getElementById("modalImage").src = product.image;
    document.getElementById("modalTitle").textContent = product.title;
    document.getElementById("modalCategory").textContent = product.category;
    document.getElementById("modalDesc").textContent = product.description;
    document.getElementById("modalPrice").textContent = `$${product.price}`;

    let ratingHTML = "";
    const stars = Math.round(product.rating.rate);
    for (let i = 0; i < 5; i++) {
        ratingHTML += `<span>${i < stars ? "★" : "☆"}</span>`;
    }
    document.getElementById("modalRating").innerHTML = ratingHTML;

    document.getElementById("modalAddCart").onclick = () => {
        alert(`${product.title} ditambahkan ke keranjang 🛒`);
    };

    modal.style.display = "block";
}

document.addEventListener("DOMContentLoaded", () => {
    const modal = document.getElementById("productModal");
    const closeBtn = document.querySelector(".close-btn");

    if (closeBtn) {
        closeBtn.addEventListener("click", () => {
            modal.style.display = "none";
        });
    }

    if (modal) {
        window.addEventListener("click", (e) => {
            if (e.target === modal) {
                modal.style.display = "none";
            }
        });
    }

    loadProducts();
});