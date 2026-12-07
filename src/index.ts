// Import library readline-sync biar kita bisa nanya input ke user lewat terminal
// Pakai "* as readline" artinya semua isi library-nya kita bungkus jadi satu nama: readline
import * as readline from "readline-sync";

// ===== VARIABEL GLOBAL =====
// Variabel di bawah ini ditaruh di luar function, jadi bisa dipakai di mana aja (global)
// Semua input dari user awalnya string, makanya banyak yang bertipe string dulu
let inputJam: string = "";            // durasi main (masih string, nanti diubah ke angka)
let inputJumlahMenu: string = "";     // jumlah menu yang dipesan (string dulu)
let inputRuangan: string;             // pilihan ruangan (1-3)
let inputJamBooking: string = "";     // jam mulai booking
let inputMenu: string = "";           // pilihan menu (1-4)
let apakahMember: string = "";        // jawaban "ya"/"tidak" soal status member
let namaRuangan: string = "";         // nama ruangan hasil pilihan (Regular/Gaming/VIP)
let inputNama: string = "";           // nama pelanggan
let hargaAwal: number = 0;            // harga sewa ruangan (belum + menu)
let jumlahMenu: number = 0;           // jumlah menu versi angka
let hargaAkhir: number;               // total akhir yang harus dibayar
let hargaMenu: number = 0;            // total harga menu
let inputNIM: string = "";            // NIM pelanggan
let levelMember: string = "";         // level member (Newbie/Pro/Hackertzy)
const panjangNIM: number = 15;        // NIM harus 15 digit, pakai const karena nilainya gak bakal berubah
let inputKataKunci: string = "";      // kata kunci buat cari member
let filterLevel: string = "Semua Member"; // filter level waktu cari member, defaultnya semua
let jumlahHasil: number = 0;          // jumlah hasil pencarian
let inputHapus: string = "";          // jawaban y/n waktu hapus member
let isMember: boolean = false;        // penanda pelanggan member atau bukan (true/false)
let diskonMember: number = 0;         // besar diskon member (bentuk desimal, contoh 0.05)

//---------------------------------------------------------------------------------------------------------------------------------------------------------------------------
//===========================================================================================================================================================================
//=============Database (Array)=============

// Ini "database" kita, bentuknya array berisi object
// Tiap object nyimpen NIM, nama, dan level satu member
let member: {
    inputNIM: string;
    inputNama: string;
    levelMember: string;
}[] = [
    { inputNIM: "263140700000001", inputNama: "Budi", levelMember: "Newbie" }, 
    { inputNIM: "263140700000002", inputNama: "Rafi", levelMember: "Pro" },      //Data Dummy
    { inputNIM: "263140700000003", inputNama: "Satria", levelMember: "Hackertzy" },
];
//===========================================================================================================================================================================
//=============Tempat Function=============

// Function buat ngecek nama valid atau enggak
// Return true kalau valid, false kalau salah
function validasiNama(): boolean { // Function Validasi Nama
  if (inputNama.length === 0) {
    return false;                             // kosong -> ditolak
  } else if (inputNama.length < 3) {
    return false;                             // kurang dari 3 huruf -> ditolak
  } else if (!/^[a-zA-Z\s]+$/.test(inputNama)) {
    return false;                             // ada karakter selain huruf/spasi (angka, simbol) -> ditolak
  } else {
  return true;                                // lolos semua cek -> valid
  }
} 

// Function buat nanya nama terus-terusan sampai user ngisi dengan benar
function inputNamaValid(): string { // Function Loop Validasi Nama
  let namaValid: boolean = false;             // penanda, awalnya belum valid
  do {
    inputNama = readline.question("Masukkan Nama : ");   // tanya nama ke user
    namaValid = validasiNama();                          // cek pakai function validasi di atas
    if (!namaValid) {
      console.log(`Nama tidak valid! Tidak boleh kosong/angka dan harus lebih dari 3 huruf.`);
    }
  } while (!namaValid);                       // ulang terus selama belum valid
  return inputNama;
}

