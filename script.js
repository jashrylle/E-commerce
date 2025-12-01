// script.js

// Add staff and admin credentials at the top with other global variables
const staffCredentials = {
    email: 'staff@gmail.com',
    password: 'staff123'
};

const adminCredentials = {
    email: 'admin@gmail.com',
    password: 'admin123'
};

// Star rating display function
function generateStarRating(rating) {
    const fullStars = Math.floor(rating);
    const hasHalfStar = rating % 1 >= 0.5;
    const emptyStars = 5 - fullStars - (hasHalfStar ? 1 : 0);
    
    let starsHTML = '';
    
    // Full stars
    for (let i = 0; i < fullStars; i++) {
        starsHTML += '<i class="fas fa-star"></i>';
    }
    
    // Half star
    if (hasHalfStar) {
        starsHTML += '<i class="fas fa-star-half-alt"></i>';
    }
    
    // Empty stars
    for (let i = 0; i < emptyStars; i++) {
        starsHTML += '<i class="far fa-star"></i>';
    }
    
    return starsHTML;
}

// Helper function for category icons
function getCategoryIcon(category) {
    const icons = {
        'meat': 'fas fa-drumstick-bite',
        'seafood': 'fas fa-fish',
        'vegetarian': 'fas fa-leaf',
        'sides': 'fas fa-utensil-spoon',
        'drinks': 'fas fa-glass-cheers',
        'appetizers': 'fas fa-apple-alt',
        'desserts': 'fas fa-ice-cream',
        'all': 'fas fa-th-large'
    };
    return icons[category] || 'fas fa-utensils';
}

// Display menu items with ratings
function displayMenuItems(items = menuItems) {
    const menuGrid = document.getElementById('menu-grid');
    
    if (!menuGrid) return;
    
    if (items.length === 0) {
        menuGrid.innerHTML = `
            <div class="no-results" style="grid-column: 1 / -1; text-align: center; padding: 3rem;">
                <i class="fas fa-search" style="font-size: 3rem; color: #ddd; margin-bottom: 1rem;"></i>
                <h3 style="color: #666; margin-bottom: 0.5rem;">No items found</h3>
                <p style="color: #999;">Try adjusting your filters or search terms</p>
            </div>
        `;
        return;
    }
    
    menuGrid.innerHTML = items.map(item => `
        <div class="menu-item" data-category="${item.category}" data-rating="${item.rating}">
            <div class="menu-item-category ${item.category}">
                <i class="${getCategoryIcon(item.category)}"></i>
                <span>${item.category}</span>
            </div>
            <img src="${item.image}" alt="${item.name}" class="menu-item-img">
            <div class="menu-item-content">
                <h3 class="menu-item-title">${item.name}</h3>
                <p class="menu-item-description">${item.description}</p>
                
                <!-- Star Rating Display -->
                <div class="menu-item-rating">
                    <div class="rating-stars">
                        ${generateStarRating(item.rating)}
                    </div>
                    <span class="rating-value">${item.rating}</span>
                    <span class="review-count">(${item.reviewCount})</span>
                </div>
                
                <div class="menu-item-price">₱${item.price}</div>
                <div class="menu-item-actions">
                    <button class="add-to-cart" data-id="${item.id}">
                        <i class="fas fa-plus"></i>
                        Add to Cart
                    </button>
                    <button class="favorite-btn ${isFavorite(item.id) ? 'active' : ''}" data-id="${item.id}">
                        <i class="fas fa-heart"></i>
                    </button>
                </div>
            </div>
        </div>
    `).join('');
    
    // Add event listeners for new items
    addCartEventListeners();
    addFavoriteEventListeners();
}

// Filter menu items based on search, category, price, and rating
function filterMenuItems() {
    const searchTerm = document.getElementById('menu-search').value.toLowerCase();
    const activeCategory = document.querySelector('.filter-btn.active').dataset.category;
    const minPrice = parseFloat(document.getElementById('min-price').value) || 0;
    const maxPrice = parseFloat(document.getElementById('max-price').value) || Infinity;
    const ratingFilter = document.querySelector('input[name="rating"]:checked');
    const minRating = ratingFilter ? parseFloat(ratingFilter.value) : 0;
    
    const filteredItems = menuItems.filter(item => {
        const matchesSearch = item.name.toLowerCase().includes(searchTerm) || 
                            item.description.toLowerCase().includes(searchTerm);
        const matchesCategory = activeCategory === 'all' || item.category === activeCategory;
        const matchesPrice = item.price >= minPrice && item.price <= maxPrice;
        const matchesRating = item.rating >= minRating;
        
        return matchesSearch && matchesCategory && matchesPrice && matchesRating;
    });
    
    displayMenuItems(filteredItems);
}

// Clear advanced filters
function clearAdvancedFilters() {
    document.getElementById('min-price').value = '';
    document.getElementById('max-price').value = '';
    const ratingRadios = document.querySelectorAll('input[name="rating"]');
    ratingRadios.forEach(radio => radio.checked = false);
    filterMenuItems();
}

// Apply filters
function applyFilters() {
    const filterDropdown = document.getElementById('filter-dropdown');
    filterDropdown.classList.remove('active');
    filterMenuItems();
}

// Favorites functionality
function isFavorite(itemId) {
    return favorites.some(fav => fav.id === itemId);
}

function toggleFavorite(itemId) {
    const item = menuItems.find(menuItem => menuItem.id === itemId);
    if (!item) return;
    
    const favoriteIndex = favorites.findIndex(fav => fav.id === itemId);
    
    if (favoriteIndex > -1) {
        favorites.splice(favoriteIndex, 1);
        showNotification(`${item.name} removed from favorites`, 'info');
    } else {
        favorites.push(item);
        showNotification(`${item.name} added to favorites!`, 'success');
    }
    
    saveFavoritesToLocalStorage();
    displayMenuItems(); // Refresh display to update favorite buttons
    
    // If we're on the favorites page, update it
    if (document.getElementById('favorites').style.display === 'block') {
        displayFavorites();
    }
}

