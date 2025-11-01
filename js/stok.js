function loadTabel() {
  const tbody = document.querySelector("#tabelBahan tbody");
  tbody.innerHTML = "";

  dataBahanAjar.forEach(bahan => {
    const row = `
      <tr>
        <td>${bahan.kodeLokasi}</td>
        <td>${bahan.kodeBarang}</td>
        <td>${bahan.namaBarang}</td>
        <td>${bahan.jenisBarang}</td>
        <td>${bahan.edisi}</td>
        <td>${bahan.stok}</td>
        <td><img src="${bahan.cover}" alt="${bahan.namaBarang}" width="60"></td>
      </tr>`;
    tbody.innerHTML += row;
  });
}

function tambahBahan() {
  const kodeLokasi = prompt("Masukkan kode lokasi:");
  const kodeBarang = prompt("Masukkan kode barang:");
  const namaBarang = prompt("Masukkan nama bahan ajar:");
  const jenisBarang = prompt("Masukkan jenis bahan:");
  const edisi = prompt("Masukkan edisi:");
  const stok = parseInt(prompt("Masukkan jumlah stok:"), 10);
  const cover = prompt("Masukkan URL cover gambar:");

  if (!kodeLokasi || !kodeBarang || !namaBarang || isNaN(stok)) {
    alert("Data tidak lengkap!");
    return;
  }

  dataBahanAjar.push({ kodeLokasi, kodeBarang, namaBarang, jenisBarang, edisi, stok, cover });
  loadTabel();
}

loadTabel();
