const key = sessionStorage.getItem("penerima");
const user = PENERIMA[key];

// Belum login -> kembali ke halaman awal
if (!user) location.replace("index.html");

onload = () => {
  if (!user) return;

  const c = setTimeout(() => {
    document.body.classList.remove("not-loaded");

    const dari = user.dari || "Adik";
    const titleElement = document.getElementById("title");
    const pesanElement = document.getElementById("pesan");

    // Dua baris: "To ..." dan "From: ..." (From punya class sendiri)
    titleElement.innerHTML = '<span id="to"></span><br><span id="from" class="from"></span>';
    const toEl = document.getElementById("to");
    const fromEl = document.getElementById("from");

    const chars = [
      ...[..."To " + user.nama].map((ch) => [toEl, ch]),
      ...[..."From: " + dari].map((ch) => [fromEl, ch])
    ];

    let index = 0;

    function appendTitle() {
      if (index < chars.length) {
        const [el, ch] = chars[index];
        el.textContent += ch;
        index++;
        setTimeout(appendTitle, 300);
      } else {
        // Judul selesai diketik -> munculkan pesan
        pesanElement.innerHTML = "";
user.pesan.split("\n").filter((l) => l.trim()).forEach((line) => {
  const p = document.createElement("p");
  p.textContent = line;
  pesanElement.appendChild(p);
});
pesanElement.classList.add("show");
      }
    }

    appendTitle();
    clearTimeout(c);
  }, 1000);
};