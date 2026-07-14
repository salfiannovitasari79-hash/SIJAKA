let indexEdit = -1;

const tabelBos = document.querySelector("#tabelBos tbody");

if (tabelBos) {

    let dataBos = users.filter(user => user.role=="bos");

const dataTambahan = JSON.parse(localStorage.getItem("dataBos")) || [];

dataBos = [...dataBos, ...dataTambahan];

    dataBos.forEach((item, index) => {

        tabelBos.innerHTML += `
            <tr>
                <td>${index + 1}</td>
                <td>${item.nama}</td>
                <td>${item.username}</td>
                <td>${item.password}</td>
                <td>
                    <button onclick="editBos(${index})">Edit</button>
                    <button onclick="hapusBos(${index})">Hapus</button>
                </td>
            </tr>
        `;

    });

}

document.getElementById("btnTambah").onclick = function(){

    document.getElementById("formBos").style.display="block";

}

function tutupForm(){

    document.getElementById("formBos").style.display="none";

}

function simpanBos(){

    const nama = document.getElementById("namaBos").value;
    const username = document.getElementById("usernameBos").value;
    const password = document.getElementById("passwordBos").value;

    if(nama=="" || username=="" || password==""){

        alert("Semua data harus diisi!");
        return;

    }

    let dataBos = JSON.parse(localStorage.getItem("dataBos")) || [];

    if(indexEdit == -1){

    dataBos.push({

        nama:nama,
        username:username,
        password:password

    });

    alert("Data Bos berhasil ditambahkan.");

}else{

    dataBos[indexEdit] = {

        nama:nama,
        username:username,
        password:password

    };

    alert("Data Bos berhasil diperbarui.");

    indexEdit = -1;

}

localStorage.setItem("dataBos", JSON.stringify(dataBos));

    document.getElementById("namaBos").value = "";
    document.getElementById("usernameBos").value = "";
    document.getElementById("passwordBos").value = "";

    location.reload();

}

function hapusBos(index){

    if(confirm("Apakah Anda yakin ingin menghapus data ini?")){

        let dataBos = JSON.parse(localStorage.getItem("dataBos")) || [];

        // Jumlah data bawaan dari data.js
        const jumlahDataAwal = users.filter(u => u.role === "bos").length;

        // Hanya hapus data yang ditambahkan lewat aplikasi
        if(index >= jumlahDataAwal){
            dataBos.splice(index - jumlahDataAwal, 1);
            localStorage.setItem("dataBos", JSON.stringify(dataBos));
            location.reload();
        }else{
            alert("Data bawaan sistem tidak dapat dihapus.");
        }

    }

}

function editBos(index){

    const jumlahDataAwal = users.filter(u => u.role === "bos").length;

    if(index < jumlahDataAwal){

        alert("Data bawaan sistem tidak dapat diedit.");
        return;

    }

    let dataBos = JSON.parse(localStorage.getItem("dataBos")) || [];

    const data = dataBos[index - jumlahDataAwal];

    document.getElementById("namaBos").value = data.nama;
    document.getElementById("usernameBos").value = data.username;
    document.getElementById("passwordBos").value = data.password;

    document.getElementById("formBos").style.display = "block";

    indexEdit = index - jumlahDataAwal;

}

function cariBos(){

    let input = document.getElementById("cariBos").value.toLowerCase();

    let baris = document.querySelectorAll("#tabelBos tbody tr");

    baris.forEach(function(baris){

        let nama = baris.cells[1].innerText.toLowerCase();

        if(nama.includes(input)){

            baris.style.display="";

        }else{

            baris.style.display="none";

        }

    });

}