// Function buat ngecek NIM: harus 15 digit dan angka semua
function validasiNIM(): boolean { // Function Validasi NIM
  if (inputNIM.length !== panjangNIM) {
    return false;                             // panjangnya bukan 15 -> ditolak
  } else if (!/^[0-9]+$/.test(inputNIM)) {
    return false;                             // ada yang bukan angka -> ditolak
  } else {
  return true;
  }
}

// Function loop buat nanya NIM sampai benar
function inputNIMValid(): string { // Function Loop Validasi NIM
  let NIMValid: boolean = false;
  do {
    inputNIM = readline.question(`Masukkan NIM (${panjangNIM} digit) : `);
    NIMValid = validasiNIM();
    if (!NIMValid) {
      console.log(`NIM tidak valid! Harus ${panjangNIM} digit angka.`);
    }
  } while (!NIMValid);
  return inputNIM;
}

// Function buat milih ruangan sekalian ngitung harga sewanya
function pilihRuangan(): void { // Function Loop Pilih Ruangan
  let diskonJam: number = 10;                 // diskon 10 persen kalau sewa lama
  diskonJam /= 100;                           // diubah jadi 0.1 biar bisa dikali
  let ruanganValid: boolean = false;
  let pilihanRuangan: number = 0;


  // Loop validasi: user harus milih 1, 2, atau 3
  do {
    inputRuangan = readline.question("Pilih ruangan (1-3) : ");
    pilihanRuangan = Number(inputRuangan);    // ubah string jadi angka

    if (inputRuangan.length === 0) {
      console.log("Pilihan ruangan tidak boleh kosong!");
    } else if (pilihanRuangan < 0) {
      console.log("Pilihan ruangan tidak boleh negatif!");
    } else if (pilihanRuangan !== 1 && pilihanRuangan !== 2 && pilihanRuangan !== 3) {
      console.log("Pilihan ruangan harus angka 1, 2, atau 3!");
    } else {
      ruanganValid = true;                    // pilihan benar, keluar dari loop
    }
  } while (!ruanganValid);

  // Switch buat nentuin nama ruangan dan harganya
  // Rumus: harga per jam x durasi, kalau lebih dari 3 jam dapat diskon 10%
  switch (pilihanRuangan) {
    case 1:
    namaRuangan = "Regular";
    hargaAwal = 4000 * jam;
    if (jam > 3) {
      hargaAwal = hargaAwal - (hargaAwal * diskonJam);   // kena diskon
    } else {
      hargaAwal = hargaAwal;                             // gak ada diskon
    }
    break;
  case 2:
    namaRuangan = "Gaming";
    hargaAwal = 7000 * jam;
    if (jam > 3) {
      hargaAwal = hargaAwal - (hargaAwal * diskonJam);
    } else {
      hargaAwal = hargaAwal;
    }
    break;
  case 3:
    namaRuangan = "VIP";
    hargaAwal = 10000 * jam;
    if (jam > 3) {
      hargaAwal = hargaAwal - (hargaAwal * diskonJam);
    } else {
      hargaAwal = hargaAwal;
    }
    break;
  default:
      console.log("Pilihan ruangan tidak valid!")     // Sebagai syarat saja
      break;
  }
}

// Function ngecek durasi main: harus angka bulat positif
function validasiDurasi(): boolean { // Function Validasi Durasi
  if (inputJam.length === 0) {
    return false;                             // kosong -> ditolak
  } else if (Number(inputJam) <= 0 ) {
  return false;                               // nol atau negatif -> ditolak
  } else if (!/^[0-9]+$/.test(inputJam)) {
    return false;                             // ada huruf/simbol -> ditolak
  } else {
    return true;
  }
}

// Function loop nanya durasi sampai valid
function inputDurasiValid(): string { // Function Loop Validasi Durasi
  let DurasiValid: boolean = false;
  do {
    inputJam = readline.question(`Masukkan durasi bermain (jam) : `);
    DurasiValid = validasiDurasi();
    if (!DurasiValid) {
      console.log(`Durasi tidak valid! Harus berupa angka positif dan tidak boleh kosong.`);
    }
  } while (!DurasiValid);
  return inputJam;
}

