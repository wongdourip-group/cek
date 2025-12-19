window.renderAdminDashboard = function () {
    const transactions = window.DataService.getTransactions();
    const totalSales = transactions.reduce((sum, t) => sum + t.total, 0);
    const totalTransactions = transactions.length;
    const recentTransactions = transactions.slice(-5).reverse();

    return `
        <div class="flex justify-between items-center" style="margin-bottom: 32px;">
            <h1>Admin Dashboard</h1>
            <button class="btn btn-primary" onclick="window.DataService.exportTransactionsToCSV()">
                <span class="material-icons-round" style="vertical-align: bottom; font-size: 20px;">download</span> Export Report
            </button>
        </div>

        <div class="stats-grid">
            <div class="card stat-card">
                <div class="flex justify-between">
                    <h3>Total Sales</h3>
                    <span class="material-icons-round" style="color: var(--primary);">monetization_on</span>
                </div>
                <div class="value">Rp ${totalSales.toLocaleString()}</div>
                <div style="color: green; font-size: 0.85rem; margin-top: 8px;">
                    <span class="material-icons-round" style="font-size: 14px; vertical-align: middle;">arrow_upward</span> Live Data
                </div>
            </div>
            
            <div class="card stat-card">
                <div class="flex justify-between">
                    <h3>Transactions</h3>
                    <span class="material-icons-round" style="color: var(--accent); color: orange;">receipt_long</span>
                </div>
                <div class="value">${totalTransactions}</div>
                <div style="color: var(--text-muted); font-size: 0.85rem; margin-top: 8px;">
                    Lifetime
                </div>
            </div>

            <div class="card stat-card">
                <div class="flex justify-between">
                    <h3>Active Staff</h3>
                    <span class="material-icons-round" style="color: blue;">people</span>
                </div>
                <div class="flex gap-2" style="margin-top: 16px;">
                    <button class="btn btn-primary w-full" onclick="window.showExportMenu()">
                        <span class="material-icons-round" style="vertical-align: middle; margin-right: 8px;">download</span> 
                        Export Data...
                    </button>
                </div>
            </div>
            
            <div class="card" style="flex: 2;">
                <h3>Recent Transactions</h3>
                <div style="margin-top: 16px;">
                    <table style="width: 100%; border-collapse: collapse;">
                        <thead>
                            <tr style="text-align: left; border-bottom: 2px solid var(--border-color);">
                                <th style="padding: 12px; color: var(--text-muted);">ID</th>
                                <th style="padding: 12px; color: var(--text-muted);">Date</th>
                                <th style="padding: 12px; color: var(--text-muted);">Items</th>
                                <th style="padding: 12px; text-align: right; color: var(--text-muted);">Total</th>
                            </tr>
                        </thead>
                        <tbody>
                            ${recentTransactions.length ? recentTransactions.map(t => `
                                <tr style="border-bottom: 1px solid var(--border-color);">
                                    <td style="padding: 12px;">#${t.id.toString().slice(-4)}</td>
                                    <td style="padding: 12px;">${new Date(t.date).toLocaleDateString()}</td>
                                    <td style="padding: 12px;">${t.items.length} items</td>
                                    <td style="padding: 12px; text-align: right; font-weight: 500;">Rp ${t.total.toLocaleString()}</td>
                                </tr>
                            `).join('') : `<tr><td colspan="4" style="padding:20px; text-align:center; color:var(--text-muted);">No transactions yet</td></tr>`}
                        </tbody>
                    </table>
                </div>
            </div>
        </div>

        <!-- Export Menu Modal -->
        <div id="export-menu-modal" class="modal-overlay" style="display: none;">
            <div class="card" style="width: 350px; background: var(--card-bg); color: var(--text-main);">
                <div class="flex justify-between items-center" style="margin-bottom: 20px;">
                    <h3>Export Data</h3>
                    <button onclick="document.getElementById('export-menu-modal').style.display='none'" style="background:none; border:none; cursor:pointer;">
                         <span class="material-icons-round">close</span>
                    </button>
                </div>
                
                <div class="flex flex-col gap-3">
                    <button class="btn btn-outline w-full" onclick="window.DataService.exportTransactionsToCSV(); document.getElementById('export-menu-modal').style.display='none'">
                        <span class="material-icons-round">receipt_long</span> Export Transactions
                    </button>
                    <button class="btn btn-outline w-full" onclick="window.DataService.exportProductsToCSV(); document.getElementById('export-menu-modal').style.display='none'">
                        <span class="material-icons-round">inventory_2</span> Export Products
                    </button>
                    <button class="btn btn-outline w-full" onclick="window.DataService.exportUsersToCSV(); document.getElementById('export-menu-modal').style.display='none'">
                        <span class="material-icons-round">people</span> Export Users
                    </button>
                </div>
            </div>
        </div>
    `;
};

window.showExportMenu = () => {
    const modal = document.getElementById('export-menu-modal');
    modal.style.display = 'flex';
};
