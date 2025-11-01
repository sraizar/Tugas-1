function cariDO() {
  const input = document.getElementById("noDO").value.trim();
  const hasil = document.getElementById("hasil");
  const data = dataTracking[input];

  if (!data) {
    hasil.innerHTML = "<p style='color:red;'>Nomor DO tidak ditemukan.</p>";
    return;
  }

  let perjalananList = "";
  data.perjalanan.forEach(item => {
    perjalananList += `<li><strong>${item.waktu}</strong> — ${item.keterangan}</li>`;
  });

  hasil.innerHTML = `
    <div class="card">
      <h3>Nama: ${data.nama}</h3>
      <p><strong>Status:</strong> ${data.status}</p>
      <p><strong>Ekspedisi:</strong> ${data.ekspedisi}</p>
      <p><strong>Tanggal Kirim:</strong> ${data.tanggalKirim}</p>
      <p><strong>Kode Paket:</strong> ${data.paket}</p>
      <p><strong>Total Pembayaran:</strong> ${data.total}</p>
      <h4>Riwayat Perjalanan:</h4>
      <ul>${perjalananList}</ul>
    </div>
  `;
}
