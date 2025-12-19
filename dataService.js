const API_URL = "https://script.google.com/macros/s/AKfycbx4fdZOTECYialvS_mOj2rZbRf1sqYzzt0nerb_Xk00Q0wr6NcPWj7rmCXWUPqeH8U4/exec"; // Ganti dengan URL Web App kamu

window.DataService = {
  async login(email, password) {
    const res = await fetch(`${API_URL}?action=login&email=${encodeURIComponent(email)}&password=${encodeURIComponent(password)}`);
    return res.json();
  },

  async getProducts() {
    const res = await fetch(`${API_URL}?action=getProducts`);
    return res.json();
  },

  // Tambahkan fungsi lain sesuai kebutuhan
};