// Function ngecek jumlah menu: angka positif, gak boleh kosong
function validasiJumlahMenu(): boolean { // Function Validasi Jumlah Menu
  if (inputJumlahMenu.length === 0) {
    return false;
  } else if (Number(inputJumlahMenu) <= 0 ) {
    return false;
  } else if (!/^[0-9]+$/.test(inputJumlahMenu)) {
    return false;
  } else {
  return true;
  }
} 

// Function loop nanya jumlah menu sampai valid
function inputJumlahMenuValid(): string { // Function Loop Validasi Jumlah Menu
  let jumlahMenuValid: boolean = false;
  do {
    inputJumlahMenu = readline.question("Masukkan Jumlah Menu : ");
    jumlahMenuValid = validasiJumlahMenu();
    if (!jumlahMenuValid) {
      console.log(`Jumlah Menu tidak valid! Tidak boleh kosong/huruf dan harus lebih dari 0.`);
    }
  } while (!jumlahMenuValid);
  return inputJumlahMenu;
}

// Function buat milih menu makanan/minuman sekalian ngitung harganya
function pilihMenu(): void {
let pilihanMenu: number = 0;
let menuValid: boolean = false;

 // Loop validasi pilihan menu (harus 1 sampai 4)
 do {
    inputMenu = readline.question("Pilih menu (1-4) : ");
    pilihanMenu = Number(inputMenu);

    if (inputMenu.length === 0) {
      console.log("Pilihan menu tidak boleh kosong!");
    } else if (pilihanMenu < 0) {
      console.log("Pilihan menu tidak boleh negatif!");
    } else if (pilihanMenu !== 1 && pilihanMenu !== 2 && pilihanMenu !== 3 && pilihanMenu !== 4) {
      console.log("Pilihan menu harus angka 1 sampai 4!");
    } else {
      menuValid = true;            
    }
  } while (!menuValid);


// Hitung harga menu: harga satuan x jumlah
// Kalau total lebih dari harga satuan (artinya beli lebih dari 1), dapat potongan 1000
switch (pilihanMenu) {
  case 1:                                      // Susu
    hargaMenu = 3000 * jumlahMenu;
    if (hargaMenu > 3000)
      hargaMenu = hargaMenu - 1000;
    break;
  case 2:                                      // Kopi
    hargaMenu = 4000 * jumlahMenu;
    if (hargaMenu > 4000)
      hargaMenu = hargaMenu - 1000;
    break;
  case 3:                                      // Kentang Goreng
    hargaMenu = 7000 * jumlahMenu;
    if (hargaMenu > 7000)
      hargaMenu = hargaMenu - 1000;
    break;
  case 4:                                      // Pisang Coklat
    hargaMenu = 5000 * jumlahMenu;
    if (hargaMenu > 5000)
      hargaMenu = hargaMenu - 1000;
    break;
  default:
    console.log("Pilihan menu tidak valid");
    break;
  }
}

// Function ngecek jam booking: harus angka 1-24 (format 24 jam)
function validasiJamBooking(): boolean { // Function Validasi Jam Booking
  if (inputJamBooking.length === 0) {
    return false;
  } else if (Number(inputJamBooking) <= 0 || Number(inputJamBooking) > 24 ) {
    return false;                              // di luar rentang 1-24 -> ditolak
  } else if (!/^[0-9]+$/.test(inputJamBooking)) {
    return false;
  } else {
  return true;
  }
} 

// Function loop nanya jam booking sampai valid
function inputJamBookingValid(): string { // Function Loop Validasi Jam Booking
  let jamBookingValid: boolean = false;
  do {
    inputJamBooking = readline.question("Masukkan start jam booking : ");
    jamBookingValid = validasiJamBooking();
    if (!jamBookingValid) {
      console.log(`Jam booking tidak valid! Harus format 24 jam.`);
    }
  } while (!jamBookingValid);
  return inputJamBooking;
}

// Function ngecek jawaban status member: cuma boleh "ya" atau "tidak"
function validasiStatusMember(): boolean { // Function Validasi Status Member
  if (apakahMember.length === 0) {
    return false;                                  // kosong ditolak
  } else if (apakahMember !== "ya" && apakahMember !== "tidak") {
    return false;                                  // selain ya atau tidak ditolak
  } else {
    return true;
  }
}

