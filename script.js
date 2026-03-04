function generateUniquePassword() {
    // 1. Daftar Nama Unik (Bisa Anda modifikasi)
    const uniqueNames = ["Astra", "Vortex", "Nebula", "Cyber", "Titan", "Zenix", "Orion", "Echo"];
    
    // Pilih satu nama unik secara acak
    const randomName = uniqueNames[Math.floor(Math.random() * uniqueNames.length)];

    // 2. Ambil panjang karakter tambahan dari input (angka + simbol)
    const length = document.getElementById("length").value;

    // 3. Karakter yang diizinkan sesuai permintaan: Angka dan Karakter Khusus (_ * #)
    const charset = "0123456789_*#"; 
    
    let extraChars = "";
    for (let i = 0; i < length; i++) {
        const randomIndex = Math.floor(Math.random() * charset.length);
        extraChars += charset[randomIndex];
    }

    // 4. Gabungkan: Kata Unik + Karakter & Angka Acak
    // Contoh hasil: Astra*9_22#
    const finalPassword = randomName + extraChars;

    // 5. Tampilkan hasil ke elemen input
    const passwordField = document.getElementById("password");
    passwordField.value = finalPassword;

    // Tambahan: Animasi feedback visual saat generate
    passwordField.style.transform = "scale(1.02)";
    setTimeout(() => {
        passwordField.style.transform = "scale(1)";
    }, 100);
}