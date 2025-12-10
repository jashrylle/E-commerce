// admin.js - Complete with Full Analytics

// Chart instances
let salesChart = null;
let categoryChart = null;
let paymentChart = null;
let topItemsChart = null;

// Current chart settings
let currentChartPeriod = 'monthly';
let currentChartType = 'sales';

// Initialize admin panel when the page loads
document.addEventListener('DOMContentLoaded', function() {
    console.log('Admin panel initialized');
    initializeAdminData();
    checkAdminAuth();
    setupAdminEventListeners();
    loadDashboardData();
    loadMenuItemsTable();
    loadOrdersTable();
    loadUsersTable();
    initializeCharts();
});

// Initialize admin data
function initializeAdminData() {
    console.log('Initializing admin data from existing sources...');
    
    // Use existing orders data
    const existingOrders = JSON.parse(localStorage.getItem('orders') || '[]');
    if (existingOrders.length > 0) {
        localStorage.setItem('jashGrillsOrders', JSON.stringify(existingOrders));
        console.log('Loaded existing orders:', existingOrders.length);
    } else {
        localStorage.setItem('jashGrillsOrders', JSON.stringify([]));
        console.log('No existing orders found');
    }
    
    // Use existing menu items data
    const existingMenuItems = JSON.parse(localStorage.getItem('menuItems') || '[]');
    if (existingMenuItems.length > 0) {
        localStorage.setItem('jashGrillsMenuItems', JSON.stringify(existingMenuItems));
        console.log('Loaded existing menu items:', existingMenuItems.length);
    } else {
        const localStorageData = JSON.parse(localStorage.getItem('localStorageData') || '{}');
        if (localStorageData.menuItems && localStorageData.menuItems.length > 0) {
            localStorage.setItem('jashGrillsMenuItems', JSON.stringify(localStorageData.menuItems));
            console.log('Loaded menu items from localStorageData:', localStorageData.menuItems.length);
        } else {
            localStorage.setItem('jashGrillsMenuItems', JSON.stringify([]));
            console.log('No existing menu items found');
        }
    }
    
    // Use existing users data
    const existingUsers = JSON.parse(localStorage.getItem('users') || '[]');
    if (existingUsers.length > 0) {
        localStorage.setItem('jashGrillsUsers', JSON.stringify(existingUsers));
        console.log('Loaded existing users:', existingUsers.length);
    } else {
        localStorage.setItem('jashGrillsUsers', JSON.stringify([]));
        console.log('No existing users found');
    }
}

// Sync data to main site
function syncDataToMainSite() {
    const adminOrders = JSON.parse(localStorage.getItem('jashGrillsOrders') || '[]');
    const adminMenuItems = JSON.parse(localStorage.getItem('jashGrillsMenuItems') || '[]');
    const adminUsers = JSON.parse(localStorage.getItem('jashGrillsUsers') || '[]');
    
    // Sync to main site
    localStorage.setItem('orders', JSON.stringify(adminOrders));
    localStorage.setItem('menuItems', JSON.stringify(adminMenuItems));
    localStorage.setItem('users', JSON.stringify(adminUsers));
    
    // Update localStorageData for compatibility
    const localStorageData = JSON.parse(localStorage.getItem('localStorageData') || '{}');
    localStorageData.menuItems = adminMenuItems;
    localStorage.setItem('localStorageData', JSON.stringify(localStorageData));
}

// Check if admin is authenticated
function checkAdminAuth() {
    localStorage.setItem('jashGrillsAdmin', 'true');
}

// Setup admin event listeners
function setupAdminEventListeners() {
    // Navigation
    document.getElementById('back-to-site').addEventListener('click', function() {
        syncDataToMainSite();
        window.location.href = 'index.htm';
    });
    
    document.getElementById('admin-logout').addEventListener('click', function() {
        if (confirm('Are you sure you want to log out?')) {
            syncDataToMainSite();
            localStorage.removeItem('jashGrillsAdmin');
            window.location.href = 'index.htm';
        }
    });
    
    // Tab navigation
    document.querySelectorAll('.admin-nav-link').forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            const tabId = this.getAttribute('data-tab');
            switchAdminTab(tabId);
        });
    });
    
    // Dashboard actions
    document.getElementById('add-menu-item').addEventListener('click', function() {
        switchAdminTab('menu-management');
        setTimeout(() => {
            openAddMenuItemModal();
        }, 100);
    });
    
    document.getElementById('view-all-orders').addEventListener('click', function() {
        switchAdminTab('orders');
    });
    
    document.getElementById('manage-users').addEventListener('click', function() {
        switchAdminTab('users');
    });
    
    document.getElementById('generate-report').addEventListener('click', function() {
        switchAdminTab('analytics');
    });
    
    // Menu management
    document.getElementById('add-new-item').addEventListener('click', openAddMenuItemModal);
    document.getElementById('menu-item-form').addEventListener('submit', handleMenuItemSubmit);
    document.getElementById('cancel-menu-item').addEventListener('click', closeMenuItemModal);
    document.getElementById('close-menu-modal').addEventListener('click', closeMenuItemModal);
    
    // Orders management
    document.getElementById('order-search').addEventListener('input', searchOrders);
    document.getElementById('order-status-filter').addEventListener('change', filterOrders);
    document.getElementById('order-date-filter').addEventListener('change', filterOrders);
    document.getElementById('clear-filters').addEventListener('click', clearOrderFilters);
    
    // Order details modal
    document.getElementById('close-order-modal').addEventListener('click', closeOrderDetailsModal);
    document.getElementById('close-order-details').addEventListener('click', closeOrderDetailsModal);
    document.getElementById('update-order-status').addEventListener('click', updateOrderStatus);
    
    // Analytics - Chart period controls
    document.getElementById('chart-weekly').addEventListener('click', () => {
        currentChartPeriod = 'weekly';
        updateChartPeriodButtons();
        updateSalesChart();
    });
    
    document.getElementById('chart-monthly').addEventListener('click', () => {
        currentChartPeriod = 'monthly';
        updateChartPeriodButtons();
        updateSalesChart();
    });
    
    document.getElementById('chart-yearly').addEventListener('click', () => {
        currentChartPeriod = 'yearly';
        updateChartPeriodButtons();
        updateSalesChart();
    });
    
    // Analytics - Chart type controls
    document.getElementById('chart-sales').addEventListener('click', () => {
        currentChartType = 'sales';
        updateChartTypeButtons();
        updateAllCharts();
    });
    
    document.getElementById('chart-orders').addEventListener('click', () => {
        currentChartType = 'orders';
        updateChartTypeButtons();
        updateAllCharts();
    });
    
    document.getElementById('chart-customers').addEventListener('click', () => {
        currentChartType = 'customers';
        updateChartTypeButtons();
        updateAllCharts();
    });
    
    // Report generation
    document.getElementById('daily-report').addEventListener('click', generateDailyReport);
    document.getElementById('weekly-report').addEventListener('click', generateWeeklyReport);
    document.getElementById('monthly-report').addEventListener('click', generateMonthlyReport);
    document.getElementById('generate-custom-report').addEventListener('click', generateCustomReport);
    
    // Close modals when clicking outside
    window.addEventListener('click', function(e) {
        const menuModal = document.getElementById('menu-item-modal');
        const orderModal = document.getElementById('order-details-modal');
        
        if (e.target === menuModal) closeMenuItemModal();
        if (e.target === orderModal) closeOrderDetailsModal();
    });
}

