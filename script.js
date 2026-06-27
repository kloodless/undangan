// ==========================================
// 1. TOMBOL BUKA UNDANGAN & MUSIK
// ==========================================
function bukaUndangan() {
    document.getElementById('cover').classList.add('buka');
    document.getElementById('konten-utama').style.display = 'block';

    const musik = document.getElementById('musik-latar');
    musik.play().catch(err => console.log("Autoplay ditahan browser"));

    document.body.style.overflowY = 'auto';
    cekScroll();
}

window.addEventListener('DOMContentLoaded', () => {
    document.body.style.overflowY = 'hidden';
    buatKelopakBunga();
    tampilkanUcapan();
    mulaiCountdown(); // Jalankan sistem waktu mundur
});

// ==========================================
// 2. ANIMASI KELOPAK BUNGA JATUH
// ==========================================
function buatKelopakBunga() {
    const kontainer = document.querySelector('.leaf-container');
    const jumlahKelopak = 25;

    for (let i = 0; i < jumlahKelopak; i++) {
        const kelopak = document.createElement('div');
        kelopak.classList.add('leaf');
        kelopak.style.left = Math.random() * 100 + '%';
        kelopak.style.animationDelay = Math.random() * 5 + 's';
        kelopak.style.animationDuration = Math.random() * 4 + 6 + 's';
        kontainer.appendChild(kelopak);
    }
}

// ==========================================
// 3. ANIMASI SCROLL (MUNCUL HALUS SAAT DI-SCROLL)
// ==========================================
window.addEventListener('scroll', cekScroll);

function cekScroll() {
    const elemen = document.querySelectorAll('.elemen-animasi');
    const tinggiLayar = window.innerHeight * 0.85;

    elemen.forEach(item => {
        const jarakAtas = item.getBoundingClientRect().top;
        if (jarakAtas < tinggiLayar) {
            item.classList.add('muncul');
        }
    });
}

// ==========================================
// 4. SISTEM HITUNG MUNDUR (COUNTDOWN WAKTU)
// ==========================================
function mulaiCountdown() {
    // Target waktu nikah: 12 Desember 2026 pukul 08:00:00
    const tanggalTarget = new Date("Dec 12, 2026 08:00:00").getTime();

    setInterval(() => {
        const waktuSekarang = new Date().getTime();
        const selisih = tanggalTarget - waktuSekarang;

        if (selisih < 0) {
            document.getElementById('countdown-box').innerHTML = "<h4 class='text-gold-light font-aesthetic'>Acara Telah Berlangsung</h4>";
            return;
        }

        const hari = Math.floor(selisih / (1000 * 60 * 60 * 24));
        const jam = Math.floor((selisih % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
        const menit = Math.floor((selisih % (1000 * 60 * 60)) / (1000 * 60));
        const detik = Math.floor((selisih % (1000 * 60)) / 1000);

        document.getElementById('hari').innerText = hari < 10 ? "0" + hari : hari;
        document.getElementById('jam').innerText = jam < 10 ? "0" + jam : jam;
        document.getElementById('menit').innerText = menit < 10 ? "0" + menit : menit;
        document.getElementById('detik').innerText = detik < 10 ? "0" + detik : detik;
    }, 1000);
}

// ==========================================
// 5. FITUR SALIN NOMOR REKENING AMBLOP
// ==========================================
function salinRekening() {
    const noRek = document.getElementById('no-rek').innerText;
    navigator.clipboard.writeText(noRek).then(() => {
        alert("Nomor Rekening berhasil disalin ke papan klip! Terima kasih.");
    }).catch(err => {
        alert("Gagal menyalin, silakan catat manual: " + noRek);
    });
}

// ==========================================
// 6. SISTEM DATA BUKU TAMU LOKAL
// ==========================================
let listUcapan = [
    { nama: "Keluarga Besar Sanjaya", teks: "Selamat menempuh hidup baru Romeo dan Juliet! Semoga bahagia selalu hingga kakek nenek." },
    { nama: "Dinda Lestari", teks: "Happy wedding ya beb! Doa terbaik pokoknya, dilancarkan rezekinya selalu. Amin!" }
];

function tampilkanUcapan() {
    const kotak = document.getElementById('kotak-ucapan');
    kotak.innerHTML = "";

    listUcapan.forEach(item => {
        const card = `
            <div class="card p-3 mb-2 border-0 shadow-sm bg-light text-start border-gold">
                <h6 class="mb-1 text-dark fw-bold"><i class="fa-solid fa-user-circle text-muted me-2"></i>${item.nama}</h6>
                <p class="mb-0 text-muted small" style="line-height: 1.4;">${item.teks}</p>
            </div>
        `;
        kotak.innerHTML += card;
    });
}

function kirimUcapan() {
    const namaInput = document.getElementById('nama-tamu').value;
    const ucapanInput = document.getElementById('isi-ucapan').value;

    if (namaInput.trim() === "" || ucapanInput.trim() === "") {
        alert("Silakan isi nama dan ucapan Anda terlebih dahulu!");
        return;
    }

    listUcapan.unshift({ nama: namaInput, teks: ucapanInput });
    tampilkanUcapan();

    document.getElementById('nama-tamu').value = "";
    document.getElementById('isi-ucapan').value = "";
}
