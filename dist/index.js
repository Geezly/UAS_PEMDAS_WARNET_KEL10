"use strict";
var __createBinding = (this && this.__createBinding) || (Object.create ? (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    var desc = Object.getOwnPropertyDescriptor(m, k);
    if (!desc || ("get" in desc ? !m.__esModule : desc.writable || desc.configurable)) {
      desc = { enumerable: true, get: function() { return m[k]; } };
    }
    Object.defineProperty(o, k2, desc);
}) : (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    o[k2] = m[k];
}));
var __setModuleDefault = (this && this.__setModuleDefault) || (Object.create ? (function(o, v) {
    Object.defineProperty(o, "default", { enumerable: true, value: v });
}) : function(o, v) {
    o["default"] = v;
});
var __importStar = (this && this.__importStar) || (function () {
    var ownKeys = function(o) {
        ownKeys = Object.getOwnPropertyNames || function (o) {
            var ar = [];
            for (var k in o) if (Object.prototype.hasOwnProperty.call(o, k)) ar[ar.length] = k;
            return ar;
        };
        return ownKeys(o);
    };
    return function (mod) {
        if (mod && mod.__esModule) return mod;
        var result = {};
        if (mod != null) for (var k = ownKeys(mod), i = 0; i < k.length; i++) if (k[i] !== "default") __createBinding(result, mod, k[i]);
        __setModuleDefault(result, mod);
        return result;
    };
})();
Object.defineProperty(exports, "__esModule", { value: true });
const readline = __importStar(require("readline-sync"));
let inputJam = "";
let inputJumlahMenu = "";
let inputRuangan;
let inputJamBooking = "";
let inputMenu = "";
let apakahMember = "";
let namaRuangan = "";
let inputNama = "";
let hargaAwal = 0;
let jumlahMenu = 0;
let hargaAkhir;
let hargaMenu = 0;
let inputNIM = "";
let levelMember = "";
const panjangNIM = 15;
let inputKataKunci = "";
let filterLevel = "Semua Member";
let jumlahHasil = 0;
let inputHapus = "";
let isMember = false;
let diskonMember = 0;
//---------------------------------------------------------------------------------------------------------------------------------------------------------------------------
//===========================================================================================================================================================================
//=============Database (Array)=============
let member = [
    { inputNIM: "263140700000001", inputNama: "Budi", levelMember: "Newbie" },
    { inputNIM: "263140700000002", inputNama: "Rafi", levelMember: "Pro" }, //Data Dummy
    { inputNIM: "263140700000003", inputNama: "Satria", levelMember: "Hackertzy" },
];
//===========================================================================================================================================================================
//=============Tempat Function=============
function validasiNama() {
    if (inputNama.length === 0) {
        return false;
    }
    else if (inputNama.length < 3) {
        return false;
    }
    else if (!/^[a-zA-Z\s]+$/.test(inputNama)) {
        return false;
    }
    else {
        return true;
    }
}
function inputNamaValid() {
    let namaValid = false;
    do {
        inputNama = readline.question("Masukkan Nama : ");
        namaValid = validasiNama();
        if (!namaValid) {
            console.log(`Nama tidak valid! Tidak boleh kosong/angka dan harus lebih dari 3 huruf.`);
        }
    } while (!namaValid);
    return inputNama;
}
function validasiNIM() {
    if (inputNIM.length !== panjangNIM) {
        return false;
    }
    else if (!/^[0-9]+$/.test(inputNIM)) {
        return false;
    }
    else {
        return true;
    }
}
function inputNIMValid() {
    let NIMValid = false;
    do {
        inputNIM = readline.question(`Masukkan NIM (${panjangNIM} digit) : `);
        NIMValid = validasiNIM();
        if (!NIMValid) {
            console.log(`NIM tidak valid! Harus ${panjangNIM} digit angka.`);
        }
    } while (!NIMValid);
    return inputNIM;
}
function pilihRuangan() {
    let diskonJam = 10;
    diskonJam /= 100;
    let ruanganValid = false;
    let pilihanRuangan = 0;
    do {
        inputRuangan = readline.question("Pilih ruangan (1-3) : ");
        pilihanRuangan = Number(inputRuangan);
        if (inputRuangan.length === 0) {
            console.log("Pilihan ruangan tidak boleh kosong!");
        }
        else if (pilihanRuangan < 0) {
            console.log("Pilihan ruangan tidak boleh negatif!");
        }
        else if (pilihanRuangan !== 1 && pilihanRuangan !== 2 && pilihanRuangan !== 3) {
            console.log("Pilihan ruangan harus angka 1, 2, atau 3!");
        }
        else {
            ruanganValid = true;
        }
    } while (!ruanganValid);
    switch (pilihanRuangan) {
        case 1:
            namaRuangan = "Regular";
            hargaAwal = 4000 * jam;
            if (jam > 3) {
                hargaAwal = hargaAwal - (hargaAwal * diskonJam);
            }
            else {
                hargaAwal = hargaAwal;
            }
            break;
        case 2:
            namaRuangan = "Gaming";
            hargaAwal = 7000 * jam;
            if (jam > 3) {
                hargaAwal = hargaAwal - (hargaAwal * diskonJam);
            }
            else {
                hargaAwal = hargaAwal;
            }
            break;
        case 3:
            namaRuangan = "VIP";
            hargaAwal = 10000 * jam;
            if (jam > 3) {
                hargaAwal = hargaAwal - (hargaAwal * diskonJam);
            }
            else {
                hargaAwal = hargaAwal;
            }
            break;
        default:
            console.log("Pilihan ruangan tidak valid!"); // Sebagai syarat saja
            break;
    }
}
function validasiDurasi() {
    if (inputJam.length === 0) {
        return false;
    }
    else if (Number(inputJam) <= 0) {
        return false;
    }
    else if (!/^[0-9]+$/.test(inputJam)) {
        return false;
    }
    else {
        return true;
    }
}
function inputDurasiValid() {
    let DurasiValid = false;
    do {
        inputJam = readline.question(`Masukkan durasi bermain (jam) : `);
        DurasiValid = validasiDurasi();
        if (!DurasiValid) {
            console.log(`Durasi tidak valid! Harus berupa angka positif dan tidak boleh kosong.`);
        }
    } while (!DurasiValid);
    return inputJam;
}
function validasiJumlahMenu() {
    if (inputJumlahMenu.length === 0) {
        return false;
    }
    else if (Number(inputJumlahMenu) <= 0) {
        return false;
    }
    else if (!/^[0-9]+$/.test(inputJumlahMenu)) {
        return false;
    }
    else {
        return true;
    }
}
function inputJumlahMenuValid() {
    let jumlahMenuValid = false;
    do {
        inputJumlahMenu = readline.question("Masukkan Jumlah Menu : ");
        jumlahMenuValid = validasiJumlahMenu();
        if (!jumlahMenuValid) {
            console.log(`Jumlah Menu tidak valid! Tidak boleh kosong/huruf dan harus lebih dari 0.`);
        }
    } while (!jumlahMenuValid);
    return inputJumlahMenu;
}
function pilihMenu() {
    let pilihanMenu = 0;
    let menuValid = false;
    do {
        inputMenu = readline.question("Pilih menu (1-4) : ");
        pilihanMenu = Number(inputMenu);
        if (inputMenu.length === 0) {
            console.log("Pilihan menu tidak boleh kosong!");
        }
        else if (pilihanMenu < 0) {
            console.log("Pilihan menu tidak boleh negatif!");
        }
        else if (pilihanMenu !== 1 && pilihanMenu !== 2 && pilihanMenu !== 3 && pilihanMenu !== 4) {
            console.log("Pilihan menu harus angka 1 sampai 4!");
        }
        else {
            menuValid = true;
        }
    } while (!menuValid);
    switch (pilihanMenu) {
        case 1:
            hargaMenu = 3000 * jumlahMenu;
            if (hargaMenu > 3000)
                hargaMenu = hargaMenu - 1000;
            break;
        case 2:
            hargaMenu = 4000 * jumlahMenu;
            if (hargaMenu > 4000)
                hargaMenu = hargaMenu - 1000;
            break;
        case 3:
            hargaMenu = 7000 * jumlahMenu;
            if (hargaMenu > 7000)
                hargaMenu = hargaMenu - 1000;
            break;
        case 4:
            hargaMenu = 5000 * jumlahMenu;
            if (hargaMenu > 5000)
                hargaMenu = hargaMenu - 1000;
            break;
        default:
            console.log("Pilihan menu tidak valid");
            break;
    }
}
function validasiJamBooking() {
    if (inputJamBooking.length === 0) {
        return false;
    }
    else if (Number(inputJamBooking) <= 0 || Number(inputJamBooking) > 24) {
        return false;
    }
    else if (!/^[0-9]+$/.test(inputJamBooking)) {
        return false;
    }
    else {
        return true;
    }
}
function inputJamBookingValid() {
    let jamBookingValid = false;
    do {
        inputJamBooking = readline.question("Masukkan start jam booking : ");
        jamBookingValid = validasiJamBooking();
        if (!jamBookingValid) {
            console.log(`Jam booking tidak valid! Harus format 24 jam.`);
        }
    } while (!jamBookingValid);
    return inputJamBooking;
}
function validasiStatusMember() {
    if (apakahMember.length === 0) {
        return false; // kosong ditolak
    }
    else if (apakahMember !== "ya" && apakahMember !== "tidak") {
        return false; // selain ya atau tidak ditolak
    }
    else {
        return true;
    }
}
function inputStatusMemberValid() {
    let statusValid = false;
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
function menuUtama() {
    let pilihanMenu = "";
    do {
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
        switch (pilihanMenu) {
            case "1":
                console.log("Menu Tambah Member dipilih.");
                tambahMember();
                break;
            case "2":
                console.log("Menu Lihat Member dipilih.");
                lihatMember();
                break;
            case "3":
                console.log("Menu Ubah Member dipilih.");
                ubahMember();
                break;
            case "4":
                console.log("Menu Hapus Member dipilih.");
                hapusMember();
                break;
            case "5":
                console.log("Menu Cari Member dipilih.");
                cariMember();
                break;
            case "0":
                console.log("Anda keluar dari mode pengaturan member!");
                break;
            default:
                console.log("Pilihan tidak valid! Masukkan angka 0-5.");
        }
    } while (pilihanMenu !== "0");
}
function pilihLevelMember() {
    let inputLevel = "";
    let pilihanLevel = 0;
    let levelValid = false;
    do {
        console.log(`1. Newbie \n2. Pro \n3. Hackertzy`);
        inputLevel = readline.question("Pilih level member : ");
        pilihanLevel = Number(inputLevel);
        if (inputLevel.length === 0) {
            console.log("Pilihan level tidak boleh kosong!");
        }
        else if (pilihanLevel < 0) {
            console.log("Pilihan level tidak boleh negatif!");
        }
        else if (pilihanLevel !== 1 && pilihanLevel !== 2 && pilihanLevel !== 3) {
            console.log("Pilihan level harus angka 1, 2, atau 3!");
        }
        else {
            levelValid = true;
        }
    } while (!levelValid);
    switch (pilihanLevel) {
        case 1:
            levelMember = "Newbie";
            console.log('Pelanggan ditambahkan ke data member dengan level Newbie!');
            break;
        case 2:
            levelMember = "Pro";
            console.log('Pelanggan ditambahkan ke data member dengan level Pro!');
            break;
        case 3:
            levelMember = "Hackertzy";
            console.log('Pelanggan ditambahkan ke data member dengan level Hackertzy!');
            break;
        default:
            console.log("Pilihan level member tidak valid!"); // Sebagai syarat saja
            break;
    }
}
function tambahMember() {
    console.log("===== TAMBAH MEMBER =====");
    if (cariIndexNIM() !== -1) {
        console.log("Member sudah terdaftar! Jika ingin update level member silahkan ke menu 3. ");
        return;
    }
    pilihLevelMember(); //
    member.push({
        inputNIM: inputNIM,
        inputNama: inputNama,
        levelMember: levelMember
    });
    console.log("Member baru berhasil ditambahkan!");
    console.log(`NIM   : ${inputNIM}\nNama  : ${inputNama}\nLevel : ${levelMember}`);
    console.log(`Total member sekarang : ${member.length} orang`);
    isMember = true;
    diskonMember = diskonLevel(levelMember);
}
function ubahMember() {
    console.log("===== UBAH LEVEL MEMBER =====");
    if (member.length === 0) {
        console.log("Data member masih kosong, tidak ada yang bisa diubah.");
        return;
    }
    // Simpan NIM pelanggan agar tidak tertimpa saat input
    const nimPelanggan = inputNIM;
    console.log("Masukkan NIM member yang ingin diubah levelnya.");
    inputNIMValid();
    const indexMember = cariIndexNIM();
    const dataMember = member[indexMember]; // bisa undefined, jadi dicek dulu
    if (indexMember === -1 || dataMember === undefined) {
        console.log(`NIM ${inputNIM} tidak ditemukan.`);
        inputNIM = nimPelanggan;
        return;
    }
    console.log(`Data saat ini :\nNIM   : ${dataMember.inputNIM}\nNama  : ${dataMember.inputNama}\nLevel : ${dataMember.levelMember}`);
    pilihLevelMember();
    dataMember.levelMember = levelMember;
    console.log("Level member berhasil diubah!");
    console.log(`NIM   : ${dataMember.inputNIM}\nNama  : ${dataMember.inputNama}\nLevel : ${dataMember.levelMember}`);
    // Kembalikan NIM pelanggan
    inputNIM = nimPelanggan;
}
function lihatMember() {
    console.log("===== DAFTAR MEMBER =====");
    if (member.length === 0) {
        console.log("Data member masih kosong.");
        return;
    }
    console.log(`Total member : ${member.length} orang`);
    console.log("No. NIM (ID Unik) | Nama | Level");
    let nomor = 1;
    for (const m of member) {
        console.log(`${nomor}. ${m.inputNIM} | ${m.inputNama} | ${m.levelMember}`);
        nomor += 1;
    }
}
function cariIndexNIM() {
    for (let i = 0; i < member.length; i++) {
        if (member[i]?.inputNIM === inputNIM) {
            return i;
        }
    }
    return -1;
}
function diskonLevel(level) {
    switch (level) {
        case "Newbie":
            return 5 / 100;
        case "Pro":
            return 0.07;
        case "Hackertzy":
            return 0.1;
        default:
            return 0;
    }
}
function validasiHapus() {
    if (inputHapus.length === 0) {
        return false; // kosong ditolak
    }
    else if (inputHapus !== "y" && inputHapus !== "n") {
        return false; // selain y atau n ditolak
    }
    else {
        return true;
    }
}
function inputHapusValid() {
    let HapusValid = false; // penanda jawaban sudah benar atau belum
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
function hapusMember() {
    console.log("===== HAPUS MEMBER =====");
    if (member.length === 0) {
        console.log("Data member masih kosong, tidak ada yang bisa dihapus.");
        return;
    }
    const nimPelanggan = inputNIM;
    console.log("Masukkan data member yang ingin dihapus.");
    inputNIMValid();
    const indexMember = cariIndexNIM();
    if (indexMember === -1) {
        console.log(`NIM ${inputNIM} tidak ditemukan.`);
        inputNIM = nimPelanggan;
        return;
    }
    else {
        console.log(`Data yang akan dihapus :\nNIM   : ${member[indexMember].inputNIM}\nNama  : ${member[indexMember].inputNama}\nLevel : ${member[indexMember].levelMember}`);
    }
    inputHapusValid();
    if (inputHapus === "y") {
        member.splice(indexMember, 1);
        console.log("Member berhasil dihapus!");
        console.log(`Total member sekarang : ${member.length} orang`);
        // Kasus tepi: data terakhir ikut terhapus
    }
    else if (member.length === 0) {
        console.log("Data member sekarang kosong.");
    }
    else {
        console.log("Penghapusan dibatalkan, data tidak berubah.");
    }
    inputNIM = nimPelanggan;
}
function validasiKataKunci() {
    if (inputKataKunci.length === 0) {
        return false;
    }
    else if (inputKataKunci.length < 3) {
        return false;
    }
    else if (!/^[a-zA-Z\s]+$/.test(inputKataKunci)) {
        return false;
    }
    else {
        return true;
    }
}
function inputKataKunciValid() {
    let kataKunciValid = false;
    do {
        inputKataKunci = readline.question("Masukkan nama yang dicari : ");
        kataKunciValid = validasiKataKunci();
        if (!kataKunciValid) {
            console.log(`Nama tidak valid! Tidak boleh kosong/angka dan harus lebih dari 3 huruf.`);
        }
    } while (!kataKunciValid);
    return inputKataKunci;
}
function pilihFilterLevel() {
    let inputFilter = "";
    let pilihanFilter = 0;
    let filterValid = false;
    do {
        console.log(`Filter level :\n1. Semua level\n2. Newbie\n3. Pro\n4. Hackertzy`);
        inputFilter = readline.question("Pilih filter level (1-4) : ");
        pilihanFilter = Number(inputFilter);
        if (inputFilter.length === 0) {
            console.log("Pilihan filter tidak boleh kosong!");
        }
        else if (pilihanFilter < 0) {
            console.log("Pilihan filter tidak boleh negatif!");
        }
        else if (pilihanFilter !== 1 && pilihanFilter !== 2 && pilihanFilter !== 3 && pilihanFilter !== 4) {
            console.log("Pilihan filter harus angka 1 sampai 4!");
        }
        else {
            filterValid = true;
        }
    } while (!filterValid);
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
function cariMember() {
    console.log("===== CARI MEMBER =====");
    if (member.length === 0) {
        console.log(`Data member masih kosong, belum ada yang bisa dicari.`);
        return;
    }
    inputKataKunciValid();
    pilihFilterLevel();
    const kata = inputKataKunci.toLowerCase();
    const hasil = member.filter(m => m.inputNama.toLowerCase().includes(kata)
        && (filterLevel === "Semua Member" || m.levelMember === filterLevel));
    jumlahHasil = hasil.length;
    console.log(`\n===== HASIL PENCARIAN =====`);
    console.log(`Kata kunci   : "${inputKataKunci}"\nFilter level : ${filterLevel}`);
    if (jumlahHasil === 0) {
        console.log("Tidak ada member yang cocok dengan pencarian tersebut.");
    }
    else {
        console.log(`Ditemukan ${jumlahHasil} dari ${member.length} member:`);
        let nomor = 1;
        for (const m of hasil) {
            console.log(`${nomor}. ${m.inputNIM} | ${m.inputNama} | ${m.levelMember}`);
            nomor += 1;
        }
    }
    // Cek apakah pelanggan yang sedang dilayani ada di hasil pencarian
    const dataPelanggan = hasil.find(m => m.inputNIM === inputNIM);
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
console.log(`================================\nSelamat Datang di Warnet TI\n================================`);
inputNamaValid();
inputNIMValid();
console.log(`Halo ${inputNama}! Berikut daftar ruangan beserta harganya :\n1. Regular (4000/jam)\n2. Gaming (7000/jam)\n3. VIP (10000/jam)\n(Diskon 10% jika durasi sewa > 3 jam)`);
inputDurasiValid();
let jam = Number(inputJam);
pilihRuangan();
console.log(`================================\nJam Booking, Masukkan dalam bentuk angka\n================================\n1-12 = Jam 1 Pagi-12 Siang\n13-24 = Jam 1 Siang-12 Malam\nContoh : 1 = Jam 1 Pagi, 13 = Jam 1 Siang`);
inputJamBookingValid();
let jamBooking = Number(inputJamBooking);
let bonusR = false;
let bonusMenu = "";
if (namaRuangan === "VIP" || namaRuangan === "Gaming") { // level 1: ruangan berhak bonus
    bonusR = true;
    if (jamBooking >= 13) { // level 2: booking di atas jam 12
        if (namaRuangan === "VIP") { // level 3: jenis bonus menu
            bonusMenu = "Kopi";
        }
        else {
            bonusMenu = "Susu";
        }
        console.log(`Pelanggan mendapat bonus anniversary diatas jam 12 yaitu ${bonusMenu}! Akan diantarkan ke meja.`);
    }
}
else {
    bonusR = false;
}
console.log(`================================\nPemesanan Menu WAJIB Minimal 1\n1. Susu (3000)\n2. Kopi (4000)\n3. Kentang Goreng (7000)\n4. Pisang Coklat (5000)`);
inputJumlahMenuValid();
jumlahMenu = Number(inputJumlahMenu);
pilihMenu();
inputStatusMemberValid();
let statusMember = apakahMember;
if (statusMember === "ya") {
    isMember = true;
    console.log(`Silahkan cek pelanggan tersebut pada data. Jika terdaftar, tawarkan upgrade level member.`);
}
else {
    isMember = false;
    console.log(`Tawarkan pelanggan untuk mendaftar member.`);
}
menuUtama();
hargaAkhir = hargaAwal + hargaMenu;
if (isMember === true && diskonMember > 0) {
    hargaAkhir -= hargaAkhir * diskonMember;
}
if (isMember === true && jamBooking >= 13) {
    console.log("Pelanggan mendapat voucher gratis 1 jam untuk booking selanjutnya spesial anniversary!");
}
let jamSelesai = (jamBooking + jam) % 24;
if (jamSelesai === 0) {
    jamSelesai = 24;
}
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
//hehe
//# sourceMappingURL=index.js.map