// ======================================
// SIJAKA - Data Nahkoda
// ======================================

let indexEdit = -1;

const tabelNahkoda = document.querySelector("#tabelNahkoda tbody");

if (tabelNahkoda) {

    let dataNahkoda = users.filter(user => user.role == "nahkoda");

    const dataTambahan =
    JSON.parse(localStorage.getItem("dataNahkoda")) || [];

    dataNahkoda = [...dataNahkoda, ...dataTambahan];

    tampilkanData(dataNahkoda);

}

// ======================================
// TAMPILKAN DATA
// ======================================

function tampilkanData(data){

    tabelNahkoda.innerHTML = "";

    data.forEach((item,index)=>{

        tabelNahkoda.innerHTML += `

        <tr>

            <td>${index+1}</td>

            <td>${item.nama}</td>

            <td>${item.username}</td>

            <td>${item.password}</td>

            <td>

                <button onclick="editNahkoda(${index})">
                    Edit
                </button>

                <button onclick="hapusNahkoda(${index})">
                    Hapus
                </button>

            </td>

        </tr>

        `;

    });

}

// ======================================
// TOMBOL TAMBAH
// ======================================

document.getElementById("btnTambah").onclick = function(){

    document.getElementById("formNahkoda").style.display="block";

}

// ======================================
// TUTUP FORM
// ======================================

function tutupForm(){

    document.getElementById("formNahkoda").style.display="none";

}

// ======================================
// SIMPAN
// ======================================

function simpanNahkoda(){

    const nama =
    document.getElementById("namaNahkoda").value;

    const username =
    document.getElementById("usernameNahkoda").value;

    const password =
    document.getElementById("passwordNahkoda").value;

    if(nama=="" || username=="" || password==""){

        alert("Semua data harus diisi!");

        return;

    }

    let data =
    JSON.parse(localStorage.getItem("dataNahkoda")) || [];

    if(indexEdit==-1){

        data.push({

            nama:nama,
            username:username,
            password:password

        });

        alert("Nahkoda berhasil ditambahkan.");

    }else{

        data[indexEdit]={

            nama:nama,
            username:username,
            password:password

        };

        alert("Data berhasil diperbarui.");

        indexEdit=-1;

    }

    localStorage.setItem("dataNahkoda",JSON.stringify(data));

    location.reload();

}

// ======================================
// EDIT
// ======================================

function editNahkoda(index){

    const jumlahAwal =
    users.filter(u=>u.role=="nahkoda").length;

    if(index<jumlahAwal){

        alert("Data bawaan sistem tidak dapat diedit.");

        return;

    }

    let data =
    JSON.parse(localStorage.getItem("dataNahkoda")) || [];

    const item=data[index-jumlahAwal];

    document.getElementById("namaNahkoda").value=item.nama;
    document.getElementById("usernameNahkoda").value=item.username;
    document.getElementById("passwordNahkoda").value=item.password;

    document.getElementById("formNahkoda").style.display="block";

    indexEdit=index-jumlahAwal;

}

// ======================================
// HAPUS
// ======================================

function hapusNahkoda(index){

    const jumlahAwal =
    users.filter(u=>u.role=="nahkoda").length;

    if(index<jumlahAwal){

        alert("Data bawaan sistem tidak dapat dihapus.");

        return;

    }

    if(confirm("Yakin ingin menghapus data ini?")){

        let data =
        JSON.parse(localStorage.getItem("dataNahkoda")) || [];

        data.splice(index-jumlahAwal,1);

        localStorage.setItem("dataNahkoda",JSON.stringify(data));

        location.reload();

    }

}

// ======================================
// CARI
// ======================================

function cariNahkoda(){

    const keyword =
    document.getElementById("cariNahkoda").value.toLowerCase();

    let dataNahkoda =
    users.filter(user=>user.role=="nahkoda");

    const tambahan =
    JSON.parse(localStorage.getItem("dataNahkoda")) || [];

    dataNahkoda=[...dataNahkoda,...tambahan];

    const hasil=dataNahkoda.filter(item=>
        item.nama.toLowerCase().includes(keyword)
    );

    tampilkanData(hasil);

}