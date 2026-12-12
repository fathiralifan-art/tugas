function hitungTransaksi() {
    // 1. Ambil elemen input dari HTML
    let elNama = document.getElementById("nama");
    let elKelas = document.getElementById("kelas");
    let elKode = document.getElementById("kode");
    let elHarga = document.getElementById("hargaVoucher");
    let elJumlah = document.getElementById("jumlah");
    let elUang = document.getElementById("uang");

    // Validasi sederhana agar tidak error jika elemen belum terbaca di HTML
    if (!elNama || !elHarga || !elJumlah || !elUang) return;

    // 2. Ambil nilai & lakukan konversi tipe data angka (Number)
    let namaInput = elNama.value || "";
    let kelas = elKelas ? elKelas.value : "";
    let kodeTransaksi = elKode ? elKode.value : "";
    let hargaVoucher = Number(elHarga.value) || 0;
    let jumlah = Number(elJumlah.value) || 0;
    let uangPembayaran = Number(elUang.value) || 0;

    // 3. Manipulasi String (Sesuai Batasan Soal)
    let namaBersih = namaInput.trim();
    let namaKapital = namaBersih.toUpperCase();
    let panjangNama = namaBersih.length;

    // Ambil nama teks jenis voucher dari opsi dropdown
    let jenisVoucher = "Voucher";
    if (elHarga.options && elHarga.selectedIndex !== -1) {
        jenisVoucher = elHarga.options[elHarga.selectedIndex].text.split('-')[0].trim();
    }
    let jenisVoucherKecil = jenisVoucher.toLowerCase();

    // 4. Rumus Perhitungan Transaksi
    let subtotal = hargaVoucher * jumlah;
    let diskon = 0.05 * subtotal;
    let biayaAdmin = 1000;
    let totalPembayaran = subtotal - diskon + biayaAdmin;
    let uangKembalian = uangPembayaran - totalPembayaran;

    // 5. Output Struk ke HTML
    let strukDiv = document.getElementById("strukOutput");
    if (strukDiv) {
        strukDiv.innerHTML = `
            <div class="struk">
                <div class="struk-row"><span>Nama Pelanggan:</span> <b>${namaKapital}</b></div>
                <div class="struk-row"><span>Panjang Karakter Nama:</span> <span>${panjangNama} karakter</span></div>
                <div class="struk-row"><span>Kelas:</span> <span>${kelas}</span></div>
                <div class="struk-row"><span>Kode Transaksi:</span> <span>${kodeTransaksi}</span></div>
                <div class="struk-row"><span>Jenis Voucher:</span> <span>${jenisVoucherKecil}</span></div>
                <div class="struk-row"><span>Harga Voucher:</span> <span>Rp ${hargaVoucher.toLocaleString('id-ID')}</span></div>
                <div class="struk-row"><span>Jumlah Beli:</span> <span>${jumlah}</span></div>
                <hr>
                <div class="struk-row"><span>Subtotal:</span> <span>Rp ${subtotal.toLocaleString('id-ID')}</span></div>
                <div class="struk-row"><span>Diskon (5%):</span> <span>- Rp ${diskon.toLocaleString('id-ID')}</span></div>
                <div class="struk-row"><span>Biaya Admin:</span> <span>+ Rp ${biayaAdmin.toLocaleString('id-ID')}</span></div>
                <hr>
                <div class="struk-row" style="font-size: 16px;"><b>Total Pembayaran:</b> <b>Rp ${totalPembayaran.toLocaleString('id-ID')}</b></div>
                <div class="struk-row"><span>Uang Pembayaran:</span> <span>Rp ${uangPembayaran.toLocaleString('id-ID')}</span></div>
                <div class="struk-row"><span>Uang Kembalian:</span> <b>Rp ${uangKembalian.toLocaleString('id-ID')}</b></div>
            </div>
        `;
    }

    // 6. Debugging Console Log
    let consoleDiv = document.getElementById("consoleOutput");
    let logText = `=== LAPORAN TRANSAKSI ===
Nama (Upper)    : ${namaKapital}
Panjang Nama    : ${panjangNama}
Tipe Data Harga : ${typeof hargaVoucher}
Subtotal        : Rp ${subtotal}
Diskon 5%       : Rp ${diskon}
Biaya Admin     : Rp ${biayaAdmin}
Total Bayar     : Rp ${totalPembayaran}
Uang Kembalian  : Rp ${uangKembalian}`;

    if (consoleDiv) {
        consoleDiv.textContent = logText;
    }
    console.log(logText);
}

// Jalankan fungsi setelah seluruh dokumen selesai dimuat
document.addEventListener("DOMContentLoaded", function () {
    hitungTransaksi();

    let form = document.getElementById("kasirForm");
    if (form) {
        form.addEventListener("input", hitungTransaksi);
        form.addEventListener("change", hitungTransaksi);
    }
});