window.renderCashier = function () {
    // Initialize filter state if not exists
    if (!window.cashierState) {
        window.cashierState = {
            category: 'All',
            search: ''
        };
    }

    const cart = state.cart || [];
    const subtotal = cart.reduce((sum, item) => sum + (item.price * item.qty), 0);
    const tax = subtotal * 0.1;
    const total = subtotal + tax;

    // We render the layout once, then populate the grid using the separate helper
    setTimeout(() => window.renderProductGrid(), 0);

    return `
        <div class="flex h-full gap-4" style="height: calc(100vh - 48px); overflow: hidden;">
            <!-- Product Grid -->
            <div style="flex: 2; display: flex; flex-direction: column; overflow: hidden;">
                <div class="flex justify-between items-center" style="margin-bottom: 16px;">
                    <h1 style="color: var(--text-main);">Cashier</h1>
                    <div style="position: relative;">
                        <input type="text" id="search-input" placeholder="Search product..." 
                            value="${window.cashierState.search}"
                            oninput="window.updateCashierFilter('search', this.value)"
                            style="padding: 10px 16px; padding-left: 40px; border-radius: 20px; width: 200px; border: 1px solid var(--border-color); background: var(--bg-color); color: var(--text-main);">
                        <span class="material-icons-round" style="position: absolute; left: 12px; top: 10px; color: var(--text-muted); font-size: 20px;">search</span>
                    </div>
                </div>
                
                <div style="flex: 1; overflow-y: auto; padding-right: 8px;">
                     <!-- Categories -->
                    <div class="flex gap-2" style="margin-bottom: 20px; overflow-x: auto; padding-bottom: 4px;" id="category-filters">
                        ${['All', 'Coffee', 'Tea', 'Bakery', 'Food'].map(cat => `
                            <button class="btn ${window.cashierState.category === cat ? 'btn-primary' : 'btn-outline'}" 
                                onclick="window.updateCashierFilter('category', '${cat}')"
                                style="padding: 6px 16px; border-radius: 20px; border-color: ${window.cashierState.category === cat ? '' : 'transparent'};">
                                ${cat}
                            </button>
                        `).join('')}
                    </div>

                    <div id="product-grid" style="display: grid; grid-template-columns: repeat(auto-fill, minmax(150px, 1fr)); gap: 16px;">
                        <!-- Filled by window.renderProductGrid -->
                    </div>
                </div>
            </div>

            <!-- Cart Sidebar -->
            <div class="card" style="flex: 1; max-width: 350px; display: flex; flex-direction: column; height: 100%;">
                <h2 style="margin-bottom: 16px;">Current Order</h2>
                <div style="flex: 1; overflow-y: auto; border: 1px dashed var(--border-color); border-radius: 8px; margin-bottom: 16px; background-color: var(--bg-color); padding: 8px;">
                    ${cart.length === 0 ?
            '<div style="height: 100%; display: flex; align-items: center; justify-content: center; color: var(--text-muted);">Cart is empty</div>' :
            cart.map((item, index) => `
                            <div style="display: flex; justify-content: space-between; align-items: center; padding: 8px 0; border-bottom: 1px solid var(--border-color);">
                                <div>
                                    <div style="font-weight: 600;">${item.name}</div>
                                    <div style="font-size: 0.85rem; color: var(--text-muted);">Rp ${item.price.toLocaleString()} x ${item.qty}</div>
                                </div>
                                <div style="display: flex; align-items: center; gap: 8px;">
                                    <span style="font-weight: bold;">Rp ${(item.price * item.qty).toLocaleString()}</span>
                                    <button onclick="window.removeFromCart(${index})" style="background: none; border: none; color: #ff5252; cursor: pointer;">
                                        <span class="material-icons-round" style="font-size: 18px;">close</span>
                                    </button>
                                </div>
                            </div>
                        `).join('')
        }
                </div>

                <div style="border-top: 1px solid var(--border-color); padding-top: 16px;">
                    <div class="flex justify-between" style="margin-bottom: 8px;">
                        <span>Subtotal</span>
                        <span>Rp ${subtotal.toLocaleString()}</span>
                    </div>
                    <div class="flex justify-between" style="margin-bottom: 8px;">
                        <span>Tax (10%)</span>
                        <span>Rp ${tax.toLocaleString()}</span>
                    </div>
                    <div class="flex justify-between" style="font-size: 1.2rem; font-weight: 700; margin-bottom: 16px; color: var(--primary);">
                        <span>Total</span>
                        <span>Rp ${total.toLocaleString()}</span>
                    </div>
                    <button class="btn btn-primary w-full" style="height: 48px;" onclick="window.checkout()" ${cart.length === 0 ? 'disabled' : ''}>Charge</button>
                </div>
            </div>
        </div>
    `;
}

window.updateCashierFilter = (type, value) => {
    if (type === 'category') window.cashierState.category = value;
    if (type === 'search') window.cashierState.search = value.toLowerCase();

    // Update Category Button Styles
    if (type === 'category') {
        window.render(); // Re-render whole page to update button styles easily
    } else {
        window.renderProductGrid(); // Just update grid for search
    }
};

window.renderProductGrid = () => {
    const products = window.DataService.getProducts();
    const grid = document.getElementById('product-grid');
    if (!grid) return;

    const filtered = products.filter(p => {
        const matchCat = window.cashierState.category === 'All' || p.category === window.cashierState.category;
        const matchSearch = !window.cashierState.search || p.name.toLowerCase().includes(window.cashierState.search);
        return matchCat && matchSearch;
    });

    grid.innerHTML = filtered.map(p => `
        <div class="card" style="padding: 16px; cursor: pointer; transition: transform 0.2s; display: flex; flex-direction: column; align-items: center; text-align: center; border: 1px solid var(--border-color); opacity: ${p.stock === 0 ? '0.5' : '1'}" onclick="${p.stock > 0 ? `window.addToCart(${p.id}, '${p.name}', ${p.price})` : 'alert(\'Out of stock!\')'}">
            <div style="width: 80px; height: 80px; border-radius: 50%; background-color: ${p.color}; margin-bottom: 12px; display: flex; align-items: center; justify-content: center; color: white; font-weight: bold; font-size: 1.5rem;">
                ${p.name[0]}
            </div>
            <div style="font-weight: 600; margin-bottom: 4px; color: var(--text-main);">${p.name}</div>
            <div style="color: var(--primary); font-weight: 700;">Rp ${p.price.toLocaleString()}</div>
            <div style="font-size: 0.8rem; color: ${p.stock === 0 ? 'red' : 'var(--text-muted)'}; margin-top: 4px;">
                ${p.stock === 0 ? 'Out of Stock' : p.stock + ' left'}
            </div>
        </div>
    `).join('');

    if (filtered.length === 0) {
        grid.innerHTML = '<div style="grid-column: 1 / -1; text-align: center; color: var(--text-muted); padding: 40px;">No products found</div>';
    }
};