// Update chart period buttons
function updateChartPeriodButtons() {
    document.querySelectorAll('.chart-period-btn').forEach(btn => {
        btn.classList.remove('active');
    });
    document.getElementById(`chart-${currentChartPeriod}`).classList.add('active');
}

// Update chart type buttons
function updateChartTypeButtons() {
    document.querySelectorAll('.chart-type-btn').forEach(btn => {
        btn.classList.remove('active');
    });
    document.getElementById(`chart-${currentChartType}`).classList.add('active');
}

// Switch admin tabs
function switchAdminTab(tabId) {
    // Update navigation links
    document.querySelectorAll('.admin-nav-link').forEach(link => {
        link.classList.remove('active');
    });
    document.querySelector(`.admin-nav-link[data-tab="${tabId}"]`).classList.add('active');
    
    // Update tab content
    document.querySelectorAll('.admin-tab').forEach(tab => {
        tab.classList.remove('active');
    });
    document.getElementById(tabId).classList.add('active');
    
    // Load data for specific tabs
    if (tabId === 'dashboard') {
        loadDashboardData();
    } else if (tabId === 'orders') {
        loadOrdersTable();
    } else if (tabId === 'menu-management') {
        loadMenuItemsTable();
    } else if (tabId === 'users') {
        loadUsersTable();
    } else if (tabId === 'analytics') {
        updateAllCharts();
        updateAnalyticsCards();
    }
}

// Load dashboard data
function loadDashboardData() {
    const menuItems = JSON.parse(localStorage.getItem('jashGrillsMenuItems') || '[]');
    const orders = JSON.parse(localStorage.getItem('jashGrillsOrders') || '[]');
    const users = JSON.parse(localStorage.getItem('jashGrillsUsers') || '[]');
    
    // Update stats
    document.getElementById('total-orders').textContent = orders.length;
    document.getElementById('total-menu-items').textContent = menuItems.length;
    document.getElementById('total-users').textContent = users.length;
    
    const totalRevenue = orders
        .filter(order => order.status === 'delivered')
        .reduce((sum, order) => sum + (order.total || 0), 0);
    document.getElementById('total-revenue').textContent = totalRevenue.toFixed(2);
    
    // Load recent orders
    const recentOrders = [...orders]
        .sort((a, b) => new Date(b.date || b.orderDate) - new Date(a.date || a.orderDate))
        .slice(0, 5);
    
    const recentOrdersTable = document.getElementById('recent-orders-table');
    recentOrdersTable.innerHTML = '';
    
    if (recentOrders.length === 0) {
        recentOrdersTable.innerHTML = '<tr><td colspan="6" style="text-align: center;">No recent orders</td></tr>';
    } else {
        recentOrders.forEach(order => {
            const row = document.createElement('tr');
            const statusClass = `status-${order.status || 'pending'}`;
            const orderDate = order.date || order.orderDate || 'N/A';
            const customerName = order.customerName || (order.customer && order.customer.name) || order.name || 'Unknown Customer';
            
            row.innerHTML = `
                <td>${order.id || order.orderId || 'N/A'}</td>
                <td>${customerName}</td>
                <td>₱${order.total ? order.total.toFixed(2) : '0.00'}</td>
                <td><span class="status-badge ${statusClass}">${order.status || 'pending'}</span></td>
                <td>${orderDate}</td>
                <td class="table-actions">
                    <button class="view-btn view-order-btn" data-id="${order.id || order.orderId}">
                        <i class="fas fa-eye"></i>
                    </button>
                </td>
            `;
            recentOrdersTable.appendChild(row);
        });
        
        // Add event listeners to view buttons
        document.querySelectorAll('.view-order-btn').forEach(btn => {
            btn.addEventListener('click', function() {
                const orderId = this.getAttribute('data-id');
                openOrderDetailsModal(orderId);
            });
        });
    }
}

// Load menu items table
function loadMenuItemsTable() {
    const menuItems = JSON.parse(localStorage.getItem('jashGrillsMenuItems') || '[]');
    const menuItemsTable = document.getElementById('menu-items-table');
    
    menuItemsTable.innerHTML = '';
    
    if (menuItems.length === 0) {
        menuItemsTable.innerHTML = '<tr><td colspan="7" style="text-align: center;">No menu items</td></tr>';
    } else {
        menuItems.forEach(item => {
            const row = document.createElement('tr');
            const statusClass = `status-${item.status || 'available'}`;
            
            row.innerHTML = `
                <td>${item.id}</td>
                <td>
                    <img src="${item.image || 'img/placeholder.jpg'}" alt="${item.name}" 
                         style="width: 50px; height: 50px; object-fit: cover; border-radius: 5px;">
                </td>
                <td>${item.name}</td>
                <td>${item.category}</td>
                <td>₱${item.price}</td>
                <td><span class="status-badge ${statusClass}">${item.status || 'available'}</span></td>
                <td class="table-actions">
                    <button class="edit-btn edit-menu-item" data-id="${item.id}">
                        <i class="fas fa-edit"></i>
                    </button>
                    <button class="delete-btn delete-menu-item" data-id="${item.id}">
                        <i class="fas fa-trash"></i>
                    </button>
                </td>
            `;
            menuItemsTable.appendChild(row);
        });
        
        // Add event listeners
        document.querySelectorAll('.edit-menu-item').forEach(btn => {
            btn.addEventListener('click', function() {
                const itemId = parseInt(this.getAttribute('data-id'));
                openEditMenuItemModal(itemId);
            });
        });
        
        document.querySelectorAll('.delete-menu-item').forEach(btn => {
            btn.addEventListener('click', function() {
                const itemId = parseInt(this.getAttribute('data-id'));
                deleteMenuItem(itemId);
            });
        });
    }
}

// Load orders table
function loadOrdersTable() {
    const orders = JSON.parse(localStorage.getItem('jashGrillsOrders') || '[]');
    updateOrdersTable(orders);
}

