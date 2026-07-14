// ======================================
// SIJAKA - Dashboard Penumpang
// ======================================

const tabel = document.querySelector("#tabelPenumpang tbody");

const semuaJadwal = JSON.parse(localStorage.getItem("jadwal")) || [];

// ======================================
// TAMPILKAN JADWAL
// ======================================

function tampilkanJadwal(data = semuaJadwal){

    tabel.innerHTML = "";

    if(data.length === 0){

        tabel.innerHTML = `
        <tr>
            <td colspan="6">Belum ada jadwal keberangkatan.</td>
        </tr>
        `;

        return;

    }

    data.forEach(function(item){

        // Tidak tampilkan jadwal yang dibatalkan
        if(item.status === "Dibatalkan"){
            return;
        }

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

        </tr>

        `;

    });

}

tampilkanJadwal();

// ======================================
// TOMBOL CARI
// ======================================

document.getElementById("btnCari").addEventListener("click", function(){

    const tanggal = document.getElementById("filterTanggal").value;

    const asal = document.getElementById("filterAsal").value;

    const hasil = semuaJadwal.filter(function(item){

        if(item.status === "Dibatalkan"){
            return false;
        }

        if(tanggal !== "" && item.tanggal !== tanggal){
            return false;
        }

        if(asal !== "" && item.asal !== asal){
            return false;
        }

        return true;

    });

    tampilkanJadwal(hasil);

});

// ======================================
// TOMBOL RESET
// ======================================

document.getElementById("btnReset").addEventListener("click", function(){

    document.getElementById("filterTanggal").value = "";

    document.getElementById("filterAsal").value = "";

    tampilkanJadwal();

});