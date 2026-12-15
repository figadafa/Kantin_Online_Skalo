// Perhitungan harga di SERVER.
// Server selalu menghitung ulang total supaya harga tidak bisa dicurangi dari browser.
// Aturan lengkap ada di README.md bagian "Aturan Harga".

const { MENU } = require("../data/menu");

const PERSEN_PAJAK = 0.1; // pajak 10%
const PERSEN_DISKON_MAHASISWA = 0.1; // diskon 10% untuk mahasiswa UMM
const MAKS_DISKON = 10000; // diskon maksimal Rp10.000 per pesanan
const BIAYA_LAYANAN = 2000; // biaya layanan per pesanan (tidak didiskon)

function cariMenu(id) {
  return MENU.find((m) => m.id === Number(id));
}

// items: [{ id, jumlah }]
// mahasiswa: true / false
function hitungRincian(items, mahasiswa = false) {
  let subtotal = 0;
  for (const item of items) {
    const menu = cariMenu(item.id);
    if (!menu) throw new Error(`Menu dengan id ${item.id} tidak ditemukan`);
    subtotal += menu.harga * item.jumlah;
  }

  // Diskon dihitung dari subtotal, dibulatkan ke bawah, maksimal Rp10.000
  const diskon = mahasiswa === true
    ? Math.min(Math.floor(subtotal / 10), MAKS_DISKON)
    : 0;

  // Pajak dihitung setelah diskon: 10% x (subtotal - diskon)
  const pajak = Math.round((subtotal - diskon) * PERSEN_PAJAK);
  const total = subtotal - diskon + pajak + BIAYA_LAYANAN;

  return { subtotal, diskon, pajak, biaya_layanan: BIAYA_LAYANAN, total };
}

module.exports = { hitungRincian, cariMenu };