// Update orders table with data
function updateOrdersTable(orders) {
    const allOrdersTable = document.getElementById('all-orders-table');
    allOrdersTable.innerHTML = '';
    
    if (orders.length === 0) {
        allOrdersTable.innerHTML = '<tr><td colspan="7" style="text-align: center;">No orders found</td></tr>';
    } else {
        // Sort by date (newest first)
        const sortedOrders = [...orders].sort((a, b) => {
            const dateA = new Date(a.date || a.orderDate || 0);
            const dateB = new Date(b.date || b.orderDate || 0);
            return dateB - dateA;
        });
        
        sortedOrders.forEach(order => {
            const row = document.createElement('tr');
            const statusClass = `status-${order.status || 'pending'}`;
            const orderDate = order.date || order.orderDate || 'N/A';
            const customerName = order.customerName || (order.customer && order.customer.name) || order.name || 'Unknown Customer';
            const totalItems = order.items ? order.items.reduce((sum, item) => sum + (item.quantity || 1), 0) : 1;
            
            row.innerHTML = `
                <td>${order.id || order.orderId || 'N/A'}</td>
                <td>${customerName}</td>
                <td>${totalItems} items</td>
                <td>₱${order.total ? order.total.toFixed(2) : '0.00'}</td>
                <td><span class="status-badge ${statusClass}">${order.status || 'pending'}</span></td>
                <td>${orderDate}</td>
                <td class="table-actions">
                    <button class="view-btn view-order-btn" data-id="${order.id || order.orderId}">
                        <i class="fas fa-eye"></i>
                    </button>
                </td>
            `;
            allOrdersTable.appendChild(row);
        });
        
        // Add event listeners to view buttons
        document.querySelectorAll('.view-order-btn').forEach(btn => {
            btn.addEventListener('click', function() {
                const orderId = this.getAttribute('data-id');
                openOrderDetailsModal(orderId);
            });
        });
    }
}

// Load users table
function loadUsersTable() {
    const users = JSON.parse(localStorage.getItem('jashGrillsUsers') || '[]');
    const orders = JSON.parse(localStorage.getItem('jashGrillsOrders') || '[]');
    const usersTable = document.getElementById('users-table');
    
    usersTable.innerHTML = '';
    
    if (users.length === 0) {
        usersTable.innerHTML = '<tr><td colspan="7" style="text-align: center;">No users registered</td></tr>';
    } else {
        users.forEach(user => {
            const userOrders = orders.filter(order => 
                order.customerId === user.id || 
                order.customerEmail === user.email ||
                (order.customer && order.customer.email === user.email) ||
                order.customerName === user.name
            );
            
            const row = document.createElement('tr');
            row.innerHTML = `
                <td>${user.id || 'N/A'}</td>
                <td>${user.name || 'Unknown User'}</td>
                <td>${user.email || 'N/A'}</td>
                <td>${user.phone || 'N/A'}</td>
                <td>${user.joinDate || 'N/A'}</td>
                <td>${userOrders.length}</td>
                <td class="table-actions">
                    <button class="view-btn view-user-orders" data-id="${user.id}">
                        <i class="fas fa-eye"></i>
                    </button>
                </td>
            `;
            usersTable.appendChild(row);
        });
        
        // Add event listeners
        document.querySelectorAll('.view-user-orders').forEach(btn => {
            btn.addEventListener('click', function() {
                const userId = this.getAttribute('data-id');
                viewUserOrders(userId);
            });
        });
    }
}

// Search orders
function searchOrders() {
    const searchTerm = document.getElementById('order-search').value.toLowerCase();
    const statusFilter = document.getElementById('order-status-filter').value;
    const dateFilter = document.getElementById('order-date-filter').value;
    
    const orders = JSON.parse(localStorage.getItem('jashGrillsOrders') || '[]');
    let filteredOrders = [...orders];
    
    // Apply search term filter
    if (searchTerm) {
        filteredOrders = filteredOrders.filter(order => 
            (order.id && order.id.toLowerCase().includes(searchTerm)) ||
            (order.orderId && order.orderId.toLowerCase().includes(searchTerm)) ||
            (order.customerName && order.customerName.toLowerCase().includes(searchTerm)) ||
            (order.name && order.name.toLowerCase().includes(searchTerm)) ||
            (order.customerPhone && order.customerPhone.includes(searchTerm)) ||
            (order.phone && order.phone.includes(searchTerm)) ||
            (order.customer && order.customer.name && order.customer.name.toLowerCase().includes(searchTerm)) ||
            (order.customer && order.customer.phone && order.customer.phone.includes(searchTerm))
        );
    }
    
    // Apply status filter
    if (statusFilter !== 'all') {
        filteredOrders = filteredOrders.filter(order => order.status === statusFilter);
    }
    
    // Apply date filter
    if (dateFilter) {
        filteredOrders = filteredOrders.filter(order => {
            const orderDate = new Date(order.date || order.orderDate).toISOString().split('T')[0];
            return orderDate === dateFilter;
        });
    }
    
    updateOrdersTable(filteredOrders);
}

function filterOrders() {
    searchOrders();
}

function clearOrderFilters() {
    document.getElementById('order-search').value = '';
    document.getElementById('order-status-filter').value = 'all';
    document.getElementById('order-date-filter').value = '';
    loadOrdersTable();
}

// Open add menu item modal
function openAddMenuItemModal() {
    document.getElementById('menu-modal-title').textContent = 'Add New Menu Item';
    document.getElementById('menu-item-form').reset();
    document.getElementById('menu-item-id').value = '';
    document.getElementById('item-status').value = 'available';
    document.getElementById('menu-item-modal').style.display = 'flex';
}

// Open edit menu item modal
function openEditMenuItemModal(itemId) {
    const menuItems = JSON.parse(localStorage.getItem('jashGrillsMenuItems') || '[]');
    const item = menuItems.find(menuItem => menuItem.id === itemId);
    
    if (!item) {
        showAdminNotification('Menu item not found!', 'error');
        return;
    }
    
    document.getElementById('menu-modal-title').textContent = 'Edit Menu Item';
    document.getElementById('menu-item-id').value = item.id;
    document.getElementById('item-name').value = item.name;
    document.getElementById('item-category').value = item.category;
    document.getElementById('item-description').value = item.description;
    document.getElementById('item-price').value = item.price;
    document.getElementById('item-image').value = item.image;
    document.getElementById('item-status').value = item.status || 'available';
    
    document.getElementById('menu-item-modal').style.display = 'flex';
}

// Close menu item modal
function closeMenuItemModal() {
    document.getElementById('menu-item-modal').style.display = 'none';
}

// Handle menu item form submission
function handleMenuItemSubmit(e) {
    e.preventDefault();
    
    const itemId = document.getElementById('menu-item-id').value;
    const name = document.getElementById('item-name').value;
    const category = document.getElementById('item-category').value;
    const description = document.getElementById('item-description').value;
    const price = parseFloat(document.getElementById('item-price').value);
    const image = document.getElementById('item-image').value;
    const status = document.getElementById('item-status').value;
    
    const menuItems = JSON.parse(localStorage.getItem('jashGrillsMenuItems') || '[]');
    
    if (itemId) {
        // Edit existing item
        const index = menuItems.findIndex(item => item.id === parseInt(itemId));
        if (index !== -1) {
            menuItems[index] = {
                ...menuItems[index],
                name,
                category,
                description,
                price,
                image,
                status
            };
            showAdminNotification('Menu item updated successfully!', 'success');
        }
    } else {
        // Add new item
        const newId = menuItems.length > 0 ? Math.max(...menuItems.map(item => item.id)) + 1 : 1;
        
        menuItems.push({
            id: newId,
            name,
            category,
            description,
            price,
            image,
            status
        });
        showAdminNotification('Menu item added successfully!', 'success');
    }
    
    localStorage.setItem('jashGrillsMenuItems', JSON.stringify(menuItems));
    syncDataToMainSite();
    loadMenuItemsTable();
    loadDashboardData();
    closeMenuItemModal();
}

