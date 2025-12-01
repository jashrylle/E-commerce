// admin.js

// Initialize admin panel when the page loads
document.addEventListener('DOMContentLoaded', function() {
    initializeAdminData();
    checkAdminAuth();
    setupAdminEventListeners();
    loadDashboardData();
    loadMenuItemsTable();
    loadOrdersTable();
    loadUsersTable();
    initializeCharts();
});

// Initialize admin data - ONLY use existing data, no sample data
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
        // Check localStorageData as alternative source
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
    
    // Analytics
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

// Switch admin tabs
function switchAdminTab(tabId) {
    document.querySelectorAll('.admin-nav-link').forEach(link => {
        link.classList.remove('active');
    });
    document.querySelector(`.admin-nav-link[data-tab="${tabId}"]`).classList.add('active');
    
    document.querySelectorAll('.admin-tab').forEach(tab => {
        tab.classList.remove('active');
    });
    document.getElementById(tabId).classList.add('active');
    
    if (tabId === 'dashboard') {
        loadDashboardData();
    } else if (tabId === 'orders') {
        loadOrdersTable();
    } else if (tabId === 'menu-management') {
        loadMenuItemsTable();
    } else if (tabId === 'users') {
        loadUsersTable();
    }
}

// Load dashboard data
function loadDashboardData() {
    const menuItems = JSON.parse(localStorage.getItem('jashGrillsMenuItems') || '[]');
    const orders = JSON.parse(localStorage.getItem('jashGrillsOrders') || '[]');
    const users = JSON.parse(localStorage.getItem('jashGrillsUsers') || '[]');
    
    document.getElementById('total-orders').textContent = orders.length;
    document.getElementById('total-menu-items').textContent = menuItems.length;
    document.getElementById('total-users').textContent = users.length;
    
    const totalRevenue = orders
        .filter(order => order.status === 'delivered')
        .reduce((sum, order) => sum + order.total, 0);
    document.getElementById('total-revenue').textContent = totalRevenue.toFixed(2);
    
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
                    <img src="${item.image}" alt="${item.name}" style="width: 50px; height: 50px; object-fit: cover; border-radius: 5px;">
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
    
    if (statusFilter !== 'all') {
        filteredOrders = filteredOrders.filter(order => order.status === statusFilter);
    }
    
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
    
    document.getElementById('order-details-id').textContent = order.id || order.orderId;
    document.getElementById('order-customer-name').textContent = order.customerName || (order.customer && order.customer.name) || order.name || 'Unknown Customer';
    document.getElementById('order-customer-phone').textContent = order.customerPhone || (order.customer && order.customer.phone) || order.phone || 'N/A';
    document.getElementById('order-customer-address').textContent = order.customerAddress || (order.customer && order.customer.address) || order.address || 'N/A';
    document.getElementById('order-payment-method').textContent = order.paymentMethod ? order.paymentMethod.toUpperCase() : 'N/A';
    document.getElementById('order-date').textContent = order.date || order.orderDate || 'N/A';
    document.getElementById('order-status-select').value = order.status || 'pending';
    document.getElementById('order-total-amount').textContent = order.total ? order.total.toFixed(2) : '0.00';
    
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
    const ctx = document.getElementById('sales-chart');
    if (!ctx) return;
    
    const ctx2d = ctx.getContext('2d');
    const orders = JSON.parse(localStorage.getItem('jashGrillsOrders') || '[]');
    
    // Use actual order data for the chart
    const monthlyRevenue = calculateMonthlyRevenue(orders);
    
    const salesData = {
        labels: Object.keys(monthlyRevenue),
        datasets: [{
            label: 'Sales (₱)',
            data: Object.values(monthlyRevenue),
            backgroundColor: 'rgba(52, 152, 219, 0.2)',
            borderColor: 'rgba(52, 152, 219, 1)',
            borderWidth: 2,
            tension: 0.4
        }]
    };
    
    new Chart(ctx2d, {
        type: 'line',
        data: salesData,
        options: {
            responsive: true,
            maintainAspectRatio: false,
            scales: {
                y: {
                    beginAtZero: true,
                    ticks: {
                        callback: function(value) {
                            return '₱' + value.toLocaleString();
                        }
                    }
                }
            }
        }
    });
}

// Calculate monthly revenue from actual orders
function calculateMonthlyRevenue(orders) {
    const monthlyRevenue = {};
    const months = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
    
    // Initialize all months with 0
    months.forEach(month => {
        monthlyRevenue[month] = 0;
    });
    
    // Calculate revenue from delivered orders
    orders.forEach(order => {
        if (order.status === 'delivered' && order.total) {
            const orderDate = new Date(order.date || order.orderDate);
            const month = months[orderDate.getMonth()];
            monthlyRevenue[month] += order.total;
        }
    });
    
    return monthlyRevenue;
}

// Generate reports
function generateDailyReport() {
    const today = new Date().toISOString().split('T')[0];
    generateReport(today, today, 'Daily');
}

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

function generateCustomReport() {
    const startDate = document.getElementById('report-start-date').value;
    const endDate = document.getElementById('report-end-date').value;
    
    if (!startDate || !endDate) {
        showAdminNotification('Please select both start and end dates.', 'error');
        return;
    }
    
    generateReport(startDate, endDate, 'Custom');
}

function generateReport(startDate, endDate, reportType) {
    const orders = JSON.parse(localStorage.getItem('jashGrillsOrders') || '[]');
    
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
    
    const reportContent = `
        ${reportType} Sales Report
        Period: ${startDate} to ${endDate}
        
        SUMMARY:
        =========
        Total Orders: ${totalOrders}
        Total Revenue: ₱${totalRevenue.toFixed(2)}
        
        ORDER STATUS BREAKDOWN:
        ======================
        Delivered: ${deliveredOrders}
        Ready for Pickup: ${readyOrders}
        Cooking: ${cookingOrders}
        Confirmed: ${confirmedOrders}
        Pending: ${pendingOrders}
        Cancelled: ${cancelledOrders}
        
        TOP ITEMS:
        ==========
        ${getTopItemsReport(filteredOrders)}
    `;
    
    if (confirm(`${reportType} Report Generated!\n\n${reportContent}\n\nClick OK to download as text file.`)) {
        downloadReport(reportContent, `${reportType.toLowerCase()}-report-${startDate}-to-${endDate}.txt`);
    }
}

function getTopItemsReport(orders) {
    const itemCounts = {};
    
    orders.forEach(order => {
        if (order.items) {
            order.items.forEach(item => {
                const itemName = item.name || 'Unknown Item';
                itemCounts[itemName] = (itemCounts[itemName] || 0) + (item.quantity || 1);
            });
        }
    });
    
    const topItems = Object.entries(itemCounts)
        .sort((a, b) => b[1] - a[1])
        .slice(0, 5)
        .map(([name, count], index) => `${index + 1}. ${name}: ${count} orders`)
        .join('\n');
    
    return topItems || 'No item data available';
}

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
}

// Show admin notification
function showAdminNotification(message, type = 'success') {
    document.querySelectorAll('.admin-notification').forEach(notification => {
        notification.remove();
    });
    
    const notification = document.createElement('div');
    notification.className = 'admin-notification';
    notification.textContent = message;
    
    let backgroundColor = '#2ecc71';
    if (type === 'error') backgroundColor = '#e74c3c';
    if (type === 'warning') backgroundColor = '#f39c12';
    if (type === 'info') backgroundColor = '#3498db';
    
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
`;
document.head.appendChild(style);