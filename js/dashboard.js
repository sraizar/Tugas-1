function greeting() {
  const now = new Date();
  const hour = now.getHours();
  let waktu = "";
  if (hour < 12) waktu = "Pagi 🌅";
  else if (hour < 15) waktu = "Siang ☀️";
  else if (hour < 18) waktu = "Sore 🌇";
  else waktu = "Malam 🌙";

  const user = JSON.parse(sessionStorage.getItem("userLogin")) || { nama: "Tamu", lokasi: "-" };
  document.getElementById("greeting").innerText = `Selamat ${waktu}, ${user.nama} (${user.lokasi})`;
}
greeting();
