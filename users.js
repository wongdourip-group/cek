window.renderUsers = function () {
    const users = window.DataService.getUsers();

    return `
        <div class="flex justify-between items-center" style="margin-bottom: 32px;">
            <h1>User Management</h1>
            <button class="btn btn-primary" onclick="window.showAddUserModal()">
                <span class="material-icons-round" style="vertical-align: bottom; font-size: 20px;">add</span> Add User
            </button>
        </div>

        <div class="card">
            <table style="width: 100%; border-collapse: collapse;">
                <thead>
                    <tr style="text-align: left; border-bottom: 2px solid var(--border-color);">
                        <th style="padding: 12px;">Name</th>
                        <th style="padding: 12px;">Role</th>
                        <th style="padding: 12px;">Status</th>
                        <th style="padding: 12px;">Session History</th>
                        <th style="padding: 12px; text-align: right;">Actions</th>
                    </tr>
                </thead>
                <tbody>
                    ${users.map(user => `
                        <tr>
                            <td style="padding: 12px;">
                                <div class="flex items-center gap-3">
                                    <div class="profile-icon">${user.name[0]}</div>
                                    <div>
                                        <div style="font-weight: 600;">${user.name}</div>
                                        <div style="font-size: 0.85rem; color: var(--text-muted);">${user.email}</div>
                                    </div>
                                </div>
                            </td>
                            <td style="padding: 12px;">
                                <span class="role-badge ${user.role === 'admin' ? 'role-admin' : 'role-cashier'}">
                                    ${user.role.charAt(0).toUpperCase() + user.role.slice(1)}
                                </span>
                            </td>
                            <td style="padding: 12px;">
                                <span style="display: inline-block; width: 8px; height: 8px; border-radius: 50%; background-color: ${user.status === 'Active' ? '#4CAF50' : '#FF5252'}; margin-right: 6px;"></span>
                                ${user.status}
                            </td>
                            <td style="padding: 12px;">
                                <div style="font-size: 0.8rem; line-height: 1.4;">
                                    <div><span style="color: #4CAF50;">In:</span> ${user.lastLogin ? new Date(user.lastLogin).toLocaleString() : '-'}</div>
                                    <div style="color: var(--text-muted);"><span style="color: #ff5252;">Out:</span> ${user.lastLogout ? new Date(user.lastLogout).toLocaleString() : '-'}</div>
                                </div>
                            </td>
                            <td style="padding: 12px; text-align: right;">
                                <button onclick="window.showAddUserModal(${user.id})" style="background: none; border: none; cursor: pointer; color: var(--text-muted); margin-right: 8px;">
                                    <span class="material-icons-round">edit</span>
                                </button>
                                <button onclick="window.deleteUser(${user.id})" style="background: none; border: none; cursor: pointer; color: #ff5252;">
                                    <span class="material-icons-round">delete</span>
                                </button>
                            </td>
                        </tr>
                    `).join('')}
                </tbody>
            </table>
        </div>

        <!-- Add/Edit User Modal -->
        <div id="add-user-modal" class="modal-overlay" style="display: none;">
            <div class="card" style="width: 400px; background: var(--card-bg); color: var(--text-main);">
                <h2 id="user-modal-title" style="margin-bottom: 24px;">New Staff Member</h2>
                <input type="hidden" id="user-id">
                
                <div style="display: grid; gap: 16px;">
                    <div>
                        <label style="display: block; margin-bottom: 8px; font-weight: 500;">Full Name</label>
                        <input type="text" id="new-user-name" placeholder="e.g. John Doe" class="input-field" style="width: 100%; padding: 10px; border-radius: 6px; border: 1px solid var(--border-color); background: var(--bg-color); color: var(--text-main);">
                    </div>
                    
                    <div>
                        <label style="display: block; margin-bottom: 8px; font-weight: 500;">Email</label>
                        <input type="email" id="new-user-email" placeholder="john@wongdourip.com" class="input-field" style="width: 100%; padding: 10px; border-radius: 6px; border: 1px solid var(--border-color); background: var(--bg-color); color: var(--text-main);">
                    </div>

                    <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 16px;">
                        <div>
                            <label style="display: block; margin-bottom: 8px; font-weight: 500;">Role</label>
                            <select id="new-user-role" style="width: 100%; padding: 10px; border-radius: 6px; border: 1px solid var(--border-color); background: var(--bg-color); color: var(--text-main);">
                                <option value="cashier">Cashier</option>
                                <option value="admin">Admin</option>
                                <option value="owner">Owner</option>
                            </select>
                        </div>
                        <div>
                            <label style="display: block; margin-bottom: 8px; font-weight: 500;">Status</label>
                            <select id="new-user-status" style="width: 100%; padding: 10px; border-radius: 6px; border: 1px solid var(--border-color); background: var(--bg-color); color: var(--text-main);">
                                <option value="Active">Active</option>
                                <option value="Inactive">Inactive</option>
                            </select>
                        </div>
                    </div>

                    <div>
                        <label style="display: block; margin-bottom: 8px; font-weight: 500;">Password</label>
                        <input type="password" id="new-user-password" placeholder="Leave blank to keep current" class="input-field" style="width: 100%; padding: 10px; border-radius: 6px; border: 1px solid var(--border-color); background: var(--bg-color); color: var(--text-main);">
                    </div>
                </div>

                <div class="flex gap-2" style="margin-top: 24px;">
                    <button class="btn btn-outline w-full" onclick="window.closeAddUserModal()">Cancel</button>
                    <button class="btn btn-primary w-full" onclick="window.saveNewUser()">Save User</button>
                </div>
            </div>
        </div>
    `;

    return usersHTML;
};

