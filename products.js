window.renderProducts = function () {
    const products = window.DataService.getProducts();

    return `
        <div class="flex justify-between items-center" style="margin-bottom: 32px;">
            <h1>Product Management</h1>
            <button class="btn btn-primary" onclick="window.showProductModal()">
                <span class="material-icons-round" style="vertical-align: bottom; font-size: 20px;">add</span> Add Product
            </button>
        </div>

        <div class="card">
            <table style="width: 100%; border-collapse: collapse;">
                <thead>
                    <tr style="text-align: left; border-bottom: 2px solid var(--border-color);">
                        <th style="padding: 12px;">Product</th>
                        <th style="padding: 12px;">Category</th>
                        <th style="padding: 12px;">Price</th>
                        <th style="padding: 12px;">Stock</th>
                        <th style="padding: 12px; text-align: right;">Actions</th>
                    </tr>
                </thead>
                <tbody>
                    ${products.map(p => `
                        <tr>
                            <td style="padding: 12px;">
                                <div class="flex items-center gap-3">
                                    <div style="width: 40px; height: 40px; border-radius: 8px; background-color: ${p.color}; display: flex; align-items: center; justify-content: center; color: white; font-weight: bold;">
                                        ${p.name[0]}
                                    </div>
                                    <div style="font-weight: 600;">${p.name}</div>
                                </div>
                            </td>
                            <td style="padding: 12px;">
                                <span style="background-color: var(--bg-color); padding: 4px 12px; border-radius: 12px; font-size: 0.85rem;">
                                    ${p.category || 'General'}
                                </span>
                            </td>
                            <td style="padding: 12px;">Rp ${p.price.toLocaleString()}</td>
                            <td style="padding: 12px;">
                                <span style="color: ${p.stock < 10 ? '#ff5252' : 'inherit'}; font-weight: ${p.stock < 10 ? 'bold' : 'normal'};">
                                    ${p.stock}
                                </span>
                            </td>
                            <td style="padding: 12px; text-align: right;">
                                <button onclick="window.showProductModal(${p.id})" style="background: none; border: none; cursor: pointer; color: var(--text-muted); margin-right: 8px;">
                                    <span class="material-icons-round">edit</span>
                                </button>
                                <button onclick="window.deleteProduct(${p.id})" style="background: none; border: none; cursor: pointer; color: #ff5252;">
                                    <span class="material-icons-round">delete</span>
                                </button>
                            </td>
                        </tr>
                    `).join('')}
                </tbody>
            </table>
        </div>

        <!-- Product Modal -->
        <div id="product-modal" class="modal-overlay" style="display: none;">
            <div class="card" style="width: 400px; background: var(--card-bg); color: var(--text-main);">
                <h2 id="modal-title" style="margin-bottom: 24px;">Add Product</h2>
                <input type="hidden" id="product-id">
                
                <div style="display: grid; gap: 16px;">
                    <div>
                        <label style="display: block; margin-bottom: 8px; font-weight: 500;">Product Name</label>
                        <input type="text" id="product-name" placeholder="e.g. Latte" class="input-field" style="width: 100%; padding: 10px; border-radius: 6px; border: 1px solid var(--border-color); background: var(--bg-color); color: var(--text-main);">
                    </div>
                    
                    <div>
                        <label style="display: block; margin-bottom: 8px; font-weight: 500;">Category</label>
                        <select id="product-category" style="width: 100%; padding: 10px; border-radius: 6px; border: 1px solid var(--border-color); background: var(--bg-color); color: var(--text-main);">
                            <option value="Coffee">Coffee</option>
                            <option value="Tea">Tea</option>
                            <option value="Bakery">Bakery</option>
                            <option value="Food">Food</option>
                        </select>
                    </div>

                    <div class="flex gap-4">
                        <div style="flex: 1;">
                            <label style="display: block; margin-bottom: 8px; font-weight: 500;">Price (Rp)</label>
                            <input type="number" id="product-price" placeholder="15000" class="input-field" style="width: 100%; padding: 10px; border-radius: 6px; border: 1px solid var(--border-color); background: var(--bg-color); color: var(--text-main);">
                        </div>
                        <div style="flex: 1;">
                            <label style="display: block; margin-bottom: 8px; font-weight: 500;">Stock</label>
                            <input type="number" id="product-stock" placeholder="50" class="input-field" style="width: 100%; padding: 10px; border-radius: 6px; border: 1px solid var(--border-color); background: var(--bg-color); color: var(--text-main);">
                        </div>
                    </div>
                </div>

                <div class="flex gap-2" style="margin-top: 24px;">
                    <button class="btn btn-outline w-full" onclick="window.closeProductModal()">Cancel</button>
                    <button class="btn btn-primary w-full" onclick="window.saveProduct()">Save Product</button>
                </div>
            </div>
        </div>
    `;
};

window.showProductModal = (id = null) => {
    const modal = document.getElementById('product-modal');
    modal.style.display = 'flex';

    if (id) {
        // Edit Mode
        const products = window.DataService.getProducts();
        const product = products.find(p => p.id === id);
        if (product) {
            document.getElementById('modal-title').innerText = 'Edit Product';
            document.getElementById('product-id').value = product.id;
            document.getElementById('product-name').value = product.name;
            document.getElementById('product-category').value = product.category || 'Coffee';
            document.getElementById('product-price').value = product.price;
            document.getElementById('product-stock').value = product.stock;
        }
    } else {
        // Add Mode
        document.getElementById('modal-title').innerText = 'Add Product';
        document.getElementById('product-id').value = '';
        document.getElementById('product-name').value = '';
        document.getElementById('product-category').value = 'Coffee';
        document.getElementById('product-price').value = '';
        document.getElementById('product-stock').value = '';
    }
};

window.closeProductModal = () => {
    document.getElementById('product-modal').style.display = 'none';
};

window.saveProduct = () => {
    const id = document.getElementById('product-id').value;
    const name = document.getElementById('product-name').value;
    const category = document.getElementById('product-category').value;
    const price = parseInt(document.getElementById('product-price').value);
    const stock = parseInt(document.getElementById('product-stock').value);

    if (!name || isNaN(price) || isNaN(stock)) {
        alert('Please fill in all fields correctly');
        return;
    }

    const product = {
        id: id ? parseInt(id) : null,
        name,
        category,
        price,
        stock
    };

    window.DataService.saveProduct(product);
    alert('Product saved successfully!');
    window.closeProductModal();
    window.render();
};

window.deleteProduct = (id) => {
    if (confirm('Are you sure you want to delete this product?')) {
        window.DataService.deleteProduct(id);
        window.render();
    }
};