function addFavoriteEventListeners() {
    const favoriteButtons = document.querySelectorAll('.favorite-btn');
    favoriteButtons.forEach(button => {
        button.addEventListener('click', function() {
            const itemId = parseInt(this.dataset.id);
            toggleFavorite(itemId);
        });
    });
}

function saveFavoritesToLocalStorage() {
    localStorage.setItem('favorites', JSON.stringify(favorites));
}

// Display favorites
function displayFavorites() {
    const favoritesGrid = document.getElementById('favorites-grid');
    const emptyFavorites = document.getElementById('empty-favorites');
    
    if (!favoritesGrid || !emptyFavorites) return;
    
    if (favorites.length === 0) {
        favoritesGrid.style.display = 'none';
        emptyFavorites.style.display = 'block';
        return;
    }
    
    favoritesGrid.style.display = 'grid';
    emptyFavorites.style.display = 'none';
    
    favoritesGrid.innerHTML = favorites.map(item => `
        <div class="menu-item" data-category="${item.category}" data-rating="${item.rating}">
            <div class="menu-item-category ${item.category}">
                <i class="${getCategoryIcon(item.category)}"></i>
                <span>${item.category}</span>
            </div>
            <img src="${item.image}" alt="${item.name}" class="menu-item-img">
            <div class="menu-item-content">
                <h3 class="menu-item-title">${item.name}</h3>
                <p class="menu-item-description">${item.description}</p>
                
                <!-- Star Rating Display -->
                <div class="menu-item-rating">
                    <div class="rating-stars">
                        ${generateStarRating(item.rating)}
                    </div>
                    <span class="rating-value">${item.rating}</span>
                    <span class="review-count">(${item.reviewCount})</span>
                </div>
                
                <div class="menu-item-price">₱${item.price}</div>
                <div class="menu-item-actions">
                    <button class="add-to-cart" data-id="${item.id}">
                        <i class="fas fa-plus"></i>
                        Add to Cart
                    </button>
                    <button class="favorite-btn active" data-id="${item.id}">
                        <i class="fas fa-heart"></i>
                    </button>
                </div>
            </div>
        </div>
    `).join('');
    
    // Add event listeners for new items
    addCartEventListeners();
    addFavoriteEventListeners();
}

// Staff and Admin login functions
function staffLogin(email, password) {
    if (email === staffCredentials.email && password === staffCredentials.password) {
        showNotification('Staff login successful! Redirecting...', 'success');
        setTimeout(() => {
            window.location.href = 'staff.htm';
        }, 1500);
        return true;
    }
    return false;
}

function adminLogin(email, password) {
    if (email === adminCredentials.email && password === adminCredentials.password) {
        showNotification('Admin login successful! Redirecting...', 'success');
        setTimeout(() => {
            window.location.href = 'admin.htm';
        }, 1500);
        return true;
    }
    return false;
}

// DOM Content Loaded
document.addEventListener('DOMContentLoaded', function() {
    // Initialize menu display
    displayMenuItems();
    
    // Search functionality
    const searchInput = document.getElementById('menu-search');
    const clearSearch = document.getElementById('clear-search');
    
    searchInput.addEventListener('input', filterMenuItems);
    
    clearSearch.addEventListener('click', function() {
        searchInput.value = '';
        filterMenuItems();
        searchInput.focus();
    });
    
    // Category filter buttons
    const filterButtons = document.querySelectorAll('.filter-btn');
    filterButtons.forEach(button => {
        button.addEventListener('click', function() {
            filterButtons.forEach(btn => btn.classList.remove('active'));
            this.classList.add('active');
            filterMenuItems();
        });
    });
    
    // Advanced filter toggle
    const filterToggle = document.getElementById('filter-toggle');
    const filterDropdown = document.getElementById('filter-dropdown');
    
    filterToggle.addEventListener('click', function() {
        filterDropdown.classList.toggle('active');
        filterToggle.classList.toggle('active');
    });
    
    // Close filter dropdown when clicking outside
    document.addEventListener('click', function(event) {
        if (!filterToggle.contains(event.target) && !filterDropdown.contains(event.target)) {
            filterDropdown.classList.remove('active');
            filterToggle.classList.remove('active');
        }
    });
    
    // Price range filtering
    const minPriceInput = document.getElementById('min-price');
    const maxPriceInput = document.getElementById('max-price');
    
    minPriceInput.addEventListener('input', filterMenuItems);
    maxPriceInput.addEventListener('input', filterMenuItems);
    
    // Rating filter
    const ratingRadios = document.querySelectorAll('input[name="rating"]');
    ratingRadios.forEach(radio => {
        radio.addEventListener('change', filterMenuItems);
    });
    
    // Clear filters button
    const clearFiltersBtn = document.getElementById('clear-advanced-filters');
    clearFiltersBtn.addEventListener('click', clearAdvancedFilters);
    
    // Apply filters button
    const applyFiltersBtn = document.getElementById('apply-filters');
    applyFiltersBtn.addEventListener('click', applyFilters);
    
    // Load cart from localStorage
    const savedCart = localStorage.getItem('cart');
    if (savedCart) {
        cart = JSON.parse(savedCart);
        updateCartCount();
    }
    
    // Check if user is logged in
    const savedUser = localStorage.getItem('currentUser');
    if (savedUser) {
        currentUser = JSON.parse(savedUser);
        updateUIForLoggedInUser();
    }
    
    // Favorites icon click handler
    const favoritesIcon = document.getElementById('favorites-icon');
    favoritesIcon.addEventListener('click', function(e) {
        e.preventDefault();
        if (currentUser) {
            showSection('favorites');
            displayFavorites();
        } else {
            showNotification('Please sign in to view favorites', 'info');
            document.getElementById('auth-modal').style.display = 'block';
        }
    });
    
    // Favorites nav link click handler
    const favoritesNav = document.getElementById('favorites-nav');
    favoritesNav.addEventListener('click', function(e) {
        e.preventDefault();
        if (currentUser) {
            showSection('favorites');
            displayFavorites();
        } else {
            showNotification('Please sign in to view favorites', 'info');
            document.getElementById('auth-modal').style.display = 'block';
        }
    });
    
    // Browse menu from favorites button
    const browseMenuFromFavorites = document.getElementById('browse-menu-from-favorites');
    if (browseMenuFromFavorites) {
        browseMenuFromFavorites.addEventListener('click', function() {
            showSection('menu');
        });
    }
    
    // Initialize payment modal and order tracking
    initPaymentModal();
    initOrderTracking();
});