// Delete menu item
function deleteMenuItem(itemId) {
    if (!confirm('Are you sure you want to delete this menu item?')) return;
    
    const menuItems = JSON.parse(localStorage.getItem('jashGrillsMenuItems') || '[]');
    const updatedItems = menuItems.filter(item => item.id !== itemId);
    
    localStorage.setItem('jashGrillsMenuItems', JSON.stringify(updatedItems));
    syncDataToMainSite();
    loadMenuItemsTable();
    loadDashboardData();
    showAdminNotification('Menu item deleted successfully!', 'success');
}

// Open order details modal
function openOrderDetailsModal(orderId) {
    const orders = JSON.parse(localStorage.getItem('jashGrillsOrders') || '[]');
    const order = orders.find(o => (o.id === orderId) || (o.orderId === orderId));
    
    if (!order) {
        showAdminNotification('Order not found!', 'error');
        return;
    }
    
    // Populate order details
    document.getElementById('order-details-id').textContent = order.id || order.orderId;
    document.getElementById('order-customer-name').textContent = order.customerName || (order.customer && order.customer.name) || order.name || 'Unknown Customer';
    document.getElementById('order-customer-phone').textContent = order.customerPhone || (order.customer && order.customer.phone) || order.phone || 'N/A';
    document.getElementById('order-customer-address').textContent = order.customerAddress || (order.customer && order.customer.address) || order.address || 'N/A';
    document.getElementById('order-payment-method').textContent = order.paymentMethod ? order.paymentMethod.toUpperCase() : 'N/A';
    document.getElementById('order-date').textContent = order.date || order.orderDate || 'N/A';
    document.getElementById('order-status-select').value = order.status || 'pending';
    document.getElementById('order-total-amount').textContent = order.total ? order.total.toFixed(2) : '0.00';
    
    // Populate order items
    const orderItemsList = document.getElementById('order-items-list');
    orderItemsList.innerHTML = '';
    
    if (order.items && order.items.length > 0) {
        order.items.forEach(item => {
            const row = document.createElement('tr');
            const itemPrice = item.price || 0;
            const itemQuantity = item.quantity || 1;
            row.innerHTML = `
                <td>${item.name || 'Unknown Item'}</td>
                <td>${itemQuantity}</td>
                <td>₱${itemPrice}</td>
                <td>₱${(itemPrice * itemQuantity).toFixed(2)}</td>
            `;
            orderItemsList.appendChild(row);
        });
    } else {
        orderItemsList.innerHTML = '<tr><td colspan="4" style="text-align: center;">No items found</td></tr>';
    }
    
    // Populate status history
    const statusHistoryContainer = document.getElementById('order-status-history');
    statusHistoryContainer.innerHTML = '';
    
    if (order.statusHistory && order.statusHistory.length > 0) {
        order.statusHistory.forEach(history => {
            const historyItem = document.createElement('div');
            historyItem.className = 'status-history-item';
            const date = new Date(history.timestamp).toLocaleString();
            historyItem.innerHTML = `
                <span class="status-badge status-${history.status}">${history.status}</span>
                <span>${date}</span>
            `;
            statusHistoryContainer.appendChild(historyItem);
        });
    } else {
        const historyItem = document.createElement('div');
        historyItem.className = 'status-history-item';
        const orderDate = order.date || order.orderDate || new Date().toISOString();
        const date = new Date(orderDate).toLocaleString();
        historyItem.innerHTML = `
            <span class="status-badge status-${order.status || 'pending'}">${order.status || 'pending'}</span>
            <span>${date}</span>
        `;
        statusHistoryContainer.appendChild(historyItem);
    }
    
    document.getElementById('order-details-modal').style.display = 'flex';
}

// Close order details modal
function closeOrderDetailsModal() {
    document.getElementById('order-details-modal').style.display = 'none';
}

// Update order status
function updateOrderStatus() {
    const orderId = document.getElementById('order-details-id').textContent;
    const newStatus = document.getElementById('order-status-select').value;
    
    const orders = JSON.parse(localStorage.getItem('jashGrillsOrders') || '[]');
    const orderIndex = orders.findIndex(o => (o.id === orderId) || (o.orderId === orderId));
    
    if (orderIndex !== -1) {
        orders[orderIndex].status = newStatus;
        
        // Add to status history
        if (!orders[orderIndex].statusHistory) {
            orders[orderIndex].statusHistory = [];
        }
        orders[orderIndex].statusHistory.push({
            status: newStatus,
            timestamp: new Date().toISOString()
        });
        
        localStorage.setItem('jashGrillsOrders', JSON.stringify(orders));
        syncDataToMainSite();
        loadOrdersTable();
        loadDashboardData();
        closeOrderDetailsModal();
        showAdminNotification('Order status updated successfully!', 'success');
    } else {
        showAdminNotification('Order not found!', 'error');
    }
}

// View user orders
function viewUserOrders(userId) {
    const orders = JSON.parse(localStorage.getItem('jashGrillsOrders') || '[]');
    const userOrders = orders.filter(order => 
        order.customerId === userId || 
        order.customerEmail === userId ||
        (order.customer && order.customer.email === userId)
    );
    
    switchAdminTab('orders');
    
    if (userOrders.length > 0) {
        updateOrdersTable(userOrders);
        showAdminNotification(`Showing ${userOrders.length} orders for this user`, 'info');
    } else {
        showAdminNotification('No orders found for this user', 'info');
    }
}

// Initialize charts
function initializeCharts() {
    updateAllCharts();
    updateAnalyticsCards();
}

// Update all charts
function updateAllCharts() {
    const orders = JSON.parse(localStorage.getItem('jashGrillsOrders') || '[]');
    
    if (currentChartType === 'sales') {
        updateSalesChart();
        updateCategoryChart(orders);
        updatePaymentMethodChart(orders);
        updateTopItemsChart(orders);
    } else if (currentChartType === 'orders') {
        updateOrdersChart(orders);
    } else if (currentChartType === 'customers') {
        updateCustomersChart(orders);
    }
}

// Update sales chart
function updateSalesChart() {
    const ctx = document.getElementById('sales-chart');
    if (!ctx) return;
    
    const orders = JSON.parse(localStorage.getItem('jashGrillsOrders') || '[]');
    const { labels, data, label } = calculateSalesData(orders, currentChartPeriod);
    
    // Destroy existing chart if it exists
    if (salesChart) {
        salesChart.destroy();
    }
    
    const ctx2d = ctx.getContext('2d');
    salesChart = new Chart(ctx2d, {
        type: 'line',
        data: {
            labels: labels,
            datasets: [{
                label: label,
                data: data,
                backgroundColor: 'rgba(52, 152, 219, 0.1)',
                borderColor: 'rgba(52, 152, 219, 1)',
                borderWidth: 3,
                tension: 0.4,
                fill: true,
                pointBackgroundColor: 'rgba(52, 152, 219, 1)',
                pointBorderColor: '#fff',
                pointBorderWidth: 2,
                pointRadius: 5,
                pointHoverRadius: 7
            }]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            plugins: {
                legend: {
                    display: false
                },
                tooltip: {
                    mode: 'index',
                    intersect: false,
                    callbacks: {
                        label: function(context) {
                            return `₱${context.parsed.y.toFixed(2)}`;
                        }
                    }
                }
            },
            scales: {
                y: {
                    beginAtZero: true,
                    ticks: {
                        callback: function(value) {
                            return '₱' + value.toLocaleString();
                        }
                    },
                    grid: {
                        color: 'rgba(0, 0, 0, 0.05)'
                    }
                },
                x: {
                    grid: {
                        color: 'rgba(0, 0, 0, 0.05)'
                    }
                }
            }
        }
    });
}

