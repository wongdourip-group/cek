window.renderLogin = function() {
  return `
    <div class="container mt-5">
      <h2>Login POS Wong Dourip</h2>
      <form onsubmit="handleLogin(event)">
        <input type="email" id="loginEmail" placeholder="Email" class="form-control mb-2" required>
        <input type="password" id="loginPassword" placeholder="Password" class="form-control mb-2" required>
        <button type="submit" class="btn btn-success">Login</button>
      </form>
    </div>
  `;
}

function handleLogin(e) {
  e.preventDefault();
  const email = document.getElementById("loginEmail").value;
  const password = document.getElementById("loginPassword").value;

  window.DataService.login(email, password).then(result => {
    if (result.success) {
      state.user = result.user;
      navigate(result.user.role === "admin" ? "admin" : "cashier");
    } else {
      alert(result.message);
    }
  });
}
