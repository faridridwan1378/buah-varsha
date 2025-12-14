const buah = [
  { id:1, nama:"Jeruk Medan", harga:25000, satuan:"kg", stok:50, img:"jeruk.jpg" },
  { id:2, nama:"Mangga Harum Manis", harga:35000, satuan:"kg", stok:30, img:"mangga.jpg" },
  { id:3, nama:"Semangka Merah", harga:18000, satuan:"kg", stok:25, img:"semangka.jpg" },
  { id:4, nama:"Pisang Cavendish", harga:15000, satuan:"sisir", stok:100, img:"pisang.jpg" },
  { id:5, nama:"Alpukat Mentega", harga:45000, satuan:"kg", stok:20, img:"alpukat.jpg" },
  { id:6, nama:"Anggur Merah Import", harga:75000, satuan:"kg", stok:15, img:"anggur.jpg" },
  { id:7, nama:"Apel Fuji", harga:48000, satuan:"kg", stok:40, img:"apel.jpg" },
  { id:8, nama:"Nanas Madu", harga:20000, satuan:"buah", stok:60, img:"nanas.jpg" },
  { id:9, nama:"Duku", harga:50000, satuan:"buah", stok:60, img:"Duku.jpg" },
];

let keranjang = [];

function renderProduk() {
  const container = document.getElementById("products");
  container.innerHTML = buah.map(item => `
    <div class="card">
      <img src="images/${item.img}" alt="${item.nama}" onerror="this.src='https://via.placeholder.com/300x200/4CAF50/white?text=${item.nama}'">
      <h3>${item.nama}</h3>
      <p class="price">Rp ${item.harga.toLocaleString("id-ID")} / ${item.satuan}</p>
      <button onclick="tambahKeKeranjang(${item.id})">+ Keranjang</button>
    </div>
  `).join("");
}
renderProduk();

function tambahKeKeranjang(id) {
  const item = buah.find(x => x.id === id);
  const ada = keranjang.find(x => x.id === id);
  if (ada) {
    if (ada.jumlah < item.stok) ada.jumlah++;
  } else {
    keranjang.push({...item, jumlah:1});
  }
  updateKeranjang();
}

function updateKeranjang() {
  document.getElementById("cart-count").textContent = keranjang.reduce((a,b)=>a+b.jumlah,0);
  const cartItems = document.getElementById("cart-items");
  cartItems.innerHTML = keranjang.map(item => `
    <div class="cart-item">
      <div>
        <strong>${item.nama}</strong><br>
        <small>Rp ${item.harga.toLocaleString()} × ${item.jumlah} ${item.satuan}</small>
      </div>
      <div>
        <button onclick="ubahJumlah(${item.id},-1)">-</button>
        ${item.jumlah}
        <button onclick="ubahJumlah(${item.id},1)">+</button>
      </div>
    </div>
  `).join("") || "<p>Keranjang kosong</p>";

  const total = keranjang.reduce((a,b)=>a + b.harga*b.jumlah, 0);
  document.getElementById("total-price").textContent = total.toLocaleString("id-ID");
}

function ubahJumlah(id, delta) {
  const item = keranjang.find(x => x.id === id);
  const buahItem = buah.find(x => x.id === id);
  if (item.jumlah + delta > buahItem.stok) {
    alert(`Stok ${buahItem.nama} hanya tersisa ${buahItem.stok} ${buahItem.satuan}!`);
    return;
  }
  if (item.jumlah + delta <= 0) {
    keranjang = keranjang.filter(x => x.id !== id);
  } else {
    item.jumlah += delta;
  }
  updateKeranjang();
}

function toggleCart() {
  document.body.classList.toggle("show-cart");
}

function clearCart() {
  if (confirm("Yakin ingin mengosongkan keranjang?")) {
    keranjang = [];
    updateKeranjang();
  }
}

function checkout() {
  if (keranjang.length === 0) return alert("Keranjang masih kosong!");

  let pesan = "*Pesanan Anda di Varsha*%0A%0A";
  let total = 0;
  keranjang.forEach(item => {
    const subtotal = item.harga * item.jumlah;
    total += subtotal;
    pesan += `• ${item.nama} - ${item.jumlah} ${item.satuan} @ Rp ${item.harga.toLocaleString()} = Rp ${subtotal.toLocaleString()}%0A`;
  });
  pesan += `%0A*Total: Rp ${total.toLocaleString()}*%0A%0A`;

  const nama = prompt("Masukkan nama kamu:", "");
  const noWa = prompt("Nomor WhatsApp kamu (08xxxxxxxx):", "");
  if (nama && noWa) {
    pesan += `Nama: ${nama}%0ANo. WA: ${noWa}`;
    const waUrl = `https://wa.me/6285161063781?text=${pesan}`; // GANTI DENGAN NOMOR KAMU
    window.open(waUrl, "_blank");
    // keranjang = []; updateKeranjang(); // optional: kosongkan setelah checkout
  } else {
    alert("Checkout dibatalkan.");
  }
}