window.showAddUserModal = (id = null) => {
    const modal = document.getElementById('add-user-modal');
    modal.style.display = 'flex';

    if (id) {
        // Edit Mode
        const users = window.DataService.getUsers();
        const user = users.find(u => u.id === id);
        if (user) {
            document.getElementById('user-modal-title').innerText = 'Edit User';
            document.getElementById('user-id').value = user.id;
            document.getElementById('new-user-name').value = user.name;
            document.getElementById('new-user-email').value = user.email;
            document.getElementById('new-user-role').value = user.role;
            document.getElementById('new-user-status').value = user.status;
            document.getElementById('new-user-password').placeholder = "Leave blank to keep: " + user.password;
        }
    } else {
        // Add Mode
        document.getElementById('user-modal-title').innerText = 'New Staff Member';
        document.getElementById('user-id').value = '';
        document.getElementById('new-user-name').value = '';
        document.getElementById('new-user-email').value = '';
        document.getElementById('new-user-role').value = 'cashier';
        document.getElementById('new-user-status').value = 'Active';
        document.getElementById('new-user-password').placeholder = "Default: 123456";
    }
};

window.closeAddUserModal = () => {
    document.getElementById('add-user-modal').style.display = 'none';
};

window.saveNewUser = () => {
    const id = document.getElementById('user-id').value;
    const name = document.getElementById('new-user-name').value;
    const email = document.getElementById('new-user-email').value;
    const role = document.getElementById('new-user-role').value;
    const status = document.getElementById('new-user-status').value;
    const password = document.getElementById('new-user-password').value;

    if (!name || !email) {
        alert('Please fill in all fields');
        return;
    }

    const userData = {
        id: id ? parseInt(id) : null,
        name,
        email,
        role,
        status,
        password // DataService will handle empty password for updates
    };

    window.DataService.saveUser(userData);
    alert('User saved successfully!');
    window.closeAddUserModal();
    window.render();
};

window.deleteUser = (id) => {
    if (confirm('Are you sure you want to delete this user?')) {
        window.DataService.deleteUser(id);
        window.render();
    }
};
