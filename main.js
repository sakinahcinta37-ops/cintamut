function logInput() {
    const nama = document.getElementById('nama').value;
    console.log('Input nama: ' + nama);
}

function tampilkanBiodata() {
    const nama = document.getElementById('nama').value;
    const umur = document.getElementById('umur').value;
    const hobi = document.getElementById('hobi').value;
    
    if (nama && umur && hobi) {
        alert(`Biodata:\nNama: ${nama}\nUmur: ${umur} tahun\nHobi: ${hobi}`);
    } else {
        alert('Harap isi semua field!');
    }
}