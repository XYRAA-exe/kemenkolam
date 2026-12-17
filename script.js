const cards = document.querySelectorAll('.card');

function revealOnScroll() {
  cards.forEach(card => {
    const rect = card.getBoundingClientRect();
    if (rect.top < window.innerHeight - 50) {
      card.classList.add('reveal');
    }
  });
}

window.addEventListener("scroll", revealOnScroll);
window.addEventListener("load", revealOnScroll);

const SUPABASE_URL = "https://vovadiinqxvcdreqwxjf.supabase.co";
const SUPABASE_KEY = "sb_publishable_NXbm7XK_nh8yAN9jAIhEGQ_XWNh2_tX";

const headers = {
  "apikey": SUPABASE_KEY,
  "Content-Type": "application/json"
};

async function loadData() {
  const res = await fetch(
    SUPABASE_URL + "/rest/v1/absensi?select=*&order=created_at.desc",
    { headers }
  );
  const data = await res.json();

  document.getElementById("listAbsen").innerHTML =
    data.map(d => `<li><strong>${d.nama}</strong> → ${d.tujuan}</li>`).join("")
    || "<li>Belum ada yang absen</li>";

  const hitung = {};
  data.forEach(d => {
    hitung[d.tujuan] = (hitung[d.tujuan] || 0) + 1;
  });

  document.getElementById("hasilVoting").innerHTML =
    Object.entries(hitung)
      .sort((a, b) => b[1] - a[1])
      .map(([tujuan, jumlah]) =>
        `<div><span>${tujuan}</span><strong>${jumlah} suara</strong></div>`
      ).join("")
    || "Belum ada voting";
}

document.getElementById("formAbsen").addEventListener("submit", async (e) => {
  e.preventDefault();

  const nama = document.getElementById("nama").value.trim();
  const tujuan = document.getElementById("tujuan").value;

  document.getElementById("status").textContent = "Ngirim...";

  const res = await fetch(SUPABASE_URL + "/rest/v1/absensi", {
    method: "POST",
    headers,
    body: JSON.stringify({ nama, tujuan })
  });

  document.getElementById("status").textContent =
    res.ok ? "Berhasil absen wok!" : "Gagal, coba lagi";

  if (res.ok) {
    e.target.reset();
    loadData();
  }
});

loadData();