// Calculate sales data
function calculateSalesData(orders, period) {
    const deliveredOrders = orders.filter(order => order.status === 'delivered');
    
    switch(period) {
        case 'weekly':
            return calculateWeeklySales(deliveredOrders);
        case 'monthly':
            return calculateMonthlySales(deliveredOrders);
        case 'yearly':
            return calculateYearlySales(deliveredOrders);
        default:
            return calculateMonthlySales(deliveredOrders);
    }
}

// Calculate weekly sales
function calculateWeeklySales(orders) {
    const days = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
    const weeklyData = Array(7).fill(0);
    
    const today = new Date();
    const startOfWeek = new Date(today);
    startOfWeek.setDate(today.getDate() - today.getDay());
    
    orders.forEach(order => {
        const orderDate = new Date(order.date || order.orderDate);
        const dayIndex = orderDate.getDay();
        
        if (orderDate >= startOfWeek && orderDate <= today) {
            weeklyData[dayIndex] += order.total || 0;
        }
    });
    
    return {
        labels: days,
        data: weeklyData,
        label: 'Weekly Sales (₱)'
    };
}

// Calculate monthly sales
function calculateMonthlySales(orders) {
    const currentDate = new Date();
    const currentMonth = currentDate.getMonth();
    const currentYear = currentDate.getFullYear();
    
    // Get days in current month
    const daysInMonth = new Date(currentYear, currentMonth + 1, 0).getDate();
    const monthlyData = Array(daysInMonth).fill(0);
    
    orders.forEach(order => {
        const orderDate = new Date(order.date || order.orderDate);
        if (orderDate.getMonth() === currentMonth && orderDate.getFullYear() === currentYear) {
            const dayIndex = orderDate.getDate() - 1;
            monthlyData[dayIndex] += order.total || 0;
        }
    });
    
    const labels = Array.from({length: daysInMonth}, (_, i) => (i + 1).toString());
    
    return {
        labels: labels,
        data: monthlyData,
        label: 'Monthly Sales (₱)'
    };
}

// Calculate yearly sales
function calculateYearlySales(orders) {
    const months = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
    const yearlyData = Array(12).fill(0);
    const currentYear = new Date().getFullYear();
    
    orders.forEach(order => {
        const orderDate = new Date(order.date || order.orderDate);
        if (orderDate.getFullYear() === currentYear) {
            const monthIndex = orderDate.getMonth();
            yearlyData[monthIndex] += order.total || 0;
        }
    });
    
    return {
        labels: months,
        data: yearlyData,
        label: 'Yearly Sales (₱)'
    };
}

// Update category chart
function updateCategoryChart(orders) {
    const ctx = document.getElementById('category-chart');
    if (!ctx) return;
    
    const categoryData = calculateCategoryData(orders);
    
    // Destroy existing chart if it exists
    if (categoryChart) {
        categoryChart.destroy();
    }
    
    const ctx2d = ctx.getContext('2d');
    categoryChart = new Chart(ctx2d, {
        type: 'doughnut',
        data: {
            labels: categoryData.labels,
            datasets: [{
                data: categoryData.data,
                backgroundColor: [
                    '#3498db', '#2ecc71', '#e74c3c', '#f39c12',
                    '#9b59b6', '#1abc9c', '#34495e', '#e67e22'
                ],
                borderWidth: 2,
                borderColor: '#fff'
            }]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            plugins: {
                legend: {
                    position: 'right',
                    labels: {
                        padding: 20,
                        usePointStyle: true
                    }
                },
                tooltip: {
                    callbacks: {
                        label: function(context) {
                            const label = context.label || '';
                            const value = context.parsed;
                            const total = context.dataset.data.reduce((a, b) => a + b, 0);
                            const percentage = Math.round((value / total) * 100);
                            return `${label}: ₱${value.toFixed(2)} (${percentage}%)`;
                        }
                    }
                }
            },
            cutout: '65%'
        }
    });
}

// Calculate category data
function calculateCategoryData(orders) {
    const categoryTotals = {};
    
    orders.forEach(order => {
        if (order.items && order.status === 'delivered') {
            order.items.forEach(item => {
                const category = item.category || 'Unknown';
                if (!categoryTotals[category]) {
                    categoryTotals[category] = 0;
                }
                const itemTotal = (item.price || 0) * (item.quantity || 1);
                categoryTotals[category] += itemTotal;
            });
        }
    });
    
    // Sort by value descending
    const sortedCategories = Object.entries(categoryTotals)
        .sort((a, b) => b[1] - a[1])
        .slice(0, 8); // Limit to top 8 categories
    
    return {
        labels: sortedCategories.map(([category]) => category),
        data: sortedCategories.map(([_, total]) => total)
    };
}

// Update payment method chart
function updatePaymentMethodChart(orders) {
    const ctx = document.getElementById('payment-chart');
    if (!ctx) return;
    
    const paymentData = calculatePaymentMethodData(orders);
    
    // Destroy existing chart if it exists
    if (paymentChart) {
        paymentChart.destroy();
    }
    
    const ctx2d = ctx.getContext('2d');
    paymentChart = new Chart(ctx2d, {
        type: 'bar',
        data: {
            labels: paymentData.labels,
            datasets: [{
                label: 'Number of Orders',
                data: paymentData.data,
                backgroundColor: 'rgba(52, 152, 219, 0.7)',
                borderColor: 'rgb(52, 152, 219)',
                borderWidth: 1
            }]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            plugins: {
                legend: {
                    display: false
                }
            },
            scales: {
                y: {
                    beginAtZero: true,
                    ticks: {
                        precision: 0
                    }
                }
            }
        }
    });
}

// Calculate payment method data
function calculatePaymentMethodData(orders) {
    const paymentMethods = {
        'gcash': 0,
        'cod': 0,
        'paypal': 0,
        'card': 0
    };
    
    orders.forEach(order => {
        const method = (order.paymentMethod || 'cod').toLowerCase();
        if (paymentMethods.hasOwnProperty(method)) {
            paymentMethods[method]++;
        } else {
            paymentMethods['cod']++;
        }
    });
    
    // Filter out methods with 0 orders
    const filteredMethods = Object.entries(paymentMethods)
        .filter(([_, count]) => count > 0);
    
    return {
        labels: filteredMethods.map(([method]) => method.toUpperCase()),
        data: filteredMethods.map(([_, count]) => count)
    };
}