// Cart functionality
function addToCart(itemId) {
    const item = menuItems.find(menuItem => menuItem.id === itemId);
    if (!item) return;
    
    const existingItem = cart.find(cartItem => cartItem.id === itemId);
    
    if (existingItem) {
        existingItem.quantity += 1;
    } else {
        cart.push({
            ...item,
            quantity: 1
        });
    }
    
    updateCartCount();
    saveCartToLocalStorage();
    
    // Show success notification
    showNotification(`${item.name} added to cart!`, 'success');
}

function removeFromCart(itemId) {
    cart = cart.filter(item => item.id !== itemId);
    updateCartCount();
    updateCartDisplay();
    saveCartToLocalStorage();
}

function updateCartCount() {
    const cartCount = document.querySelector('.cart-count');
    const totalItems = cart.reduce((total, item) => total + item.quantity, 0);
    cartCount.textContent = totalItems;
}

function updateCartDisplay() {
    const cartItems = document.getElementById('cart-items');
    const cartTotal = document.getElementById('cart-total');
    
    if (cart.length === 0) {
        cartItems.innerHTML = `
            <div class="empty-cart">
                <i class="fas fa-shopping-cart"></i>
                <h3>Your cart is empty</h3>
                <p>Add some delicious items to get started!</p>
            </div>
        `;
        cartTotal.textContent = '0';
        return;
    }
    
    cartItems.innerHTML = cart.map(item => `
        <div class="cart-item">
            <div class="cart-item-info">
                <div class="cart-item-name">${item.name}</div>
                <div class="cart-item-price">₱${item.price}</div>
            </div>
            <div class="cart-item-quantity">
                <button class="quantity-btn decrease" data-id="${item.id}">-</button>
                <span>${item.quantity}</span>
                <button class="quantity-btn increase" data-id="${item.id}">+</button>
            </div>
            <button class="remove-item" data-id="${item.id}">
                <i class="fas fa-times"></i>
            </button>
        </div>
    `).join('');
    
    const total = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
    cartTotal.textContent = total;
    
    // Add event listeners to cart items
    addCartItemEventListeners();
}

function addCartEventListeners() {
    const addToCartButtons = document.querySelectorAll('.add-to-cart');
    addToCartButtons.forEach(button => {
        button.addEventListener('click', function() {
            const itemId = parseInt(this.dataset.id);
            addToCart(itemId);
        });
    });
}

function addCartItemEventListeners() {
    // Quantity decrease buttons
    const decreaseButtons = document.querySelectorAll('.quantity-btn.decrease');
    decreaseButtons.forEach(button => {
        button.addEventListener('click', function() {
            const itemId = parseInt(this.dataset.id);
            const item = cart.find(item => item.id === itemId);
            if (item && item.quantity > 1) {
                item.quantity -= 1;
            } else {
                removeFromCart(itemId);
            }
            updateCartDisplay();
            updateCartCount();
            saveCartToLocalStorage();
        });
    });
    
    // Quantity increase buttons
    const increaseButtons = document.querySelectorAll('.quantity-btn.increase');
    increaseButtons.forEach(button => {
        button.addEventListener('click', function() {
            const itemId = parseInt(this.dataset.id);
            const item = cart.find(item => item.id === itemId);
            if (item) {
                item.quantity += 1;
                updateCartDisplay();
                updateCartCount();
                saveCartToLocalStorage();
            }
        });
    });
    
    // Remove item buttons
    const removeButtons = document.querySelectorAll('.remove-item');
    removeButtons.forEach(button => {
        button.addEventListener('click', function() {
            const itemId = parseInt(this.dataset.id);
            removeFromCart(itemId);
        });
    });
}

function saveCartToLocalStorage() {
    localStorage.setItem('cart', JSON.stringify(cart));
}

// Notification system
function showNotification(message, type = 'info') {
    // Remove existing notification
    const existingNotification = document.querySelector('.notification');
    if (existingNotification) {
        existingNotification.remove();
    }
    
    const notification = document.createElement('div');
    notification.className = `notification notification-${type}`;
    notification.innerHTML = `
        <div class="notification-content">
            <i class="fas fa-${type === 'success' ? 'check-circle' : 'info-circle'}"></i>
            <span>${message}</span>
        </div>
    `;
    
    // Add styles for notification
    notification.style.cssText = `
        position: fixed;
        top: 100px;
        right: 20px;
        background: ${type === 'success' ? '#d4edda' : '#cce7ff'};
        color: ${type === 'success' ? '#155724' : '#004085'};
        padding: 1rem 1.5rem;
        border-radius: 8px;
        box-shadow: 0 4px 12px rgba(0,0,0,0.15);
        z-index: 10000;
        animation: slideInRight 0.3s ease;
        border-left: 4px solid ${type === 'success' ? '#28a745' : '#007bff'};
        max-width: 300px;
    `;
    
    document.body.appendChild(notification);
    
    // Auto remove after 3 seconds
    setTimeout(() => {
        if (notification.parentNode) {
            notification.style.animation = 'slideOutRight 0.3s ease';
            setTimeout(() => notification.remove(), 300);
        }
    }, 3000);
}

// Add CSS for notifications
const notificationStyles = document.createElement('style');
notificationStyles.textContent = `
    @keyframes slideInRight {
        from {
            transform: translateX(100%);
            opacity: 0;
        }
        to {
            transform: translateX(0);
            opacity: 1;
        }
    }
    
    @keyframes slideOutRight {
        from {
            transform: translateX(0);
            opacity: 1;
        }
        to {
            transform: translateX(100%);
            opacity: 0;
        }
    }
    
    .notification-content {
        display: flex;
        align-items: center;
        gap: 0.5rem;
    }
    
    .notification-content i {
        font-size: 1.2rem;
    }
`;
document.head.appendChild(notificationStyles);

