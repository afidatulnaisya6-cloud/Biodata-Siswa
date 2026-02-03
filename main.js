function simpanBiodata() {
    let nama = document.getElementById("nama").value;
    let ttl = document.getElementById("ttl").value;
    let alamat = document.getElementById("alamat").value;
    let email = document.getElementById("email").value;
    let hobi = document.getElementById("hobi").value;

    let jk = document.querySelector('input[name="jk"]:checked');

    if (
        nama === "" ||
        ttl === "" ||
        alamat === "" ||
        email === "" ||
        hobi === "" ||
        !jk
    ) {
        alert("⚠️ Semua data harus diisi!");
        return;
    }

    alert("✅ Biodata berhasil disimpan!");
}
