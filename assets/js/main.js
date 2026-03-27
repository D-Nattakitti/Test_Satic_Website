// assets/js/main.js

document.addEventListener('DOMContentLoaded', () => {
    const productGrid = document.getElementById('productGrid');

    // Function to handle image fallback visually
    const handleImageError = (e) => {
        e.target.src = 'https://placehold.co/400x400/eeeeee/888888/webp?text=No+Image';
    };

    // Helper to format currency
    const formatPrice = (price) => {
        return new Intl.NumberFormat('th-TH', { style: 'currency', currency: 'THB' }).format(price);
    };

    // Helper to create HTML string for product rating
    const getRatingHTML = (rating, reviews) => {
        let stars = '';
        for (let i = 1; i <= 5; i++) {
            if (i <= Math.floor(rating)) {
                stars += '<i class="fas fa-star" style="color:#f59e0b"></i>';
            } else if (i === Math.ceil(rating) && rating % 1 !== 0) {
                stars += '<i class="fas fa-star-half-alt" style="color:#f59e0b"></i>';
            } else {
                stars += '<i class="far fa-star" style="color:#f59e0b"></i>';
            }
        }
        return `${stars} <span>(${reviews})</span>`;
    };

    // Fetch and render products
    const initProducts = async () => {
        try {
            const response = await fetch('data/products.json');
            if (!response.ok) throw new Error('Network response was not ok');
            
            const products = await response.json();
            productGrid.innerHTML = ''; // Clear loading state

            if (products.length === 0) {
                productGrid.innerHTML = '<p>ไม่พบสินค้า</p>';
                return;
            }

            products.forEach(product => {
                const card = document.createElement('a');
                card.href = `product.html?id=${product.id}`;
                card.className = 'product-card';
                
                let badgeHTML = '';
                if (product.badge) {
                    badgeHTML = `<span class="product-badge">${product.badge}</span>`;
                }

                card.innerHTML = `
                    ${badgeHTML}
                    <img src="${product.image}" loading="lazy" alt="${product.name}" class="product-img" onerror="this.onerror=null;this.src='https://placehold.co/400x400/eeeeee/888888/webp?text=Photo';">
                    <h3 class="product-name">${product.name}</h3>
                    <div class="product-rating">
                        ${getRatingHTML(product.rating, product.reviews)}
                    </div>
                    <div class="product-price">${formatPrice(product.price)}</div>
                    <button class="add-to-cart" onclick="event.preventDefault();"><i class="fas fa-cart-plus"></i> เพิ่มลงตะกร้า</button>
                `;
                
                productGrid.appendChild(card);
            });

        } catch (error) {
            console.error('Error loading products:', error);
            productGrid.innerHTML = '<div style="color:red;"><i class="fas fa-exclamation-triangle"></i> ขออภัย ไม่สามารถโหลดข้อมูลสินค้าได้</div>';
        }
    };

    initProducts();
});
