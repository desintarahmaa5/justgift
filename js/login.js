const form = document.getElementById("login-form");
const errorEl = document.getElementById("error");

// Isi nama otomatis dari link QR, contoh: ?nama=budi
const namaDariLink = new URLSearchParams(location.search).get("nama");
if (namaDariLink) document.getElementById("nama").value = namaDariLink;

form.addEventListener("submit", (e) => {
  e.preventDefault();
  const nama = document.getElementById("nama").value.trim().toLowerCase();
  const password = document.getElementById("password").value.trim();
  const user = PENERIMA[nama];

  if (user && user.password === password) {
    sessionStorage.setItem("penerima", nama);
    location.href = "flower.html";
  } else {
    errorEl.hidden = false;
  }
});