const state = {
  user: null,
  currentPage: 'login'
};

const app = document.getElementById('app');

function navigate(page) {
  state.currentPage = page;
  render();
}

function render() {
  if (state.currentPage === 'login') {
    app.innerHTML = window.renderLogin();
  } else if (state.currentPage === 'admin') {
    app.innerHTML = `<h2>Dashboard Admin</h2>`;
  } else if (state.currentPage === 'cashier') {
    app.innerHTML = `<h2>Dashboard Kasir</h2>`;
  }
}

window.navigate = navigate;
render(); // panggil pertama kali