// Function loop nanya status member sampai jawabannya bener
function inputStatusMemberValid(): string { // Function Loop Validasi Status Member
  let statusValid: boolean = false;
  do {
    // toLowerCase membuat "Ya" dan "ya" dianggap sama
    apakahMember = readline.question("Apakah pelanggan member? (ya/tidak) : ").toLowerCase();
    statusValid = validasiStatusMember();
    if (!statusValid) {
      console.log("Status member tidak valid! Jawab dengan ya atau tidak.");
    }
  } while (!statusValid);
  return apakahMember;
}

// Function menu utama buat ngatur data member (CRUD + cari)
// Terus tampil sampai user milih 0 (keluar)
function menuUtama(): void { //Function Menu Utama
  let pilihanMenu: string = "";

  do {
    // Tampilan menu
    console.log(`=======================================`);
    console.log("MENU UTAMA PENGATURAN MEMBER WARNET TI");
    console.log(`=======================================`);
    console.log("1. Tambah Member");
    console.log("2. Lihat Member");
    console.log("3. Ubah Member");
    console.log("4. Hapus Member");
    console.log("5. Cari Member");
    console.log("0. Keluar");

    console.log(`================================`);

    pilihanMenu = readline.question("Pilih menu (0-5) : ");
    // Switch buat manggil function sesuai pilihan user
    switch (pilihanMenu) {
      case "1":
        console.log("Menu Tambah Member dipilih.");
        tambahMember();                        // Create
        break;
      case "2":
        console.log("Menu Lihat Member dipilih.");
        lihatMember();                         // Read
        break;
      case "3":
        console.log("Menu Ubah Member dipilih.");
        ubahMember();                          // Update
        break;
      case "4":
        console.log("Menu Hapus Member dipilih.");
        hapusMember();                         // Delete
        break;
      case "5":
        console.log("Menu Cari Member dipilih.");
        cariMember();                          // Search
        break;
      case "0":
        console.log("Anda keluar dari mode pengaturan member!");
        break;
      default:
        console.log("Pilihan tidak valid! Masukkan angka 0-5.");
    }
  } while (pilihanMenu !== "0");               // ulang terus sampai user pilih 0
}

// Function buat milih level member (Newbie/Pro/Hackertzy)
function pilihLevelMember(): void { // Function Pilih Level Member
  let inputLevel: string = "";
  let pilihanLevel: number = 0;
  let levelValid: boolean = false;

  // Loop validasi: harus pilih 1, 2, atau 3
  do {
    console.log(`1. Newbie \n2. Pro \n3. Hackertzy`)
    inputLevel = readline.question("Pilih level member : ");
    pilihanLevel = Number(inputLevel);

    if (inputLevel.length === 0) {
      console.log("Pilihan level tidak boleh kosong!");
    } else if (pilihanLevel < 0) {
      console.log("Pilihan level tidak boleh negatif!");
    } else if (pilihanLevel !== 1 && pilihanLevel !== 2 && pilihanLevel !== 3) {
      console.log("Pilihan level harus angka 1, 2, atau 3!");
    } else {
      levelValid = true;            
    }
  } while (!levelValid);

  // Simpan level sesuai pilihan ke variabel global levelMember
  switch (pilihanLevel) {
    case 1:
      levelMember = "Newbie";
      console.log('Pelanggan ditambahkan ke data member dengan level Newbie!')
      break;
    case 2:
      levelMember = "Pro";
      console.log('Pelanggan ditambahkan ke data member dengan level Pro!')
      break;
    case 3:
      levelMember = "Hackertzy";
      console.log('Pelanggan ditambahkan ke data member dengan level Hackertzy!')
      break;
    default:
      console.log("Pilihan level member tidak valid!")     // Sebagai syarat saja
      break;
  }
}

