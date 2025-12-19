window.DataService = {
    init: function () {
        if (!localStorage.getItem('wd_products')) {
            const defaultProducts = [
                { id: 1, name: 'Espresso Roast', category: 'Coffee', price: 150000, stock: 45, color: '#795548' },
                { id: 2, name: 'Green Tea Latte', category: 'Tea', price: 45000, stock: 20, color: '#4CAF50' },
                { id: 3, name: 'Cheese Croissant', category: 'Bakery', price: 25000, stock: 12, color: '#FFC107' },
                { id: 4, name: 'Caramel Macchiato', category: 'Coffee', price: 55000, stock: 35, color: '#3E2723' },
                { id: 5, name: 'Thai Tea', category: 'Tea', price: 28000, stock: 50, color: '#FF9800' },
            ];
            localStorage.setItem('wd_products', JSON.stringify(defaultProducts));
        }

        // Initialize or Fix Users
        let users = JSON.parse(localStorage.getItem('wd_users') || 'null');

        if (!users) {
            // Create defaults if not exist
            const defaultUsers = [
                { id: 1, name: 'Sarah Jenkins', role: 'cashier', email: 'sarah@wongdourip.com', status: 'Active', joinDate: '2023-01-01', password: '123' },
                { id: 2, name: 'Mike Ross', role: 'admin', email: 'mike@wongdourip.com', status: 'Active', joinDate: '2023-01-01', password: '123' },
                { id: 3, name: 'Rachel Zane', role: 'owner', email: 'rachel@wongdourip.com', status: 'Active', joinDate: '2023-01-01', password: '123' },
            ];
            localStorage.setItem('wd_users', JSON.stringify(defaultUsers));
        } else {
            // Migration/Fix for existing data
            let modified = false;
            users = users.map(u => {
                // Ensure password and status
                if (!u.password) { u.password = '123'; modified = true; }
                if (!u.status) { u.status = 'Active'; modified = true; }
                // Ensure role is lowercase
                if (u.role && u.role !== u.role.toLowerCase()) {
                    u.role = u.role.toLowerCase();
                    modified = true;
                }
                return u;
            });

            if (modified) {
                localStorage.setItem('wd_users', JSON.stringify(users));
                console.log('Migrated legacy user data.');
            }
        }

        if (!localStorage.getItem('wd_transactions')) {
            // Some mock transactions for the charts
            localStorage.setItem('wd_transactions', JSON.stringify([]));
        }
    },

    getProducts: function () {
        return JSON.parse(localStorage.getItem('wd_products') || '[]');
    },

    saveProduct: function (product) {
        const products = this.getProducts();
        if (product.id) {
            const index = products.findIndex(p => p.id === product.id);
            products[index] = product;
        } else {
            product.id = Date.now();
            product.color = product.color || '#' + Math.floor(Math.random() * 16777215).toString(16); // Random color
            products.push(product);
        }
        localStorage.setItem('wd_products', JSON.stringify(products));
    },

    deleteProduct: function (id) {
        const products = this.getProducts();
        const updatedProducts = products.filter(p => p.id !== id);
        localStorage.setItem('wd_products', JSON.stringify(updatedProducts));
    },

    getUsers: function () {
        return JSON.parse(localStorage.getItem('wd_users') || '[]');
    },

    login: function (email, password) {
        const users = this.getUsers();
        const safeEmail = email.trim().toLowerCase();
        const safePassword = password.trim();

        const userIndex = users.findIndex(u => u.email.toLowerCase() === safeEmail && u.password === safePassword);

        if (userIndex !== -1) {
            const user = users[userIndex];

            // Only block if explicitly Inactive (Banned)
            if (user.status === 'Inactive') {
                return { success: false, message: 'Account is inactive. Please contact admin.' };
            }

            // Update Session Info
            user.status = 'Active';
            user.lastLogin = new Date().toISOString();
            users[userIndex] = user;
            localStorage.setItem('wd_users', JSON.stringify(users));

            return { success: true, user: user };
        }
        return { success: false, message: 'Invalid email or password' };
    },

    logout: function (userId) {
        const users = this.getUsers();
        const userIndex = users.findIndex(u => u.id === userId);
        if (userIndex !== -1) {
            users[userIndex].status = 'Logged Out';
            users[userIndex].lastLogout = new Date().toISOString();
            localStorage.setItem('wd_users', JSON.stringify(users));
        }
    },

    saveUser: function (user) {
        const users = this.getUsers();

        if (user.id) {
            // Update existing
            const index = users.findIndex(u => u.id === user.id);
            if (index !== -1) {
                // Keep password if not provided (empty string passed)
                if (!user.password) {
                    user.password = users[index].password;
                }
                // Keep other fields if undefined
                user.joinDate = users[index].joinDate;
                user.lastLogin = users[index].lastLogin;
                user.lastLogout = users[index].lastLogout;

                users[index] = { ...users[index], ...user };
            }
        } else {
            // Create new
            user.id = Date.now();
            user.status = user.status || 'Active';
            user.joinDate = new Date().toISOString().split('T')[0];
            user.password = user.password || '123456';
            users.push(user);
        }

        localStorage.setItem('wd_users', JSON.stringify(users));
    },

    deleteUser: function (id) {
        const users = this.getUsers();
        const updatedUsers = users.filter(u => u.id !== id);
        localStorage.setItem('wd_users', JSON.stringify(updatedUsers));
    },

    getTransactions: function () {
        return JSON.parse(localStorage.getItem('wd_transactions') || '[]');
    },

    saveTransaction: function (transaction) {
        const transactions = this.getTransactions();
        transaction.id = Date.now();
        transaction.date = new Date().toISOString();
        transactions.push(transaction);
        localStorage.setItem('wd_transactions', JSON.stringify(transactions));
    },

    // Analytics Helpers
    getTotalSales: function () {
        const transactions = this.getTransactions();
        return transactions.reduce((sum, t) => sum + t.total, 0);
    },

    getTopProducts: function (limit = 5) {
        const transactions = this.getTransactions();
        const productSales = {};

        transactions.forEach(t => {
            t.items.forEach(item => {
                if (!productSales[item.name]) {
                    productSales[item.name] = { name: item.name, qty: 0, revenue: 0 };
                }
                productSales[item.name].qty += item.qty;
                productSales[item.name].revenue += item.qty * item.price;
            });
        });

        return Object.values(productSales)
            .sort((a, b) => b.qty - a.qty)
            .slice(0, limit);
    },

    getSalesReport: function (type) {
        const transactions = this.getTransactions();
        const now = new Date();
        const report = {};

        transactions.forEach(t => {
            const date = new Date(t.date);
            let key;

            if (type === 'daily') {
                key = date.toLocaleDateString('en-US', { weekday: 'short', day: 'numeric' }); // Mon 12
            } else if (type === 'weekly') {
                // Get week number
                const startOfYear = new Date(date.getFullYear(), 0, 1);
                const pastDays = (date - startOfYear) / 86400000;
                const weekNum = Math.ceil((pastDays + startOfYear.getDay() + 1) / 7);
                key = `Week ${weekNum}`;
            } else if (type === 'monthly') {
                key = date.toLocaleDateString('en-US', { month: 'short', year: 'numeric' }); // Dec 2023
            }

            if (!report[key]) report[key] = 0;
            report[key] += t.total;
        });

        // Convert to array and sort (simple sort for now)
        return Object.entries(report).map(([label, value]) => ({ label, value }));
    },

    updateProductStock: function (id, quantitySold) {
        const products = this.getProducts();
        const productIndex = products.findIndex(p => p.id === id);
        if (productIndex !== -1) {
            products[productIndex].stock = Math.max(0, products[productIndex].stock - quantitySold);
            localStorage.setItem('wd_products', JSON.stringify(products));
            return true;
        }
        return false;
    },

    // --- EXPORT FEATURES ---

    _showExportModal: function (title, csvContent) {
        const modalId = 'csv-modal';
        const existingModal = document.getElementById(modalId);
        if (existingModal) existingModal.remove();

        const modalHTML = `
            <div class="modal-overlay" id="${modalId}">
                <div class="card" style="width: 500px; max-width: 90%; background: white; padding: 24px; display: flex; flex-direction: column; gap: 16px;">
                    <div class="flex justify-between items-center">
                        <h3>Export ${title}</h3>
                        <button onclick="document.getElementById('${modalId}').remove()" style="background:none; border:none; cursor:pointer;">
                             <span class="material-icons-round">close</span>
                        </button>
                    </div>
                    <p style="font-size: 0.9rem; color: var(--text-muted);">
                        Copy the text below and paste it into Excel or Notepad.
                    </p>
                    <textarea id="csv-text" style="width: 100%; height: 200px; padding: 10px; font-family: monospace; border: 1px solid var(--border-color); border-radius: 8px;" readonly>${csvContent}</textarea>
                    <div class="flex gap-2">
                        <button class="btn btn-primary w-full" onclick="window.DataService.copyCSV()">
                            <span class="material-icons-round" style="font-size: 18px;">content_copy</span> Copy to Clipboard
                        </button>
                        <button class="btn btn-outline w-full" onclick="document.getElementById('${modalId}').remove()">Close</button>
                    </div>
                </div>
            </div>
        `;

        const modalContainer = document.createElement('div');
        modalContainer.innerHTML = modalHTML;
        document.body.appendChild(modalContainer.firstElementChild);
    },

    exportTransactionsToCSV: function () {
        const transactions = this.getTransactions();
        if (transactions.length === 0) { alert('No transactions to export!'); return; }

        const headers = ["Date", "Transaction ID", "Total Amount", "Items"];
        const rows = transactions.map(t => {
            const date = new Date(t.date).toLocaleDateString() + ' ' + new Date(t.date).toLocaleTimeString();
            const itemsString = t.items.map(i => `${i.qty}x ${i.name}`).join(', ').replace(/"/g, '""');
            return [`"${date}"`, `"${t.id}"`, t.total, `"${itemsString}"`].join(';');
        });

        const csvContent = [headers.join(';'), ...rows].join('\r\n');
        this._showExportModal("Transactions", csvContent);
    },

    exportProductsToCSV: function () {
        const products = this.getProducts();
        if (products.length === 0) { alert('No products to export!'); return; }

        const headers = ["ID", "Name", "Category", "Price", "Stock"];
        const rows = products.map(p => {
            return [`"${p.id}"`, `"${p.name.replace(/"/g, '""')}"`, `"${p.category}"`, p.price, p.stock].join(';');
        });

        const csvContent = [headers.join(';'), ...rows].join('\r\n');
        this._showExportModal("Products", csvContent);
    },

    exportUsersToCSV: function () {
        const users = this.getUsers();
        if (users.length === 0) { alert('No users to export!'); return; }

        const headers = ["ID", "Name", "Email", "Role", "Status", "Join Date"];
        const rows = users.map(u => {
            return [`"${u.id}"`, `"${u.name.replace(/"/g, '""')}"`, `"${u.email}"`, u.role, u.status, `"${u.joinDate}"`].join(';');
        });

        const csvContent = [headers.join(';'), ...rows].join('\r\n');
        this._showExportModal("Users", csvContent);
    },

    copyCSV: function () {
        const copyText = document.getElementById("csv-text");
        copyText.select();
        copyText.setSelectionRange(0, 99999);
        navigator.clipboard.writeText(copyText.value).then(() => {
            alert("Copied! Now open Excel and Paste (Ctrl+V).");
        });
    }
};

// Initialize immediately
window.DataService.init();
