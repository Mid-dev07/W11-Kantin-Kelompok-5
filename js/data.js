// =====================================================================
// FILE DATA CANTEENQ (Database Statis Website Kantin Polije)
// =====================================================================
// File ini menyimpan 2 data utama yang dibaca oleh js/main.js:
//   1. VIDEO_CONFIG -> sumber video untuk Home & halaman Panduan.
//      Isi "src" dengan file lokal (.webm/.mp4) atau link YouTube.
//      Atur "autoplay: true" jika video ingin langsung berputar otomatis.
//   2. STALLS -> daftar 12 stan kantin beserta foto, jam buka,
//      daftar "makanan", dan daftar "minuman".
//      Untuk mengubah harga atau menambah menu baru, cukup edit di sini.
// =====================================================================

// Konfigurasi Video CanteenQ
const VIDEO_CONFIG = {
  suasana: {
    src: "assets/videos/suasana-kantin.webm",
    poster: "assets/hero-kantin.webp",
    title: "Video Suasana Kantin Politeknik Negeri Jember",
    autoplay: true
  },
  transaksi: {
    src: "",
    poster: "",
    title: "Video Panduan Transaksi CanteenQ"
  },
  ulasan: {
    src: "",
    poster: "",
    title: "Video Panduan Ulasan CanteenQ"
  }
};

// Data 12 Stan & Menu CanteenQ (Kantin Politeknik Negeri Jember)