// CREATE: nambah member baru ke array
function tambahMember(): void { // Function Create Member
  console.log("===== TAMBAH MEMBER =====");

   // Cek dulu NIM pelanggan udah ada di data atau belum, biar gak dobel
   if (cariIndexNIM() !== -1) {
        console.log("Member sudah terdaftar! Jika ingin update level member silahkan ke menu 3. ");
        return;                                // udah terdaftar, langsung keluar
    }
  pilihLevelMember(); //

  // push = masukin data baru ke ujung array
  member.push({ 
    inputNIM: inputNIM, 
    inputNama: inputNama, 
    levelMember: levelMember 
  });

  console.log("Member baru berhasil ditambahkan!");
  console.log(`NIM   : ${inputNIM}\nNama  : ${inputNama}\nLevel : ${levelMember}`);
  console.log(`Total member sekarang : ${member.length} orang`);
  isMember = true;                             // pelanggan sekarang sudah member
  diskonMember = diskonLevel(levelMember);     // langsung hitung diskonnya sesuai level
}

// UPDATE: ngubah level member yang udah ada
function ubahMember(): void { // Function Update Level Member
  console.log("===== UBAH LEVEL MEMBER =====");

  if (member.length === 0) {
    console.log("Data member masih kosong, tidak ada yang bisa diubah.");
    return;
  }

  // Simpan NIM pelanggan agar tidak tertimpa saat input
  // (soalnya kita pakai variabel inputNIM yang sama buat nanya NIM yang mau diubah)
  const nimPelanggan: string = inputNIM;

  console.log("Masukkan NIM member yang ingin diubah levelnya.");
  inputNIMValid();

  const indexMember: number = cariIndexNIM();   // cari posisi member di array
  const dataMember = member[indexMember]; // bisa undefined, jadi dicek dulu

  // Kalau gak ketemu, kasih tau dan balikin NIM pelanggan seperti semula
  if (indexMember === -1 || dataMember === undefined) {
    console.log(`NIM ${inputNIM} tidak ditemukan.`);
    inputNIM = nimPelanggan;
    return;
  }

  // Tampilkan data sebelum diubah
  console.log(`Data saat ini :\nNIM   : ${dataMember.inputNIM}\nNama  : ${dataMember.inputNama}\nLevel : ${dataMember.levelMember}`);

  pilihLevelMember();                           // pilih level baru
  dataMember.levelMember = levelMember;         // timpa level lama dengan yang baru

  console.log("Level member berhasil diubah!");
  console.log(`NIM   : ${dataMember.inputNIM}\nNama  : ${dataMember.inputNama}\nLevel : ${dataMember.levelMember}`);

  // Kembalikan NIM pelanggan
  inputNIM = nimPelanggan;
}

// READ: nampilin semua member
function lihatMember(): void { // Function Read Member
  console.log("===== DAFTAR MEMBER =====");

  if (member.length === 0) {
    console.log("Data member masih kosong.");
    return;
  }

  console.log(`Total member : ${member.length} orang`);
  console.log("No. NIM (ID Unik) | Nama | Level");
  let nomor: number = 1;                        // nomor urut tampilan
  for (const m of member) {                     // looping tiap member di array
    console.log(`${nomor}. ${m.inputNIM} | ${m.inputNama} | ${m.levelMember}`);
    nomor += 1;
  }
}

// Function nyari posisi (index) NIM di array member
// Return index kalau ketemu, -1 kalau enggak ketemu
function cariIndexNIM(): number { // Function Cek NIM di Array
  for (let i = 0; i < member.length; i++) {
    if (member[i]?.inputNIM === inputNIM) {
      return i;
    }
  }
  return -1;
}

// Function buat nentuin besar diskon berdasarkan level member
function diskonLevel(level: string): number { // Function Diskon Berdasarkan Level
  switch (level) {
    case "Newbie":
      return 5 / 100;      // 5%
    case "Pro":
      return 0.07;         // 7%
    case "Hackertzy":
      return 0.1;          // 10%
    default:
      return 0;            // level gak dikenal -> gak ada diskon
  }
}