// Cart sidebar functionality
const cartIcon = document.getElementById('cart-icon');
const cartSidebar = document.getElementById('cart-sidebar');
const closeCart = document.getElementById('close-cart');
const clearCart = document.getElementById('clear-cart');
const checkoutBtn = document.getElementById('checkout-btn');

cartIcon.addEventListener('click', function(e) {
    e.preventDefault();
    cartSidebar.classList.add('active');
    updateCartDisplay();
});

closeCart.addEventListener('click', function() {
    cartSidebar.classList.remove('active');
});

clearCart.addEventListener('click', function() {
    cart = [];
    updateCartCount();
    updateCartDisplay();
    saveCartToLocalStorage();
    showNotification('Cart cleared', 'info');
});

checkoutBtn.addEventListener('click', function() {
    if (cart.length === 0) {
        showNotification('Your cart is empty!', 'info');
        return;
    }
    
    if (!currentUser) {
        showNotification('Please sign in to checkout', 'info');
        document.getElementById('auth-modal').style.display = 'block';
        return;
    }
    
    cartSidebar.classList.remove('active');
    // Here you would typically show payment modal
    showNotification('Proceeding to checkout...', 'success');
});

// Close cart when clicking outside
document.addEventListener('click', function(event) {
    if (cartSidebar.classList.contains('active') && 
        !cartSidebar.contains(event.target) && 
        !cartIcon.contains(event.target)) {
        cartSidebar.classList.remove('active');
    }
});

// Navigation functionality
const hamburger = document.getElementById('hamburger');
const navMenu = document.getElementById('nav-menu');

hamburger.addEventListener('click', function() {
    hamburger.classList.toggle('active');
    navMenu.classList.toggle('active');
});

// Close mobile menu when clicking on a link
const navLinks = document.querySelectorAll('.nav-link');
navLinks.forEach(link => {
    link.addEventListener('click', function() {
        hamburger.classList.remove('active');
        navMenu.classList.remove('active');
    });
});

// Smooth scrolling for navigation links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        }
    });
});

// User authentication UI
function updateUIForLoggedInUser() {
    const authBtn = document.getElementById('auth-btn');
    const userProfile = document.getElementById('user-profile');
    const userName = document.getElementById('user-name');
    const userAvatar = document.getElementById('user-avatar');
    const favoritesNav = document.getElementById('favorites-nav');
    const orderHistoryNav = document.getElementById('order-history-nav');
    const favoritesIcon = document.getElementById('favorites-icon');
    const trackOrderNav = document.getElementById('track-order-nav');
    
    if (currentUser) {
        authBtn.style.display = 'none';
        userProfile.style.display = 'flex';
        userName.textContent = currentUser.name;
        userAvatar.textContent = currentUser.name.charAt(0).toUpperCase();
        favoritesNav.style.display = 'block';
        orderHistoryNav.style.display = 'block';
        favoritesIcon.style.display = 'block';
        trackOrderNav.style.display = 'block';
    } else {
        authBtn.style.display = 'block';
        userProfile.style.display = 'none';
        favoritesNav.style.display = 'none';
        orderHistoryNav.style.display = 'none';
        favoritesIcon.style.display = 'none';
        trackOrderNav.style.display = 'none';
    }
}

// Logout functionality
const logoutBtn = document.getElementById('user-logout');
logoutBtn.addEventListener('click', function() {
    currentUser = null;
    localStorage.removeItem('currentUser');
    updateUIForLoggedInUser();
    showNotification('Logged out successfully', 'info');
});

// Auth modal functionality
const authBtn = document.getElementById('auth-btn');
const authModal = document.getElementById('auth-modal');
const closeAuth = document.getElementById('close-auth');
const authTabs = document.querySelectorAll('.auth-tab');
const authForms = document.querySelectorAll('.auth-form');

authBtn.addEventListener('click', function() {
    authModal.style.display = 'block';
});

closeAuth.addEventListener('click', function() {
    authModal.style.display = 'none';
});

authTabs.forEach(tab => {
    tab.addEventListener('click', function() {
        const targetTab = this.dataset.tab;
        
        // Update active tab
        authTabs.forEach(t => t.classList.remove('active'));
        this.classList.add('active');
        
        // Show corresponding form
        authForms.forEach(form => {
            form.classList.remove('active');
            if (form.id === `${targetTab}-form`) {
                form.classList.add('active');
            }
        });
    });
});

// Close modal when clicking outside
window.addEventListener('click', function(event) {
    if (event.target === authModal) {
        authModal.style.display = 'none';
    }
});

// Form submissions
const signinForm = document.getElementById('signin-form');
const signupForm = document.getElementById('signup-form');

signinForm.addEventListener('submit', function(e) {
    e.preventDefault();
    const email = document.getElementById('signin-email').value;
    const password = document.getElementById('signin-password').value;
    
    // Check for staff login first
    if (staffLogin(email, password)) {
        signinForm.reset();
        authModal.style.display = 'none';
        return;
    }
    
    // Check for admin login
    if (adminLogin(email, password)) {
        signinForm.reset();
        authModal.style.display = 'none';
        return;
    }
    
    // Regular user authentication
    const user = users.find(u => u.email === email && u.password === password);
    if (user) {
        currentUser = user;
        localStorage.setItem('currentUser', JSON.stringify(currentUser));
        updateUIForLoggedInUser();
        authModal.style.display = 'none';
        showNotification('Welcome back!', 'success');
        signinForm.reset();
    } else {
        showNotification('Invalid email or password', 'info');
    }
});

signupForm.addEventListener('submit', function(e) {
    e.preventDefault();
    const name = document.getElementById('signup-name').value;
    const email = document.getElementById('signup-email').value;
    const phone = document.getElementById('signup-phone').value;
    const password = document.getElementById('signup-password').value;
    const confirmPassword = document.getElementById('signup-confirm').value;
    
    if (password !== confirmPassword) {
        showNotification('Passwords do not match', 'info');
        return;
    }
    
    // Check if user already exists
    if (users.find(u => u.email === email)) {
        showNotification('Email already registered', 'info');
        return;
    }
    
    const newUser = {
        id: Date.now(),
        name,
        email,
        phone,
        password
    };
    
    users.push(newUser);
    localStorage.setItem('users', JSON.stringify(users));
    
    currentUser = newUser;
    localStorage.setItem('currentUser', JSON.stringify(currentUser));
    updateUIForLoggedInUser();
    authModal.style.display = 'none';
    showNotification('Account created successfully!', 'success');
    signupForm.reset();
});

