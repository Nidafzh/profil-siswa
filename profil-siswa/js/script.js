const kunciData = "dataSiswa";
let daftarSiswa = [];

const form = document.getElementById("formDaftar");
const isiData = document.getElementById("isiData");
const pesanKosong = document.getElementById("pesanKosong");
const notifikasi = document.getElementById("notifikasi");
const tombolHapusSemua = document.getElementById("hapusSemua");

function muatData() {
    const tersimpan = localStorage.getItem(kunciData);
    if (tersimpan) {
        daftarSiswa = JSON.parse(tersimpan);
    }
}

function simpanData() {
    localStorage.setItem(kunciData, JSON.stringify(daftarSiswa));
}

function tampilNotifikasi(pesan, jenis) {
    notifikasi.textContent = pesan;
    notifikasi.className = "notif tampil " + jenis;

    setTimeout(function () {
        notifikasi.className = "notif";
    }, 3000);
}

function buatSel(teks) {
    const sel = document.createElement("td");
    sel.textContent = teks;
    return sel;
}

function tampilData() {
    isiData.innerHTML = "";

    if (daftarSiswa.length === 0) {
        pesanKosong.style.display = "block";
    } else {
        pesanKosong.style.display = "none";
    }

    daftarSiswa.forEach(function (siswa, index) {
        const baris = document.createElement("tr");

        baris.appendChild(buatSel(index + 1));
        baris.appendChild(buatSel(siswa.nama));
        baris.appendChild(buatSel(siswa.kelas));
        baris.appendChild(buatSel(siswa.nilai));

        const selAksi = document.createElement("td");
        const tombolHapus = document.createElement("button");
        tombolHapus.textContent = "Hapus";
        tombolHapus.addEventListener("click", function () {
            hapusSiswa(index);
        });
        selAksi.appendChild(tombolHapus);
        baris.appendChild(selAksi);

        isiData.appendChild(baris);
    });
}

function tambahSiswa(event) {
    event.preventDefault();

    const siswa = {
        nama: form.nama.value,
        kelas: form.kelas.value,
        nilai: form.nilai.value === "" ? "-" : form.nilai.value
    };

    daftarSiswa.push(siswa);
    simpanData();
    tampilData();
    form.reset();
    tampilNotifikasi("Data " + siswa.nama + " berhasil ditambahkan", "sukses");
}

function hapusSiswa(index) {
    const nama = daftarSiswa[index].nama;

    if (confirm("Yakin ingin menghapus data " + nama + "?")) {
        daftarSiswa.splice(index, 1);
        simpanData();
        tampilData();
        tampilNotifikasi("Data " + nama + " berhasil dihapus", "hapus");
    }
}

function hapusSemua() {
    if (daftarSiswa.length === 0) {
        tampilNotifikasi("Tidak ada data yang dihapus", "hapus");
        return;
    }

    if (confirm("Yakin ingin menghapus SEMUA data?")) {
        daftarSiswa = [];
        simpanData();
        tampilData();
        tampilNotifikasi("Semua data berhasil dihapus", "hapus");
    }
}

form.addEventListener("submit", tambahSiswa);
tombolHapusSemua.addEventListener("click", hapusSemua);

muatData();
tampilData();