import { Aspect } from "./types";

export const ASPECTS_DATA: Aspect[] = [
  {
    id: "aspek-1",
    name: "ASPEK 1 (Kesiapan Perencanaan)",
    indicators: [
      {
        id: "ind-1",
        name: "Penyusunan SK Kepanitiaan",
        description: "Kelengkapan, legalitas, dan kejelasan pembagian tugas serta tanggung jawab dalam SK Kepanitiaan Pelaksanaan TKA.",
        aspectId: "aspek-1",
        suggestions: [
          "SK Kepanitiaan Nomor: 800/124/2026 telah ditandatangani Kepala Sekolah dan didistribusikan ke seluruh bagian panitia.",
          "SK Kepanitiaan sudah lengkap beserta lampiran pembagian tugas (job description) masing-masing seksi panitia secara detail.",
          "SK Kepanitiaan telah terbit dan disosialisasikan, koordinasi antar divisi berjalan dengan sangat tertata.",
          "Penerbitan SK Kepanitiaan tepat waktu, dan seluruh uraian tugas dipahami dengan baik oleh anggota panitia."
        ]
      },
      {
        id: "ind-2",
        name: "Verifikasi & Sinkronisasi Data Peserta",
        description: "Akurasi data siswa, pengisian nomor ujian, denah duduk, pencetakan serta pendistribusian kartu peserta ujian.",
        aspectId: "aspek-1",
        suggestions: [
          "Data peserta sejumlah siswa kelas XII telah disinkronisasikan ke sistem pusat dengan status 100% valid.",
          "Verifikasi data peserta rampung sepenuhnya, kartu ujian dicetak dan didistribusikan tanpa kesalahan data.",
          "Daftar hadir peserta dan denah duduk siswa telah terpasang dengan rapi di depan pintu setiap ruang ujian.",
          "Tingkat akurasi data peserta sangat baik, tidak ditemukan adanya data ganda maupun kartu peserta yang tertukar."
        ]
      },
      {
        id: "ind-3",
        name: "Sosialisasi & Simulasi",
        description: "Sosialisasi petunjuk teknis ujian kepada tenaga pendidik, peserta didik, orang tua, serta kelancaran gladi/simulasi.",
        aspectId: "aspek-1",
        suggestions: [
          "Sosialisasi berjalan sukses melalui rapat koordinasi guru serta penyebaran brosur panduan sistem ujian secara digital.",
          "Simulasi TKA telah dilaksanakan secara komprehensif demi membiasakan siswa dengan interface komputer dan tata tertib.",
          "Sosialisasi tata tertib ujian telah dilaksanakan dengan baik, tingkat pemahaman siswa dinilai sangat tinggi.",
          "Gladi bersih sistem CBT berhasil dilaksanakan dengan partisipasi aktif seluruh siswa tanpa kendala teknis berarti."
        ]
      }
    ]
  },
  {
    id: "aspek-2",
    name: "ASPEK 2 (Kesiapan Sarana dan Prasarana)",
    indicators: [
      {
        id: "ind-4",
        name: "Infrastruktur CBT & Komputer Client",
        description: "Kondisi fisik perangkat client (PC/Chromebook/Laptop), server lokal (bila ada), serta instalasi Exambrowser.",
        aspectId: "aspek-2",
        suggestions: [
          "Aplikasi CBT berjalan lancar, seluruh client (Chromebook) dikonfigurasi aman dengan Exambrowser versi terbaru.",
          "Semua unit perangkat client menyala normal dan lolos uji beban kerja simulasi tanpa lag.",
          "Perangkat keras komputer client dipastikan bersih, terawat, dan siap digunakan dengan baterai cadangan terisi penuh.",
          "Infrastruktur CBT memadai, jumlah client melebihi kuota minimal sehingga tersedia cadangan di setiap ruangan."
        ]
      },
      {
        id: "ind-5",
        name: "Konektivitas Jaringan & Pasokan Daya Listrik",
        description: "Stabilitas bandwidth internet, kelayakan jalur LAN/Wifi, kelistrikan PLN, serta ketersediaan cadangan listrik (Genset).",
        aspectId: "aspek-2",
        suggestions: [
          "Koneksi internet utama stabil dengan bandwidth 100 Mbps, ditunjang backup hotspot seluler khusus proktor.",
          "Genset berkapasitas memadai disiapkan bekerja sama dengan teknisi untuk mengantisipasi potensi pemadaman listrik PLN.",
          "Instalasi kabel LAN dan access point Wifi diuji stabil, tingkat latency berada di bawah batas kritis di setiap titik ruang.",
          "Pasokan daya listrik dari PLN terpantau aman dan stabil selama gladi bersih hingga pelaksanaan ujian utama berlangsung."
        ]
      },
      {
        id: "ind-6",
        name: "Kondisi Lingkungan & Kebersihan Ruang Ujian",
        description: "Pencahayaan, kelayakan sirkulasi udara, pengaturan jarak antarmeja siswa, sterilisasi ruang, dan kenyamanan umum.",
        aspectId: "aspek-2",
        suggestions: [
          "Tata ruang ujian bersih, jarak antar komputer diatur minimal 1 meter dan telah dilengkapi dengan sekat pembatas.",
          "Suhu udara dan ventilasi ruangan sangat nyaman, pencahayaan dalam ruang mendukung fokus konsentrasi tinggi siswa.",
          "Ruang ujian steril dari kebisingan luar, tata tertib dipasang terlihat jelas di depan pintu masuk ruangan.",
          "Kondisi higienis ruang ujian terpelihara prima, tempat sampah disediakan di tempat strategis luar kelas."
        ]
      }
    ]
  },
  {
    id: "aspek-3",
    name: "ASPEK 3 (Ketepatan Pelaksanaan & Administrasi)",
    indicators: [
      {
        id: "ind-7",
        name: "Ketepatan Jadwal & Manajemen Token",
        description: "Kepatuhan terhadap jadwal sesi ujian, ketepatan rilis serta distribusi token, dan minimalisasi penundaan login.",
        aspectId: "aspek-3",
        suggestions: [
          "Token ujian dirilis tepat waktu dari pusat, semua sesi dimulai dan diakhiri presisi sesuai dengan jadwal resmi.",
          "Siswa telah hadir dan berbaris 15 menit sebelum masuk ruang tanpa adanya hambatan keterlambatan sistemik.",
          "Sesi pengulangan tidak diperlukan berkat manajemen token dan login mandiri siswa yang lancar di bawah 3 menit.",
          "Proses pembagian kartu ujian, penayangan token di papan tulis, dan pengisian absensi berjalan tertata rapi."
        ]
      },
      {
        id: "ind-8",
        name: "Penegakan Kepatuhan Tata Tertib",
        description: "Pemeriksaan barang bawaan, penggunaan seragam resmi, larangan membawa ponsel/catatan, serta ketertiban umum.",
        aspectId: "aspek-3",
        suggestions: [
          "Pemeriksaan tubuh (body checking) tertib mencegah siswa membawa gawai, buku, atau kertas coretan ke dalam kelas.",
          "Seluruh siswa mengenakan seragam resmi SMA Negeri 03 Bombana dengan atribut serta kelengkapan kartu ID card tersemat.",
          "Tingkat kedisiplinan siswa luar biasa, nihil upaya pelanggaran tata tertib, menyontek, atau bekerja sama.",
          "Peserta mematuhi instruksi pengawas dengan responsif, suasana hening dan tenang terjaga dari awal hingga akhir."
        ]
      },
      {
        id: "ind-9",
        name: "Kelengkapan Dokumen Berita Acara & Absensi",
        description: "Pengisian berita acara secara objektif berita acara pelaksanaan di setiap sesi, absensi kehadiran siswa dan pengawas.",
        aspectId: "aspek-3",
        suggestions: [
          "Berita acara dan daftar hadir ditandatangani proktor serta pengawas secara lengkap segera setelah tiap sesi berakhir.",
          "Dokumen administrasi tercetak diarsipkan dengan sangat rapi ke dalam map portofolio dan diunggah salinannya ke Google Drive sekolah.",
          "Semua berita acara terekam jelas, lengkap dengan tanda tangan basah dan cap stempel resmi sekolah tanpa coretan.",
          "Catatan kejadian khusus pada lembar berita acara terisi 'Nihil', menegaskan kelancaran administratif di lapangan."
        ]
      }
    ]
  },
  {
    id: "aspek-4",
    name: "ASPEK 4 (Pengawasan dan Pengendalian Mutu)",
    indicators: [
      {
        id: "ind-10",
        name: "Kinerja & Komitmen Pengawas",
        description: "Kehadiran pengawas tepat waktu, pengawasan silang sesuai komitmen, penandatanganan pakta integritas, keaktifan memantau.",
        aspectId: "aspek-4",
        suggestions: [
          "Pengawas silang dari sekolah mitra hadir tepat waktu, aktif memantau pergerakan siswa dengan cermat tanpa teralihkan.",
          "Pakta integritas pengawas dipahami, ditandatangani, dan dijalankan dengan dedikasi serta tanggung jawab tinggi.",
          "Pengawas menunjukkan integritas penuh dengan tidak menggunakan gawai pribadi untuk keperluan non-tugas saat mengawas.",
          "Laporan pengawasan harian terisi lengkap dan objektif, mencantumkan kondisi riil stabilitas jalannya ujian."
        ]
      },
      {
        id: "ind-11",
        name: "Kesiapsiagaan Protokol Kebijakan Kendala Teknis",
        description: "Kecepatan penanganan gangguan aplikasi, listrik padam, atau internet putus oleh Tim Proktor & Teknisi khusus.",
        aspectId: "aspek-4",
        suggestions: [
          "Proktor sigap mengatasi kendala login peserta dengan mereset sesi dalam kurun waktu kurang dari 1 menit.",
          "Protokol penanganan jika listrik padam berjalan cepat; genset dinyalakan segera dan UPS menjaga server tetap aman.",
          "Tim teknis siaga penuh di posko utama, siap melayani permintaan pergantian unit client cadangan jika terjadi malfungsi.",
          "Panduan mitigasi krisis terbaca jelas oleh panitia dan tertib diterapkan ketika jaringan internet sempat melambat."
        ]
      }
    ]
  },
  {
    id: "aspek-5",
    name: "ASPEK 5 (Pelaporan dan Tindak Lanjut)",
    indicators: [
      {
        id: "ind-12",
        name: "Pelaporan & Pengiriman Data Hasil Ujian",
        description: "Sinkronisasi data jawaban CBT ke server pusat, kecepatan dan keutuhan unggahan berkas ke instansi pembina.",
        aspectId: "aspek-5",
        suggestions: [
          "Hasil ujian disinkronisasikan ke server pusat tepat setelah tombol selesai ditekan oleh peserta di sesi terakhir.",
          "Proses upload laporan akumulatif harian ke portal Dinas Provinsi berhasil 100% tanpa adanya data korup.",
          "Laporan kemajuan pelaksanaan diunggah berkala, didukung oleh salinan cadangan (backup) lokal di media penyimpanan eksternal Kepala Sekolah.",
          "Sinkronisasi data jawaban siswa dikontrol ketat oleh proktor dan terverifikasi sukses dalam log pelaporan sistem."
        ]
      },
      {
        id: "ind-13",
        name: "Refleksi & Rencana Evaluasi Internal",
        description: "Penyelenggaraan rapat peninjauan berkala, penyusunan daftar tindak lanjut peningkatan kualitas sarpras ujian mendatang.",
        aspectId: "aspek-5",
        suggestions: [
          "Rapat penetapan hasil monev menyimpulkan bahwa performa ujian sangat sukses dengan beberapa poin peningkatan sarpras.",
          "Evaluasi internal mencatat rekomendasi penambahan kapasitas bandwidth internet untuk mengakomodasi penambahan jumlah client.",
          "Kepala Sekolah memberikan apresiasi formal tertulis atas sinergi kerja keras seluruh panitia, guru proktor, dan teknisi.",
          "Catatan tindak lanjut disusun matang sebagai landasan penyusunan Rencana Kegiatan & Anggaran Sekolah (RKAS) semester depan."
        ]
      }
    ]
  }
];