// Password visibility toggle
const togglePasswordButtons = document.querySelectorAll('.toggle-password');
togglePasswordButtons.forEach(button => {
    button.addEventListener('click', function() {
        const input = this.parentElement.querySelector('input');
        const icon = this.querySelector('i');
        
        if (input.type === 'password') {
            input.type = 'text';
            icon.classList.remove('fa-eye');
            icon.classList.add('fa-eye-slash');
        } else {
            input.type = 'password';
            icon.classList.remove('fa-eye-slash');
            icon.classList.add('fa-eye');
        }
    });
});

// Hero section buttons
const orderNowBtn = document.getElementById('order-now-btn');
const viewMenuBtn = document.getElementById('view-menu-btn');

orderNowBtn.addEventListener('click', function() {
    document.getElementById('menu').scrollIntoView({ behavior: 'smooth' });
});

viewMenuBtn.addEventListener('click', function() {
    document.getElementById('menu').scrollIntoView({ behavior: 'smooth' });
});

// Section visibility management
function showSection(sectionId) {
    // Hide all sections
    const sections = document.querySelectorAll('section');
    sections.forEach(section => {
        section.style.display = 'none';
    });
    
    // Show target section
    const targetSection = document.getElementById(sectionId);
    if (targetSection) {
        targetSection.style.display = 'block';
    }
    
    // Update active nav link
    const navLinks = document.querySelectorAll('.nav-link');
    navLinks.forEach(link => {
        link.classList.remove('active');
        if (link.getAttribute('href') === `#${sectionId}`) {
            link.classList.add('active');
        }
    });
}

// Navigation link click handlers
document.querySelectorAll('.nav-link').forEach(link => {
    link.addEventListener('click', function(e) {
        e.preventDefault();
        const targetSection = this.getAttribute('href').substring(1);
        showSection(targetSection);
    });
});

// Payment Modal Functionality
const paymentModal = document.getElementById('payment-modal');
const closePayment = document.getElementById('close-payment');
const backToCart = document.getElementById('back-to-cart');
const confirmPayment = document.getElementById('confirm-payment');
const paymentOrderSummary = document.getElementById('payment-order-summary');
const paymentTotal = document.getElementById('payment-total');

// Initialize payment modal
function initPaymentModal() {
    // Update checkout button to open payment modal
    checkoutBtn.addEventListener('click', function() {
        if (cart.length === 0) {
            showNotification('Your cart is empty!', 'info');
            return;
        }
        
        if (!currentUser) {
            showNotification('Please sign in to checkout', 'info');
            document.getElementById('auth-modal').style.display = 'block';
            return;
        }
        
        cartSidebar.classList.remove('active');
        showPaymentModal();
    });

    // Close payment modal
    closePayment.addEventListener('click', closePaymentModal);
    backToCart.addEventListener('click', closePaymentModal);

    // Confirm payment
    confirmPayment.addEventListener('click', processPayment);

    // Close modal when clicking outside
    window.addEventListener('click', function(event) {
        if (event.target === paymentModal) {
            closePaymentModal();
        }
    });

    // Payment method selection
    const paymentOptions = document.querySelectorAll('input[name="payment"]');
    paymentOptions.forEach(option => {
        option.addEventListener('change', function() {
            updatePaymentMethod(this.value);
        });
    });
}

// Show payment modal
function showPaymentModal() {
    updatePaymentSummary();
    paymentModal.style.display = 'block';
    
    // Pre-fill user data if available
    if (currentUser) {
        document.getElementById('customer-name').value = currentUser.name || '';
        document.getElementById('customer-phone').value = currentUser.phone || '';
    }
}

// Close payment modal
function closePaymentModal() {
    paymentModal.style.display = 'none';
}

// Update payment summary
function updatePaymentSummary() {
    if (!paymentOrderSummary) return;

    let summaryHTML = '';
    let total = 0;

    cart.forEach(item => {
        const itemTotal = item.price * item.quantity;
        total += itemTotal;
        
        summaryHTML += `
            <div class="summary-item">
                <span>${item.name} x${item.quantity}</span>
                <span>₱${itemTotal}</span>
            </div>
        `;
    });

    // Add delivery fee
    const deliveryFee = total > 500 ? 0 : 50;
    total += deliveryFee;

    summaryHTML += `
        <div class="summary-item">
            <span>Delivery Fee</span>
            <span>${deliveryFee === 0 ? 'FREE' : '₱50'}</span>
        </div>
    `;

    paymentOrderSummary.innerHTML = summaryHTML;
    paymentTotal.textContent = total.toFixed(2);
}

// Update payment method
function updatePaymentMethod(method) {
    const paymentOptions = document.querySelectorAll('.payment-option');
    paymentOptions.forEach(option => {
        option.classList.remove('selected');
    });

    const selectedOption = document.querySelector(`input[name="payment"][value="${method}"]`).parentNode;
    selectedOption.classList.add('selected');
}

// Process payment
function processPayment() {
    const selectedPayment = document.querySelector('input[name="payment"]:checked');
    
    if (!selectedPayment) {
        showNotification('Please select a payment method', 'info');
        return;
    }

    const customerName = document.getElementById('customer-name').value;
    const customerPhone = document.getElementById('customer-phone').value;
    const customerAddress = document.getElementById('customer-address').value;

    if (!customerName || !customerPhone || !customerAddress) {
        showNotification('Please fill in all customer information', 'info');
        return;
    }

    // Show processing animation
    showProcessingAnimation(selectedPayment.value, customerName, customerPhone, customerAddress);
}

