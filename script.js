//  DATA BUKU  ---
var daftarBuku = [
    { kode: "B01", judul: "Laskar Pelangi", kategori: "Fiksi", stok: 5 },
    { kode: "B02", judul: "Bumi", kategori: "Fiksi", stok: 3 },
    { kode: "B03", judul: "Filosofi Teras", kategori: "Fiksi", stok: 7 },
    { kode: "B04", judul: "Clean Code", kategori: "Informatika", stok: 2 },
    { kode: "B05", judul: "Web Development 101", kategori: "Informatika", stok: 4 },
    { kode: "B06", judul: "Sapiens", kategori: "Sains", stok: 5 },
    { kode: "B07", judul: "A Brief History of Time", kategori: "Sains", stok: 3 },
    { kode: "B08", judul: "Negeri 5 Menara", kategori: "Fiksi", stok: 6 },
    { kode: "B09", judul: "JavaScript: The Good Parts", kategori: "Informatika", stok: 1 },
    { kode: "B10", judul: "Perahu Kertas", kategori: "Fiksi", stok: 4 },
    { kode: "B11", judul: "The Selfish Gene", kategori: "Sains", stok: 2 },
    { kode: "B12", judul: "Eloquent JavaScript", kategori: "Informatika", stok: 5 },
    { kode: "B13", judul: "Cantik Itu Luka", kategori: "Fiksi", stok: 3 },
    { kode: "B14", judul: "The Art of War", kategori: "Sains", stok: 8 },
    { kode: "B15", judul: "Python Crash Course", kategori: "Informatika", stok: 4 },
    { kode: "B16", judul: "Atomic Habits", kategori: "Sains", stok: 10 },
    { kode: "B17", judul: "Dilan 1990", kategori: "Fiksi", stok: 5 },
    { kode: "B18", judul: "Cosmos", kategori: "Sains", stok: 3 },
    { kode: "B19", judul: "React Design Patterns", kategori: "Informatika", stok: 2 },
    { kode: "B20", judul: "Supernova", kategori: "Fiksi", stok: 4 }
];

// --- 1. SETUP TANGGAL MINIMAL (FITUR BARU) ---
function setupTanggalMinimal() {
    var inputTanggal = document.getElementById('tanggal');
    if (!inputTanggal) return; 

    var hariIni = new Date();
    var dd = String(hariIni.getDate()).padStart(2, '0');
    var mm = String(hariIni.getMonth() + 1).padStart(2, '0'); 
    var yyyy = hariIni.getFullYear();

    // Format: YYYY-MM-DD
    var tanggalStr = yyyy + '-' + mm + '-' + dd;

    inputTanggal.setAttribute("min", tanggalStr);
}

// --- 2. LOGIKA LOGIN ---
const formLogin = document.getElementById('formLogin');
if (formLogin) {
    formLogin.addEventListener('submit', function(e) {
        e.preventDefault();
        const user = document.getElementById('username').value;
        const pass = document.getElementById('password').value;

        if (user === "admin" && pass === "123") {
            alert("Login Berhasil!");
            window.location.href = "beranda.html";
        } else {
            alert("Username/Password salah! (admin/123)");
        }
    });
}

// --- 3. RENDER STOK BUKU ---
function renderStokBuku() {
    const tabelStok = document.getElementById('tabel-stok-buku');
    if (!tabelStok) return;

    tabelStok.innerHTML = "";
    daftarBuku.forEach(buku => {
        let baris = document.createElement('tr');
        let statusBadge = buku.stok > 0 ? `<span class="badge bg-success">${buku.stok}</span>` : `<span class="badge bg-danger">Habis</span>`;
        let btnDisabled = buku.stok > 0 ? "" : "disabled";

        baris.innerHTML = `
            <td>${buku.kode}</td>
            <td class="fw-bold">${buku.judul}</td>
            <td>${buku.kategori}</td>
            <td class="text-center">${statusBadge}</td>
            <td class="text-center">
                <button class="btn btn-sm btn-outline-primary" onclick="pilihBuku('${buku.judul}', '${buku.kategori}')" ${btnDisabled}>Pilih</button>
            </td>
        `;
        tabelStok.appendChild(baris);
    });
}

// --- 4. PILIH BUKU ---
function pilihBuku(judul, kategori) {
    document.getElementById('deskripsi').value = judul;
    document.getElementById('kategori').value = kategori;
    document.getElementById('nama').focus();
}

// --- 5. TAMBAH TRANSAKSI (UPDATE VALIDASI TANGGAL) ---
function tambahTransaksi() {
    const nama = document.getElementById('nama').value.trim();
    const judul = document.getElementById('deskripsi').value;
    const kategori = document.getElementById('kategori').value;
    const jumlah = document.getElementById('jumlah').value;
    const tanggalInput = document.getElementById('tanggal').value;

    // VALIDASI FIELD KOSONG
    if (!nama || !judul || !jumlah || !tanggalInput) {
        alert("Pesan Error: Semua field wajib diisi!");
        return;
    }

    // --- VALIDASI TANGGAL MASA LALU (BARU) ---
    const tglPilih = new Date(tanggalInput);
    const tglSekarang = new Date();
    
    tglSekarang.setHours(0,0,0,0); 

    if (tglPilih < tglSekarang) {
        alert("Error: Tidak bisa memilih tanggal masa lalu. Minimal peminjaman adalah hari ini.");
        return; 
    }

    // jatuh tempo
    const tglKembali = new Date(tglPilih);
    tglKembali.setDate(tglKembali.getDate() + 2); 

    const buku = daftarBuku.find(b => b.judul === judul);
    if (buku) {
        if (buku.stok < jumlah) {
            alert("Maaf, stok tidak mencukupi!");
            return;
        }
        buku.stok -= parseInt(jumlah);
    }

    // INPUT KE TABEL
    const tabelBody = document.getElementById('tabelBody');
    if (tabelBody.innerText.includes("Belum ada riwayat")) tabelBody.innerHTML = "";

    const baris = tabelBody.insertRow(0);
    baris.innerHTML = `
        <td class="p-3 fw-bold">${nama}</td>
        <td class="p-3">${judul}</td>
        <td class="p-3 text-center"><span class="badge bg-primary">${jumlah}</span></td>
        <td class="p-3">${kategori}</td>
        <td class="p-3">
            <small class="text-muted">P: ${formatTgl(tglPilih)}</small><br>
            <span class="text-danger fw-bold">K: ${formatTgl(tglKembali)}</span>
        </td>
    `;

    renderStokBuku();
    document.getElementById('formTransaksi').reset();
    
    // Panggil lagi setup tanggal 
    setupTanggalMinimal(); 
    
    alert("Peminjaman berhasil! Jatuh tempo pada: " + formatTgl(tglKembali));
}

// --- HELPER ---
function formatTgl(tgl) {
    return tgl.toLocaleDateString('id-ID', { day: '2-digit', month: '2-digit', year: 'numeric' });
}

// --- JALANKAN SAAT LOAD ---
window.onload = function() {
    renderStokBuku();      
    setupTanggalMinimal(); 
};