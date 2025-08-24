// Updated product data with images instead of icons
const products = [
    {
        id: 1,
        name: "Scrunches",
        price: 400,
        description: "Luxurious silk hair bonnet for overnight protection. Easy wash, comfortable fit.",
        image: "assets/1.jpeg", // Changed from "fas fa-crown" to image path
        colors: ["Black", "Pink", "Gold", "Purple"],
        sizes: ["Small", "Medium", "Large"]
    },
    {
        id: 2,
        name: "Satin Scrunchies Set",
        price: 400,
        description: "Set of 5 colorful satin scrunchies. Gentle on hair, stylish and durable.",
        image: "assets/2.jpeg", // Changed from "fas fa-circle" to image path
        colors: ["Mixed Colors", "Pastel", "Bright", "Earth Tones"],
        sizes: ["One Size"]
    },
    {
        id: 3,
        name: "Flower 3 in 1 Hair Wrap",
        price: 200,
        description: "Beautiful floral pattern hair wrap. Perfect for any occasion, comfortable all-day wear.",
        image: "assets/4.jpeg", // Changed from "fas fa-leaf" to image path
        colors: ["Rose Print", "Daisy Print", "Tropical", "Vintage"],
        sizes: ["Regular", "Large"]
    },
    {
        id: 4,
        name: "3 in 1 Hair Bonnet",
        price: 1800,
        description: "Soft hair bonnet with elastic band. Protects hair while you sleep.",
        image: "assets/7.jpeg", // Changed from "fas fa-gem" to image path
        colors: ["Navy", "Burgundy", "Emerald", "Chocolate"],
        sizes: ["Small", "Medium", "Large"]
    },
    {
        id: 5,
        name: "3 in 1 Hair Bonnet Set",
        price: 1800,
        description: "Soft hair bonnet with elastic band. Protects hair while you sleep.",
        image: "assets/11.jpeg", // Changed from "fas fa-band-aid" to image path
        colors: ["Black Set", "Colorful Set", "Neutral Set"],
        sizes: ["One Size"]
    },
    {
        id: 6,
        name: "3 in 1 Hair Bonnet Set",
        price: 1800,
        description: "Soft hair bonnet with elastic band. Protects hair while you sleep.",
        image: "assets/12.jpeg", // Changed from "fas fa-feather" to image path
        colors: ["Colourful Set", "Pastel Set", "Dark Tones"],
        sizes: ["Regular"]
    },
    {
        id: 7,
        name: "Cotton Bonnets",
        price: 1800,
        description: "Elegant pearl hair clips set. Add glamour to any hairstyle.",
        image: "assets/21.jpeg", // Changed from "fas fa-star" to image path
        colors: ["White Pearl", "Gold", "Silver", "Rose Gold", "Cutton Material"],
        sizes: ["Small", "Medium", "Large"]
    },
    {
        id: 8,
        name: "Cotton Bonnet",
        price: 1800,
        description: "Soft hair bonnet with elastic band. Protects hair while you sleep.",
        image: "assets/22.jpeg", // Changed from "fas fa-spa" to image path
        colors: ["White", "Pink", "Blue", "Gray", "Cutton Material"],
        sizes: ["Regular", "Large"]
    },
    {
        id: 9,
        name: "Decorative Hair Bonnets",
        price: 1800,
        description: "Soft hair bonnet with elastic band. Protects hair while you sleep.",
        image: "assets/25.jpeg", // Changed from "fas fa-thumbtack" to image path
        colors: ["Orange", "Black", "Silver", "Colored Gems"],
        sizes: ["One Size"]
    }
];

// Cart functionality
let cart = [];
let likes = new Set();

// WhatsApp number (replace with actual number)
const WHATSAPP_NUMBER = "2347061117304"; // Replace with actual WhatsApp number