// Show processing animation
function showProcessingAnimation(paymentMethod, name, phone, address) {
    const processingHTML = `
        <div class="processing-overlay" id="processing-overlay">
            <div class="processing-content">
                <div class="processing-spinner"></div>
                <h3>Processing Payment</h3>
                <p>Please wait while we process your ${paymentMethod.toUpperCase()} payment...</p>
                <div class="countdown" id="countdown">3</div>
            </div>
        </div>
    `;

    document.body.insertAdjacentHTML('beforeend', processingHTML);
    const processingOverlay = document.getElementById('processing-overlay');
    processingOverlay.style.display = 'flex';

    let countdown = 3;
    const countdownElement = document.getElementById('countdown');
    
    const countdownInterval = setInterval(() => {
        countdown--;
        countdownElement.textContent = countdown;
        
        if (countdown === 0) {
            clearInterval(countdownInterval);
            completePayment(paymentMethod, name, phone, address);
        }
    }, 1000);
}

// Complete payment and create order
function completePayment(paymentMethod, name, phone, address) {
    // Calculate totals
    let subtotal = 0;
    cart.forEach(item => {
        subtotal += item.price * item.quantity;
    });
    
    const deliveryFee = subtotal > 500 ? 0 : 50;
    const total = subtotal + deliveryFee;

    // Create order object
    const order = {
        id: generateOrderId(),
        date: new Date().toISOString(),
        customer: {
            name: name,
            phone: phone,
            address: address
        },
        items: [...cart],
        subtotal: subtotal,
        deliveryFee: deliveryFee,
        total: total,
        paymentMethod: paymentMethod,
        status: 'confirmed',
        estimatedDelivery: new Date(Date.now() + 45 * 60000).toISOString() // 45 minutes from now
    };

    // Save order to localStorage
    saveOrder(order);

    // Clear cart
    cart = [];
    updateCartCount();
    saveCartToLocalStorage();

    // Hide processing overlay
    const processingOverlay = document.getElementById('processing-overlay');
    processingOverlay.style.display = 'none';
    processingOverlay.remove();

    // Close payment modal
    closePaymentModal();

    // Show confirmation modal
    showOrderConfirmation(order);
}

// Generate unique order ID
function generateOrderId() {
    return 'JASH' + Date.now().toString().slice(-8) + Math.random().toString(36).substr(2, 3).toUpperCase();
}

// Save order to localStorage
function saveOrder(order) {
    let orders = JSON.parse(localStorage.getItem('orders')) || [];
    orders.push(order);
    localStorage.setItem('orders', JSON.stringify(orders));
}

// Show order confirmation
function showOrderConfirmation(order) {
    const confirmationModal = document.getElementById('confirmation-modal');
    const orderDetails = document.getElementById('order-details');
    const newOrderBtn = document.getElementById('new-order');

    // Format order details
    const formattedDate = new Date(order.date).toLocaleDateString('en-PH', {
        year: 'numeric',
        month: 'long',
        day: 'numeric',
        hour: '2-digit',
        minute: '2-digit'
    });

    const formattedDelivery = new Date(order.estimatedDelivery).toLocaleTimeString('en-PH', {
        hour: '2-digit',
        minute: '2-digit'
    });

    orderDetails.innerHTML = `
        <h3>Order Details</h3>
        <p><strong>Order ID:</strong> ${order.id}</p>
        <p><strong>Order Date:</strong> ${formattedDate}</p>
        <p><strong>Estimated Delivery:</strong> ${formattedDelivery}</p>
        <p><strong>Delivery Address:</strong> ${order.customer.address}</p>
        <p><strong>Payment Method:</strong> ${order.paymentMethod.toUpperCase()}</p>
        <p><strong>Total Amount:</strong> ₱${order.total.toFixed(2)}</p>
        <div style="margin-top: 1rem; padding-top: 1rem; border-top: 1px solid #eee;">
            <strong>Items Ordered:</strong>
            ${order.items.map(item => `
                <div style="display: flex; justify-content: space-between; margin-top: 0.5rem;">
                    <span>${item.name} x${item.quantity}</span>
                    <span>₱${(item.price * item.quantity).toFixed(2)}</span>
                </div>
            `).join('')}
        </div>
    `;

    // Show confirmation modal
    confirmationModal.style.display = 'block';

    // New order button
    newOrderBtn.addEventListener('click', function() {
        confirmationModal.style.display = 'none';
        showSection('menu');
    });

    // Close modal when clicking outside
    window.addEventListener('click', function(event) {
        if (event.target === confirmationModal) {
            confirmationModal.style.display = 'none';
            showSection('menu');
        }
    });
}

// Initialize when DOM is loaded
document.addEventListener('DOMContentLoaded', function() {
    initPaymentModal();
    
    // Add this to your existing DOMContentLoaded function
    const closeConfirmation = document.querySelector('.close-confirmation');
    if (closeConfirmation) {
        closeConfirmation.addEventListener('click', function() {
            document.getElementById('confirmation-modal').style.display = 'none';
        });
    }
});