// Function ngecek jawaban konfirmasi hapus: cuma boleh "y" atau "n"
function validasiHapus(): boolean { // Function Validasi Hapus Member
  if (inputHapus.length === 0) {
    return false;                                  // kosong ditolak
  } else if (inputHapus !== "y" && inputHapus !== "n") {
    return false;                                  // selain y atau n ditolak
  } else {
    return true;
  }
}

// Function loop nanya konfirmasi hapus sampai jawabannya valid
function inputHapusValid(): string { // Function Loop Validasi Hapus Member
  let HapusValid: boolean = false;            // penanda jawaban sudah benar atau belum
  do {
    // toLowerCase membuat "Y" dan "y" dianggap sama
    inputHapus = readline.question("Yakin ingin menghapus member ini? (Y/N) : ").toLowerCase();
    HapusValid = validasiHapus();
    if (!HapusValid) {
      console.log("Konfirmasi tidak valid! Jawab dengan Y atau N.");
    }
  } while (!HapusValid);
  return inputHapus;
}

// DELETE: hapus member dari array
function hapusMember(): void { // Function Delete Member
  console.log("===== HAPUS MEMBER =====");
  if (member.length === 0) {
    console.log("Data member masih kosong, tidak ada yang bisa dihapus.");
    return;
  }

  // Simpan NIM pelanggan biar gak ketimpa
  const nimPelanggan: string = inputNIM;

  console.log("Masukkan data member yang ingin dihapus.");
  inputNIMValid(); 

  const indexMember: number = cariIndexNIM();

  // Kalau NIM gak ketemu, batalin dan balikin NIM pelanggan
  if (indexMember === -1) {
    console.log(`NIM ${inputNIM} tidak ditemukan.`);
    inputNIM = nimPelanggan; 
    return;
  } else {
    // Kalau ketemu, tampilkan datanya dulu sebelum dihapus
    console.log(`Data yang akan dihapus :\nNIM   : ${member[indexMember].inputNIM}\nNama  : ${member[indexMember].inputNama}\nLevel : ${member[indexMember].levelMember}`);
  }

  inputHapusValid();                            // minta konfirmasi Y/N

  if (inputHapus === "y") {
    member.splice(indexMember, 1);              // splice = buang 1 data di posisi indexMember
    console.log("Member berhasil dihapus!");
    console.log(`Total member sekarang : ${member.length} orang`);
    // Kasus tepi: data terakhir ikut terhapus
  } else if (member.length === 0) {
    console.log("Data member sekarang kosong.");
  } else {
    console.log("Penghapusan dibatalkan, data tidak berubah.");
  }

  inputNIM = nimPelanggan                       // balikin NIM pelanggan seperti semula

}

// Function ngecek kata kunci pencarian: minimal 3 huruf, huruf/spasi aja
function validasiKataKunci(): boolean { // Function Kata Kunci
 if (inputKataKunci.length === 0) {
    return false;
  } else if (inputKataKunci.length < 3) {
    return false;
  } else if (!/^[a-zA-Z\s]+$/.test(inputKataKunci)) {
    return false;
  } else {
    return true;
  }
}

// Function loop nanya kata kunci sampai valid
function inputKataKunciValid(): string { // Function Loop Validasi Kata Kunci
  let kataKunciValid: boolean = false;
  do {
    inputKataKunci = readline.question("Masukkan nama yang dicari : ");
    kataKunciValid = validasiKataKunci();
    if (!kataKunciValid) {
      console.log(`Nama tidak valid! Tidak boleh kosong/angka dan harus lebih dari 3 huruf.`);
    }
  } while (!kataKunciValid);
  return inputKataKunci;
}

