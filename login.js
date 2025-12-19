window.renderLogin = function () {
    window.handleLogin = () => {
        const email = document.getElementById('login-email').value;
        const password = document.getElementById('login-password').value;
        window.attemptLogin(email, password);
    };

    return `
        <div style="display: flex; justify-content: center; align-items: center; height: 100vh; width: 100%; background-color: var(--primary);">
            <div class="card" style="width: 100%; max-width: 400px; text-align: center;">
                <div style="font-size: 3rem; margin-bottom: 16px; color: var(--primary);">
                    <span class="material-icons-round" style="font-size: 64px;">local_mall</span>
                </div>
                <h2 style="margin-bottom: 8px;">Welcome Back</h2>
                <p style="color: var(--text-muted); margin-bottom: 32px;">Sign in to Wong Dourip Admin</p>
                
                <div style="text-align: left; margin-bottom: 16px;">
                    <label style="display: block; margin-bottom: 8px; font-weight: 500;">Email</label>
                    <input type="email" id="login-email" placeholder="admin@wongdourip.com" style="width: 100%; padding: 12px; border: 1px solid var(--border-color); border-radius: 8px;">
                </div>
                
                <div style="text-align: left; margin-bottom: 24px;">
                    <label style="display: block; margin-bottom: 8px; font-weight: 500;">Password</label>
                    <input type="password" id="login-password" placeholder="••••••••" style="width: 100%; padding: 12px; border: 1px solid var(--border-color); border-radius: 8px;">
                </div>

                <button class="btn btn-primary w-full" onclick="window.handleLogin()">Sign In</button>
            </div>
            
            <div style="position: absolute; bottom: 24px; color: var(--text-muted); font-size: 0.9rem;">
                &copy; 2023 Wong Dourip POS
            </div>
        </div>
    `;
};