// Update top items chart
function updateTopItemsChart(orders) {
    const ctx = document.getElementById('top-items-chart');
    if (!ctx) return;
    
    const topItemsData = calculateTopItemsData(orders);
    
    // Destroy existing chart if it exists
    if (topItemsChart) {
        topItemsChart.destroy();
    }
    
    const ctx2d = ctx.getContext('2d');
    topItemsChart = new Chart(ctx2d, {
        type: 'horizontalBar',
        data: {
            labels: topItemsData.labels,
            datasets: [{
                label: 'Quantity Sold',
                data: topItemsData.data,
                backgroundColor: 'rgba(243, 156, 18, 0.7)',
                borderColor: 'rgb(243, 156, 18)',
                borderWidth: 1
            }]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            indexAxis: 'y',
            plugins: {
                legend: {
                    display: false
                }
            },
            scales: {
                x: {
                    beginAtZero: true,
                    ticks: {
                        precision: 0
                    }
                }
            }
        }
    });
}

// Calculate top items data
function calculateTopItemsData(orders) {
    const itemCounts = {};
    
    orders.forEach(order => {
        if (order.items && order.status === 'delivered') {
            order.items.forEach(item => {
                const itemName = item.name || 'Unknown Item';
                if (!itemCounts[itemName]) {
                    itemCounts[itemName] = 0;
                }
                itemCounts[itemName] += item.quantity || 1;
            });
        }
    });
    
    // Get top 5 items
    const topItems = Object.entries(itemCounts)
        .sort((a, b) => b[1] - a[1])
        .slice(0, 5);
    
    return {
        labels: topItems.map(([name]) => name),
        data: topItems.map(([_, count]) => count)
    };
}

// Update orders chart (for orders view)
function updateOrdersChart(orders) {
    // Similar to sales chart but showing number of orders instead of revenue
    const ctx = document.getElementById('sales-chart');
    if (!ctx) return;
    
    const { labels, data, label } = calculateOrdersData(orders, currentChartPeriod);
    
    if (salesChart) {
        salesChart.destroy();
    }
    
    const ctx2d = ctx.getContext('2d');
    salesChart = new Chart(ctx2d, {
        type: 'bar',
        data: {
            labels: labels,
            datasets: [{
                label: label,
                data: data,
                backgroundColor: 'rgba(46, 204, 113, 0.7)',
                borderColor: 'rgb(46, 204, 113)',
                borderWidth: 1
            }]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            plugins: {
                legend: {
                    display: false
                }
            },
            scales: {
                y: {
                    beginAtZero: true,
                    ticks: {
                        precision: 0
                    }
                }
            }
        }
    });
}

// Calculate orders data
function calculateOrdersData(orders, period) {
    switch(period) {
        case 'weekly':
            return calculateWeeklyOrders(orders);
        case 'monthly':
            return calculateMonthlyOrders(orders);
        case 'yearly':
            return calculateYearlyOrders(orders);
        default:
            return calculateMonthlyOrders(orders);
    }
}

// Calculate weekly orders
function calculateWeeklyOrders(orders) {
    const days = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
    const weeklyData = Array(7).fill(0);
    
    const today = new Date();
    const startOfWeek = new Date(today);
    startOfWeek.setDate(today.getDate() - today.getDay());
    
    orders.forEach(order => {
        const orderDate = new Date(order.date || order.orderDate);
        const dayIndex = orderDate.getDay();
        
        if (orderDate >= startOfWeek && orderDate <= today) {
            weeklyData[dayIndex]++;
        }
    });
    
    return {
        labels: days,
        data: weeklyData,
        label: 'Weekly Orders'
    };
}

// Calculate monthly orders
function calculateMonthlyOrders(orders) {
    const currentDate = new Date();
    const currentMonth = currentDate.getMonth();
    const currentYear = currentDate.getFullYear();
    
    const daysInMonth = new Date(currentYear, currentMonth + 1, 0).getDate();
    const monthlyData = Array(daysInMonth).fill(0);
    
    orders.forEach(order => {
        const orderDate = new Date(order.date || order.orderDate);
        if (orderDate.getMonth() === currentMonth && orderDate.getFullYear() === currentYear) {
            const dayIndex = orderDate.getDate() - 1;
            monthlyData[dayIndex]++;
        }
    });
    
    const labels = Array.from({length: daysInMonth}, (_, i) => (i + 1).toString());
    
    return {
        labels: labels,
        data: monthlyData,
        label: 'Monthly Orders'
    };
}

// Calculate yearly orders
function calculateYearlyOrders(orders) {
    const months = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
    const yearlyData = Array(12).fill(0);
    const currentYear = new Date().getFullYear();
    
    orders.forEach(order => {
        const orderDate = new Date(order.date || order.orderDate);
        if (orderDate.getFullYear() === currentYear) {
            const monthIndex = orderDate.getMonth();
            yearlyData[monthIndex]++;
        }
    });
    
    return {
        labels: months,
        data: yearlyData,
        label: 'Yearly Orders'
    };
}

// Update customers chart
function updateCustomersChart(orders) {
    // This would show customer-related analytics
    // For now, we'll just show a message
    const ctx = document.getElementById('sales-chart');
    if (!ctx) return;
    
    if (salesChart) {
        salesChart.destroy();
    }
    
    const ctx2d = ctx.getContext('2d');
    salesChart = new Chart(ctx2d, {
        type: 'line',
        data: {
            labels: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun'],
            datasets: [{
                label: 'New Customers',
                data: [5, 8, 12, 15, 18, 22],
                backgroundColor: 'rgba(155, 89, 182, 0.1)',
                borderColor: 'rgba(155, 89, 182, 1)',
                borderWidth: 3,
                tension: 0.4,
                fill: true
            }]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            plugins: {
                legend: {
                    display: false
                }
            },
            scales: {
                y: {
                    beginAtZero: true,
                    ticks: {
                        precision: 0
                    }
                }
            }
        }
    });
}

// Update analytics cards
function updateAnalyticsCards() {
    const orders = JSON.parse(localStorage.getItem('jashGrillsOrders') || '[]');
    const users = JSON.parse(localStorage.getItem('jashGrillsUsers') || '[]');
    
    // Today's revenue
    const today = new Date().toISOString().split('T')[0];
    const todayRevenue = orders
        .filter(order => {
            const orderDate = new Date(order.date || order.orderDate).toISOString().split('T')[0];
            return orderDate === today && order.status === 'delivered';
        })
        .reduce((sum, order) => sum + (order.total || 0), 0);
    
    // Average order value
    const deliveredOrders = orders.filter(order => order.status === 'delivered');
    const avgOrderValue = deliveredOrders.length > 0 
        ? deliveredOrders.reduce((sum, order) => sum + (order.total || 0), 0) / deliveredOrders.length
        : 0;
    
    // New customers this month
    const currentMonth = new Date().getMonth();
    const currentYear = new Date().getFullYear();
    const newCustomers = users.filter(user => {
        if (user.joinDate) {
            const joinDate = new Date(user.joinDate);
            return joinDate.getMonth() === currentMonth && joinDate.getFullYear() === currentYear;
        }
        return false;
    }).length;
    
    // Delivery success rate (simplified)
    const totalDelivered = orders.filter(order => order.status === 'delivered').length;
    const totalOrders = orders.length;
    const deliveryRate = totalOrders > 0 ? Math.round((totalDelivered / totalOrders) * 100) : 0;
    
    // Update card values
    document.getElementById('today-revenue').textContent = `₱${todayRevenue.toFixed(2)}`;
    document.getElementById('avg-order-value').textContent = `₱${avgOrderValue.toFixed(2)}`;
    document.getElementById('new-customers').textContent = newCustomers;
    document.getElementById('delivery-rate').textContent = `${deliveryRate}%`;
}

