console.log("---Tiker Masuk Zoo---")
let pengunjung = [{nama: "Andi", umur: 15}, {nama: "Budi", umur: 8}, {nama: "Citra", umur: 12}, {nama: "Dewi", umur: 20}];

//menentukan harga tiket normal
let hargaTiket = 50000;

//looping
for (let i = 0; i < pengunjung.length; i++) {
    let namaPengunjung = pengunjung[i].nama;
    let umur = pengunjung[i].umur;
    let pesan = "";

    if (umur < 5) {
        pesan = "Free! Untuk balita";
    } else if (umur <= 12) {
        pesan = "Diskon 50% harga tiket: ", (hargaTiket / 2);
    } else if (umur >= 60) {
        pesan = "Diskon 30% harga tiket: ", (hargaTiket * 0.7);
    } else {
        pesan = "Harga tiket normal ", hargaTiket;
    }

    console.log ("Nama pengunjung   : ", namaPengunjung);
    console.log ("umur              : ", umur, " tahun" );
    console.log ("keterangan        : ", pesan);
}




