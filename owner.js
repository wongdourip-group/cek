window.renderOwnerDashboard = function () {
    // Mock data for chart
    const salesData = [40, 60, 45, 80, 55, 90, 70];
    const days = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];

    return `
        <h1>Owner Dashboard</h1>
        <p style="color: var(--text-muted); margin-bottom: 24px;">Detailed financial overview</p>

        <div class="card" style="margin-bottom: 24px;">
            <div class="flex justify-between items-center" style="margin-bottom: 24px;">
                <h3>Weekly Sales Trend</h3>
                <div class="flex gap-2">
                    <button class="btn btn-outline" style="padding: 6px 12px; font-size: 0.8rem;">Weekly</button>
                    <button class="btn btn-outline" style="padding: 6px 12px; font-size: 0.8rem; border: none;">Monthly</button>
                </div>
            </div>
            
            <!-- CSS Chart -->
            <div style="display: flex; align-items: flex-end; justify-content: space-around; height: 200px; padding-bottom: 10px; border-bottom: 1px solid var(--border-color);">
                ${salesData.map((height, i) => `
                    <div style="display: flex; flex-direction: column; align-items: center; width: 100%;">
                        <div style="
                            width: 30%; 
                            height: ${height * 2}px; 
                            background: linear-gradient(180deg, var(--primary) 0%, var(--primary-light) 100%); 
                            border-radius: 4px 4px 0 0;
                            transition: height 0.5s;
                        " title="${height}%"></div>
                        <span style="font-size: 0.8rem; color: var(--text-muted); margin-top: 8px;">${days[i]}</span>
                    </div>
                `).join('')}
            </div>
        </div>

        <div class="flex gap-4" style="flex-wrap: wrap;">
            <div class="card" style="flex: 1; min-width: 300px;">
                <h3>Top Selling Items</h3>
                <div style="margin-top: 16px;">
                    <div class="flex items-center justify-between" style="margin-bottom: 12px; padding-bottom: 12px; border-bottom: 1px solid #f0f0f0;">
                        <div class="flex items-center gap-2">
                            <div style="width: 40px; height: 40px; background-color: #eee; border-radius: 8px;"></div> 
                            <div>
                                <div style="font-weight: 500;">Espresso Roast</div>
                                <div style="font-size: 0.8rem; color: var(--text-muted);">Coffee</div>
                            </div>
                        </div>
                        <div style="font-weight: 600;">324 sold</div>
                    </div>
                    <div class="flex items-center justify-between" style="margin-bottom: 12px; padding-bottom: 12px; border-bottom: 1px solid #f0f0f0;">
                         <div class="flex items-center gap-2">
                            <div style="width: 40px; height: 40px; background-color: #eee; border-radius: 8px;"></div> 
                            <div>
                                <div style="font-weight: 500;">Green Tea Latte</div>
                                <div style="font-size: 0.8rem; color: var(--text-muted);">Tea</div>
                            </div>
                        </div>
                        <div style="font-weight: 600;">218 sold</div>
                    </div>
                    <div class="flex items-center justify-between">
                         <div class="flex items-center gap-2">
                            <div style="width: 40px; height: 40px; background-color: #eee; border-radius: 8px;"></div> 
                            <div>
                                <div style="font-weight: 500;">Cheese Croissant</div>
                                <div style="font-size: 0.8rem; color: var(--text-muted);">Bakery</div>
                            </div>
                        </div>
                        <div style="font-weight: 600;">145 sold</div>
                    </div>
                </div>
            </div>

             <div class="card" style="flex: 1; min-width: 300px;">
                <h3>Category Distribution</h3>
                 <!-- CSS Pie Chart Representation (Simplified to Bars for vanilla) -->
                 <div style="margin-top: 20px;">
                    <div style="margin-bottom: 12px;">
                        <div class="flex justify-between" style="margin-bottom: 4px; font-size: 0.9rem;">
                            <span>Coffee</span>
                            <span>45%</span>
                        </div>
                        <div style="width: 100%; height: 8px; background-color: #eee; border-radius: 4px;">
                            <div style="width: 45%; height: 100%; background-color: var(--primary); border-radius: 4px;"></div>
                        </div>
                    </div>
                    <div style="margin-bottom: 12px;">
                        <div class="flex justify-between" style="margin-bottom: 4px; font-size: 0.9rem;">
                            <span>Tea</span>
                            <span>30%</span>
                        </div>
                        <div style="width: 100%; height: 8px; background-color: #eee; border-radius: 4px;">
                            <div style="width: 30%; height: 100%; background-color: var(--accent); border-radius: 4px;"></div>
                        </div>
                    </div>
                    <div>
                        <div class="flex justify-between" style="margin-bottom: 4px; font-size: 0.9rem;">
                            <span>Bakery</span>
                            <span>25%</span>
                        </div>
                        <div style="width: 100%; height: 8px; background-color: #eee; border-radius: 4px;">
                            <div style="width: 25%; height: 100%; background-color: orange; border-radius: 4px;"></div>
                        </div>
                    </div>
                 </div>
            </div>
        </div>
    `;
}