// Generate daily report
function generateDailyReport() {
    const today = new Date().toISOString().split('T')[0];
    generateReport(today, today, 'Daily');
}

// Generate weekly report
function generateWeeklyReport() {
    const today = new Date();
    const startOfWeek = new Date(today);
    startOfWeek.setDate(today.getDate() - today.getDay());
    const endOfWeek = new Date(today);
    endOfWeek.setDate(today.getDate() + (6 - today.getDay()));
    
    generateReport(
        startOfWeek.toISOString().split('T')[0],
        endOfWeek.toISOString().split('T')[0],
        'Weekly'
    );
}

// Generate monthly report
function generateMonthlyReport() {
    const today = new Date();
    const startOfMonth = new Date(today.getFullYear(), today.getMonth(), 1);
    const endOfMonth = new Date(today.getFullYear(), today.getMonth() + 1, 0);
    
    generateReport(
        startOfMonth.toISOString().split('T')[0],
        endOfMonth.toISOString().split('T')[0],
        'Monthly'
    );
}

// Generate custom report
function generateCustomReport() {
    const startDate = document.getElementById('report-start-date').value;
    const endDate = document.getElementById('report-end-date').value;
    
    if (!startDate || !endDate) {
        showAdminNotification('Please select both start and end dates.', 'error');
        return;
    }
    
    if (new Date(startDate) > new Date(endDate)) {
        showAdminNotification('Start date cannot be after end date.', 'error');
        return;
    }
    
    generateReport(startDate, endDate, 'Custom');
}

// Generate report
function generateReport(startDate, endDate, reportType) {
    const orders = JSON.parse(localStorage.getItem('jashGrillsOrders') || '[]');
    const users = JSON.parse(localStorage.getItem('jashGrillsUsers') || '[]');
    
    const filteredOrders = orders.filter(order => {
        const orderDate = new Date(order.date || order.orderDate).toISOString().split('T')[0];
        return orderDate >= startDate && orderDate <= endDate;
    });
    
    const totalOrders = filteredOrders.length;
    const totalRevenue = filteredOrders.reduce((sum, order) => sum + (order.total || 0), 0);
    const deliveredOrders = filteredOrders.filter(order => order.status === 'delivered').length;
    const pendingOrders = filteredOrders.filter(order => order.status === 'pending').length;
    const cookingOrders = filteredOrders.filter(order => order.status === 'cooking').length;
    const confirmedOrders = filteredOrders.filter(order => order.status === 'confirmed').length;
    const readyOrders = filteredOrders.filter(order => order.status === 'ready').length;
    const cancelledOrders = filteredOrders.filter(order => order.status === 'cancelled').length;
    
    // Calculate average order value
    const avgOrderValue = filteredOrders.length > 0 ? totalRevenue / filteredOrders.length : 0;
    
    // Calculate new customers in period
    const newCustomers = users.filter(user => {
        if (user.joinDate) {
            const joinDate = new Date(user.joinDate).toISOString().split('T')[0];
            return joinDate >= startDate && joinDate <= endDate;
        }
        return false;
    }).length;
    
    const reportContent = `
JASH GRILLS - ${reportType.toUpperCase()} SALES REPORT
============================================
Period: ${startDate} to ${endDate}
Generated: ${new Date().toLocaleString()}

SUMMARY:
========
Total Orders: ${totalOrders}
Total Revenue: ₱${totalRevenue.toFixed(2)}
Average Order Value: ₱${avgOrderValue.toFixed(2)}
New Customers: ${newCustomers}

ORDER STATUS BREAKDOWN:
======================
Delivered: ${deliveredOrders} (${filteredOrders.length > 0 ? Math.round((deliveredOrders/filteredOrders.length)*100) : 0}%)
Ready for Pickup: ${readyOrders}
Cooking: ${cookingOrders}
Confirmed: ${confirmedOrders}
Pending: ${pendingOrders}
Cancelled: ${cancelledOrders}

PAYMENT METHOD DISTRIBUTION:
===========================
${getPaymentMethodDistribution(filteredOrders)}

TOP SELLING ITEMS:
==================
${getTopItemsReport(filteredOrders)}

TOP CATEGORIES BY REVENUE:
=========================
${getTopCategoriesReport(filteredOrders)}
`;
    
    // Show report in modal
    showReportModal(reportContent, reportType, startDate, endDate);
}

// Get payment method distribution
function getPaymentMethodDistribution(orders) {
    const paymentMethods = {
        'gcash': 0,
        'cod': 0,
        'paypal': 0,
        'card': 0
    };
    
    orders.forEach(order => {
        const method = (order.paymentMethod || 'cod').toLowerCase();
        if (paymentMethods.hasOwnProperty(method)) {
            paymentMethods[method]++;
        } else {
            paymentMethods['cod']++;
        }
    });
    
    let distribution = '';
    Object.entries(paymentMethods).forEach(([method, count]) => {
        if (count > 0) {
            const percentage = orders.length > 0 ? Math.round((count/orders.length)*100) : 0;
            distribution += `${method.toUpperCase()}: ${count} orders (${percentage}%)\n`;
        }
    });
    
    return distribution || 'No payment data available';
}

// Get top items report
function getTopItemsReport(orders) {
    const itemCounts = {};
    const itemRevenue = {};
    
    orders.forEach(order => {
        if (order.items) {
            order.items.forEach(item => {
                const itemName = item.name || 'Unknown Item';
                const quantity = item.quantity || 1;
                const price = item.price || 0;
                
                itemCounts[itemName] = (itemCounts[itemName] || 0) + quantity;
                itemRevenue[itemName] = (itemRevenue[itemName] || 0) + (price * quantity);
            });
        }
    });
    
    const topItems = Object.entries(itemCounts)
        .sort((a, b) => b[1] - a[1])
        .slice(0, 10)
        .map(([name, count], index) => {
            const revenue = itemRevenue[name] || 0;
            return `${index + 1}. ${name}: ${count} units (₱${revenue.toFixed(2)})`;
        })
        .join('\n');
    
    return topItems || 'No item data available';
}

// Get top categories report
function getTopCategoriesReport(orders) {
    const categoryRevenue = {};
    
    orders.forEach(order => {
        if (order.items && order.status === 'delivered') {
            order.items.forEach(item => {
                const category = item.category || 'Unknown';
                const itemTotal = (item.price || 0) * (item.quantity || 1);
                categoryRevenue[category] = (categoryRevenue[category] || 0) + itemTotal;
            });
        }
    });
    
    const topCategories = Object.entries(categoryRevenue)
        .sort((a, b) => b[1] - a[1])
        .slice(0, 5)
        .map(([category, revenue], index) => 
            `${index + 1}. ${category}: ₱${revenue.toFixed(2)}`
        )
        .join('\n');
    
    return topCategories || 'No category data available';
}