// Function buat milih filter level waktu nyari member
function pilihFilterLevel(): void { // Function Filter Level
  let inputFilter: string = "";
  let pilihanFilter: number = 0;  
  let filterValid: boolean = false; 

  // Loop validasi: harus pilih 1 sampai 4
  do {
    console.log(`Filter level :\n1. Semua level\n2. Newbie\n3. Pro\n4. Hackertzy`);
    inputFilter = readline.question("Pilih filter level (1-4) : ");
    pilihanFilter = Number(inputFilter);

    if (inputFilter.length === 0) {
      console.log("Pilihan filter tidak boleh kosong!");
    } else if (pilihanFilter < 0) {
      console.log("Pilihan filter tidak boleh negatif!");
    } else if (pilihanFilter !== 1 && pilihanFilter !== 2 && pilihanFilter !== 3 && pilihanFilter !== 4) {
      console.log("Pilihan filter harus angka 1 sampai 4!");
    } else {
      filterValid = true;
    }
  } while (!filterValid);

  // Simpan hasil pilihan ke variabel global filterLevel
  switch (pilihanFilter) {
    case 1:
      filterLevel = "Semua Member";
      break;
    case 2:
      filterLevel = "Newbie";
      break;
    case 3:
      filterLevel = "Pro";
      break;
    case 4:
      filterLevel = "Hackertzy";
      break;
    default:
      filterLevel = "Semua";
      break;
  }
}

// SEARCH: cari member berdasarkan nama + filter level
function cariMember(): void { // Function Cari Member
  console.log("===== CARI MEMBER =====");

  if (member.length === 0) {
    console.log(`Data member masih kosong, belum ada yang bisa dicari.`);
    return;
  }

  inputKataKunciValid();                        // minta kata kunci
  pilihFilterLevel();                           // minta filter level

  // Ubah ke huruf kecil biar pencarian gak peduli huruf besar/kecil
  const kata: string = inputKataKunci.toLowerCase();

  // filter = ambil member yang namanya mengandung kata kunci DAN levelnya cocok
  const hasil = member.filter(m =>
    m.inputNama.toLowerCase().includes(kata)
    && (filterLevel === "Semua Member" || m.levelMember === filterLevel)
  );
  jumlahHasil = hasil.length;                      

  // Tampilkan ringkasan pencarian
  console.log(`\n===== HASIL PENCARIAN =====`);
  console.log(`Kata kunci   : "${inputKataKunci}"\nFilter level : ${filterLevel}`);

  
  // Kalau gak ada hasil, kasih tau. Kalau ada, tampilkan daftarnya
  if (jumlahHasil === 0) {
    console.log("Tidak ada member yang cocok dengan pencarian tersebut.");
  } else {
    console.log(`Ditemukan ${jumlahHasil} dari ${member.length} member:`);
    let nomor: number = 1;
    for (const m of hasil) {
      console.log(`${nomor}. ${m.inputNIM} | ${m.inputNama} | ${m.levelMember}`);
      nomor += 1;
    }
  }

  // Cek apakah pelanggan yang sedang dilayani ada di hasil pencarian
  const dataPelanggan = hasil.find(m => m.inputNIM === inputNIM);

  // Kalau ketemu, berarti dia member -> aktifkan diskon sesuai levelnya
  if (dataPelanggan !== undefined) {
    isMember = true;
    diskonMember = diskonLevel(dataPelanggan.levelMember);
    console.log(`\nPelanggan ${dataPelanggan.inputNama} terdaftar sebagai member ${dataPelanggan.levelMember}!`);
    console.log(`Diskon member ${diskonMember * 100}% akan diterapkan.`);
  }
}

//===========================================================================================================================================================================
//---------------------------------------------------------------------------------------------------------------------------------------------------------------------------
//=============Running Proram=============

// ===== PROGRAM UTAMA (alur jalannya program dimulai dari sini) =====

// Sapaan awal
console.log(`================================\nSelamat Datang di Warnet TI\n================================`);

// Minta nama dan NIM pelanggan
inputNamaValid();

inputNIMValid();

// Tampilkan daftar ruangan dan harganya
console.log(`Halo ${inputNama}! Berikut daftar ruangan beserta harganya :\n1. Regular (4000/jam)\n2. Gaming (7000/jam)\n3. VIP (10000/jam)\n(Diskon 10% jika durasi sewa > 3 jam)`);

// Minta durasi, lalu ubah dari string ke angka (dipakai buat hitung harga)
inputDurasiValid();
let jam: number = Number(inputJam)

// Pilih ruangan + hitung harga sewa
pilihRuangan();