// Initialize the website
document.addEventListener('DOMContentLoaded', function() {
    loadProducts();
    updateCartCount();
    
    // Add scroll effect to header
    window.addEventListener('scroll', function() {
        const header = document.querySelector('.header');
        if (window.scrollY > 100) {
            header.style.background = 'rgba(102, 126, 234, 0.95)';
            header.style.backdropFilter = 'blur(10px)';
        } else {
            header.style.background = 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)';
            header.style.backdropFilter = 'none';
        }
    });

    // Add intersection observer for animations
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -100px 0px'
    };

    const observer = new IntersectionObserver(function(entries) {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.animationPlayState = 'running';
            }
        });
    }, observerOptions);

    // Observe all product cards
    setTimeout(() => {
        document.querySelectorAll('.product-card').forEach(card => {
            observer.observe(card);
        });
    }, 100);

    // Add parallax effect to hero section
    window.addEventListener('scroll', function() {
        const scrolled = window.pageYOffset;
        const heroContent = document.querySelector('.hero-content');
        const heroImage = document.querySelector('.hero-image');
        
        if (heroContent && heroImage) {
            heroContent.style.transform = `translateY(${scrolled * 0.3}px)`;
            heroImage.style.transform = `translateY(${scrolled * 0.2}px)`;
        }
    });

    // Add smooth scrolling to navigation links
    document.querySelectorAll('.nav a').forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            const targetId = this.getAttribute('href').substring(1);
            const targetElement = document.getElementById(targetId);
            
            if (targetElement) {
                targetElement.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
            }
        });
    });
});

// Updated loadProducts function to use images instead of icons
function loadProducts() {
    const productsGrid = document.getElementById('productsGrid');
    productsGrid.innerHTML = '';

    products.forEach((product, index) => {
        const productCard = document.createElement('div');
        productCard.className = 'product-card';
        productCard.style.animationDelay = `${index * 0.1}s`;
        
        productCard.innerHTML = `
            <div class="product-image">
                <img src="${product.image}" 
                     alt="${product.name}" 
                     style="width: 100%; height: 100%; object-fit: cover; border-radius: 10px;"
                     onerror="this.style.display='none'; this.nextElementSibling.style.display='flex';"
                     onload="this.nextElementSibling.style.display='none';">
                <div style="width: 100%; height: 100%; background: linear-gradient(45deg, #667eea, #764ba2); border-radius: 10px; display: none; align-items: center; justify-content: center; color: white; font-size: 2rem;">
                    📸
                </div>
            </div>
            <div class="product-info">
                <h3>${product.name}</h3>
                <p>${product.description}</p>
                <div class="product-details">
                    <small><strong>Colors:</strong> ${product.colors.join(', ')}</small><br>
                    <small><strong>Sizes:</strong> ${product.sizes.join(', ')}</small>
                </div>
            </div>
            <div class="product-price">₦${product.price.toLocaleString()}</div>
            <div class="product-actions">
                <button class="add-to-cart" onclick="addToCart(${product.id})">
                    <i class="fas fa-shopping-cart"></i>
                    Add to Cart
                </button>
                <button class="like-btn ${likes.has(product.id) ? 'liked' : ''}" onclick="toggleLike(${product.id})">
                    <i class="fas fa-heart"></i>
                </button>
            </div>
        `;

        productsGrid.appendChild(productCard);
    });
}

// Add product to cart
function addToCart(productId) {
    const product = products.find(p => p.id === productId);
    const existingItem = cart.find(item => item.id === productId);

    if (existingItem) {
        existingItem.quantity += 1;
    } else {
        cart.push({
            ...product,
            quantity: 1
        });
    }

    updateCartUI();
    showCartAnimation();
    
    // Show success animation
    const button = event.target.closest('.add-to-cart');
    const originalText = button.innerHTML;
    button.innerHTML = '<i class="fas fa-check"></i> Added!';
    button.style.background = '#27ae60';
    
    setTimeout(() => {
        button.innerHTML = originalText;
        button.style.background = '';
    }, 1500);
}

// Toggle like status
function toggleLike(productId) {
    if (likes.has(productId)) {
        likes.delete(productId);
    } else {
        likes.add(productId);
    }
    
    const likeBtn = event.target.closest('.like-btn');
    likeBtn.classList.toggle('liked');
    
    // Add heart animation
    if (likes.has(productId)) {
        createHeartAnimation(likeBtn);
    }
}

