const kataIndah = [
  "Jeje itu seperti bintang, selalu bersinar di allo pu langit hati.",
  "Kalau jeje jadi bunga, sa jadi lebahnya... biar sa cari nektar di jeje(Ji anj tra jelas skali allo).",
  "sa tra bisa berhenti pikir jeje, sumpil neh.",
  "Setiap detik bersama jeje itu kado terindah buat Allo.",
];

const kataRomantis = [
  "sa janji sa tra seperti jeje pu masa lalu",
  "Setiap saat sa cuma mo lihat jeje happy.",
  "jeje su bikin sa pu hari-hari lebih berwarna(walau baru berapa hari nih wkwk).",
  "Makasih su mau terima allo yg banyak kurang ini, jeje cantik 🥰❤️",
];

let kataIndex = 0;
let romantisIndex = 0;
let waktuJadianText = "";

function mulai() {
  document.getElementById("pembuka").style.display = "none";
  document.getElementById("kataIndah").style.display = "block";
  nextKata();
}

function nextKata() {
  if (kataIndex < kataIndah.length) {
    const el = document.getElementById("kataTeks");
    el.classList.remove("fadeSlideUp");
    void el.offsetWidth;
    el.innerText = kataIndah[kataIndex];
    el.classList.add("fadeSlideUp");
    kataIndex++;
  } else {
    document.getElementById("kataIndah").style.display = "none";
    document.getElementById("nembak").style.display = "block";
  }
}

function hindar() {
  const btn = document.getElementById("tidakBtn");
  btn.style.position = "absolute";
  btn.style.top = `${Math.random() * 70 + 10}%`;
  btn.style.left = `${Math.random() * 70 + 10}%`;
}

function terima() {
  document.getElementById("nembak").style.display = "none";
  document.getElementById("selamat").style.display = "block";

  const now = new Date();
  const hari = now.toLocaleDateString("id-ID", { weekday: "long" });
  const tanggal = now.toLocaleDateString("id-ID");
  const jam = now.toLocaleTimeString("id-ID", {
    hour: "2-digit",
    minute: "2-digit",
  });

  waktuJadianText = `🎉 Yeay! sa senang sampeee! 😍\n💘 jeje sayang allo di hari ${hari}, ${tanggal} jam ${jam} 💘 Di catat ya!`;

  const el = document.getElementById("romantisTeks");
  el.classList.remove("fadeSlideUp");
  void el.offsetWidth;
  el.innerText = waktuJadianText;
  el.classList.add("fadeSlideUp");
}

function nextRomantis() {
  const el = document.getElementById("romantisTeks");

  if (romantisIndex < kataRomantis.length) {
    el.classList.remove("fadeSlideUp");
    void el.offsetWidth;
    el.innerText = kataRomantis[romantisIndex];
    el.classList.add("fadeSlideUp");
    romantisIndex++;
  } else {
    document.getElementById("selamat").style.display = "none";
    document.getElementById("ajakan").style.display = "block";
  }
}

function kirimWhatsapp() {
  const jawaban = document.getElementById("jawaban").value.trim();
  if (jawaban !== "") {
    const nomor = "6281248154124"; // Ganti dengan nomor Anda

    const teksPesan =
      "Hai! sa senang skali 😍\n" +
      "sa mau tong 2: " +
      jawaban;

    const url =
      "https://api.whatsapp.com/send?phone=" +
      nomor +
      "&text=" +
      encodeURIComponent(teksPesan);

    window.open(url, "_blank");
  } else {
    alert("Isi de pu jawaban dulu 😅");
  }
}
