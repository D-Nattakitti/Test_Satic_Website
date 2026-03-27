// assets/js/product.js

document.addEventListener('DOMContentLoaded', () => {
    const productDetailContainer = document.getElementById('productDetailContainer');
    const productBreadcrumb = document.getElementById('productBreadcrumb');

    // Helper to format currency
    const formatPrice = (price) => {
        return new Intl.NumberFormat('th-TH', { style: 'currency', currency: 'THB' }).format(price);
    };

    // Helper to create HTML string for product rating
    const getRatingHTML = (rating, reviews) => {
        let stars = '';
        for (let i = 1; i <= 5; i++) {
            if (i <= Math.floor(rating)) {
                stars += '<i class="fas fa-star"></i>';
            } else if (i === Math.ceil(rating) && rating % 1 !== 0) {
                stars += '<i class="fas fa-star-half-alt"></i>';
            } else {
                stars += '<i class="far fa-star"></i>';
            }
        }
        return `${stars} <span>(${reviews} รีวิว)</span>`;
    };

    // Fetch and render single product based on URL ID
    const initProductDetail = async () => {
        try {
            // Get ID from URL
            const urlParams = new URLSearchParams(window.location.search);
            const productId = parseInt(urlParams.get('id'));

            if (!productId) {
                showError('ระบุรหัสสินค้าไม่ถูกต้อง');
                return;
            }

            // Fetch Data
            const response = await fetch('data/products.json');
            if (!response.ok) throw new Error('Network response was not ok');
            
            const products = await response.json();
            
            // Find Product
            const product = products.find(p => p.id === productId);

            if (!product) {
                showError('ไม่พบสินค้าที่คุณต้องการ');
                return;
            }

            // Render Product
            renderProduct(product);

        } catch (error) {
            console.error('Error loading product details:', error);
            showError('เกิดข้อผิดพลาดในการโหลดข้อมูลสินค้า');
        }
    };

    const renderProduct = (product) => {
        // Update Breadcrumb
        productBreadcrumb.innerHTML = `<a href="index.html">หน้าแรก</a> > <a href="#">${product.categoryId.toUpperCase()}</a> > <span style="color: var(--text-dark);">${product.name}</span>`;

        // Update Document Title
        document.title = `${product.name} - Your Mockup Advice`;

        // Construct HTML
        productDetailContainer.innerHTML = `
            <div class="detail-img-container">
                <img src="${product.image}" alt="${product.name}" onerror="this.onerror=null;this.src='https://placehold.co/500x500/eeeeee/888888/webp?text=Photo';">
            </div>
            <div class="detail-info">
                <h1>${product.name}</h1>
                <div class="detail-rating">
                    ${getRatingHTML(product.rating, product.reviews)}
                </div>
                <div class="detail-price">${formatPrice(product.price)}</div>
                
                <div style="margin-bottom: 20px;">
                    <strong>รายละเอียดสินค้า:</strong>
                </div>
                <p class="detail-desc">
                    ${product.description}
                </p>

                <div class="detail-actions">
                    <button class="btn-buy" onclick="alert('ฟีเจอร์นี้ยังไม่เปิดให้บริการ')">
                        <i class="fas fa-shopping-cart"></i> เพิ่มลงตะกร้า
                    </button>
                    <button class="btn-buy" style="background-color: var(--primary-color);" onclick="alert('ฟีเจอร์นี้ยังไม่เปิดให้บริการ')">
                        <i class="fas fa-bolt"></i> ซื้อเลย
                    </button>
                </div>
            </div>
        `;
    };

    const showError = (message) => {
        productDetailContainer.innerHTML = `<div style="color:red; text-align:center; padding: 40px; font-size: 1.2rem;"><i class="fas fa-exclamation-triangle fa-2x"></i><br><br>${message}<br><br><a href="index.html" class="hero-btn">กลับหน้าแรก</a></div>`;
        productBreadcrumb.innerHTML = `<a href="index.html">หน้าแรก</a> > <span style="color: red;">ข้อผิดพลาด</span>`;
    };

    initProductDetail();
});