// Create floating heart animation
function createHeartAnimation(button) {
    const heart = document.createElement('div');
    heart.innerHTML = '<i class="fas fa-heart"></i>';
    heart.style.position = 'absolute';
    heart.style.color = '#ff4757';
    heart.style.fontSize = '1.5rem';
    heart.style.pointerEvents = 'none';
    heart.style.animation = 'floatUp 1s ease-out forwards';
    
    const rect = button.getBoundingClientRect();
    heart.style.left = rect.left + rect.width/2 + 'px';
    heart.style.top = rect.top + 'px';
    heart.style.zIndex = '9999';
    
    document.body.appendChild(heart);
    
    setTimeout(() => {
        heart.remove();
    }, 1000);
}

// Update cart UI
function updateCartUI() {
    updateCartCount();
    updateCartItems();
    updateCartTotal();
}

// Update cart count
function updateCartCount() {
    const cartCount = document.getElementById('cartCount');
    const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);
    cartCount.textContent = totalItems;
    
    // Add bounce animation when count changes
    if (totalItems > 0) {
        cartCount.style.animation = 'none';
        setTimeout(() => {
            cartCount.style.animation = 'bounce 0.6s ease-in-out';
        }, 10);
    }
}

// Updated updateCartItems function to use images in cart
function updateCartItems() {
    const cartItems = document.getElementById('cartItems');
    
    if (cart.length === 0) {
        cartItems.innerHTML = `
            <div style="text-align: center; padding: 2rem; color: #666;">
                <i class="fas fa-shopping-cart" style="font-size: 3rem; margin-bottom: 1rem; opacity: 0.3;"></i>
                <p>Your cart is empty</p>
                <p style="font-size: 0.9rem;">Add some beautiful accessories!</p>
            </div>
        `;
        return;
    }

    cartItems.innerHTML = cart.map(item => `
        <div class="cart-item">
            <div class="cart-item-image">
                <img src="${item.image}" 
                     alt="${item.name}" 
                     style="width: 100%; height: 100%; object-fit: cover; border-radius: 8px;"
                     onerror="this.style.display='none'; this.nextElementSibling.style.display='flex';">
                <div style="width: 100%; height: 100%; background: linear-gradient(45deg, #667eea, #764ba2); border-radius: 8px; display: none; align-items: center; justify-content: center; color: white;">
                    📸
                </div>
            </div>
            <div class="cart-item-info">
                <h4>${item.name}</h4>
                <div class="cart-item-price">₦${item.price.toLocaleString()}</div>
            </div>
            <div class="quantity-controls">
                <button class="quantity-btn" onclick="updateQuantity(${item.id}, -1)">
                    <i class="fas fa-minus"></i>
                </button>
                <span style="margin: 0 0.5rem; font-weight: bold;">${item.quantity}</span>
                <button class="quantity-btn" onclick="updateQuantity(${item.id}, 1)">
                    <i class="fas fa-plus"></i>
                </button>
            </div>
            <button onclick="removeFromCart(${item.id})" style="background: #ff4757; color: white; border: none; width: 30px; height: 30px; border-radius: 50%; cursor: pointer; margin-left: 0.5rem;">
                <i class="fas fa-trash"></i>
            </button>
        </div>
    `).join('');
}

// Update cart total
function updateCartTotal() {
    const cartTotal = document.getElementById('cartTotal');
    const total = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
    cartTotal.textContent = total.toLocaleString();
}

// Update item quantity
function updateQuantity(productId, change) {
    const item = cart.find(item => item.id === productId);
    if (item) {
        item.quantity += change;
        if (item.quantity <= 0) {
            removeFromCart(productId);
        } else {
            updateCartUI();
        }
    }
}

// Remove item from cart
function removeFromCart(productId) {
    cart = cart.filter(item => item.id !== productId);
    updateCartUI();
    
    // Show removal animation
    const cartItem = event.target.closest('.cart-item');
    if (cartItem) {
        cartItem.style.animation = 'slideOutRight 0.3s ease-out';
        setTimeout(() => {
            updateCartItems();
        }, 300);
    }
}