// Order History and Tracking Functions
function displayOrderHistory() {
    const ordersContainer = document.getElementById('orders-container');
    const emptyOrders = document.getElementById('empty-orders');
    
    if (!ordersContainer || !emptyOrders) return;
    
    const orders = getOrders();
    
    if (orders.length === 0) {
        ordersContainer.style.display = 'none';
        emptyOrders.style.display = 'block';
        return;
    }
    
    ordersContainer.style.display = 'block';
    emptyOrders.style.display = 'none';
    
    // Sort orders by date (newest first)
    const sortedOrders = orders.sort((a, b) => new Date(b.date) - new Date(a.date));
    
    ordersContainer.innerHTML = sortedOrders.map(order => `
        <div class="order-card" data-order-id="${order.id}">
            <div class="order-header">
                <div class="order-info">
                    <div class="order-id">Order #${order.id}</div>
                    <div class="order-date">${formatOrderDate(order.date)}</div>
                </div>
                <div class="order-status status-${order.status}">
                    ${getStatusText(order.status)}
                </div>
            </div>
            
            <div class="order-items">
                ${order.items.map(item => `
                    <div class="order-item">
                        <span>${item.name} x${item.quantity}</span>
                        <span>₱${(item.price * item.quantity).toFixed(2)}</span>
                    </div>
                `).join('')}
            </div>
            
            <div class="order-footer">
                <div class="order-total">
                    Total: ₱${order.total.toFixed(2)}
                </div>
                <div class="order-actions">
                    <button class="track-order-btn" data-order-id="${order.id}">
                        <i class="fas fa-truck"></i>
                        Track Order
                    </button>
                    <button class="reorder-btn" data-order-id="${order.id}">
                        <i class="fas fa-redo"></i>
                        Reorder
                    </button>
                </div>
            </div>
            
            ${order.status !== 'delivered' ? `
                <div class="order-timeline">
                    <div class="timeline-progress">
                        <div class="progress-bar" style="width: ${getProgressPercentage(order.status)}%"></div>
                    </div>
                    <div class="timeline-steps">
                        <div class="timeline-step ${getStepStatus(order.status, 'confirmed')}">
                            <div class="step-icon">
                                <i class="fas fa-check-circle"></i>
                            </div>
                            <span>Confirmed</span>
                        </div>
                        <div class="timeline-step ${getStepStatus(order.status, 'preparing')}">
                            <div class="step-icon">
                                <i class="fas fa-utensils"></i>
                            </div>
                            <span>Preparing</span>
                        </div>
                        <div class="timeline-step ${getStepStatus(order.status, 'on_the_way')}">
                            <div class="step-icon">
                                <i class="fas fa-motorcycle"></i>
                            </div>
                            <span>On the Way</span>
                        </div>
                        <div class="timeline-step ${getStepStatus(order.status, 'delivered')}">
                            <div class="step-icon">
                                <i class="fas fa-home"></i>
                            </div>
                            <span>Delivered</span>
                        </div>
                    </div>
                </div>
            ` : ''}
        </div>
    `).join('');
    
    // Add event listeners
    addOrderHistoryEventListeners();
}

// Get orders from localStorage
function getOrders() {
    return JSON.parse(localStorage.getItem('orders')) || [];
}

// Format order date
function formatOrderDate(dateString) {
    const date = new Date(dateString);
    return date.toLocaleDateString('en-PH', {
        year: 'numeric',
        month: 'short',
        day: 'numeric',
        hour: '2-digit',
        minute: '2-digit'
    });
}

// Get status text
function getStatusText(status) {
    const statusMap = {
        'confirmed': 'Order Confirmed',
        'preparing': 'Preparing Food',
        'on_the_way': 'On the Way',
        'delivered': 'Delivered',
        'cancelled': 'Cancelled'
    };
    return statusMap[status] || status;
}

// Get progress percentage for timeline
function getProgressPercentage(status) {
    const progressMap = {
        'confirmed': 25,
        'preparing': 50,
        'on_the_way': 75,
        'delivered': 100,
        'cancelled': 0
    };
    return progressMap[status] || 0;
}

// Get step status for timeline
function getStepStatus(currentStatus, stepStatus) {
    const statusOrder = ['confirmed', 'preparing', 'on_the_way', 'delivered'];
    const currentIndex = statusOrder.indexOf(currentStatus);
    const stepIndex = statusOrder.indexOf(stepStatus);
    
    if (stepIndex < currentIndex) return 'completed';
    if (stepIndex === currentIndex) return 'active';
    return 'pending';
}

// Add event listeners for order history
function addOrderHistoryEventListeners() {
    // Track order buttons
    const trackButtons = document.querySelectorAll('.track-order-btn');
    trackButtons.forEach(button => {
        button.addEventListener('click', function() {
            const orderId = this.dataset.orderId;
            showTrackOrderModal(orderId);
        });
    });
    
    // Reorder buttons
    const reorderButtons = document.querySelectorAll('.reorder-btn');
    reorderButtons.forEach(button => {
        button.addEventListener('click', function() {
            const orderId = this.dataset.orderId;
            reorderItems(orderId);
        });
    });
}

// Show track order modal
function showTrackOrderModal(orderId) {
    const trackModal = document.getElementById('track-modal');
    const orderStatusDisplay = document.getElementById('order-status-display');
    const trackOrderIdInput = document.getElementById('track-order-id');
    
    if (!trackModal || !orderStatusDisplay) return;
    
    const order = getOrderById(orderId);
    
    if (order) {
        trackOrderIdInput.value = orderId;
        orderStatusDisplay.innerHTML = generateOrderStatusHTML(order);
    } else {
        orderStatusDisplay.innerHTML = '<p class="error-message">Order not found. Please check your Order ID.</p>';
    }
    
    trackModal.style.display = 'block';
}

// Get order by ID
function getOrderById(orderId) {
    const orders = getOrders();
    return orders.find(order => order.id === orderId);
}

