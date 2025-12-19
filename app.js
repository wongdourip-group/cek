// Imports removed - functions are now global via script tags in index.html
// window.renderLogin, window.renderAdminDashboard, etc. are available.

// State
// State
const state = {
    user: JSON.parse(localStorage.getItem('wd_currentUser')) || null, // Load session
    currentPage: 'login',
    isSidebarOpen: false,
    cart: [] // New Cart State
};

// If valid session exists, skip login
if (state.user) {
    state.currentPage = state.user.role === 'admin' ? 'admin' : (state.user.role === 'owner' ? 'owner' : 'cashier');
}

const app = document.getElementById('app');

// Router
function routerNavigate(page) {
    state.currentPage = page;
    render();
}

function renderSidebar() {
    if (state.currentPage === 'login') return '';

    return `
        <div class="sidebar ${state.isSidebarOpen ? 'open' : ''}">
            <div class="sidebar-logo">
                <span class="material-icons-round">local_mall</span>
                Wong Dourip
            </div>
            
            <div style="padding: 0 16px; margin-bottom: 16px;">
                <div style="background: rgba(255,255,255,0.1); padding: 12px; border-radius: 8px;">
                    <div style="font-size: 0.8rem; opacity: 0.7;">Logged in as</div>
                    <div style="font-weight: 600;">${state.user ? state.user.name : 'Guest'}</div>
                </div>
            </div>

            <nav>
                <a href="#" onclick="window.navigate('admin')" class="nav-item ${state.currentPage === 'admin' ? 'active' : ''}" style="${state.user && state.user.role !== 'admin' && state.user.role !== 'owner' ? 'display:none' : ''}">
                    <span class="material-icons-round">dashboard</span> Admin
                </a>
                <a href="#" onclick="window.navigate('reports')" class="nav-item ${state.currentPage === 'reports' ? 'active' : ''}" style="${state.user && state.user.role !== 'admin' && state.user.role !== 'owner' ? 'display:none' : ''}">
                    <span class="material-icons-round">bar_chart</span> Reports
                </a>
                <a href="#" onclick="window.navigate('owner')" class="nav-item ${state.currentPage === 'owner' ? 'active' : ''}" style="${state.user && state.user.role !== 'owner' ? 'display:none' : ''}">
                    <span class="material-icons-round">trending_up</span> Owner
                </a>
                <a href="#" onclick="window.navigate('cashier')" class="nav-item ${state.currentPage === 'cashier' ? 'active' : ''}">
                    <span class="material-icons-round">point_of_sale</span> Cashier
                </a>
                <a href="#" onclick="window.navigate('users')" class="nav-item ${state.currentPage === 'users' ? 'active' : ''}" style="${state.user && state.user.role !== 'admin' && state.user.role !== 'owner' ? 'display:none' : ''}">
                    <span class="material-icons-round">people</span> Users
                </a>
                <a href="#" onclick="window.navigate('products')" class="nav-item ${state.currentPage === 'products' ? 'active' : ''}">
                    <span class="material-icons-round">inventory_2</span> Products
                </a>
                <div style="flex:1"></div>
                <a href="#" onclick="window.logout()" class="nav-item" style="color: #ff5252">
                    <span class="material-icons-round">logout</span> Logout
                </a>
            </nav>
        </div>
    `;
}

function render() {
    app.innerHTML = '';

    // Theme Logic
    document.body.className = ''; // Reset
    if (state.currentPage === 'cashier' || state.currentPage === 'login') {
        document.body.classList.add('theme-light');
    } else {
        document.body.classList.add('theme-dark');
    }

    // Login Screen Logic
    if (state.currentPage === 'login') {
        app.innerHTML = window.renderLogin();
        return;
    }

    const mainContent = document.createElement('div');
    mainContent.className = 'main-content';

    // Sidebar
    const sidebarHTML = renderSidebar();
    app.innerHTML = sidebarHTML;

    // Page Content
    let contentHTML = '';
    switch (state.currentPage) {
        case 'admin': contentHTML = window.renderAdminDashboard(); break;
        case 'reports': contentHTML = window.renderReports(); break; // Reports Route
        case 'owner': contentHTML = window.renderOwnerDashboard(); break;
        case 'cashier': contentHTML = window.renderCashier(); break;
        case 'users': contentHTML = window.renderUsers(); break;
        case 'products': contentHTML = window.renderProducts(); break;
        default: contentHTML = '<h1>404 Not Found</h1>';
    }

    mainContent.innerHTML = contentHTML;
    app.appendChild(mainContent);
}