// Toggle cart sidebar
function toggleCart() {
    const cartSidebar = document.getElementById('cartSidebar');
    const cartOverlay = document.getElementById('cartOverlay');
    
    cartSidebar.classList.toggle('open');
    cartOverlay.classList.toggle('open');
    
    // Prevent body scroll when cart is open
    if (cartSidebar.classList.contains('open')) {
        document.body.style.overflow = 'hidden';
    } else {
        document.body.style.overflow = '';
    }
}

// Show cart animation
function showCartAnimation() {
    const cartIcon = document.querySelector('.cart-icon');
    cartIcon.style.animation = 'none';
    setTimeout(() => {
        cartIcon.style.animation = 'bounce 0.6s ease-in-out';
    }, 10);
}

// Checkout function
function checkout() {
    if (cart.length === 0) {
        showNotification('Your cart is empty! Add some items first.', 'error');
        return;
    }

    // Create WhatsApp message
    let message = "Hello! I'd like to order the following items:\n\n";
    
    cart.forEach((item, index) => {
        message += `${index + 1}. ${item.name}\n`;
        message += `   Quantity: ${item.quantity}\n`;
        message += `   Price: ₦${item.price.toLocaleString()} each\n`;
        message += `   Subtotal: ₦${(item.price * item.quantity).toLocaleString()}\n\n`;
    });

    const total = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
    message += `*Total: ₦${total.toLocaleString()}*\n\n`;
    message += "Please confirm availability and delivery details. Thank you!";

    // Encode message for WhatsApp URL
    const encodedMessage = encodeURIComponent(message);
    const whatsappURL = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodedMessage}`;

    // Show loading state
    const checkoutBtn = document.querySelector('.checkout-btn');
    const originalText = checkoutBtn.innerHTML;
    checkoutBtn.innerHTML = '<div class="loading"></div> Processing...';
    checkoutBtn.disabled = true;

    // Simulate processing delay
    setTimeout(() => {
        // Open WhatsApp
        window.open(whatsappURL, '_blank');
        
        // Reset button
        checkoutBtn.innerHTML = originalText;
        checkoutBtn.disabled = false;
        
        // Show success message
        showNotification('Order sent to WhatsApp! 🎉', 'success');
        
        // Optionally clear cart after successful order
        // cart = [];
        // updateCartUI();
    }, 1500);
}

// Show notification
function showNotification(message, type = 'info') {
    const notification = document.createElement('div');
    notification.className = `notification ${type}`;
    notification.style.cssText = `
        position: fixed;
        top: 100px;
        right: 20px;
        padding: 1rem 1.5rem;
        border-radius: 8px;
        box-shadow: 0 4px 12px rgba(0,0,0,0.2);
        z-index: 10000;
        animation: slideInRight 0.3s ease-out;
        max-width: 300px;
        font-weight: 500;
    `;
    
    // Set background color based on type
    if (type === 'success') {
        notification.style.background = '#27ae60';
        notification.style.color = 'white';
    } else if (type === 'error') {
        notification.style.background = '#e74c3c';
        notification.style.color = 'white';
    } else {
        notification.style.background = '#3498db';
        notification.style.color = 'white';
    }
    
    notification.innerHTML = message;
    
    document.body.appendChild(notification);
    
    setTimeout(() => {
        notification.style.animation = 'slideOutRight 0.3s ease-out';
        setTimeout(() => {
            notification.remove();
        }, 300);
    }, 3000);
}

// Smooth scroll to products
function scrollToProducts() {
    document.getElementById('products').scrollIntoView({
        behavior: 'smooth'
    });
}

// Updated displayFilteredProducts function to use images
function displayFilteredProducts(filteredProducts) {
    const productsGrid = document.getElementById('productsGrid');
    productsGrid.innerHTML = '';

    if (filteredProducts.length === 0) {
        productsGrid.innerHTML = `
            <div style="grid-column: 1 / -1; text-align: center; padding: 3rem; color: #666;">
                <i class="fas fa-search" style="font-size: 3rem; margin-bottom: 1rem; opacity: 0.3;"></i>
                <p>No products found matching your search.</p>
                <p style="font-size: 0.9rem;">Try different keywords or browse all products.</p>
                <button onclick="loadProducts()" style="margin-top: 1rem; padding: 0.5rem 1rem; background: #667eea; color: white; border: none; border-radius: 5px; cursor: pointer;">
                    Show All Products
                </button>
            </div>
        `;
        return;
    }

    filteredProducts.forEach((product, index) => {
        const productCard = document.createElement('div');
        productCard.className = 'product-card';
        productCard.style.animationDelay = `${index * 0.1}s`;
        
        productCard.innerHTML = `
            <div class="product-image">
                <img src="${product.image}" 
                     alt="${product.name}" 
                     style="width: 100%; height: 100%; object-fit: cover; border-radius: 10px;"
                     onerror="this.style.display='none'; this.nextElementSibling.style.display='flex';"
                     onload="this.nextElementSibling.style.display='none';">
                <div style="width: 100%; height: 100%; background: linear-gradient(45deg, #667eea, #764ba2); border-radius: 10px; display: none; align-items: center; justify-content: center; color: white; font-size: 2rem;">
                    📸
                </div>
            </div>
            <div class="product-info">
                <h3>${product.name}</h3>
                <p>${product.description}</p>
                <div class="product-details">
                    <small><strong>Colors:</strong> ${product.colors.join(', ')}</small><br>
                    <small><strong>Sizes:</strong> ${product.sizes.join(', ')}</small>
                </div>
            </div>
            <div class="product-price">₦${product.price.toLocaleString()}</div>
            <div class="product-actions">
                <button class="add-to-cart" onclick="addToCart(${product.id})">
                    <i class="fas fa-shopping-cart"></i>
                    Add to Cart
                </button>
                <button class="like-btn ${likes.has(product.id) ? 'liked' : ''}" onclick="toggleLike(${product.id})">
                    <i class="fas fa-heart"></i>
                </button>
            </div>
        `;

        productsGrid.appendChild(productCard);
    });
}

// Updated showProductQuickView function to use images
function showProductQuickView(productId) {
    const product = products.find(p => p.id === productId);
    if (!product) return;

    const modal = document.createElement('div');
    modal.style.cssText = `
        position: fixed;
        top: 0;
        left: 0;
        width: 100%;
        height: 100%;
        background: rgba(0, 0, 0, 0.8);
        z-index: 10000;
        display: flex;
        align-items: center;
        justify-content: center;
        animation: fadeIn 0.3s ease-out;
    `;

    modal.innerHTML = `
        <div style="
            background: white;
            border-radius: 15px;
            padding: 2rem;
            max-width: 500px;
            width: 90%;
            max-height: 80vh;
            overflow-y: auto;
            position: relative;
            animation: slideInUp 0.3s ease-out;
        ">
            <button onclick="closeQuickView()" style="
                position: absolute;
                top: 1rem;
                right: 1rem;
                background: none;
                border: none;
                font-size: 1.5rem;
                cursor: pointer;
                color: #666;
            ">
                <i class="fas fa-times"></i>
            </button>
            
            <div style="
                width: 100%;
                height: 200px;
                border-radius: 10px;
                margin-bottom: 1.5rem;
                overflow: hidden;
            ">
                <img src="${product.image}" 
                     alt="${product.name}" 
                     style="width: 100%; height: 100%; object-fit: cover;"
                     onerror="this.style.display='none'; this.nextElementSibling.style.display='flex';">
                <div style="width: 100%; height: 100%; background: linear-gradient(45deg, #667eea, #764ba2); display: none; align-items: center; justify-content: center; color: white; font-size: 4rem;">
                    📸
                </div>
            </div>
            
            <h2 style="margin-bottom: 1rem; color: #333;">${product.name}</h2>
            <p style="color: #666; margin-bottom: 1rem; line-height: 1.6;">${product.description}</p>
            
            <div style="margin-bottom: 1rem;">
                <h4 style="color: #333; margin-bottom: 0.5rem;">Available Colors:</h4>
                <div style="display: flex; flex-wrap: wrap; gap: 0.5rem;">
                    ${product.colors.map(color => `
                        <span style="
                            background: #f0f0f0;
                            padding: 0.25rem 0.5rem;
                            border-radius: 15px;
                            font-size: 0.85rem;
                            color: #666;
                        ">${color}</span>
                    `).join('')}
                </div>
            </div>
            
            <div style="margin-bottom: 1.5rem;">
                <h4 style="color: #333; margin-bottom: 0.5rem;">Available Sizes:</h4>
                <div style="display: flex; flex-wrap: wrap; gap: 0.5rem;">
                    ${product.sizes.map(size => `
                        <span style="
                            background: #f0f0f0;
                            padding: 0.25rem 0.5rem;
                            border-radius: 15px;
                            font-size: 0.85rem;
                            color: #666;
                        ">${size}</span>
                    `).join('')}
                </div>
            </div>
            
            <div style="
                font-size: 1.8rem;
                font-weight: bold;
                color: #667eea;
                margin-bottom: 1.5rem;
            ">₦${product.price.toLocaleString()}</div>
            
            <div style="display: flex; gap: 1rem;">
                <button onclick="addToCart(${product.id}); closeQuickView();" style="
                    background: linear-gradient(45deg, #667eea, #764ba2);
                    color: white;
                    border: none;
                    padding: 1rem 2rem;
                    border-radius: 25px;
                    cursor: pointer;
                    flex: 1;
                    font-size: 1rem;
                    display: flex;
                    align-items: center;
                    justify-content: center;
                    gap: 0.5rem;
                ">
                    <i class="fas fa-shopping-cart"></i>
                    Add to Cart
                </button>
                <button onclick="toggleLike(${product.id})" style="
                    background: #ff4757;
                    color: white;
                    border: none;
                    padding: 1rem;
                    border-radius: 50%;
                    cursor: pointer;
                    width: 60px;
                    height: 60px;
                    display: flex;
                    align-items: center;
                    justify-content: center;
                ">
                    <i class="fas fa-heart"></i>
                </button>
            </div>
        </div>
    `;

    document.body.appendChild(modal);
    document.body.style.overflow = 'hidden';
}

function closeQuickView() {
    const modal = document.querySelector('[style*="position: fixed"][style*="z-index: 10000"]');
    if (modal) {
        modal.remove();
        document.body.style.overflow = '';
    }
}

// Add search functionality
function addSearchFunctionality() {
    const searchInput = document.createElement('input');
    searchInput.type = 'text';
    searchInput.placeholder = 'Search accessories...';
    searchInput.style.cssText = `
        padding: 0.8rem 1rem;
        border: 2px solid #667eea;
        border-radius: 25px;
        width: 300px;
        font-size: 1rem;
        margin-bottom: 2rem;
        outline: none;
        transition: all 0.3s ease;
        display: block;
        margin-left: auto;
        margin-right: auto;
    `;
    
    searchInput.addEventListener('input', function(e) {
        const searchTerm = e.target.value.toLowerCase();
        const filteredProducts = products.filter(product => 
            product.name.toLowerCase().includes(searchTerm) ||
            product.description.toLowerCase().includes(searchTerm) ||
            product.colors.some(color => color.toLowerCase().includes(searchTerm))
        );
        displayFilteredProducts(filteredProducts);
    });
    
    const productsSection = document.querySelector('.products-section .container');
    const sectionTitle = document.querySelector('.section-title');
    productsSection.insertBefore(searchInput, sectionTitle.nextSibling);
}

// Add keyboard navigation
document.addEventListener('keydown', function(e) {
    // Close cart with Escape key
    if (e.key === 'Escape') {
        const cartSidebar = document.getElementById('cartSidebar');
        if (cartSidebar && cartSidebar.classList.contains('open')) {
            toggleCart();
        }
        closeQuickView();
    }
    
    // Open cart with 'C' key
    if (e.key === 'c' || e.key === 'C') {
        if (!e.target.matches('input, textarea')) {
            toggleCart();
        }
    }
});

// Initialize additional features
document.addEventListener('DOMContentLoaded', function() {
    // Add click outside to close cart
    document.addEventListener('click', function(e) {
        const cartSidebar = document.getElementById('cartSidebar');
        const cartIcon = document.querySelector('.cart-icon');
        
        if (cartSidebar && cartSidebar.classList.contains('open')) {
            if (!cartSidebar.contains(e.target) && !cartIcon.contains(e.target)) {
                toggleCart();
            }
        }
    });
    
    // Uncomment to enable search functionality
    // addSearchFunctionality();
});