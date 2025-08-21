// ================= HAMBURGER MENU =================
const hamburger = document.getElementById("hamburger");
const navLinks = document.getElementById("nav-links");

if (hamburger && navLinks) {
  hamburger.addEventListener("click", () => {
    navLinks.classList.toggle("active");
    hamburger.classList.toggle("active");
  });

  // Close mobile menu when clicking a link
  document.querySelectorAll('.nav-links a').forEach(link => {
    link.addEventListener('click', () => {
      navLinks.classList.remove('active');
      hamburger.classList.remove('active');
    });
  });
}

// ================= CONTACT FORM =================
document.addEventListener('DOMContentLoaded', () => {
  const contactForm = document.getElementById("contactForm");
  
  if (contactForm) {
    contactForm.addEventListener("submit", e => {
      e.preventDefault();
      alert("Terima kasih! Pesan Anda telah terkirim.");
      contactForm.reset();
    });
  }
});

// ================= PRODUCTS & SEARCH =================
const productsContainer = document.getElementById('product-grid'); // Sesuai HTML
const searchInput = document.getElementById('searchInput');
let allProducts = []; // Menyimpan semua produk

// Fetch data dari API
fetch('https://fakestoreapi.com/products')
  .then(res => res.json())
  .then(data => {
    allProducts = data; // Simpan semua produk
    displayProducts(allProducts); // Tampilkan semua awalnya
  })
  .catch(err => console.error('Error fetching products:', err));

// Fungsi untuk menampilkan produk
function displayProducts(products) {
  productsContainer.innerHTML = ''; // Bersihkan container dulu

  if (products.length === 0) {
    productsContainer.innerHTML = '<div class="error">Produk tidak ditemukan.</div>';
    return;
  }

  products.forEach(product => {
    const productDiv = document.createElement('div');
    productDiv.classList.add('product-card'); // Sesuai CSS
    const formattedPrice = new Intl.NumberFormat('id-ID', {
      style: 'currency',
      currency: 'IDR',
      minimumFractionDigits: 0
    }).format(product.price * 15000); // Konversi USD ke IDR
    productDiv.innerHTML = `
      <img src="${product.image}" alt="${product.title}">
      <h3>${product.title.length > 30 ? product.title.substring(0, 30) + '...' : product.title}</h3>
      <p>${product.description.length > 60 ? product.description.substring(0, 60) + '...' : product.description}</p>
      <span>${formattedPrice}</span>
      <button class="add-to-cart">Lihat Detail</button>
    `;
    productsContainer.appendChild(productDiv);
  });
}

// Event realtime search
if (searchInput) {
  searchInput.addEventListener('input', e => {
    const searchTerm = e.target.value.toLowerCase();
    const filteredProducts = allProducts.filter(product =>
      product.title.toLowerCase().includes(searchTerm)
    );
    displayProducts(filteredProducts);
  });
}
