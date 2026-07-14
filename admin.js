// ======================================
// SIJAKA - Dashboard Admin
// ======================================

// ==========================
// CEK LOGIN
// ==========================

const user = JSON.parse(localStorage.getItem("userLogin"));

if (!user) {
    alert("Silakan login terlebih dahulu.");
    window.location.href = "login.html";
}

if (user.role !== "admin") {
    alert("Akses hanya untuk Admin.");
    window.location.href = "login.html";
}

// ==========================
// TAMPILKAN NAMA ADMIN
// ==========================

const namaAdmin = document.getElementById("namaAdmin");

if (namaAdmin) {
    namaAdmin.innerHTML = "Selamat Datang, " + user.nama;
}

// ==========================
// AMBIL DATA
// ==========================

const dataBos = users.filter(u => u.role === "bos");
const dataNahkoda = users.filter(u => u.role === "nahkoda");

const bosTambahan =
JSON.parse(localStorage.getItem("dataBos")) || [];

const nahkodaTambahan =
JSON.parse(localStorage.getItem("dataNahkoda")) || [];

const jadwal =
JSON.parse(localStorage.getItem("jadwal")) || [];

// ==========================
// JUMLAH DATA
// ==========================

const jumlahBos = dataBos.length + bosTambahan.length;
const jumlahNahkoda = dataNahkoda.length + nahkodaTambahan.length;

// ==========================
// TAMPILKAN DASHBOARD
// ==========================

if (document.getElementById("jumlahBos")) {
    document.getElementById("jumlahBos").innerHTML = jumlahBos;
}

if (document.getElementById("jumlahNahkoda")) {
    document.getElementById("jumlahNahkoda").innerHTML = jumlahNahkoda;
}

if (document.getElementById("jumlahJadwal")) {
    document.getElementById("jumlahJadwal").innerHTML = jadwal.length;
}

if (document.getElementById("jumlahSiap")) {
    document.getElementById("jumlahSiap").innerHTML =
    jadwal.filter(j => j.status === "Siap Berangkat").length;
}

if (document.getElementById("jumlahBerangkat")) {
    document.getElementById("jumlahBerangkat").innerHTML =
    jadwal.filter(j => j.status === "Berangkat").length;
}

if (document.getElementById("jumlahTertunda")) {
    document.getElementById("jumlahTertunda").innerHTML =
    jadwal.filter(j => j.status === "Tertunda").length;
}

if (document.getElementById("jumlahBatal")) {
    document.getElementById("jumlahBatal").innerHTML =
    jadwal.filter(j => j.status === "Dibatalkan").length;
}

// ==========================
// TABEL DATA BOS
// ==========================

const tabelBos = document.querySelector("#tabelBos tbody");

if (tabelBos) {

    tabelBos.innerHTML = "";

    const semuaBos = [...dataBos, ...bosTambahan];

    semuaBos.forEach((item, index) => {

        tabelBos.innerHTML += `

        <tr>

            <td>${index + 1}</td>

            <td>${item.nama}</td>

            <td>${item.username}</td>

            <td>${item.password}</td>

            <td>

                <button onclick="editBos(${index})">

                    Edit

                </button>

                <button onclick="hapusBos(${index})">

                    Hapus

                </button>

            </td>

        </tr>

        `;

    });

}