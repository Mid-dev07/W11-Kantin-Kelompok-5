// Konfigurasi Video CanteenQ
const VIDEO_CONFIG = {
  suasana: {
    src: "",
    poster: "assets/hero-kantin.webp",
    title: "Video Suasana Kantin Politeknik Negeri Jember"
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
    subtitle: "Nasi lalapan, soto babat, dan mie kuah",
    description: "Menyediakan nasi lalapan wader dan lele krispi, nasi soto babat, nasi kotak ayam bakar, serta mie instan kuah. Tersedia juga es teh, es jeruk, kopi, dan wedang jahe.",
    hours: [
      { day: "Senin–Jumat", time: "08.00-16.30" },
      { day: "Sabtu–Minggu", time: "Tutup" }
    ],
    note: "Foto dan data menu berikut masih contoh dan belum diverifikasi.",
    makanan: [
      { name: "Nasi Lalapan Wader", price: "Rp11.000", img: "assets/menu-kantin/Kantin 1/Makanan/lalapan_wader.webp" },
      { name: "Mie Instan Kuah", price: "Rp5.500", img: "assets/menu-kantin/Kantin 1/Makanan/mie_instan_kuah.webp" },
      { name: "Nasi Lalapan Lele Krispi", price: "Rp11.000", img: "assets/menu-kantin/Kantin 1/Makanan/lele_krispi.webp" },
      { name: "Nasi Kotak Ayam Bakar", price: "Rp16.000", img: "assets/menu-kantin/Kantin 1/Makanan/nasi_kotak_ayam.webp" },
      { name: "Nasi Soto Babat", price: "Rp8.000", img: "assets/menu-kantin/Kantin 1/Makanan/soto_babat.webp" }
    ],
    minuman: [
      { name: "Es teh", price: "Rp3.500", img: "assets/menu-kantin/Kantin 1/Minuman/esteh.webp" },
      { name: "Kopi Hitam", price: "Rp3.500", img: "assets/menu-kantin/Kantin 1/Minuman/kopihitam.webp" },
      { name: "Es jeruk", price: "Rp3.500", img: "assets/menu-kantin/Kantin 1/Minuman/esjeruk.webp" },
      { name: "Good Day", price: "Rp4.500", img: "assets/menu-kantin/Kantin 1/Minuman/goodday.webp" },
      { name: "Wedang jahe", price: "Rp3.500", img: "assets/menu-kantin/Kantin 1/Minuman/wedangjahe.webp" }
    ]
  },
  {
    slug: "k2",
    name: "Kantin 2",
    photo: "assets/stan-k2.webp",
    subtitle: "Nasi rawon, nasi kuning, dan mie ayam",
    description: "Menjual nasi rawon, nasi kuning ayam bali, nasi kotak nasi kuning, nasi daun jeruk ayam krispi, serta mie ayam solo. Pilihan minuman tersedia dingin maupun hangat.",
    hours: [
      { day: "Senin–Jumat", time: "08.00-16.30" },
      { day: "Sabtu–Minggu", time: "Tutup" }
    ],
    note: "Foto dan data menu berikut masih contoh dan belum diverifikasi.",
    makanan: [
      { name: "Nasi Rawon", price: "Rp9.000", img: "assets/menu-kantin/Kantin 2/Makanan/rawon.webp" },
      { name: "Nasi Kotak Nasi kuning", price: "Rp16.000", img: "assets/menu-kantin/Kantin 2/Makanan/nasi_kotak_kuning.webp" },
      { name: "Nasi Daun Jeruk Ayam Krispi", price: "Rp11.000", img: "assets/menu-kantin/Kantin 2/Makanan/nasi_jeruk_ayam_krispi.webp" },
      { name: "Nasi Kuning Ayam Bali", price: "Rp11.000", img: "assets/menu-kantin/Kantin 2/Makanan/nasi_kuning_ayam_krispi.webp" },
      { name: "Mie Ayam Solo", price: "Rp8.500", img: "assets/menu-kantin/Kantin 2/Makanan/mie_ayam_solo.webp" }
    ],
    minuman: [
      { name: "Es Jeruk", price: "Rp3.500", img: "assets/menu-kantin/Kantin 2/Minuman/esjeruk.webp" },
      { name: "Kopi Hitam", price: "Rp3.500", img: "assets/menu-kantin/Kantin 2/Minuman/kopihitam.webp" },
      { name: "Es Teh", price: "Rp3.500", img: "assets/menu-kantin/Kantin 2/Minuman/esteh.webp" },
      { name: "Jeruk Hangat", price: "Rp3.500", img: "assets/menu-kantin/Kantin 2/Minuman/jerukhangat.webp" },
      { name: "Wedang Jahe", price: "Rp3.500", img: "assets/menu-kantin/Kantin 2/Minuman/wedangjahe.webp" }
    ]
  },
  {
    slug: "k3",
    name: "Kantin 3",
    photo: "assets/stan-k3.webp",
    subtitle: "Nasi sayur rumahan, pecel, dan soto",
    description: "Pilihan masakan rumahan seperti nasi sayur tumis, nasi lodeh, dan nasi pecel dengan lauk telur atau tongkol, ditambah soto ayam serta aneka minuman hangat dan dingin.",
    hours: [
      { day: "Senin–Jumat", time: "08.00-16.30" },
      { day: "Sabtu–Minggu", time: "Tutup" }
    ],
    note: "Foto dan data menu berikut masih contoh dan belum diverifikasi.",
    makanan: [
      { name: "Nasi Sayur Tumis Telur", price: "Rp9.000", img: "assets/menu-kantin/Kantin 3/Makanan/nasi_tumis_telur.webp" },
      { name: "Nasi Sayur Tumis Tongkol", price: "Rp9.000", img: "assets/menu-kantin/Kantin 3/Makanan/nasi_tumis_tongkol.webp" },
      { name: "Nasi Pecel Tongkol", price: "Rp9.000", img: "assets/menu-kantin/Kantin 3/Makanan/pecel_tongkol.webp" },
      { name: "Nasi Sayur Lodeh Telur", price: "Rp9.000", img: "assets/menu-kantin/Kantin 3/Makanan/lodeh_telur.webp" },
      { name: "Soto Ayam", price: "Rp8.000", img: "assets/menu-kantin/Kantin 3/Makanan/soto ayam.webp" }
    ],
    minuman: [
      { name: "Es Jeruk", price: "Rp3.500", img: "assets/menu-kantin/Kantin 3/Minuman/esjeruk.webp" },
      { name: "Kopi Hitam", price: "Rp3.500", img: "assets/menu-kantin/Kantin 3/Minuman/kopihitam.webp" },
      { name: "Es Teh", price: "Rp3.500", img: "assets/menu-kantin/Kantin 3/Minuman/esteh.webp" },
      { name: "Jeruk Hangat", price: "Rp3.500", img: "assets/menu-kantin/Kantin 3/Minuman/jerukhangat.webp" },
      { name: "Wedang Jahe", price: "Rp3.500", img: "assets/menu-kantin/Kantin 3/Minuman/wedangjahe.webp" }
    ]
  },
  {
    slug: "k4",
    name: "Kantin 4",
    photo: "assets/stan-k4.webp",
    subtitle: "Tahu tek dan nasi lalapan",
    description: "Stan ini menyediakan nasi dan lontong tahu tek, nasi lalapan ayam goreng sambal ijo, nasi omelet telur, serta nasi sosis bakar. Minuman hangat dan dingin juga tersedia langsung di stan.",
    hours: [
      { day: "Senin–Jumat", time: "08.00-16.30" },
      { day: "Sabtu–Minggu", time: "Tutup" }
    ],
    note: "Pilihan makanan dan minuman Kantin 4 beserta harganya.",
    makanan: [
      { name: "Nasi Lalapan Ayam Goreng Telur Sambel Ijo", price: "Rp11.000", img: "assets/menu-kantin/Kantin 4/Makanan/lalapan_ayam_goreng_telur_sambel_ijo.webp" },
      { name: "Nasi Omlet Telur", price: "Rp9.000", img: "assets/menu-kantin/Kantin 4/Makanan/telur_omelet.webp" },
      { name: "Nasi Tahu Tek", price: "Rp10.000", img: "assets/menu-kantin/Kantin 4/Makanan/nasi_tahu_tek.webp" },
      { name: "Lontong Tahu Tek", price: "Rp10.000", img: "assets/menu-kantin/Kantin 4/Makanan/lontong_tahu_tek.webp" },
      { name: "Nasi Sosis Bakar", price: "Rp9.000", img: "assets/menu-kantin/Kantin 4/Makanan/nasi_sosis_bakar.webp" }
    ],
    minuman: [
      { name: "Es Jeruk", price: "Rp3.500", img: "assets/menu-kantin/Kantin 4/Minuman/esjeruk.webp" },
      { name: "Kopi Hitam", price: "Rp3.500", img: "assets/menu-kantin/Kantin 4/Minuman/kopihitam.webp" },
      { name: "Es Teh", price: "Rp3.500", img: "assets/menu-kantin/Kantin 4/Minuman/esteh.webp" },
      { name: "Jeruk Hangat", price: "Rp3.500", img: "assets/menu-kantin/Kantin 4/Minuman/jerukhangat.webp" },
      { name: "Wedang Jahe", price: "Rp3.500", img: "assets/menu-kantin/Kantin 4/Minuman/wedangjahe.webp" }
    ]
  },
  {
    slug: "k5",
    name: "Kantin 5",
    photo: "assets/stan-k5.webp",
    subtitle: "Cui mie dan nasi lalapan",
    description: "Tersedia cui mie ayam dan cui mie pedas, nasi ayam goreng kremes, nasi lalapan nugget, serta nasi kotak. Bisa dipesan bersama es teh, es jeruk, kopi hitam, atau wedang jahe.",
    hours: [
      { day: "Senin–Jumat", time: "08.00-16.30" },
      { day: "Sabtu–Minggu", time: "Tutup" }
    ],
    note: "Foto stan tersedia. Menu, harga, dan jam operasional belum diberikan untuk diverifikasi. Kartu berikut hanya contoh tampilan.",
    makanan: [
      { name: "Cui Mie Ayam", price: "Rp10.000", img: "assets/menu-kantin/Kantin 5/Makanan/cui_mie_ayam.webp" },
      { name: "Nasi Ayam Goreng Kremes", price: "Rp15.000", img: "assets/menu-kantin/Kantin 5/Makanan/nasi_ayam_kremes.webp" },
      { name: "Nasi Lalapan Nugget", price: "Rp15.000", img: "assets/menu-kantin/Kantin 5/Makanan/nasi_lalapan_nugget.webp" },
      { name: "Cui Mie Pedas", price: "Rp12.000", img: "assets/menu-kantin/Kantin 5/Makanan/cui_mie_pedas.webp" },
      { name: "Nasi Kotak", price: "Rp10.000", img: "assets/menu-kantin/Kantin 5/Makanan/nasi_kotak.webp" }
    ],
    minuman: [
      { name: "Es Jeruk", price: "Rp3.500", img: "assets/menu-kantin/Kantin 5/Minuman/esjeruk.webp" },
      { name: "Kopi Hitam", price: "Rp3.500", img: "assets/menu-kantin/Kantin 5/Minuman/kopihitam.webp" },
      { name: "Es Teh", price: "Rp3.500", img: "assets/menu-kantin/Kantin 5/Minuman/esteh.webp" },
      { name: "Jeruk Hangat", price: "Rp3.500", img: "assets/menu-kantin/Kantin 5/Minuman/jerukhangat.webp" },
      { name: "Wedang Jahe", price: "Rp3.500", img: "assets/menu-kantin/Kantin 5/Minuman/wedangjahe.webp" }
    ]
  },
  {
    slug: "k6",
    name: "Kantin 6",
    photo: "assets/stan-k6.webp",
    subtitle: "Nasi goreng, bakmie, dan kare ayam",
    description: "Melayani pesanan nasi goreng biasa dan nasi goreng sosis, nasi kare ayam, bakmie kuah, serta mie instan goreng. Tersedia juga pilihan minuman teh, jeruk, kopi hitam, dan wedang jahe.",
    hours: [
      { day: "Senin–Jumat", time: "08.00-16.30" },
      { day: "Sabtu–Minggu", time: "Tutup" }
    ],
    note: "Foto stan tersedia. Menu, harga, dan jam operasional belum diberikan untuk diverifikasi. Kartu berikut hanya contoh tampilan.",
    makanan: [
      { name: "Nasi Goreng", price: "Rp10.000", img: "assets/menu-kantin/Kantin 6/Makanan/nasi_goreng.webp" },
      { name: "Mie Instan Goreng", price: "Rp15.000", img: "assets/menu-kantin/Kantin 6/Makanan/mie_instan_goreng.webp" },
      { name: "Nasi Kare Ayam", price: "Rp15.000", img: "assets/menu-kantin/Kantin 6/Makanan/nasi_kare_ayam.webp" },
      { name: "Bakmie Kuah", price: "Rp12.000", img: "assets/menu-kantin/Kantin 6/Makanan/bakmie_kuah.webp" },
      { name: "Nasi Goreng Sosis", price: "Rp10.000", img: "assets/menu-kantin/Kantin 6/Makanan/nasi_goreng_sosis.webp" }
    ],
    minuman: [
      { name: "Es Jeruk", price: "Rp3.500", img: "assets/menu-kantin/Kantin 6/Minuman/esjeruk.webp" },
      { name: "Kopi Hitam", price: "Rp3.500", img: "assets/menu-kantin/Kantin 6/Minuman/kopihitam.webp" },
      { name: "Es Teh", price: "Rp3.500", img: "assets/menu-kantin/Kantin 6/Minuman/esteh.webp" },
      { name: "Jeruk Hangat", price: "Rp3.500", img: "assets/menu-kantin/Kantin 6/Minuman/jerukhangat.webp" },
      { name: "Wedang Jahe", price: "Rp3.500", img: "assets/menu-kantin/Kantin 6/Minuman/wedangjahe.webp" }
    ]
  },
  {
    slug: "k7",
    name: "Kantin 7",
    photo: "assets/stan-k7.webp",
    subtitle: "Soto daging, bakso, dan nasi lalapan",
    description: "Menyajikan menu berkuah seperti nasi soto daging dan bakso campur, serta nasi lalapan ayam kalasan, rolade ayam, dan jamur krispi. Dilengkapi pilihan es teh, jeruk, kopi hitam, dan Good Day.",
    hours: [
      { day: "Senin–Jumat", time: "08.00-16.30" },
      { day: "Sabtu–Minggu", time: "Tutup" }
    ],
    note: "Foto stan tersedia. Menu, harga, dan jam operasional belum diberikan untuk diverifikasi. Kartu berikut hanya contoh tampilan.",
    makanan: [
      { name: "Nasi Soto Daging", price: "Rp10.000", img: "assets/menu-kantin/Kantin 7/Makanan/soto_daging.webp" },
      { name: "Nasi Ayam Goreng Kalasan Tahu Tempe", price: "Rp15.000", img: "assets/menu-kantin/Kantin 7/Makanan/ayam_kalasan.webp" },
      { name: "Nasi Lalapan Rolade Ayam Tahu Tempe", price: "Rp15.000", img: "assets/menu-kantin/Kantin 7/Makanan/rolade_ayam.webp" },
      { name: "Bakso Campur", price: "Rp12.000", img: "assets/menu-kantin/Kantin 7/Makanan/bakso_campur.webp" },
      { name: "Nasi Lalapan Jamur Krispi", price: "Rp10.000", img: "assets/menu-kantin/Kantin 7/Makanan/download.webp" }
    ],
    minuman: [
      { name: "Es Jeruk", price: "Rp3.500", img: "assets/menu-kantin/Kantin 7/Minuman/esjeruk.webp" },
      { name: "Kopi Hitam", price: "Rp3.500", img: "assets/menu-kantin/Kantin 7/Minuman/kopihitam.webp" },
      { name: "Es Teh", price: "Rp3.500", img: "assets/menu-kantin/Kantin 7/Minuman/esteh.webp" },
      { name: "Jeruk Hangat", price: "Rp3.500", img: "assets/menu-kantin/Kantin 7/Minuman/jerukhangat.webp" },
      { name: "Good Day", price: "Rp4.500", img: "assets/menu-kantin/Kantin 7/Minuman/goodday.webp" }
    ]
  },
  {
    slug: "k8",
    name: "Kantin 8",
    photo: "assets/stan-k8.webp",
    subtitle: "Nasi rempah, empal, dan ayam pandan",
    description: "Menawarkan nasi putih dan nasi rempah dengan pilihan lauk empal daging atau ayam goreng pandan. Untuk minumannya tersedia teh dan jeruk, baik hangat maupun es.",
    hours: [
      { day: "Senin–Jumat", time: "08.00-16.30" },
      { day: "Sabtu–Minggu", time: "Tutup" }
    ],
    note: "Foto stan tersedia. Menu, harga, dan jam operasional belum diberikan untuk diverifikasi. Kartu berikut hanya contoh tampilan.",
    makanan: [
      { name: "Nasi Empal Daging", price: "Rp10.000", img: "assets/menu-kantin/Kantin 8/Makanan/nasi_empal_daging.webp" },
      { name: "Nasi Rempah Empal Daging", price: "Rp15.000", img: "assets/menu-kantin/Kantin 8/Makanan/nasi_rempah_empal.webp" },
      { name: "Nasi Ayam Goreng Pandan", price: "Rp15.000", img: "assets/menu-kantin/Kantin 8/Makanan/ayam_goreng_pandan.webp" },
      { name: "Nasi Rempah Ayam Goreng Pandan", price: "Rp12.000", img: "assets/menu-kantin/Kantin 8/Makanan/nasi_rempah_ayam_pandan.webp" }
    ],
    minuman: [
      { name: "Es Jeruk", price: "Rp3.500", img: "assets/menu-kantin/Kantin 8/Minuman/esjeruk.webp" },
      { name: "Teh Hangat", price: "Rp3.500", img: "assets/menu-kantin/Kantin 8/Minuman/tehhangat.webp" },
      { name: "Es Teh", price: "Rp3.500", img: "assets/menu-kantin/Kantin 8/Minuman/esteh.webp" },
      { name: "Jeruk Hangat", price: "Rp3.500", img: "assets/menu-kantin/Kantin 8/Minuman/jerukhangat.webp" }
    ]
  },
  {
    slug: "k9",
    name: "Kantin 9",
    photo: "assets/stan-k9.webp",
    subtitle: "Gado-gado, lalapan 4T, dan cilok",
    description: "Pilihan makanannya meliputi nasi lalapan 4T (telur, tahu, tempe, terong), gado-gado, mie instan, nasi putih, dan cilok campur. Tersedia pula teh, jeruk, serta kopi hitam.",
    hours: [
      { day: "Senin–Jumat", time: "08.00-16.30" },
      { day: "Sabtu–Minggu", time: "Tutup" }
    ],
    note: "Foto stan tersedia. Menu, harga, dan jam operasional belum diberikan untuk diverifikasi. Kartu berikut hanya contoh tampilan.",
    makanan: [
      { name: "Nasi Lalapan 4T", price: "Rp8.000", img: "assets/menu-kantin/Kantin 9/Makanan/nasi_lalapan_4t.webp" },
      { name: "Nasi", price: "Rp3.500", img: "assets/menu-kantin/Kantin 9/Makanan/nasi.webp" },
      { name: "Cilok Campur", price: "Rp5.500", img: "assets/menu-kantin/Kantin 9/Makanan/cilok_campur.webp" },
      { name: "Gado Gado", price: "Rp10.000", img: "assets/menu-kantin/Kantin 9/Makanan/gado_gado.webp" },
      { name: "Mie Instan", price: "Rp10.000", img: "assets/menu-kantin/Kantin 9/Makanan/mie_instan.webp" }
    ],
    minuman: [
      { name: "Es Jeruk", price: "Rp3.500", img: "assets/menu-kantin/Kantin 9/Minuman/esjeruk.webp" },
      { name: "Kopi Hitam", price: "Rp3.500", img: "assets/menu-kantin/Kantin 9/Minuman/kopihitam.webp" },
      { name: "Es Teh", price: "Rp3.500", img: "assets/menu-kantin/Kantin 9/Minuman/esteh.webp" },
      { name: "Jeruk Hangat", price: "Rp3.500", img: "assets/menu-kantin/Kantin 9/Minuman/jerukhangat.webp" },
      { name: "Teh Hangat", price: "Rp3.500", img: "assets/menu-kantin/Kantin 9/Minuman/tehhangat.webp" }
    ]
  },
  {
    slug: "k10",
    name: "Kantin 10",
    photo: "assets/stan-k10.webp",
    subtitle: "Aneka sosis, tahu gejrot, dan corndog",
    description: "Stan jajanan dengan pilihan paket aneka sosis, tahu gejrot, chikuro, sempol, hingga corndog mozzarella aneka rasa. Tanyakan varian rasa dan saus yang tersedia saat memesan di stan.",
    hours: [
      { day: "Senin–Jumat", time: "08.00-16.30" },
      { day: "Sabtu–Minggu", time: "Tutup" }
    ],
    note: "Foto stan tersedia. Menu, harga, dan jam operasional belum diberikan untuk diverifikasi. Kartu berikut hanya contoh tampilan.",
    makanan: [
      { name: "Aneka Sosis Paket 1", price: "Rp10.000", img: "assets/menu-kantin/Kantin 10/Makanan/aneka_sosis.webp" },
      { name: "Aneka Sosis Paket 2", price: "Rp15.000", img: "assets/menu-kantin/Kantin 10/Makanan/aneka_sosis.webp" },
      { name: "Aneka Sosis Paket 3", price: "Rp15.000", img: "assets/menu-kantin/Kantin 10/Makanan/aneka_sosis.webp" },
      { name: "Chikuro", price: "Rp12.000", img: "assets/menu-kantin/Kantin 10/Makanan/chikuro.webp" },
      { name: "Tahu Gejrot", price: "Rp10.000", img: "assets/menu-kantin/Kantin 10/Makanan/tahu_gejrot.webp" }
    ],
    minuman: [
      { name: "Corndog Mozzarella Aneka Rasa", price: "Rp3.000", img: "assets/menu-kantin/Kantin 10/Makanan/corndog.webp" },
      { name: "Sempol", price: "Rp3.000", img: "assets/menu-kantin/Kantin 10/Makanan/download.webp" }
    ]
  },
  {
    slug: "k11",
    name: "Kantin 11",
    photo: "assets/stan-k11.webp",
    subtitle: "Jajanan ringan dan camilan",
    description: "Menjual camilan seperti tahu kocek, tela-tela, cilor, maklor aneka rasa, pentol tahu bakar, serta piscok. Sampaikan pilihan bumbu atau tingkat pedas langsung saat membeli.",
    hours: [
      { day: "Senin–Jumat", time: "08.00-16.30" },
      { day: "Sabtu–Minggu", time: "Tutup" }
    ],
    note: "Foto stan tersedia. Menu, harga, dan jam operasional belum diberikan untuk diverifikasi. Kartu berikut hanya contoh tampilan.",
    makanan: [
      { name: "Tahu Kocek", price: "Rp10.000", img: "assets/menu-kantin/Kantin 11/Makanan/tahukocek.webp" },
      { name: "Tela Tela Aneka Rasa", price: "Rp15.000", img: "assets/menu-kantin/Kantin 11/Makanan/telatela.webp" },
      { name: "Cilor Aneka Rasa", price: "Rp15.000", img: "assets/menu-kantin/Kantin 11/Makanan/cilor.webp" },
      { name: "Maklor Aneka Rasa", price: "Rp12.000", img: "assets/menu-kantin/Kantin 11/Makanan/maklor.webp" },
      { name: "Pentol Tahu Bakar", price: "Rp10.000", img: "assets/menu-kantin/Kantin 11/Makanan/pentol_tahu_bakar.webp" }
    ],
    minuman: [
      { name: "Piscok Aneka", price: "Rp3.000", img: "assets/menu-kantin/Kantin 11/Makanan/piscok.webp" }
    ]
  },
  {
    slug: "dwp",
    name: "Kantin DWP Polije",
    photo: "assets/stan-dwp.webp",
    subtitle: "Jus buah dan minuman dingin",
    description: "Kantin Dharma Wanita Polije yang menyediakan aneka jus buah dan jus mix dua varian, serta minuman dingin seperti es kopi susu gula aren, matcha latte, dan es cokelat. Tanyakan stok buah langsung di stan.",
    hours: [
      { day: "Senin–Jumat", time: "08.00-16.30" },
      { day: "Sabtu–Minggu", time: "Tutup" }
    ],
    note: "Foto stan tersedia. Menu, harga, dan jam operasional belum diberikan untuk diverifikasi. Kartu berikut hanya contoh tampilan.",
    makanan: [
      { name: "Jus Nanas", price: "Rp10.000", img: "assets/menu-kantin/Kantin DWP/Minuman/jus_nanas.webp" },
      { name: "Jus Sirsak", price: "Rp15.000", img: "assets/menu-kantin/Kantin DWP/Minuman/jus_sirsak.webp" },
      { name: "Jus Buah Nangka", price: "Rp15.000", img: "assets/menu-kantin/Kantin DWP/Minuman/jus_nangka.webp" },
      { name: "Jus Jeruk", price: "Rp12.000", img: "assets/menu-kantin/Kantin DWP/Minuman/jus_jeruk.webp" },
      { name: "Jus Alpukat", price: "Rp10.000", img: "assets/menu-kantin/Kantin DWP/Minuman/jus_alpukat.webp" }
    ],
    minuman: [
      { name: "Ice Chocolate Tumbaso", price: "Rp3.000", img: "assets/menu-kantin/Kantin DWP/Minuman/es_coklat.webp" },
      { name: "Ice Matcha Latte", price: "Rp3.000", img: "assets/menu-kantin/Kantin DWP/Minuman/matcha.webp" },
      { name: "Es Kopi Susu Gula Aren", price: "Rp5.000", img: "assets/menu-kantin/Kantin DWP/Minuman/kopi_susu.webp" },
      { name: "Jus Mix 2 Varian", price: "Rp4.000", img: "assets/menu-kantin/Kantin DWP/Minuman/jus_mix.webp" }
    ]
  }
];
