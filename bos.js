// ======================================
// SIJAKA - Dashboard Bos
// ======================================

// ==========================
// CEK LOGIN
// ==========================

const userLogin = JSON.parse(localStorage.getItem("userLogin"));

if (!userLogin) {
    alert("Silakan login terlebih dahulu.");
    window.location.href = "login.html";
}

if (userLogin.role !== "bos") {
    alert("Akses hanya untuk Bos.");
    window.location.href = "login.html";
}

// ==========================
// TAMPILKAN NAMA BOS
// ==========================

const namaBos = document.getElementById("namaBos");

if (namaBos) {
    namaBos.innerHTML = "Selamat Datang, " + userLogin.nama;
}

// ==========================
// AMBIL ELEMEN
// ==========================

const form = document.getElementById("jadwalForm");
const asal = document.getElementById("asal");
const tujuan = document.getElementById("tujuan");
const tabel = document.querySelector("#tabelJadwal tbody");

// ==========================
// DATA
// ==========================

let jadwal = JSON.parse(localStorage.getItem("jadwal")) || [];
let editIndex = -1;

// ==========================
// MUAT DATA NAHKODA
// ==========================

const selectNahkoda = document.getElementById("nahkoda");

function loadNahkoda(){

    if(!selectNahkoda) return;

    selectNahkoda.innerHTML = "";

    // Data bawaan
    const nahkodaAwal =
    users.filter(u => u.role === "nahkoda");

    // Data tambahan
    const nahkodaBaru =
    JSON.parse(localStorage.getItem("dataNahkoda")) || [];

    const semuaNahkoda =
    [...nahkodaAwal, ...nahkodaBaru];

    semuaNahkoda.forEach(function(item){

        selectNahkoda.innerHTML +=
        `<option value="${item.nama}">
            ${item.nama}
        </option>`;

    });

}

loadNahkoda();

// ==========================
// TUJUAN OTOMATIS
// ==========================

function updateTujuan() {

    if (asal.value === "Kapota") {

        tujuan.value = "Wanci";

    } else {

        tujuan.value = "Kapota";

    }

}

updateTujuan();

asal.addEventListener("change", updateTujuan);

// ==========================
// TAMPILKAN JADWAL
// ==========================

function tampilkanJadwal() {

    tabel.innerHTML = "";

    jadwal.forEach((item, index) => {

        tabel.innerHTML += `
        <tr>

            <td>${item.tanggal}</td>

            <td>${item.jam}</td>

            <td>${item.asal}</td>

            <td>${item.tujuan}</td>

            <td>${item.nahkoda}</td>

            <td>

<span class="${
item.status=="Siap Berangkat" ? "status-siap" :
item.status=="Berangkat" ? "status-berangkat" :
item.status=="Tertunda" ? "status-tertunda" :
"status-batal"
}">

${item.status}

</span>

</td>

            <td>

                <button onclick="editJadwal(${index})">
                    ✏ Edit
                </button>

                <button onclick="hapusJadwal(${index})">
                    🗑 Hapus
                </button>

            </td>

        </tr>
        `;

    });

}

tampilkanJadwal();

// ==========================
// SIMPAN JADWAL
// ==========================

form.addEventListener("submit", function (e) {

    e.preventDefault();

    const data = {

        tanggal: document.getElementById("tanggal").value,
        jam: document.getElementById("jam").value,
        asal: asal.value,
        tujuan: tujuan.value,
        nahkoda: document.getElementById("nahkoda").value,
        status: document.getElementById("status").value

    };

    if (editIndex === -1) {

        jadwal.push(data);

        alert("Jadwal berhasil ditambahkan.");

    } else {

        jadwal[editIndex] = data;

        alert("Jadwal berhasil diperbarui.");

        editIndex = -1;

    }

    localStorage.setItem("jadwal", JSON.stringify(jadwal));

    tampilkanJadwal();

    form.reset();

    updateTujuan();

});

// ==========================
// EDIT JADWAL
// ==========================

function editJadwal(index) {

    editIndex = index;

    document.getElementById("tanggal").value = jadwal[index].tanggal;
    document.getElementById("jam").value = jadwal[index].jam;
    asal.value = jadwal[index].asal;
    updateTujuan();
    document.getElementById("tujuan").value = jadwal[index].tujuan;
    document.getElementById("nahkoda").value = jadwal[index].nahkoda;
    document.getElementById("status").value = jadwal[index].status;

}

// ==========================
// HAPUS JADWAL
// ==========================

function hapusJadwal(index) {

    if (confirm("Apakah Anda yakin ingin menghapus jadwal ini?")) {

        jadwal.splice(index, 1);

        localStorage.setItem("jadwal", JSON.stringify(jadwal));

        tampilkanJadwal();

        alert("Jadwal berhasil dihapus.");

    }

}