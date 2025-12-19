window.renderReports = function () {
    const dailySales = window.DataService.getSalesReport('daily').slice(-7); // Last 7 days
    const weeklySales = window.DataService.getSalesReport('weekly').slice(-4); // Last 4 weeks
    const monthlySales = window.DataService.getSalesReport('monthly').slice(-6); // Last 6 months
    const topProducts = window.DataService.getTopProducts(5);

    // Helpers to format currency
    const fmt = (n) => 'Rp ' + n.toLocaleString();

    return `
        <div class="flex justify-between items-center" style="margin-bottom: 32px;">
            <h1>Analytics & Reports</h1>
            <div style="font-size: 0.9rem; color: var(--text-muted);">
                Overview of your business performance
            </div>
        </div>

        <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 24px; margin-bottom: 32px;">
            <!-- Top Products Card -->
            <div class="card">
                <h3 style="margin-bottom: 16px; border-bottom: 1px solid var(--border-color); padding-bottom: 12px;">🏆 Top Selling Products</h3>
                <table style="width: 100%;">
                    ${topProducts.map((p, i) => `
                        <tr>
                            <td style="padding: 8px 0; font-weight: bold; color: var(--text-muted);">#${i + 1}</td>
                            <td style="padding: 8px 0; width: 100%; padding-left: 12px;">${p.name}</td>
                            <td style="padding: 8px 0; text-align: right; white-space: nowrap;">${p.qty} sold</td>
                            <td style="padding: 8px 0; text-align: right; padding-left: 16px; font-weight: 600;">${fmt(p.revenue)}</td>
                        </tr>
                    `).join('')}
                    ${topProducts.length === 0 ? '<tr><td colspan="4" style="text-align:center; padding: 20px;">No sales data yet.</td></tr>' : ''}
                </table>
            </div>

            <!-- Daily Sales Summary -->
            <div class="card">
                <h3 style="margin-bottom: 16px; border-bottom: 1px solid var(--border-color); padding-bottom: 12px;">📅 Daily Sales (Last 7 Days)</h3>
                <div style="display: flex; flex-direction: column; gap: 12px;">
                    ${dailySales.map(d => `
                        <div style="display: flex; justify-content: space-between; align-items: center;">
                            <span style="color: var(--text-muted);">${d.label}</span>
                            <div style="flex: 1; margin: 0 16px; height: 8px; background: var(--bg-color); border-radius: 4px; overflow: hidden;">
                                <div style="width: ${Math.min(100, (d.value / 1000000) * 100)}%; height: 100%; background: var(--primary);"></div>
                            </div>
                            <span style="font-weight: 600;">${fmt(d.value)}</span>
                        </div>
                    `).join('')}
                    ${dailySales.length === 0 ? '<div style="text-align:center; padding: 20px;">No daily data yet.</div>' : ''}
                </div>
            </div>
        </div>

        <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 24px;">
            <!-- Weekly Sales -->
            <div class="card">
                <h3 style="margin-bottom: 16px; border-bottom: 1px solid var(--border-color); padding-bottom: 12px;">🗓️ Weekly Performance</h3>
                 <div style="display: flex; flex-direction: column; gap: 12px;">
                    ${weeklySales.map(d => `
                        <div style="display: flex; justify-content: space-between; align-items: center;">
                            <span style="color: var(--text-muted);">${d.label}</span>
                             <span style="font-weight: 600;">${fmt(d.value)}</span>
                        </div>
                    `).join('')}
                      ${weeklySales.length === 0 ? '<div style="text-align:center; padding: 20px;">No weekly data yet.</div>' : ''}
                </div>
            </div>

            <!-- Monthly Sales -->
            <div class="card">
                <h3 style="margin-bottom: 16px; border-bottom: 1px solid var(--border-color); padding-bottom: 12px;">📆 Monthly Overview</h3>
                 <div style="display: flex; flex-direction: column; gap: 12px;">
                    ${monthlySales.map(d => `
                        <div style="display: flex; justify-content: space-between; align-items: center;">
                            <span style="color: parseInt(d.label) % 2 === 0 ? var(--text-main) : var(--text-main);">${d.label}</span>
                             <span style="font-weight: 600; color: #4CAF50;">${fmt(d.value)}</span>
                        </div>
                    `).join('')}
                     ${monthlySales.length === 0 ? '<div style="text-align:center; padding: 20px;">No monthly data yet.</div>' : ''}
                </div>
            </div>
        </div>
    `;
};