// Penjelasan format jam booking
console.log(`================================\nJam Booking, Masukkan dalam bentuk angka\n================================\n1-12 = Jam 1 Pagi-12 Siang\n13-24 = Jam 1 Siang-12 Malam\nContoh : 1 = Jam 1 Pagi, 13 = Jam 1 Siang`);

inputJamBookingValid();
let jamBooking: number = Number(inputJamBooking);   // ubah ke angka
let bonusR: boolean = false;                        // penanda dapat bonus atau enggak
let bonusMenu: string = "";                         // isi bonusnya apa

// Bonus anniversary pakai if bertingkat (nested):
// level 1 -> ruangan harus VIP/Gaming
// level 2 -> jam booking harus 13 ke atas
// level 3 -> VIP dapat Kopi, Gaming dapat Susu
if (namaRuangan === "VIP" || namaRuangan === "Gaming") {          // level 1: ruangan berhak bonus
  bonusR = true;
  if (jamBooking >= 13) {                                          // level 2: booking di atas jam 12
    if (namaRuangan === "VIP") {                                  // level 3: jenis bonus menu
      bonusMenu = "Kopi";
    } else {
      bonusMenu = "Susu";
    }
    console.log(`Pelanggan mendapat bonus anniversary diatas jam 12 yaitu ${bonusMenu}! Akan diantarkan ke meja.`);
  }
} else {
  bonusR = false;                                                  // Regular gak dapat bonus
}

// Tampilkan daftar menu (wajib pesan minimal 1)
console.log(`================================\nPemesanan Menu WAJIB Minimal 1\n1. Susu (3000)\n2. Kopi (4000)\n3. Kentang Goreng (7000)\n4. Pisang Coklat (5000)`);

inputJumlahMenuValid();
jumlahMenu = Number(inputJumlahMenu);   // ubah jumlah ke angka
pilihMenu();                            // pilih menu + hitung harga menu

// Tanya status member pelanggan
inputStatusMemberValid();
let statusMember: string = apakahMember;

// Kalau bilang member -> kasir disuruh ngecek datanya, kalau bukan -> tawarin daftar
if (statusMember === "ya") {
  isMember = true;
  console.log(`Silahkan cek pelanggan tersebut pada data. Jika terdaftar, tawarkan upgrade level member.`);
} else {
  isMember = false;
  console.log(`Tawarkan pelanggan untuk mendaftar member.`);
}

// Masuk ke menu pengaturan member (tambah/lihat/ubah/hapus/cari)
// Program lanjut ke bawah setelah user milih 0 (keluar)
menuUtama();

// Hitung total: sewa ruangan + menu
hargaAkhir = hargaAwal + hargaMenu;

// Kalau member dan punya diskon, kurangi total sesuai persen diskonnya
if (isMember === true && diskonMember > 0) {
  hargaAkhir -= hargaAkhir * diskonMember;
}

// Member yang booking jam 13 ke atas dapat voucher gratis 1 jam
if (isMember === true && jamBooking >= 13) {
  console.log("Pelanggan mendapat voucher gratis 1 jam untuk booking selanjutnya spesial anniversary!");
}

// Hitung jam selesai: jam mulai + durasi
// Pakai % 24 biar kalau lewat tengah malam balik lagi ke awal (contoh 25 jadi 1)
let jamSelesai: number = (jamBooking + jam) % 24;
if (jamSelesai === 0) {
  jamSelesai = 24;      // hasil 0 diganti 24 biar sesuai format 1-24
}

// Cetak struk
console.log(`================================`);
console.log("        STRUK WARNET TI");
console.log(`================================`);
console.log(`Nama      : ${inputNama}`);
console.log(`Ruangan   : ${namaRuangan}`);
console.log(`Durasi    : ${jam} jam`);
console.log(`Jam main  : ${jamBooking} - ${jamSelesai}`);
console.log("--------------------------------");
console.log(`Biaya sewa: Rp${hargaAwal}`);
console.log(`Biaya menu: Rp${hargaMenu}`);
console.log(`Diskon    : ${diskonMember * 100}%`);  
console.log("--------------------------------");
console.log(`TOTAL     : Rp${hargaAkhir}`);
console.log(`================================`);
console.log("Terima kasih, selamat bermain!");
//hehehe