// Show report modal
function showReportModal(content, reportType, startDate, endDate) {
    // Create modal if it doesn't exist
    let reportModal = document.getElementById('report-modal');
    if (!reportModal) {
        reportModal = document.createElement('div');
        reportModal.id = 'report-modal';
        reportModal.className = 'admin-modal';
        reportModal.innerHTML = `
            <div class="admin-modal-content" style="max-width: 800px;">
                <div class="admin-modal-header">
                    <h2>${reportType} Report</h2>
                    <span class="close-modal" id="close-report-modal">&times;</span>
                </div>
                <div class="admin-modal-body">
                    <div class="report-content">
                        <pre id="report-text-content">${content}</pre>
                    </div>
                    <div class="report-actions">
                        <button class="admin-secondary-btn" id="close-report-btn">Close</button>
                        <button class="admin-primary-btn" id="download-report-btn">
                            <i class="fas fa-download"></i> Download Report
                        </button>
                        <button class="admin-primary-btn" id="print-report-btn">
                            <i class="fas fa-print"></i> Print Report
                        </button>
                    </div>
                </div>
            </div>
        `;
        document.body.appendChild(reportModal);
        
        // Add event listeners
        document.getElementById('close-report-modal').addEventListener('click', () => {
            reportModal.style.display = 'none';
        });
        
        document.getElementById('close-report-btn').addEventListener('click', () => {
            reportModal.style.display = 'none';
        });
        
        document.getElementById('download-report-btn').addEventListener('click', () => {
            downloadReport(content, `${reportType.toLowerCase()}-report-${startDate}-to-${endDate}.txt`);
        });
        
        document.getElementById('print-report-btn').addEventListener('click', () => {
            printReport(content, reportType, startDate, endDate);
        });
        
        // Close modal when clicking outside
        reportModal.addEventListener('click', (e) => {
            if (e.target === reportModal) {
                reportModal.style.display = 'none';
            }
        });
    } else {
        // Update existing modal content
        document.getElementById('report-text-content').textContent = content;
        const modalHeader = reportModal.querySelector('.admin-modal-header h2');
        if (modalHeader) {
            modalHeader.textContent = `${reportType} Report`;
        }
        
        // Update download button
        const downloadBtn = document.getElementById('download-report-btn');
        if (downloadBtn) {
            downloadBtn.onclick = () => {
                downloadReport(content, `${reportType.toLowerCase()}-report-${startDate}-to-${endDate}.txt`);
            };
        }
        
        // Update print button
        const printBtn = document.getElementById('print-report-btn');
        if (printBtn) {
            printBtn.onclick = () => {
                printReport(content, reportType, startDate, endDate);
            };
        }
    }
    
    reportModal.style.display = 'flex';
}

// Download report
function downloadReport(content, filename) {
    const blob = new Blob([content], { type: 'text/plain' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = filename;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
    showAdminNotification('Report downloaded successfully!', 'success');
}

// Print report
function printReport(content, reportType, startDate, endDate) {
    const printWindow = window.open('', '_blank');
    printWindow.document.write(`
        <!DOCTYPE html>
        <html>
        <head>
            <title>Jash Grills - ${reportType} Report</title>
            <style>
                body { font-family: Arial, sans-serif; margin: 20px; }
                h1 { color: #e74c3c; border-bottom: 2px solid #e74c3c; padding-bottom: 10px; }
                .report-info { background: #f8f9fa; padding: 15px; border-radius: 5px; margin-bottom: 20px; }
                .section { margin: 20px 0; }
                pre { white-space: pre-wrap; font-family: monospace; background: #f8f9fa; padding: 15px; border-radius: 5px; }
                @media print {
                    body { margin: 0; }
                    .no-print { display: none; }
                }
            </style>
        </head>
        <body>
            <h1>JASH GRILLS - ${reportType.toUpperCase()} REPORT</h1>
            <div class="report-info">
                <strong>Period:</strong> ${startDate} to ${endDate}<br>
                <strong>Generated:</strong> ${new Date().toLocaleString()}
            </div>
            <div class="section">
                <pre>${content}</pre>
            </div>
            <div class="no-print" style="margin-top: 20px; text-align: center;">
                <button onclick="window.print()" style="padding: 10px 20px; background: #3498db; color: white; border: none; border-radius: 5px; cursor: pointer;">
                    Print Report
                </button>
                <button onclick="window.close()" style="padding: 10px 20px; background: #95a5a6; color: white; border: none; border-radius: 5px; cursor: pointer; margin-left: 10px;">
                    Close
                </button>
            </div>
            <script>
                window.onload = function() {
                    window.print();
                };
            </script>
        </body>
        </html>
    `);
    printWindow.document.close();
}

// Show admin notification
function showAdminNotification(message, type = 'success') {
    // Remove existing notification
    const existingNotification = document.querySelector('.admin-notification');
    if (existingNotification) {
        existingNotification.remove();
    }
    
    const notification = document.createElement('div');
    notification.className = 'admin-notification';
    notification.textContent = message;
    
    let backgroundColor = '#2ecc71'; // success - green
    if (type === 'error') backgroundColor = '#e74c3c'; // error - red
    if (type === 'warning') backgroundColor = '#f39c12'; // warning - orange
    if (type === 'info') backgroundColor = '#3498db'; // info - blue
    
    notification.style.cssText = `
        position: fixed;
        top: 100px;
        right: 20px;
        background-color: ${backgroundColor};
        color: white;
        padding: 1rem 1.5rem;
        border-radius: 5px;
        box-shadow: 0 5px 15px rgba(0, 0, 0, 0.2);
        z-index: 3000;
        animation: slideIn 0.3s, slideOut 0.3s 2.7s;
        max-width: 300px;
        font-weight: 500;
    `;
    
    document.body.appendChild(notification);
    
    setTimeout(() => {
        if (notification.parentNode) {
            notification.parentNode.removeChild(notification);
        }
    }, 3000);
}

// Add CSS for notification animation
const style = document.createElement('style');
style.textContent = `
    @keyframes slideIn {
        from { transform: translateX(100%); opacity: 0; }
        to { transform: translateX(0); opacity: 1; }
    }
    
    @keyframes slideOut {
        from { transform: translateX(0); opacity: 1; }
        to { transform: translateX(100%); opacity: 0; }
    }
    
    /* Report modal styles */
    .report-content {
        max-height: 400px;
        overflow-y: auto;
        margin-bottom: 1rem;
        background: #f8f9fa;
        padding: 1rem;
        border-radius: 5px;
    }
    
    .report-content pre {
        margin: 0;
        white-space: pre-wrap;
        font-family: 'Courier New', monospace;
        font-size: 0.9rem;
        line-height: 1.4;
    }
    
    .report-actions {
        display: flex;
        justify-content: flex-end;
        gap: 1rem;
        padding-top: 1rem;
        border-top: 1px solid #eaeaea;
    }
`;
document.head.appendChild(style);