const STALLS = [
  {
    slug: "k1",
    name: "Kantin 1",
    photo: "assets/stan-k1-home.webp",
    photoPosition: "50% 20%",
    subtitle: "Nasi lalapan, nasi rames, nasi uduk, dan soto babat",
    description: "Menyediakan nasi lalapan wader, lele krispi, dan ayam betutu goreng, nasi rames telur/ayam bali, nasi uduk ayam suwir, nasi soto babat, nasi kotak & sterofoam, serta mie instan. Tersedia juga aneka minuman hangat dan dingin.",
    hours: [
      { day: "Senin–Jumat", time: "08.00-16.30" },
      { day: "Sabtu–Minggu", time: "Tutup" }
    ],
    note: "Pilihan makanan dan minuman Kantin 1 beserta harganya.",
    makanan: [
      { name: "Nasi Lalapan Ayam Betutu Goreng Tempe Tahu", price: "Rp11.000", img: "assets/menu-kantin/Kantin 1/Makanan/nasi_lalapan_ayam_betutu.webp" },
      { name: "Nasi Lalapan Ikan Wader Tempe Tahu", price: "Rp11.000", img: "assets/menu-kantin/Kantin 1/Makanan/lalapan_wader.webp" },
      { name: "Nasi Lalapan Lele Krispi Tanpa Tulang Tempe Geprek", price: "Rp11.000", img: "assets/menu-kantin/Kantin 1/Makanan/lele_krispi.webp" },
      { name: "Nasi Rames / Campur Ayam & Telur Bali", price: "Rp11.000", img: "assets/menu-kantin/Kantin 1/Makanan/nasi_rames_ayam_telur_bali.webp" },
      { name: "Nasi Rames / Campur Telur Bali", price: "Rp8.000", img: "assets/menu-kantin/Kantin 1/Makanan/nasi_rames_telur_bali.webp" },
      { name: "Nasi Soto Babat", price: "Rp8.000", img: "assets/menu-kantin/Kantin 1/Makanan/soto_babat.webp" },
      { name: "Nasi Uduk Ayam Suwir Kering Tempe", price: "Rp11.000", img: "assets/menu-kantin/Kantin 1/Makanan/nasi_uduk_ayam_suwir.webp" },
      { name: "Mie Instan Goreng", price: "Rp5.500", img: "assets/menu-kantin/Kantin 1/Makanan/mie_instan_goreng.webp" },
      { name: "Mie Instan Kuah", price: "Rp5.500", img: "assets/menu-kantin/Kantin 1/Makanan/mie_instan_kuah.webp" },
      { name: "Nasi Kotak Ayam Bakar", price: "Rp16.000", img: "assets/menu-kantin/Kantin 1/Makanan/nasi_kotak_ayam.webp" },
      { name: "Nasi Sterofoam (Ayam Goreng)", price: "Rp14.000", img: "assets/menu-kantin/Kantin 1/Makanan/nasi_sterofoam_ayam_goreng.webp" },
      { name: "Ikan Wader", price: "Rp5.500", img: "assets/menu-kantin/Kantin 1/Makanan/ikan_wader.webp" },
      { name: "Nasi", price: "Rp3.500", img: "assets/menu-kantin/Kantin 1/Makanan/nasi.webp" },
      { name: "Telur Dadar / Rebus", price: "Rp3.500", img: "assets/menu-kantin/Kantin 1/Makanan/telur_dadar_rebus.webp" }
    ],
    minuman: [
      { name: "Es Teh", price: "Rp3.500", img: "assets/menu-kantin/Kantin 1/Minuman/esteh.webp" },
      { name: "Teh Hangat", price: "Rp3.500", img: "assets/menu-kantin/Kantin 1/Minuman/tehhangat.webp" },
      { name: "Es Jeruk", price: "Rp3.500", img: "assets/menu-kantin/Kantin 1/Minuman/esjeruk.webp" },
      { name: "Jeruk Hangat", price: "Rp3.500", img: "assets/menu-kantin/Kantin 1/Minuman/jerukhangat.webp" },
      { name: "Kopi Hitam", price: "Rp3.500", img: "assets/menu-kantin/Kantin 1/Minuman/kopihitam.webp" },
      { name: "Good Day", price: "Rp4.500", img: "assets/menu-kantin/Kantin 1/Minuman/goodday.webp" },
      { name: "Wedang Jahe", price: "Rp3.500", img: "assets/menu-kantin/Kantin 1/Minuman/wedangjahe.webp" }
    ]
  },
  {
    slug: "k2",
    name: "Kantin 2",
    photo: "assets/stan-k2.webp",
    photoPosition: "50% 11%",
    subtitle: "Nasi rawon, nasi kuning, nasi daun jeruk, dan mie ayam",
    description: "Menjual nasi rawon sedang dan jumbo, nasi kuning ayam atau telur bali, nasi daun jeruk ayam krispi, mie ayam solo, mie instan, serta nasi kotak dan sterofoam. Pilihan minuman tersedia dingin maupun hangat.",
    hours: [
      { day: "Senin–Jumat", time: "08.00-16.30" },
      { day: "Sabtu–Minggu", time: "Tutup" }
    ],
    note: "Pilihan makanan dan minuman Kantin 2 beserta harganya.",
    makanan: [
      { name: "Nasi Daun Jeruk Ayam Krispi", price: "Rp11.000", img: "assets/menu-kantin/Kantin 2/Makanan/nasi_jeruk_ayam_krispi.webp" },
      { name: "Nasi Kuning Ayam Bali", price: "Rp11.000", img: "assets/menu-kantin/Kantin 2/Makanan/nasi_kuning_ayam_krispi.webp" },
      { name: "Nasi Kuning Telur Bali", price: "Rp9.000", img: "assets/menu-kantin/Kantin 2/Makanan/nasi_kuning_telur_bali.webp" },
      { name: "Nasi Rawon Sedang", price: "Rp9.000", img: "assets/menu-kantin/Kantin 2/Makanan/rawon.webp" },
      { name: "Nasi Rawon Jumbo", price: "Rp11.000", img: "assets/menu-kantin/Kantin 2/Makanan/nasi_rawon_jumbo.webp" },
      { name: "Mie Ayam Solo", price: "Rp8.500", img: "assets/menu-kantin/Kantin 2/Makanan/mie_ayam_solo.webp" },
      { name: "Mie Instan Goreng", price: "Rp5.500", img: "assets/menu-kantin/Kantin 2/Makanan/mie_instan_goreng.webp" },
      { name: "Mie Instan Kuah", price: "Rp5.500", img: "assets/menu-kantin/Kantin 2/Makanan/mie_instan_kuah.webp" },
      { name: "Nasi Kotak Nasi Kuning", price: "Rp16.000", img: "assets/menu-kantin/Kantin 2/Makanan/nasi_kotak_kuning.webp" },
      { name: "Nasi Sterofoam", price: "Rp13.000", img: "assets/menu-kantin/Kantin 2/Makanan/nasi_sterofoam.webp" },
      { name: "Nasi", price: "Rp3.500", img: "assets/menu-kantin/Kantin 2/Makanan/nasi.webp" },
      { name: "Telur Dadar / Rebus", price: "Rp3.500", img: "assets/menu-kantin/Kantin 2/Makanan/telur_dadar_rebus.webp" }
    ],
    minuman: [
      { name: "Es Teh", price: "Rp3.500", img: "assets/menu-kantin/Kantin 2/Minuman/esteh.webp" },
      { name: "Teh Hangat", price: "Rp3.500", img: "assets/menu-kantin/Kantin 2/Minuman/tehhangat.webp" },
      { name: "Es Jeruk", price: "Rp3.500", img: "assets/menu-kantin/Kantin 2/Minuman/esjeruk.webp" },
      { name: "Jeruk Hangat", price: "Rp3.500", img: "assets/menu-kantin/Kantin 2/Minuman/jerukhangat.webp" },
      { name: "Kopi Hitam", price: "Rp3.500", img: "assets/menu-kantin/Kantin 2/Minuman/kopihitam.webp" },
      { name: "Good Day", price: "Rp4.500", img: "assets/menu-kantin/Kantin 2/Minuman/goodday.webp" },
      { name: "Wedang Jahe", price: "Rp3.500", img: "assets/menu-kantin/Kantin 2/Minuman/wedangjahe.webp" }
    ]
  },
  {
    slug: "k3",
    name: "Kantin 3",
    photo: "assets/stan-k3.webp",
    photoPosition: "50% 33%",
    subtitle: "Nasi sayur rumahan, pecel, sayur bening, dan soto",
    description: "Pilihan masakan rumahan seperti nasi sayur tumis, nasi sayur lodeh, sayur bening, dan nasi pecel dengan lauk telur atau tongkol, ditambah soto ayam, mie instan, serta aneka minuman hangat dan dingin.",
    hours: [
      { day: "Senin–Jumat", time: "08.00-16.30" },
      { day: "Sabtu–Minggu", time: "Tutup" }
    ],
    note: "Pilihan makanan dan minuman Kantin 3 beserta harganya.",
    makanan: [
      { name: "Nasi Pecel Telur", price: "Rp9.000", img: "assets/menu-kantin/Kantin 3/Makanan/nasi_pecel_telur.webp" },
      { name: "Nasi Pecel Tongkol", price: "Rp9.000", img: "assets/menu-kantin/Kantin 3/Makanan/pecel_tongkol.webp" },
      { name: "Nasi Sayur Lodeh Telur", price: "Rp9.000", img: "assets/menu-kantin/Kantin 3/Makanan/lodeh_telur.webp" },
      { name: "Nasi Sayur Lodeh Tongkol Merah", price: "Rp9.000", img: "assets/menu-kantin/Kantin 3/Makanan/nasi_lodeh_tongkol.webp" },
      { name: "Nasi Sayur Tumis Telur", price: "Rp9.000", img: "assets/menu-kantin/Kantin 3/Makanan/nasi_tumis_telur.webp" },
      { name: "Nasi Sayur Tumis Tongkol", price: "Rp9.000", img: "assets/menu-kantin/Kantin 3/Makanan/nasi_tumis_tongkol.webp" },
      { name: "Sayur Bening Telur", price: "Rp9.000", img: "assets/menu-kantin/Kantin 3/Makanan/sayur_bening_telur.webp" },
      { name: "Sayur Bening Tongkol", price: "Rp9.000", img: "assets/menu-kantin/Kantin 3/Makanan/sayur_bening_tongkol.webp" },
      { name: "Soto Ayam", price: "Rp8.000", img: "assets/menu-kantin/Kantin 3/Makanan/soto ayam.webp" },
      { name: "Mie Instan Goreng", price: "Rp5.500", img: "assets/menu-kantin/Kantin 3/Makanan/mie_instan_goreng.webp" },
      { name: "Mie Instan Kuah", price: "Rp5.500", img: "assets/menu-kantin/Kantin 3/Makanan/mie_instan_kuah.webp" },
      { name: "Nasi Kotak", price: "Rp14.000", img: "assets/menu-kantin/Kantin 3/Makanan/nasi_kotak.webp" },
      { name: "Nasi Sterofoam", price: "Rp11.000", img: "assets/menu-kantin/Kantin 3/Makanan/nasi_sterofoam.webp" },
      { name: "Nasi", price: "Rp3.500", img: "assets/menu-kantin/Kantin 3/Makanan/nasi.webp" },
      { name: "Telur Dadar / Rebus", price: "Rp3.500", img: "assets/menu-kantin/Kantin 3/Makanan/telur_dadar_rebus.webp" }
    ],
    minuman: [
      { name: "Es Teh", price: "Rp3.500", img: "assets/menu-kantin/Kantin 3/Minuman/esteh.webp" },
      { name: "Teh Hangat", price: "Rp3.500", img: "assets/menu-kantin/Kantin 3/Minuman/tehhangat.webp" },
      { name: "Es Jeruk", price: "Rp3.500", img: "assets/menu-kantin/Kantin 3/Minuman/esjeruk.webp" },
      { name: "Jeruk Hangat", price: "Rp3.500", img: "assets/menu-kantin/Kantin 3/Minuman/jerukhangat.webp" },
      { name: "Kopi Hitam", price: "Rp3.500", img: "assets/menu-kantin/Kantin 3/Minuman/kopihitam.webp" },
      { name: "Good Day", price: "Rp4.500", img: "assets/menu-kantin/Kantin 3/Minuman/goodday.webp" },
      { name: "Wedang Jahe", price: "Rp3.500", img: "assets/menu-kantin/Kantin 3/Minuman/wedangjahe.webp" }
    ]
  },
  {
    slug: "k4",
    name: "Kantin 4",
    photo: "assets/stan-k4.webp",
    photoPosition: "50% 24%",
    subtitle: "Tahu tek, nasi lalapan, dan sego cokot",
    description: "Stan ini menyediakan nasi dan lontong tahu tek, tahu tek sterofoam, nasi lalapan ayam goreng telur sambel ijo, nasi omlet telur, nasi sosis bakar, sego cokot, hingga mie instan. Minuman hangat dan dingin juga tersedia langsung di stan.",
    hours: [
      { day: "Senin–Jumat", time: "08.00-16.30" },
      { day: "Sabtu–Minggu", time: "Tutup" }
    ],
    note: "Pilihan makanan dan minuman Kantin 4 beserta harganya.",
    makanan: [
      { name: "Nasi Lalapan Ayam Goreng Telur Sambel Ijo", price: "Rp11.000", img: "assets/menu-kantin/Kantin 4/Makanan/lalapan_ayam_goreng_telur_sambel_ijo.webp" },
      { name: "Nasi Omlet Telur", price: "Rp9.000", img: "assets/menu-kantin/Kantin 4/Makanan/telur_omelet.webp" },
      { name: "Nasi Sosis Bakar", price: "Rp9.000", img: "assets/menu-kantin/Kantin 4/Makanan/nasi_sosis_bakar.webp" },
      { name: "Nasi Tahu Tek", price: "Rp10.000", img: "assets/menu-kantin/Kantin 4/Makanan/nasi_tahu_tek.webp" },
      { name: "Lontong Tahu Tek", price: "Rp10.000", img: "assets/menu-kantin/Kantin 4/Makanan/lontong_tahu_tek.webp" },
      { name: "Sego Cokot", price: "Rp6.000", img: "assets/menu-kantin/Kantin 4/Makanan/sego_cokot.webp" },
      { name: "Mie Instan Goreng", price: "Rp5.500", img: "assets/menu-kantin/Kantin 4/Makanan/mie_instan_goreng.webp" },
      { name: "Mie Instan Kuah", price: "Rp5.500", img: "assets/menu-kantin/Kantin 4/Makanan/mie_instan_kuah.webp" },
      { name: "Nasi Kotak", price: "Rp16.000", img: "assets/menu-kantin/Kantin 4/Makanan/nasi_kotak.webp" },
      { name: "Tahu Tek Sterofoam", price: "Rp11.000", img: "assets/menu-kantin/Kantin 4/Makanan/tahu_tek_sterofoam.webp" },
      { name: "Nasi", price: "Rp3.500", img: "assets/menu-kantin/Kantin 4/Makanan/nasi.webp" },
      { name: "Telur Dadar / Rebus", price: "Rp3.500", img: "assets/menu-kantin/Kantin 4/Makanan/telur_dadar_rebus.webp" },
      { name: "Kerupuk", price: "Rp500", img: "assets/menu-kantin/Kantin 4/Makanan/kerupuk.webp" }
    ],
    minuman: [
      { name: "Es Teh", price: "Rp3.500", img: "assets/menu-kantin/Kantin 4/Minuman/esteh.webp" },
      { name: "Teh Hangat", price: "Rp3.500", img: "assets/menu-kantin/Kantin 4/Minuman/tehhangat.webp" },
      { name: "Es Jeruk", price: "Rp3.500", img: "assets/menu-kantin/Kantin 4/Minuman/esjeruk.webp" },
      { name: "Jeruk Hangat", price: "Rp3.500", img: "assets/menu-kantin/Kantin 4/Minuman/jerukhangat.webp" },
      { name: "Kopi Hitam", price: "Rp3.500", img: "assets/menu-kantin/Kantin 4/Minuman/kopihitam.webp" },
      { name: "Good Day", price: "Rp4.500", img: "assets/menu-kantin/Kantin 4/Minuman/goodday.webp" },
      { name: "Wedang Jahe", price: "Rp3.500", img: "assets/menu-kantin/Kantin 4/Minuman/wedangjahe.webp" }
    ]
  },
  {
    slug: "k5",
    name: "Kantin 5",
    photo: "assets/stan-k5.webp",
    photoPosition: "50% 20%",
    subtitle: "Cui mie, ayam geprek krispi, dan nasi lalapan",
    description: "Tersedia cui mie ayam dan cui mie pedas, nasi ayam geprek krispi, nasi ayam goreng kremes, nasi lalapan nugget dan rempelo ati, serta nasi kotak & sterofoam. Dilengkapi pilihan minuman hangat dan dingin.",
    hours: [
      { day: "Senin–Jumat", time: "08.00-16.30" },
      { day: "Sabtu–Minggu", time: "Tutup" }
    ],
    note: "Pilihan makanan dan minuman Kantin 5 beserta harganya.",
    makanan: [
      { name: "Nasi Ayam Geprek Krispi", price: "Rp11.000", img: "assets/menu-kantin/Kantin 5/Makanan/nasi_ayam_geprek_krispi.webp" },
      { name: "Nasi Ayam Goreng Kremes", price: "Rp11.000", img: "assets/menu-kantin/Kantin 5/Makanan/nasi_ayam_kremes.webp" },
      { name: "Nasi Lalapan Nugget", price: "Rp9.000", img: "assets/menu-kantin/Kantin 5/Makanan/nasi_lalapan_nugget.webp" },
      { name: "Nasi Lalapan Rempelo Ati", price: "Rp9.000", img: "assets/menu-kantin/Kantin 5/Makanan/nasi_lalapan_rempelo_ati.webp" },
      { name: "Cui Mie Ayam", price: "Rp8.000", img: "assets/menu-kantin/Kantin 5/Makanan/cui_mie_ayam.webp" },
      { name: "Cui Mie Pedas", price: "Rp8.000", img: "assets/menu-kantin/Kantin 5/Makanan/cui_mie_pedas.webp" },
      { name: "Nasi Kotak", price: "Rp16.000", img: "assets/menu-kantin/Kantin 5/Makanan/nasi_kotak.webp" },
      { name: "Nasi Sterofoam", price: "Rp13.000", img: "assets/menu-kantin/Kantin 5/Makanan/nasi_sterofoam.webp" },
      { name: "Nugget", price: "Rp3.500", img: "assets/menu-kantin/Kantin 5/Makanan/nugget.webp" },
      { name: "Nasi", price: "Rp3.500", img: "assets/menu-kantin/Kantin 5/Makanan/nasi.webp" },
      { name: "Telur Dadar / Rebus", price: "Rp3.500", img: "assets/menu-kantin/Kantin 5/Makanan/telur_dadar_rebus.webp" }
    ],
    minuman: [
      { name: "Es Teh", price: "Rp3.500", img: "assets/menu-kantin/Kantin 5/Minuman/esteh.webp" },
      { name: "Teh Hangat", price: "Rp3.500", img: "assets/menu-kantin/Kantin 5/Minuman/tehhangat.webp" },
      { name: "Es Jeruk", price: "Rp3.500", img: "assets/menu-kantin/Kantin 5/Minuman/esjeruk.webp" },
      { name: "Jeruk Hangat", price: "Rp3.500", img: "assets/menu-kantin/Kantin 5/Minuman/jerukhangat.webp" },
      { name: "Kopi Hitam", price: "Rp3.500", img: "assets/menu-kantin/Kantin 5/Minuman/kopihitam.webp" },
      { name: "Good Day", price: "Rp4.500", img: "assets/menu-kantin/Kantin 5/Minuman/goodday.webp" },
      { name: "Wedang Jahe", price: "Rp3.500", img: "assets/menu-kantin/Kantin 5/Minuman/wedangjahe.webp" }
    ]
  },
  {
    slug: "k6",
    name: "Kantin 6",
    photo: "assets/stan-k6.webp",
    photoPosition: "50% 18%",
    subtitle: "Nasi goreng, bakmie, bihun goreng, dan kare ayam",
    description: "Melayani pesanan nasi goreng biasa dan nasi goreng sosis, nasi kare ayam, nasi lalapan ayam laos, bakmie goreng/kuah, bihun goreng, serta mie instan. Tersedia juga pilihan minuman teh, jeruk, kopi hitam, Good Day, dan wedang jahe.",
    hours: [
      { day: "Senin–Jumat", time: "08.00-16.30" },
      { day: "Sabtu–Minggu", time: "Tutup" }
    ],
    note: "Pilihan makanan dan minuman Kantin 6 beserta harganya.",
    makanan: [
      { name: "Nasi Goreng", price: "Rp10.000", img: "assets/menu-kantin/Kantin 6/Makanan/nasi_goreng.webp" },
      { name: "Nasi Goreng Sosis", price: "Rp11.000", img: "assets/menu-kantin/Kantin 6/Makanan/nasi_goreng_sosis.webp" },
      { name: "Nasi Kare Ayam", price: "Rp10.000", img: "assets/menu-kantin/Kantin 6/Makanan/nasi_kare_ayam.webp" },
      { name: "Nasi Lalapan Ayam Laos", price: "Rp11.000", img: "assets/menu-kantin/Kantin 6/Makanan/nasi_lalapan_ayam_laos.webp" },
      { name: "Bakmie Goreng", price: "Rp8.500", img: "assets/menu-kantin/Kantin 6/Makanan/bakmie_goreng.webp" },
      { name: "Bakmie Kuah", price: "Rp8.500", img: "assets/menu-kantin/Kantin 6/Makanan/bakmie_kuah.webp" },
      { name: "Bihun Goreng", price: "Rp9.000", img: "assets/menu-kantin/Kantin 6/Makanan/bihun_goreng.webp" },
      { name: "Mie Instan Goreng", price: "Rp5.500", img: "assets/menu-kantin/Kantin 6/Makanan/mie_instan_goreng.webp" },
      { name: "Mie Instan Kuah", price: "Rp5.500", img: "assets/menu-kantin/Kantin 6/Makanan/mie_instan_kuah.webp" },
      { name: "Nasi Kotak", price: "Rp16.000", img: "assets/menu-kantin/Kantin 6/Makanan/nasi_kotak.webp" },
      { name: "Nasi Sterofoam", price: "Rp11.000", img: "assets/menu-kantin/Kantin 6/Makanan/nasi_sterofoam.webp" },
      { name: "Nasi", price: "Rp3.500", img: "assets/menu-kantin/Kantin 6/Makanan/nasi.webp" },
      { name: "Telur", price: "Rp3.500", img: "assets/menu-kantin/Kantin 6/Makanan/telur_dadar_rebus.webp" }
    ],
    minuman: [
      { name: "Es Teh", price: "Rp3.500", img: "assets/menu-kantin/Kantin 6/Minuman/esteh.webp" },
      { name: "Teh Hangat", price: "Rp3.500", img: "assets/menu-kantin/Kantin 6/Minuman/tehhangat.webp" },
      { name: "Es Jeruk", price: "Rp3.500", img: "assets/menu-kantin/Kantin 6/Minuman/esjeruk.webp" },
      { name: "Jeruk Hangat", price: "Rp3.500", img: "assets/menu-kantin/Kantin 6/Minuman/jerukhangat.webp" },
      { name: "Kopi Hitam", price: "Rp3.500", img: "assets/menu-kantin/Kantin 6/Minuman/kopihitam.webp" },
      { name: "Good Day", price: "Rp4.500", img: "assets/menu-kantin/Kantin 6/Minuman/goodday.webp" },
      { name: "Wedang Jahe", price: "Rp3.500", img: "assets/menu-kantin/Kantin 6/Minuman/wedangjahe.webp" }
    ]
  },
  {
    slug: "k7",
    name: "Kantin 7",
    photo: "assets/stan-k7.webp",
    photoPosition: "50% 21%",
    subtitle: "Soto daging, bakso, dan aneka nasi lalapan tahu tempe",
    description: "Menyajikan menu berkuah seperti nasi soto daging dan bakso campur, serta aneka nasi lalapan tahu tempe (ayam goreng kalasan, ayam bakar, rolade ayam, jamur krispi, dan pentol bakar). Dilengkapi pilihan minuman hangat dan dingin.",
    hours: [
      { day: "Senin–Jumat", time: "08.00-16.30" },
      { day: "Sabtu–Minggu", time: "Tutup" }
    ],
    note: "Pilihan makanan dan minuman Kantin 7 beserta harganya.",
    makanan: [
      { name: "Nasi Ayam Goreng Kalasan Tahu Tempe", price: "Rp11.000", img: "assets/menu-kantin/Kantin 7/Makanan/ayam_kalasan.webp" },
      { name: "Nasi Lalapan Ayam Bakar Tahu Tempe", price: "Rp11.000", img: "assets/menu-kantin/Kantin 7/Makanan/nasi_lalapan_ayam_bakar.webp" },
      { name: "Nasi Lalapan Jamur Krispi Tahu Tempe", price: "Rp8.000", img: "assets/menu-kantin/Kantin 7/Makanan/download.webp" },
      { name: "Nasi Lalapan Pentol Bakar Tahu Tempe", price: "Rp8.000", img: "assets/menu-kantin/Kantin 7/Makanan/nasi_lalapan_pentol_bakar.webp" },
      { name: "Nasi Lalapan Rolade Ayam Tahu Tempe", price: "Rp9.000", img: "assets/menu-kantin/Kantin 7/Makanan/rolade_ayam.webp" },
      { name: "Nasi Soto Daging", price: "Rp9.000", img: "assets/menu-kantin/Kantin 7/Makanan/soto_daging.webp" },
      { name: "Bakso Campur", price: "Rp8.000", img: "assets/menu-kantin/Kantin 7/Makanan/bakso_campur.webp" },
      { name: "Mie Instan Goreng", price: "Rp5.500", img: "assets/menu-kantin/Kantin 7/Makanan/mie_instan_goreng.webp" },
      { name: "Mie Instan Kuah", price: "Rp5.500", img: "assets/menu-kantin/Kantin 7/Makanan/mie_instan_kuah.webp" },
      { name: "Nasi Sterofoam", price: "Rp13.000", img: "assets/menu-kantin/Kantin 7/Makanan/nasi_sterofoam.webp" },
      { name: "Nasi", price: "Rp3.500", img: "assets/menu-kantin/Kantin 7/Makanan/nasi.webp" },
      { name: "Telur Dadar / Rebus", price: "Rp3.500", img: "assets/menu-kantin/Kantin 7/Makanan/telur_dadar_rebus.webp" }
    ],
    minuman: [
      { name: "Es Teh", price: "Rp3.500", img: "assets/menu-kantin/Kantin 7/Minuman/esteh.webp" },
      { name: "Teh Hangat", price: "Rp3.500", img: "assets/menu-kantin/Kantin 7/Minuman/tehhangat.webp" },
      { name: "Es Jeruk", price: "Rp3.500", img: "assets/menu-kantin/Kantin 7/Minuman/esjeruk.webp" },
      { name: "Jeruk Hangat", price: "Rp3.500", img: "assets/menu-kantin/Kantin 7/Minuman/jerukhangat.webp" },
      { name: "Kopi Hitam", price: "Rp3.500", img: "assets/menu-kantin/Kantin 7/Minuman/kopihitam.webp" },
      { name: "Good Day", price: "Rp4.500", img: "assets/menu-kantin/Kantin 7/Minuman/goodday.webp" },
      { name: "Wedang Jahe", price: "Rp3.500", img: "assets/menu-kantin/Kantin 7/Minuman/wedangjahe.webp" }
    ]
  },
  {
    slug: "k8",
    name: "Kantin 8",
    photo: "assets/stan-k8.webp",
    photoPosition: "50% 5%",
    subtitle: "Nasi rempah, empal daging, dan ayam goreng pandan",
    description: "Menawarkan nasi putih dan nasi rempah dengan pilihan lauk empal daging atau ayam goreng pandan. Untuk minumannya tersedia teh dan jeruk, baik hangat maupun es.",
    hours: [
      { day: "Senin–Jumat", time: "08.00-16.30" },
      { day: "Sabtu–Minggu", time: "Tutup" }
    ],
    note: "Pilihan makanan dan minuman Kantin 8 beserta harganya.",
    makanan: [
      { name: "Nasi Ayam Goreng Pandan", price: "Rp12.000", img: "assets/menu-kantin/Kantin 8/Makanan/ayam_goreng_pandan.webp" },
      { name: "Nasi Rempah Ayam Goreng Pandan", price: "Rp13.000", img: "assets/menu-kantin/Kantin 8/Makanan/nasi_rempah_ayam_pandan.webp" },
      { name: "Nasi Empal Daging", price: "Rp18.500", img: "assets/menu-kantin/Kantin 8/Makanan/nasi_empal_daging.webp" },
      { name: "Nasi Rempah Empal Daging", price: "Rp19.500", img: "assets/menu-kantin/Kantin 8/Makanan/nasi_rempah_empal.webp" }
    ],
    minuman: [
      { name: "Es Teh", price: "Rp3.500", img: "assets/menu-kantin/Kantin 8/Minuman/esteh.webp" },
      { name: "Teh Hangat", price: "Rp3.500", img: "assets/menu-kantin/Kantin 8/Minuman/tehhangat.webp" },
      { name: "Es Jeruk", price: "Rp3.500", img: "assets/menu-kantin/Kantin 8/Minuman/esjeruk.webp" },
      { name: "Jeruk Hangat", price: "Rp3.500", img: "assets/menu-kantin/Kantin 8/Minuman/jerukhangat.webp" }
    ]
  },
  {
    slug: "k9",
    name: "Kantin 9",
    photo: "assets/stan-k9.webp",
    photoPosition: "50% 16%",
    subtitle: "Sop kikil, ayam pedas, gado-gado, dan lalapan 4T",
    description: "Pilihan makanannya meliputi nasi sop kikil, nasi ayam pedas, nasi lalapan 4T (telur, tahu, tempe, terong), gado-gado, cilok campur, tahu walik, mie instan, serta nasi kotak & sterofoam. Tersedia pula aneka minuman hangat dan dingin.",
    hours: [
      { day: "Senin–Jumat", time: "08.00-16.30" },
      { day: "Sabtu–Minggu", time: "Tutup" }
    ],
    note: "Pilihan makanan dan minuman Kantin 9 beserta harganya.",
    makanan: [
      { name: "Nasi Ayam Pedas", price: "Rp10.000", img: "assets/menu-kantin/Kantin 9/Makanan/nasi_ayam_pedas.webp" },
      { name: "Nasi Lalapan 4T", price: "Rp8.000", img: "assets/menu-kantin/Kantin 9/Makanan/nasi_lalapan_4t.webp" },
      { name: "Nasi Sop Kikil", price: "Rp11.000", img: "assets/menu-kantin/Kantin 9/Makanan/nasi_sop_kikil.webp" },
      { name: "Gado-Gado", price: "Rp10.000", img: "assets/menu-kantin/Kantin 9/Makanan/gado_gado.webp" },
      { name: "Mie Instan Goreng", price: "Rp5.500", img: "assets/menu-kantin/Kantin 9/Makanan/mie_instan_goreng.webp" },
      { name: "Mie Instan Kuah", price: "Rp5.500", img: "assets/menu-kantin/Kantin 9/Makanan/mie_instan_kuah.webp" },
      { name: "Cilok Campur", price: "Rp5.500", img: "assets/menu-kantin/Kantin 9/Makanan/cilok_campur.webp" },
      { name: "Tahu Walik", price: "Rp5.500", img: "assets/menu-kantin/Kantin 9/Makanan/tahu_walik.webp" },
      { name: "Nasi Kotak", price: "Rp16.000", img: "assets/menu-kantin/Kantin 9/Makanan/nasi_kotak.webp" },
      { name: "Nasi Sterofoam", price: "Rp13.000", img: "assets/menu-kantin/Kantin 9/Makanan/nasi_sterofoam.webp" },
      { name: "Nasi", price: "Rp3.500", img: "assets/menu-kantin/Kantin 9/Makanan/nasi.webp" },
      { name: "Telur Dadar / Rebus", price: "Rp3.500", img: "assets/menu-kantin/Kantin 9/Makanan/telur_dadar_rebus.webp" }
    ],
    minuman: [
      { name: "Es Teh", price: "Rp3.500", img: "assets/menu-kantin/Kantin 9/Minuman/esteh.webp" },
      { name: "Teh Hangat", price: "Rp3.500", img: "assets/menu-kantin/Kantin 9/Minuman/tehhangat.webp" },
      { name: "Es Jeruk", price: "Rp3.500", img: "assets/menu-kantin/Kantin 9/Minuman/esjeruk.webp" },
      { name: "Jeruk Hangat", price: "Rp3.500", img: "assets/menu-kantin/Kantin 9/Minuman/jerukhangat.webp" },
      { name: "Kopi Hitam", price: "Rp3.500", img: "assets/menu-kantin/Kantin 9/Minuman/kopihitam.webp" },
      { name: "Good Day", price: "Rp4.500", img: "assets/menu-kantin/Kantin 9/Minuman/goodday.webp" },
      { name: "Wedang Jahe", price: "Rp3.500", img: "assets/menu-kantin/Kantin 9/Minuman/wedangjahe.webp" }
    ]
  },
  {
    slug: "k10",
    name: "Kantin 10",
    photo: "assets/stan-k10.webp",
    photoPosition: "50% 50%",
    subtitle: "Aneka sosis, tahu gejrot, tahu kress, dan corndog",
    description: "Stan jajanan dengan pilihan paket aneka sosis, chikuro, corndog mozzarella, sempol, tahu gejrot, hingga tahu kress aneka rasa. Tanyakan varian rasa dan saus yang tersedia saat memesan di stan.",
    hours: [
      { day: "Senin–Jumat", time: "08.00-16.30" },
      { day: "Sabtu–Minggu", time: "Tutup" }
    ],
    note: "Pilihan makanan dan jajanan Kantin 10 beserta harganya.",
    makanan: [
      { name: "Aneka Sosis Paket 1", price: "Rp5.500", img: "assets/menu-kantin/Kantin 10/Makanan/aneka_sosis.webp" },
      { name: "Aneka Sosis Paket 2", price: "Rp5.500", img: "assets/menu-kantin/Kantin 10/Makanan/aneka_sosis.webp" },
      { name: "Aneka Sosis Paket 3", price: "Rp5.500", img: "assets/menu-kantin/Kantin 10/Makanan/aneka_sosis.webp" },
      { name: "Aneka Sosis Paket 4", price: "Rp8.500", img: "assets/menu-kantin/Kantin 10/Makanan/aneka_sosis.webp" },
      { name: "Chikuro", price: "Rp8.500", img: "assets/menu-kantin/Kantin 10/Makanan/chikuro.webp" },
      { name: "Corndog Mozzarella", price: "Rp8.500", img: "assets/menu-kantin/Kantin 10/Makanan/corndog.webp" },
      { name: "Sempol", price: "Rp5.500", img: "assets/menu-kantin/Kantin 10/Makanan/download.webp" },
      { name: "Tahu Gejrot", price: "Rp5.500", img: "assets/menu-kantin/Kantin 10/Makanan/tahu_gejrot.webp" },
      { name: "Tahu Kress Aneka Rasa", price: "Rp5.500", img: "assets/menu-kantin/Kantin 10/Makanan/tahu_kress.webp" }
    ],
    minuman: []
  },
  {
    slug: "k11",
    name: "Kantin 11",
    photo: "assets/stan-k11.webp",
    photoPosition: "50% 70%",
    subtitle: "Jajanan ringan dan camilan",
    description: "Menjual camilan seperti cilor dan maklor aneka rasa, pentol tahu bakar, piscok aneka, tahu kocek, serta tela-tela aneka rasa. Sampaikan pilihan bumbu atau tingkat pedas langsung saat membeli.",
    hours: [
      { day: "Senin–Jumat", time: "08.00-16.30" },
      { day: "Sabtu–Minggu", time: "Tutup" }
    ],
    note: "Pilihan makanan dan jajanan Kantin 11 beserta harganya.",
    makanan: [
      { name: "Cilor Aneka Rasa", price: "Rp5.500", img: "assets/menu-kantin/Kantin 11/Makanan/cilor.webp" },
      { name: "Maklor Aneka Rasa", price: "Rp5.500", img: "assets/menu-kantin/Kantin 11/Makanan/maklor.webp" },
      { name: "Pentol Tahu Bakar", price: "Rp5.500", img: "assets/menu-kantin/Kantin 11/Makanan/pentol_tahu_bakar.webp" },
      { name: "Piscok Aneka", price: "Rp5.500", img: "assets/menu-kantin/Kantin 11/Makanan/piscok.webp" },
      { name: "Tahu Kocek", price: "Rp5.500", img: "assets/menu-kantin/Kantin 11/Makanan/tahukocek.webp" },
      { name: "Tela Tela Aneka Rasa", price: "Rp5.500", img: "assets/menu-kantin/Kantin 11/Makanan/telatela.webp" }
    ],
    minuman: []
  },
  {
    slug: "dwp",
    name: "Kantin DWP Polije",
    photo: "assets/stan-dwp.webp",
    photoPosition: "50% 50%",
    subtitle: "Aneka buah potong, jus buah segar, dan minuman dingin",
    description: "Kantin Dharma Wanita Polije yang menyediakan aneka buah potong segar, berbagai jus buah dan jus mix dua varian, serta minuman dingin seperti ice kopi susu gula aren, ice matcha latte tumbler, dan ice chocolate tumbler. Tanyakan stok buah langsung di stan.",
    hours: [
      { day: "Senin–Jumat", time: "08.00-16.30" },
      { day: "Sabtu–Minggu", time: "Tutup" }
    ],
    note: "Pilihan makanan dan minuman Kantin DWP Polije beserta harganya.",
    makanan: [
      { name: "Aneka Buah Potong", price: "Rp5.500", img: "assets/menu-kantin/Kantin DWP/Makanan/buah_potong.webp" }
    ],
    minuman: [
      { name: "Jus Alpukat", price: "Rp7.500", img: "assets/menu-kantin/Kantin DWP/Minuman/jus_alpukat.webp" },
      { name: "Jus Buah Naga", price: "Rp5.500", img: "assets/menu-kantin/Kantin DWP/Minuman/jus_buah_naga.webp" },
      { name: "Jus Jambu", price: "Rp5.500", img: "assets/menu-kantin/Kantin DWP/Minuman/jus_jambu.webp" },
      { name: "Jus Jeruk", price: "Rp5.500", img: "assets/menu-kantin/Kantin DWP/Minuman/jus_jeruk.webp" },
      { name: "Jus Mangga", price: "Rp5.500", img: "assets/menu-kantin/Kantin DWP/Minuman/jus_mangga.webp" },
      { name: "Jus Melon", price: "Rp5.500", img: "assets/menu-kantin/Kantin DWP/Minuman/jus_melon.webp" },
      { name: "Jus Nanas", price: "Rp5.500", img: "assets/menu-kantin/Kantin DWP/Minuman/jus_nanas.webp" },
      { name: "Jus Semangka", price: "Rp5.500", img: "assets/menu-kantin/Kantin DWP/Minuman/jus_semangka.webp" },
      { name: "Jus Sirsak", price: "Rp5.500", img: "assets/menu-kantin/Kantin DWP/Minuman/jus_sirsak.webp" },
      { name: "Jus Mix 2 Varian", price: "Rp7.500", img: "assets/menu-kantin/Kantin DWP/Minuman/jus_mix.webp" },
      { name: "Ice Chocolate Tumbler", price: "Rp15.000", img: "assets/menu-kantin/Kantin DWP/Minuman/es_coklat.webp" },
      { name: "Ice Kopi Susu Gula Aren", price: "Rp15.000", img: "assets/menu-kantin/Kantin DWP/Minuman/kopi_susu.webp" },
      { name: "Ice Matcha Latte Tumbler", price: "Rp15.000", img: "assets/menu-kantin/Kantin DWP/Minuman/matcha.webp" }
    ]
  }
];