// Generate order status HTML
function generateOrderStatusHTML(order) {
    const estimatedDelivery = new Date(order.estimatedDelivery);
    const now = new Date();
    const timeDiff = estimatedDelivery - now;
    const minutesLeft = Math.max(0, Math.floor(timeDiff / 60000));
    
    return `
        <div class="order-status-card">
            <div class="status-header">
                <h3>Order #${order.id}</h3>
                <div class="status-badge status-${order.status}">
                    ${getStatusText(order.status)}
                </div>
            </div>
            
            <div class="delivery-info">
                <div class="info-item">
                    <i class="fas fa-map-marker-alt"></i>
                    <div>
                        <strong>Delivery Address</strong>
                        <p>${order.customer.address}</p>
                    </div>
                </div>
                <div class="info-item">
                    <i class="fas fa-clock"></i>
                    <div>
                        <strong>Estimated Delivery</strong>
                        <p>${estimatedDelivery.toLocaleTimeString('en-PH', { 
                            hour: '2-digit', 
                            minute: '2-digit' 
                        })} (${minutesLeft} min)</p>
                    </div>
                </div>
            </div>
            
            <div class="tracking-timeline">
                <div class="timeline-progress">
                    <div class="progress-bar" style="width: ${getProgressPercentage(order.status)}%"></div>
                </div>
                <div class="timeline-steps">
                    <div class="timeline-step ${getStepStatus(order.status, 'confirmed')}">
                        <div class="step-icon">
                            <i class="fas fa-check-circle"></i>
                        </div>
                        <div class="step-info">
                            <strong>Order Confirmed</strong>
                            <span>${new Date(order.date).toLocaleTimeString('en-PH', { 
                                hour: '2-digit', 
                                minute: '2-digit' 
                            })}</span>
                        </div>
                    </div>
                    
                    <div class="timeline-step ${getStepStatus(order.status, 'preparing')}">
                        <div class="step-icon">
                            <i class="fas fa-utensils"></i>
                        </div>
                        <div class="step-info">
                            <strong>Preparing Food</strong>
                            <span>${order.status === 'preparing' || order.status === 'on_the_way' || order.status === 'delivered' ? 
                                'Kitchen started preparing' : 'Waiting...'}</span>
                        </div>
                    </div>
                    
                    <div class="timeline-step ${getStepStatus(order.status, 'on_the_way')}">
                        <div class="step-icon">
                            <i class="fas fa-motorcycle"></i>
                        </div>
                        <div class="step-info">
                            <strong>On the Way</strong>
                            <span>${order.status === 'on_the_way' || order.status === 'delivered' ? 
                                'Rider dispatched' : 'Waiting...'}</span>
                        </div>
                    </div>
                    
                    <div class="timeline-step ${getStepStatus(order.status, 'delivered')}">
                        <div class="step-icon">
                            <i class="fas fa-home"></i>
                        </div>
                        <div class="step-info">
                            <strong>Delivered</strong>
                            <span>${order.status === 'delivered' ? 
                                'Order completed' : 'Estimated ' + estimatedDelivery.toLocaleTimeString('en-PH', { 
                                    hour: '2-digit', 
                                    minute: '2-digit' 
                                })}</span>
                        </div>
                    </div>
                </div>
            </div>
            
            <div class="rider-info" style="display: ${order.status === 'on_the_way' || order.status === 'delivered' ? 'block' : 'none'}">
                <h4><i class="fas fa-motorcycle"></i> Rider Information</h4>
                <div class="rider-details">
                    <div class="rider-avatar">
                        <i class="fas fa-user"></i>
                    </div>
                    <div class="rider-text">
                        <strong>Rider</strong>
                        <span>Contact restaurant for rider details</span>
                    </div>
                    <button class="call-rider-btn">
                        <i class="fas fa-phone"></i>
                        Call Restaurant
                    </button>
                </div>
            </div>
        </div>
    `;
}

// Reorder items from previous order
function reorderItems(orderId) {
    const order = getOrderById(orderId);
    
    if (!order) {
        showNotification('Order not found', 'info');
        return;
    }
    
    // Clear current cart and add items from order
    cart = [];
    order.items.forEach(item => {
        cart.push({
            ...item,
            quantity: item.quantity
        });
    });
    
    updateCartCount();
    saveCartToLocalStorage();
    showNotification('Items added to cart!', 'success');
    
    // Show cart sidebar
    cartSidebar.classList.add('active');
    updateCartDisplay();
}

// Initialize order tracking
function initOrderTracking() {
    const trackOrderNav = document.getElementById('track-order-nav');
    const trackModal = document.getElementById('track-modal');
    const closeTrack = document.getElementById('close-track');
    const trackOrderBtn = document.getElementById('track-order-btn');
    const trackOrderIdInput = document.getElementById('track-order-id');
    
    if (trackOrderNav) {
        trackOrderNav.addEventListener('click', function(e) {
            e.preventDefault();
            trackModal.style.display = 'block';
            trackOrderIdInput.value = '';
            document.getElementById('order-status-display').innerHTML = 
                '<p>Enter your Order ID to track your order status</p>';
        });
    }
    
    if (closeTrack) {
        closeTrack.addEventListener('click', function() {
            trackModal.style.display = 'none';
        });
    }
    
    if (trackOrderBtn) {
        trackOrderBtn.addEventListener('click', function() {
            const orderId = trackOrderIdInput.value.trim().toUpperCase();
            if (!orderId) {
                showNotification('Please enter an Order ID', 'info');
                return;
            }
            
            const order = getOrderById(orderId);
            const orderStatusDisplay = document.getElementById('order-status-display');
            
            if (order) {
                orderStatusDisplay.innerHTML = generateOrderStatusHTML(order);
            } else {
                orderStatusDisplay.innerHTML = '<p class="error-message">Order not found. Please check your Order ID.</p>';
            }
        });
    }
    
    // Close modal when clicking outside
    window.addEventListener('click', function(event) {
        if (event.target === trackModal) {
            trackModal.style.display = 'none';
        }
    });
    
    // Order history section click handler
    const orderHistoryNav = document.getElementById('order-history-nav');
    if (orderHistoryNav) {
        orderHistoryNav.addEventListener('click', function(e) {
            e.preventDefault();
            if (currentUser) {
                showSection('order-history');
                displayOrderHistory();
            } else {
                showNotification('Please sign in to view order history', 'info');
                document.getElementById('auth-modal').style.display = 'block';
            }
        });
    }
}

// Update order status (for demo purposes - in real app, this would be admin function)
function updateOrderStatus(orderId, newStatus) {
    let orders = getOrders();
    const orderIndex = orders.findIndex(order => order.id === orderId);
    
    if (orderIndex !== -1) {
        orders[orderIndex].status = newStatus;
        
        // Update estimated delivery time if status changes to on_the_way
        if (newStatus === 'on_the_way') {
            orders[orderIndex].estimatedDelivery = new Date(Date.now() + 25 * 60000).toISOString(); // 25 minutes
        }
        
        localStorage.setItem('orders', JSON.stringify(orders));
        
        // Refresh order history if visible
        if (document.getElementById('order-history').style.display === 'block') {
            displayOrderHistory();
        }
        
        return true;
    }
    return false;
}

// Initialize when DOM is loaded
document.addEventListener('DOMContentLoaded', function() {
    initOrderTracking();
});

// Initialize with menu section visible by default
showSection('menu');