// Data Produk (Bisa ditambah sesuai kebutuhan)
const products = [
    { id: 1, name: "Baju Bunga Manis", category: "baju", price: 120000, img: "baju 1.jpeg" },
    { id: 2, name: "Baju Mini Boy", category: "baju", price: 135000, img: "baju 2.jpeg" },
    { id: 3, name: "Baju Polo Cute", category: "baju", price: 120000, img: "baju 3.jpeg" },
    { id: 4, name: "Baju Pita Pink", category: "baju", price: 135000, img: "baju 4.jpeg" },
    { id: 5, name: "Sepatu Pita Lucu", category: "sepatu", price: 55000, img: "sepatu 1.jpeg" },
    { id: 6, name: "Sepatu Sport Mini", category: "sepatu", price: 70000, img: "sepatu 2.jpeg" },
    { id: 7, name: "Sepatu Classic Kids", category: "sepatu", price: 50000, img: "sepatu 3.jpeg" },
    { id: 8, name: "Sepatu Casual Mini", category: "sepatu", price: 55000, img: "sepatu 4.jpeg" },
    { id: 9, name: "Sendal Putih Lucu", category: "sendal", price: 50000, img: "sendal 1.jpeg" },
    { id: 10, name: "Sendal Biru Denim Mini", category: "sendal", price: 55000, img: "sendal 2.jpeg" },
    { id: 11, name: "Sendal Bunny Pink", category: "sendal", price: 45000, img: "sendal 3.jpeg" },
    { id: 12, name: "Sendal Karakter Kuning", category: "sendal", price: 45000, img: "sendal 4.jpeg" },
    { id: 13, name: "Topi Rajut Baby", category: "topi", price: 45000, img: "topi 1.jpeg" },
    { id: 14, name: "Sopi Bear Kuning", category: "topi", price: 50000, img: "topi 2.jpeg" },
    { id: 15, name: "Topi Pink Motif", category: "topi", price: 45000, img: "topi 3.jpeg" },
    { id: 16, name: "Topi Rajut Motif Teddy", category: "topi", price: 45000, img: "topi 4.jpeg" },
    { id: 17, name: "Kaos kaki Pastel Cute", category: "kaos kaki", price: 20000, img: "kaos kaki 1.jpeg" },
    { id: 18, name: "Kaos kaki Mix Lucu", category: "kaos kaki", price: 20000, img: "kaos kaki 2.jpeg" },
    { id: 19, name: "Kaos kaki Pita Manis", category: "kaos kaki", price: 25000, img: "kaos kaki 3.jpeg" },
    { id: 20, name: "Kaos kaki Soft Baby", category: "kaos kaki", price: 25000, img: "kaos kaki 4.jpeg" },
    
];


let cart = [];

// Tampilkan Produk ke HTML
function displayProducts(category = "all") {
    const productDisplay = document.getElementById('product-display');
    let filteredProducts = products;

    if (category !== "all") {
        filteredProducts = products.filter(p => p.category === category);
    }

    productDisplay.innerHTML = filteredProducts.map(p => `
        <div class="card">
            <img src="${p.img}" alt="${p.name}">
            <div class="card-info">
                <h3>${p.name}</h3>
                <p class="price">Rp ${p.price.toLocaleString('id-ID')}</p>
                <div style="display: flex; gap: 10px;">
                    <button class="add-btn" style="width: 50px;" onclick="addToCart(${p.id})">
                        <i class="fas fa-shopping-cart"></i>
                    </button>
                    <button class="add-btn" style="flex: 1;" onclick="beliSekarang(${p.id})">
                        Beli Sekarang
                    </button>
                </div>
            </div>
        </div>
    `).join('');

    // LOGIKA SCROLL BARU
    if (category === "all") {
        // Jika klik Home, scroll ke paling atas (id="home")
        window.scrollTo({
            top: 0,
            behavior: 'smooth'
        });
    } else {
        // Jika klik kategori lain, scroll ke grid produk
        const element = document.querySelector('.container');
        const offset = 100; 
        const posisi = element.getBoundingClientRect().top + window.pageYOffset - offset;

        window.scrollTo({
            top: posisi,
            behavior: 'smooth'
        });
    }
}

// Fungsi Tambah ke Keranjang
function addToCart(id) {
    const item = products.find(p => p.id === id);
    cart.push(item);
    updateCartUI();
}

// Hapus dari Keranjang
function removeFromCart(index) {
    cart.splice(index, 1);
    updateCartUI();
}

// Update Tampilan Keranjang
function updateCartUI() {
    const cartCount = document.getElementById('cart-count');
    const cartItems = document.getElementById('cart-items');
    const totalAmount = document.getElementById('total-amount');

    cartCount.innerText = cart.length;
    
    if (cart.length === 0) {
        cartItems.innerHTML = '<p class="empty-msg">Keranjang masih kosong.</p>';
        totalAmount.innerText = "0";
        return;
    }

    let total = 0;
    cartItems.innerHTML = cart.map((item, index) => {
        total += item.price;
        return `
    <div class="cart-item">
        <input type="checkbox" class="item-check" checked onchange="updateTotal()">

        <div>
            <h4>${item.name}</h4>
            <small>Rp ${item.price.toLocaleString('id-ID')}</small>
        </div>

        <button class="remove-btn" onclick="removeFromCart(${index})">
            <i class="fas fa-trash"></i>
        </button>
    </div>
        `;
    }).join('');

    totalAmount.innerText = total.toLocaleString('id-ID');
}

// Modal Toggle
const modal = document.getElementById('cart-modal');
document.getElementById('cart-btn').onclick = () => modal.style.display = 'block';
document.querySelector('.close-btn').onclick = () => modal.style.display = 'none';

function checkout() {
    const checkboxes = document.querySelectorAll('.item-check');
    
    let pesan = "Halo kak 😊\nSaya ingin order:\n\n";
    let total = 0;
    let adaYangDipilih = false;

    checkboxes.forEach((checkbox, index) => {
        if (checkbox.checked) {
            const item = cart[index];
            pesan += `${index + 1}. ${item.name} = Rp ${item.price.toLocaleString('id-ID')}\n`;
            total += item.price;
            adaYangDipilih = true;
        }
    });

    if (!adaYangDipilih) {
        alert("Pilih minimal 1 barang!");
        return;
    }

    pesan += `\nTotal: Rp ${total.toLocaleString('id-ID')}\n`;

    const nomorWA = "6285893489809";
    const url = `https://wa.me/${nomorWA}?text=${encodeURIComponent(pesan)}`;

    window.open(url, '_blank');

    cart = [];
    updateCartUI();
    modal.style.display = 'none';
}

function updateTotal() {
    const checkboxes = document.querySelectorAll('.item-check');
    const totalAmount = document.getElementById('total-amount');

    let total = 0;

    checkboxes.forEach((checkbox, index) => {
        if (checkbox.checked) {
            total += cart[index].price;
        }
    });

    totalAmount.innerText = total.toLocaleString('id-ID');
    updateTotal();
}


function beliSekarang(id) {
    const item = products.find(p => p.id === id);

    const nomorWA = "6281234567890"; // ⚠️ GANTI dengan nomor kamu (pakai 62, tanpa 0)

    const pesan = `Halo, saya ingin membeli:
Produk: ${item.name}
Harga: Rp ${item.price.toLocaleString('id-ID')}`;

    const url = `https://wa.me/${6285893489809}?text=${encodeURIComponent(pesan)}`;

    window.open(url, '_blank');
}

// Jalankan fungsi saat halaman dimuat
displayProducts();