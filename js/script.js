// Mock Data
const products = [
    {
        id: 1,
        name: "Pin VinFast VF8 (High Performance)",
        category: "ev",
        image: "https://images.unsplash.com/photo-1617788138017-80ad40651399?auto=format&fit=crop&w=500&q=60",
        priceRetail: "350.000.000 ₫",
        priceWholesale: "310.000.000 ₫"
    },
    {
        id: 2,
        name: "Bộ Sạc Wallbox Home 7.4kW",
        category: "ev",
        image: "https://images.unsplash.com/photo-1646716067323-2292f7253309?auto=format&fit=crop&w=500&q=60",
        priceRetail: "12.500.000 ₫",
        priceWholesale: "9.800.000 ₫"
    },
    {
        id: 3,
        name: "Lọc Dầu Toyota Camry 2.5",
        category: "traditional",
        image: "https://images.unsplash.com/photo-1600086827875-a63b01f1335c?auto=format&fit=crop&w=500&q=60",
        priceRetail: "250.000 ₫",
        priceWholesale: "180.000 ₫"
    },
    {
        id: 4,
        name: "Má Phanh Brembo Ceramic",
        category: "traditional",
        image: "https://images.unsplash.com/photo-1585058178215-33107475146b?auto=format&fit=crop&w=500&q=60",
        priceRetail: "4.500.000 ₫",
        priceWholesale: "3.200.000 ₫"
    },
    {
        id: 5,
        name: "Đèn Pha LED Matrix Universal",
        category: "traditional",
        image: "https://images.unsplash.com/photo-1552160753-117159d7419d?auto=format&fit=crop&w=500&q=60",
        priceRetail: "15.000.000 ₫",
        priceWholesale: "11.500.000 ₫"
    },
    {
        id: 6,
        name: "Cảm Biến Áp Suất Lốp (TPMS)",
        category: "ev",
        image: "https://images.unsplash.com/photo-1592838964786-8167c135e988?auto=format&fit=crop&w=500&q=60",
        priceRetail: "2.500.000 ₫",
        priceWholesale: "1.800.000 ₫"
    }
];

let isLoggedIn = false;

// DOM Elements
const productGrid = document.getElementById('productGrid');
const loginBtn = document.getElementById('loginBtn');

// Initialize
document.addEventListener('DOMContentLoaded', () => {
    renderProducts('all');
    
    loginBtn.addEventListener('click', toggleLogin);
});

// Render Products
function renderProducts(filter) {
    productGrid.innerHTML = '';
    
    const filteredProducts = filter === 'all' 
        ? products 
        : products.filter(p => p.category === filter);

    filteredProducts.forEach(product => {
        const card = document.createElement('div');
        card.className = 'product-card';
        
        // Wholesale price logic
        const wholesaleDisplay = isLoggedIn 
            ? `<div class="price-wholesale">Giá sỉ: ${product.priceWholesale}</div>`
            : `<div class="price-wholesale blur-price">Giá sỉ: Đăng nhập để xem</div>`;

        card.innerHTML = `
            <div class="product-img">
                <img src="${product.image}" alt="${product.name}" style="width: 100%; height: 100%; object-fit: cover;">
            </div>
            <div class="product-info">
                <h3 class="product-title">${product.name}</h3>
                <div class="price-retail">${product.priceRetail}</div>
                ${wholesaleDisplay}
                <button class="btn btn-primary" style="width: 100%; margin-top: 15px; font-size: 0.9rem;">THÊM VÀO GIỎ</button>
            </div>
        `;
        
        productGrid.appendChild(card);
    });
}

// Filter Function
function filterProducts(category) {
    // Update Active Tab
    document.querySelectorAll('.tab-btn').forEach(btn => {
        btn.classList.remove('active');
    });
    event.target.classList.add('active');

    renderProducts(category);
}

// Toggle Login (Simulation)
function toggleLogin() {
    isLoggedIn = !isLoggedIn;
    
    if (isLoggedIn) {
        loginBtn.textContent = "Xin chào, Gara Tuấn";
        loginBtn.classList.remove('btn-secondary');
        loginBtn.classList.add('btn-primary');
    } else {
        loginBtn.textContent = "Đăng Nhập (B2B)";
        loginBtn.classList.add('btn-secondary');
        loginBtn.classList.remove('btn-primary');
    }
    
    // Re-render to show/hide prices
    const activeTab = document.querySelector('.tab-btn.active');
    const category = activeTab.textContent.includes('EV') ? 'ev' : 
                     activeTab.textContent.includes('Truyền') ? 'traditional' : 'all';
    renderProducts(category);
}

// Booking Form Handler
document.getElementById('bookingForm').addEventListener('submit', (e) => {
    e.preventDefault();
    alert('Đặt lịch thành công! Chúng tôi sẽ liên hệ lại trong vòng 15 phút.');
});