export const GENERAL_RECOMMENDATIONS_MAP: Record<string, { problem: string; recommendation: string }> = {
  "ind-1": {
    problem: "Distribusi uraian tugas panitia terkadang kurang detail sehingga terjadi tumpang tindih pendelegasian tugas.",
    recommendation: "Melakukan lokakarya kecil pra-pelaksanaan dan melampirkan matriks koordinasi teknis yang lebih ketat dalam SK."
  },
  "ind-2": {
    problem: "Adanya jeda waktu sinkronisasi data dapo/peserta akibat keterlambatan validasi mandiri oleh siswa.",
    recommendation: "Memajukan garis batas (deadline) verifikasi biodata peserta didik H-14 ujian didampingi wali kelas."
  },
  "ind-3": {
    problem: "Gladi bersih belum diikuti oleh seluruh siswa secara serentak karena absensi kesibukan pribadi.",
    recommendation: "Menetapkan gladi bersih bersifat wajib formal sebagai syarat penyerahan kartu ujian."
  },
  "ind-4": {
    problem: "Beberapa komputer client mengalami update sistem operasi dinamis saat akan dimulai tes.",
    recommendation: "Mematikan fungsi auto-update OS dan menjadwalkan pemeriksaan fisik client H-3 sebelum ujian utama."
  },
  "ind-5": {
    problem: "Fluktuasi bandwidth internet pada jam-jam padat (sesi siang) akibat gangguan ISP reguler.",
    recommendation: "Memasang sistem pembagi bandwidth (bandwidth limiter) khusus di router ruang ujian serta menyewa bandwidth tambahan (on-demand)."
  },
  "ind-6": {
    problem: "Sirkulasi udara di ruang kelas mengandalkan kipas angin standar sehingga suhu agak meningkat saat siang.",
    recommendation: "Mengupayakan pengadaan Air Conditioner (AC) portabel atau menambah unit kipas blower menjelang sesi siang."
  },
  "ind-7": {
    problem: "Beberapa siswa mengalami kelambatan mendapatkan token rilis akibat antrean loading server pusat.",
    recommendation: "Proktor menjaga komunikasi intensif dengan helpdesk pusat, mengimbau siswa tenang dan bersabar."
  },
  "ind-8": {
    problem: "Ada siswa yang terbiasa menyelipkan gawai di saku celana meskipun sudah dilarang keras.",
    recommendation: "Meningkatkan intensitas pemeriksaan (metal detector / body check) di pintu gerbang luar ruang ujian."
  },
  "ind-9": {
    problem: "Penulisan daftar hadir terkadang melewatkan pengisian kolom tanda tangan proktor saksi.",
    recommendation: "Membuat daftar periksa (checklist) lembar dokumen yang wajib ditandatangani sebelum ruang ujian dikunci."
  },
  "ind-10": {
    problem: "Pengawas luar kurang familiar dengan arsitektur penempatan tombol navigasi aplikasi CBT.",
    recommendation: "Menyediakan lembar panduan singkat (quick guide) 1 halaman diletakkan di meja pengawas."
  },
  "ind-11": {
    problem: "Waktu respons pergantian unit Chromebook bermasalah membutuhkan waktu lebih dari 5 menit.",
    recommendation: "Meletakkan minimal 2 Chromebook cadangan yang sudah stand-by menyala di bagian pojok tiap ruangan ujian."
  },
  "ind-12": {
    problem: "Trafik padat pada jalur upload draf laporan akhir hari pertama di server dinas provinsi.",
    recommendation: "Mengirimkan data harian pada jam-jam sepi (di luar jam kantor, misalnya pukul 17.00 - 19.00 WITA)."
  },
  "ind-13": {
    problem: "Rekomendasi perbaikan sarana dari evaluasi tahun lalu belum terealisasi karena keterbatasan anggaran.",
    recommendation: "Memprioritaskan peningkatan fasilitas internet dan kelisitrikan dalam RKAS Perubahan Sekolah."
  }
};

export const DEFAULT_PROBLEM = "Secara umum koordinasi berjalan baik, namun koordinasi lintas divisi perlu dipelihara kontinuitasnya.";
export const DEFAULT_RECOMMENDATION = "Memantau secara berkala kesiapan administrasi dan sarana pendukung tes di tahun ajaran berikutnya.";

export function calculateCategory(avg: number): { text: string; color: string; bg: string } {
  if (avg >= 3.51) return { text: "Amat Baik (A)", color: "text-emerald-700 dark:text-emerald-400", bg: "bg-emerald-50 dark:bg-emerald-950/40" };
  if (avg >= 3.0) return { text: "Baik (B)", color: "text-teal-700 dark:text-teal-400", bg: "bg-teal-50 dark:bg-teal-950/40" };
  if (avg >= 2.0) return { text: "Cukup (C)", color: "text-amber-700 dark:text-amber-400", bg: "bg-amber-50 dark:bg-amber-100/10" };
  return { text: "Kurang (D)", color: "text-rose-700 dark:text-rose-400", bg: "bg-rose-50 dark:bg-rose-950/40" };
}