// Global exposure for inline clicks
window.navigate = (page) => {
    routerNavigate(page);
};

window.attemptLogin = (email, password) => {
    const result = window.DataService.login(email, password);
    if (result.success) {
        state.user = result.user;
        localStorage.setItem('wd_currentUser', JSON.stringify(result.user));

        // Redirect based on role
        if (state.user.role === 'admin') routerNavigate('admin');
        else if (state.user.role === 'owner') routerNavigate('owner');
        else routerNavigate('cashier');
    } else {
        alert(result.message);
    }
};

window.logout = () => {
    if (state.user) {
        window.DataService.logout(state.user.id);
    }
    state.user = null;
    localStorage.removeItem('wd_currentUser');
    routerNavigate('login');
};

window.addToCart = (id, name, price) => {
    // Check stock first
    const products = window.DataService.getProducts();
    const product = products.find(p => p.id === id);

    if (product && product.stock > 0) {
        // Add to cart state
        const existingItem = state.cart.find(item => item.id === id);
        if (existingItem) {
            existingItem.qty++;
        } else {
            state.cart.push({ id, name, price, qty: 1 });
        }

        // Re-render cashier to show updated cart
        render();
    } else {
        alert('Out of stock!');
    }
};

window.removeFromCart = (index) => {
    state.cart.splice(index, 1);
    render();
};

window.checkout = () => {
    if (state.cart.length === 0) return;

    const total = state.cart.reduce((sum, item) => sum + (item.price * item.qty), 0);

    // 1. Save Transaction
    window.DataService.saveTransaction({
        items: [...state.cart],
        total: total
    });

    // 2. Update Stock
    state.cart.forEach(item => {
        window.DataService.updateProductStock(item.id, item.qty);
    });

    // 3. Show Receipt
    const date = new Date().toLocaleString();
    const receiptHTML = `
        <div class="modal-overlay" id="receipt-modal">
            <div class="receipt-modal">
                <div class="receipt-header">
                    <h2>Wong Dourip</h2>
                    <p>Jl. Mawar No. 123</p>
                    <p>${date}</p>
                </div>
                <div class="receipt-items">
                    ${state.cart.map(item => `
                        <div class="receipt-item">
                            <span>${item.qty}x ${item.name}</span>
                            <span>Rp ${(item.price * item.qty).toLocaleString()}</span>
                        </div>
                    `).join('')}
                </div>
                <div class="receipt-footer">
                    <div style="display:flex; justify-content:space-between; font-weight:bold; margin-bottom:12px;">
                        <span>TOTAL</span>
                        <span>Rp ${total.toLocaleString()}</span>
                    </div>
                    <p>Thank you for visiting!</p>
                    
                    <div style="margin-top: 20px; display: flex; gap: 8px;" class="no-print">
                        <button class="btn btn-primary w-full" onclick="window.print()">Print</button>
                        <button class="btn btn-outline w-full" onclick="window.closeReceipt()">Close</button>
                    </div>
                </div>
            </div>
        </div>
    `;

    // Append modal to body
    const modalContainer = document.createElement('div');
    modalContainer.innerHTML = receiptHTML;
    document.body.appendChild(modalContainer.firstElementChild);

    // 4. Clear Cart
    state.cart = [];
};

window.closeReceipt = () => {
    const modal = document.getElementById('receipt-modal');
    if (modal) modal.remove();
    render(); // Re-render to clear cart UI
};

// Initial Render
render();
