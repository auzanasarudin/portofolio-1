/* ==========================================================================
   ISI SITUS — satu-satunya berkas yang perlu diubah untuk memperbarui konten.
   Setiap teks punya dua versi: L('Bahasa Indonesia', 'English').
   Tambah studi kasus, produk, jasa, sertifikat = tambah satu objek di daftar terkait.
   ========================================================================== */
(function () {
  'use strict';
  var L = function (id, en) { return { id: id, en: en }; };

  window.SITE = {
    updated: '2026-11-17',
    person: {
      name: 'Auzan Asarudin',
      email: 'auzanasar@gmail.com',
      linkedin: 'https://id.linkedin.com/in/auzan-asarudin-261585411',
      whatsapp: '6283147629729', // format 62812xxxxxxx; kosongkan untuk menyembunyikan tombol WhatsApp
      photo: '',               // isi path foto (mis. assets/img/auzan.webp) untuk menampilkannya
      base: L('Bekasi, Jawa Barat · WIB (UTC+7)', 'Bekasi, West Java · UTC+7'),
      employerPublic: true,    // false = sembunyikan nama perusahaan saat ini
      employerName: 'PT Hitachi Construction Machinery Indonesia'
    },
    links: {
      laboru: 'https://auzanasarudin.github.io/laboru/',
      laboruPackages: 'https://auzanasarudin.github.io/laboru/paket.html',
      laboruInstagram: 'https://www.instagram.com/laboru_id',
      robotV1: 'https://auzanasarudin.github.io/monitoring-robot-1/',
      zonion: 'https://bit.ly/Z-ONION_LANDING_PAGE'
    },
    /* Situs resmi instansi. Dipakai di ticker, riwayat, pendidikan, dan penghargaan. */
    org: {
      smk: { name: 'SMKN 3 Buduran Sidoarjo', url: 'https://smkn3buduran.sch.id/' },
      lintech: { name: 'PT Lintech Duta Pratama', url: 'https://www.lintech.co.id/' },
      ispat: { name: 'PT Ispat Indo' },
      unesa: { name: 'Universitas Negeri Surabaya', url: 'https://unesa.ac.id/' },
      garnesa: { name: 'Garnesa Racing Team', url: 'https://www.instagram.com/garnesaracingteam/' },
      pal: { name: 'PT PAL Indonesia', url: 'https://www.pal.co.id/' },
      drb: { name: 'PT Duta Reka Bumi' },
      gen: { name: 'PT GEN Indonesia' },
      kawamura: { name: 'PT Kawamura Indah' },
      hcmi: { name: 'PT Hitachi Construction Machinery Indonesia', url: 'https://www.hitachi-cmid.com/' },
      shell: { name: 'Shell Eco-marathon', url: 'https://www.shellecomarathon.com/' },
      laboru: { name: 'LABORU', url: 'https://auzanasarudin.github.io/laboru/' }
    },
    /* Harga & link checkout LABORU dibaca dari Google Sheet ini (sama dengan landing page).
       Jika sheet tidak bisa dibaca, angka di bawah dipakai. */
    priceSheetId: '1SSruj8FmwkTDPRzwBfvzb2QyH2LoADte7cwcqZCXKOU',
    prices: {
      entry_work: [79000, 'https://lynk.id/auzanasar/rx7w59xzxrrr/checkout'], entry_habit: [79000, 'https://lynk.id/auzanasar/qd6m0lx9v0o4/checkout'], entry_finance: [79000, 'https://lynk.id/auzanasar/xd5p7qo80v3e/checkout'],
      core: [189000, 'https://lynk.id/auzanasar/2jpqkgkmmjyw/checkout'], ultimate: [289000, 'https://lynk.id/auzanasar/ggpo4l1gpz1l/checkout'], upgrade: [99000, 'https://lynk.id/auzanasar/znky59enpnn7/checkout'],
      r01: [35000, 'https://lynk.id/auzanasar/mly732rx38j4/checkout'], r02: [49000, 'https://lynk.id/auzanasar/8659wj0w9r12/checkout'], r03: [35000, 'https://lynk.id/auzanasar/xomwl2e870rg/checkout'],
      r05: [29000, 'https://lynk.id/auzanasar/8gwxkj19p3d9/checkout'], r06: [39000, 'https://lynk.id/auzanasar/og2vpyk2ojm0/checkout'], r07: [249000, 'https://lynk.id/auzanasar/wp6gd5g080dv/checkout'],
      r08: [149000, 'https://lynk.id/auzanasar/76pvd178vome/checkout'], r09: [49000, 'https://lynk.id/auzanasar/qv7nxdklvl7r/checkout']
    },

    /* ---------------- teks antarmuka ---------------- */
    t: {
      skip: L('Lewati ke isi', 'Skip to content'),
      nav: { karya: L('Karya', 'Work'), produk: L('Produk', 'Products'), jasa: L('Jasa', 'Services'), tentang: L('Tentang', 'About'), kontak: L('Kontak', 'Contact') },
      mode: { overview: L('Ringkas', 'Overview'), deep: L('Mendalam', 'Deep dive'), label: L('Kedalaman isi', 'Level of detail') },
      tb: { toDeep: L('Versi lengkap', 'Full version'), toOverview: L('Kembali ke versi ringkas', 'Back to the overview') },
      sec: {
        showcase: L('Sistem siap pakai untuk perusahaan', 'Ready-made systems for companies'),
        problems: L('Masalah yang biasa saya bereskan', 'Problems I usually fix'),
        problemsLead: L('Tiga keluhan yang paling sering saya dengar di pabrik, dan alat yang saya buat untuk masing-masing.', 'The three complaints I hear most on the shop floor, and the tool I built for each.'),
        work: L('Studi kasus', 'Case studies'),
        workLead: L('Empat sistem yang berawal dari pekerjaan nyata. Versi demo saya bangun ulang dengan data sintetis, jadi bisa dicoba tanpa membuka data perusahaan.', 'Four systems that started from real work. I rebuilt the demo versions on synthetic data, so you can try them without exposing any company data.'),
        more: L('Karya lain', 'Other work'),
        products: L('Produk digital', 'Digital products'),
        productsLead: L('Saya jual dengan merek LABORU. Sekali bayar, bisa dipakai offline.', 'Sold under the LABORU brand. Pay once, use offline.'),
        pipeline: L('Sedang saya siapkan untuk pabrik', 'Coming for factories'),
        services: L('Layanan lainnya: pekerjaan digital & engineering', 'Other services: digital & engineering work'),
        servicesLead: L('Di luar proyek sistem manufaktur di atas, saya juga menerima pekerjaan teknis dan digital secara mandiri. Pilih kategori untuk melihat jasa, isi paket, dan harganya.', 'Beyond the manufacturing projects above, I also take on standalone technical and digital work. Pick a category to see the services, what each package includes and the price.'),
        contactLead: L('Ceritakan masalahnya dalam dua-tiga kalimat. Saya balas dengan gambaran cara mengerjakan, perkiraan waktu, dan kisaran biaya. Belum ada kewajiban apa pun.', 'Describe the problem in two or three sentences. I’ll reply with an approach, a time estimate and a price range. No commitment yet.'),
        caps: L('Kemampuan', 'Capabilities'),
        capsLead: L('Disusun per bidang: tiap baris ada buktinya dan seberapa sering saya memakainya.', 'Grouped by field: each line has its evidence and how often I actually use it.'),
        path: L('Jalur keahlian', 'Skill path'),
        method: L('Cara saya bekerja', 'How I work'),
        research: L('Riset S2', 'Master’s research'),
        history: L('Riwayat kerja dan magang', 'Work and internship history'),
        edu: L('Pendidikan', 'Education'),
        certs: L('Pelatihan dan sertifikat', 'Training and certificates'),
        certsNote: L('Salinan sertifikat saya kirim jika diminta.', 'Copies of certificates are available on request.'),
        orgs: L('Organisasi dan kegiatan', 'Organisations and activities'),
        story: L('Cerita singkat', 'The short story'),
        catalog: L('Katalog produk lengkap', 'Full product catalogue'),
        faq: L('Yang biasa ditanyakan', 'Frequently asked')
      },
      btn: {
        demo: L('Coba demonya', 'Try the demo'), demoSvc: L('Coba demo', 'Try the demo'), buy: L('Lihat harga', 'See prices'), prices: L('Lihat harga', 'See prices'), ask: L('Tanyakan', 'Ask about it'), quote: L('Minta penawaran', 'Ask for a quote'),
        notify: L('Kabari saya saat rilis', 'Tell me when it ships'), open: L('Buka situs', 'Open site'), copy: L('Salin', 'Copy'), copied: L('Tersalin', 'Copied'),
        sendMail: L('Kirim lewat email', 'Send by email'), copyBrief: L('Salin ringkasan', 'Copy the brief'), askLabo: L('Tanya Labo dulu', 'Ask Labo first')
      },
      lbl: {
        from: L('mulai', 'from'), duration: L('Durasi', 'Duration'), forWho: L('Untuk', 'For'), limits: L('Batasan', 'Limits'), example: L('Contoh hasil', 'Example'),
        context: L('Konteks', 'Context'), problem: L('Masalah', 'Problem'), approach: L('Pendekatan', 'Approach'), arch: L('Alur data', 'Data flow'), qa: L('Pertanyaan yang biasa diajukan manajer', 'Questions managers usually ask'), stack: L('Teknologi', 'Stack'), status: L('Status', 'Status'), data: L('Catatan data', 'Data note'),
        built: L('Sudah dibangun', 'Built'), progress: L('Sedang dibangun', 'In progress'), research: L('Riset', 'Research'), planned: L('Direncanakan', 'Planned'),
        prep: L('Sedang disiapkan', 'In preparation'), wip: L('Sedang dibangun', 'In progress'), price: L('Harga', 'Price'), product: L('Produk', 'Product'), no: L('No', 'No'), cap: L('Kemampuan', 'Capability'), evidence: L('Bukti', 'Evidence'), level: L('Tingkat', 'Level'),
        year: L('Tahun', 'Year'), what: L('Peran', 'Role'), demoNote: L('Demo memakai data sintetis', 'Demo runs on synthetic data'), priceNote: L('Daftar harga lengkap ada di halaman Harga, dibuka saat Anda membutuhkannya.', 'The full price list lives on the Prices page, whenever you need it.'),
        idr: L('', ''),
        site: L('Situs resmi', 'Official site')
      },
      form: {
        name: L('Nama', 'Name'), org: L('Perusahaan / usaha', 'Company / business'), topic: L('Yang ingin dibereskan', 'What needs fixing'), msg: L('Ceritakan singkat', 'Tell me briefly'),
        ph: L('Contoh: laporan produksi harian masih diketik ulang dari 12 mesin, makan 2 jam sehari.', 'Example: the daily production report is retyped from 12 machines and takes 2 hours a day.'),
        topics: [L('Dashboard produksi / OEE', 'Production / OEE dashboard'), L('Otomasi Excel atau laporan', 'Excel or report automation'), L('Struktur Bill of Material / perubahan engineering', 'BOM structure / engineering changes'), L('Analisis robot pengelasan atau mesin', 'Welding robot or machine analysis'), L('Estimasi biaya dan waktu proses', 'Cost and process-time estimation'), L('Rekrutmen / peluang kerja', 'Hiring / a job opportunity'), L('Produk LABORU', 'LABORU products'), L('Lainnya', 'Something else'), L('Rapikan bengkel / UMKM (5S)', 'Workshop / small business tidy-up (5S)'), L('Persiapan audit ISO', 'ISO audit preparation'), L('LABORU ERP untuk bengkel', 'LABORU ERP for workshops'), L('Smart monitoring mesin', 'Smart machine monitoring'), L('Reverse engineering part / jig', 'Part / jig reverse engineering')],
        emailLbl: L('Atau tulis langsung ke', 'Or write directly to'), need: L('Isi nama dan ceritanya dulu, ya.', 'Add your name and a short description first.'),
        subject: L('Pesan dari situs portofolio', 'Message from the portfolio site')
      },
      foot: {
        note: L('Semua demo memakai data sintetis. Tidak ada data, gambar kerja, atau nama part dari perusahaan mana pun.', 'All demos run on synthetic data. No data, drawings or part names from any company are used.'),
        top: L('Kembali ke atas', 'Back to top')
      }
    },

    /* ---------------- masalah -> bukti ---------------- */
    problems: [
      { q: L('“Customer minta lebih cepat. Bisa atau tidak, dan harganya harus naik berapa?”', '“The customer wants it sooner. Can we do it, and how much more should we charge?”'),
        a: L('Riwayat proyek dan jumlah orang yang benar-benar hadir hari ini dipakai untuk menjawab: berapa hari, berapa biaya, dan berapa tambahan harga kalau dipercepat.', 'Past projects and the people actually present today answer it: how many days, what it costs, and how much more to charge for a rush.'), to: 'work-system' },
      { q: L('“Drawing sudah direvisi, tapi barangnya belum sampai gudang. Nyangkut di mana?”', '“The drawing was revised, but the part still hasn’t reached the warehouse. Where is it stuck?”'),
        a: L('Satu papan yang menunjukkan perubahan itu sedang di meja siapa, sudah berapa hari, dan apa yang perlu diputuskan di rapat minggu ini.', 'One board showing whose desk the change is on, for how many days, and what this week’s meeting needs to decide.'), to: 'bom-engineering' },
      { q: L('“Bikin MBOM dari EBOM itu makan setengah hari di Excel, setiap model.”', '“Turning the EBOM into an MBOM eats half a day in Excel, for every model.”'),
        a: L('Aturan make, buy, dan phantom cukup ditulis sekali. Setelah itu MBOM keluar dalam hitungan detik, dan setiap baris ada alasannya.', 'Write the make, buy and phantom rules once. After that the MBOM comes out in seconds, and every line says why.'), to: 'bom-engineering' },
      { q: L('“Robot las sering berhenti. Tapi kalau ditanya penyebab terbesarnya, jawaban tiap orang beda.”', '“Our welding robots stop a lot. Ask for the biggest cause and everyone gives a different answer.”'),
        a: L('Log alarm diolah jadi OEE dan urutan penyebab berhenti menurut jam yang hilang, ditambah perkiraan kapan consumable perlu diganti.', 'Alarm logs become OEE and a ranking of stop causes by hours lost, plus a forecast of when consumables need changing.'), to: 'robot-welding' }
    ],

    cases: [
      {
        id: 'work-system', demo: 'demos/work-system/index.html', img: 'assets/img/case-work-system', name: 'LABORU Work System',
        title: L('Satu sistem dari order masuk sampai uang diterima', 'One system from incoming order to cash received'),
        kicker: L('Klien uji coba pertama · pabrik peralatan material handling', 'First trial client · material-handling equipment plant'),
        summary: L('Enam belas tahap, dari inquiry sampai pembayaran, dipegang 16 bagian berbeda. Jam masuk karyawan ikut menentukan kapasitas hari itu, kapasitas menentukan jadwal, dan jadwal menentukan kapan uang masuk. Di atasnya ada estimasi harga untuk nego, meeting mingguan, persiapan audit ISO, dan WhatsApp untuk orang produksi.', 'Sixteen stages, from inquiry to payment, held by 16 different departments. Clock-in times decide the day’s capacity, capacity decides the schedule, and the schedule decides when money comes in. On top sit price estimates for negotiation, the weekly meeting, ISO audit prep and WhatsApp for the shop floor.'),
        bullets: [L('Absensi cukup jam masuk dan pulang. Pola datang mepet dan tanda lelah terbaca sendiri', 'Attendance needs only clock-in and clock-out. Last-minute arrivals and signs of fatigue show up on their own'), L('Estimasi hari, biaya, dan harga percepatan dari riwayat proyek', 'Days, cost and rush pricing estimated from past projects'), L('Paket dokumen audit ISO 9001 dan 45001 dalam satu klik', 'ISO 9001 and 45001 audit documents in one click')],
        context: L('Pabriknya membuat lifter, conveyor, dan mesin khusus sesuai pesanan. Ada 16 bagian, dari marketing sampai satpam. WiFi cuma ada di area kantor, jadi orang produksi lebih banyak berkabar lewat grup WhatsApp.', 'The plant builds lifters, conveyors and special machines to order. There are 16 departments, from marketing to security. WiFi only reaches the office, so the shop floor mostly talks through WhatsApp groups.'),
        problem: L('Direktur susah menjawab tiga pertanyaan sekaligus: order mana yang berisiko terlambat, kapan uangnya masuk, dan berapa harga yang masih aman kalau customer minta lebih cepat. Datanya sebenarnya ada, cuma tercecer di buku absen, grup WA, dan Excel masing-masing bagian.', 'The director struggled to answer three questions at once: which orders will be late, when the money arrives, and what price is still safe if the customer wants it sooner. The data existed, scattered across the attendance book, WhatsApp groups and each department’s Excel.'),
        approach: [L('Memetakan alur order jadi 16 tahap. Setiap tahap punya pemilik dan durasi standar.', 'Map the order flow into 16 stages, each with an owner and a standard duration.'), L('Meminta input sesedikit mungkin: jam masuk, jam pulang, dan satu klik “selesai” per tahap (bisa lewat WA).', 'Ask for as little input as possible: clock-in, clock-out and one “done” click per stage (WhatsApp works too).'), L('Menghitung sisanya: kondisi orang, kapasitas tiap bagian, jadwal, hambatan antarbagian, dan arus kas.', 'Compute the rest: people’s condition, each department’s capacity, the schedule, cross-department blockers and cash flow.'), L('Memakai riwayat proyek untuk nego: harga normal, batas bawah, dan opsi percepatan lengkap dengan biayanya.', 'Use project history for negotiation: a normal price, a floor, and rush options with their cost.'), L('Menjalankan di server lokal pabrik (NAS), jadi datanya tidak keluar gedung.', 'Run it on the plant’s own server (a NAS), so the data stays in the building.')],
        arch: [L('Jam masuk & klik selesai (WhatsApp: direncanakan)', 'Clock-in & done clicks (WhatsApp: planned)'), L('Mesin kondisi & kapasitas', 'Condition and capacity engine'), L('Jadwal, kas, hambatan', 'Schedule, cash, blockers'), L('Dashboard, nego, ISO, meeting', 'Dashboard, negotiation, ISO, meeting')],
        qa: [[L('Data dari mana', 'Where the data comes from'), L('Jam masuk karyawan, order, dan klik selesai per tahap. Data awal (karyawan, produk, harga) disiapkan bersama tim.', 'Staff clock-ins, orders and per-stage done clicks. Starting data (staff, products, prices) is set up with your team.')], [L('Siapa yang mengisi', 'Who enters it'), L('Tiap bagian cukup menandai tahapnya selesai. Kapasitas, jadwal, dan kas dihitung sendiri oleh sistem.', 'Each department only marks its stage done. Capacity, schedule and cash are calculated by the system.')], [L('Kalau internet mati', 'If the internet is down'), L('Jalan di server lokal kantor (misalnya NAS), jadi tetap bisa dipakai lewat jaringan kantor.', 'Runs on an office server (a NAS, say), so it keeps working on the office network.')], [L('Cara memeriksa hasil', 'How results are checked'), L('Estimasi hari dan biaya dibandingkan dengan aktual selama uji coba 3 bulan. Hasilnya belum dipublikasikan.', 'Estimated days and cost are compared with actuals during the 3-month trial. Results are not published yet.')]],
        stack: ['HTML', 'CSS', 'JavaScript', 'three.js', 'pdf-lib', 'Node.js', 'WhatsApp Cloud API'],
        status: [[L('Aplikasi lengkap dan server lokal', 'Full app and local server'), 'built'], [L('Uji coba 3 bulan di pabrik klien', '3-month trial at the client plant'), 'progress'], [L('Bot WhatsApp tersambung ke nomor resmi', 'WhatsApp bot on an official number'), 'planned']],
        limits: L('Identitas klien, nama produk, dan semua angka di demo disamarkan atau dibangkitkan acak. Nama karyawan diganti huruf. Tidak ada data asli pabrik.', 'The client’s identity, product names and every number in the demo are masked or randomly generated. Employee names are replaced with letters. No real plant data is used.')
      },
      {
        id: 'robot-welding', demo: 'demos/robot-welding/index.html', img: 'assets/img/case-robot-welding', name: 'Robot Welding Monitoring',
        title: L('Sel robot las dalam 3D, lengkap dengan prediksinya', 'Welding robot cells in 3D, with predictions'),
        kicker: L('Monitoring produksi, 3D & pemeliharaan prediktif', 'Production monitoring, 3D and predictive maintenance'),
        summary: L('Log siklus dan alarm robot las diolah jadi layout pabrik 3D yang hidup, robot 3D yang bisa memutar program las, OEE dan peringkat penyebab berhenti, serta prediksi kapan consumable perlu diganti dan berapa jam stop time minggu depan.', 'Welding robot cycle and alarm logs become a live 3D plant layout, a 3D robot that replays the weld program, OEE and a ranking of stop causes, plus predictions of when consumables need changing and how many stop hours to expect next week.'),
        bullets: [L('Layout pabrik 3D: status tiap robot terlihat langsung di posisinya', '3D plant layout: each robot’s status shown where it stands'), L('Robot 3D + simulasi program las di benda kerja', '3D robot + weld program simulation on the workpiece'), L('Prediksi consumable dan stop time: tiga model dibandingkan dengan galat MAE', 'Consumable and stop-time prediction: three models compared by MAE')],
        context: L('Setiap hari sel robot las menghasilkan riwayat siklus dan alarm. Datanya jarang dibaca karena masih mentah, terpisah per mesin, dan tidak terlihat hubungannya dengan posisi robot di lantai produksi.', 'Welding robot cells produce cycle and alarm history every day. It is rarely read because it is raw, split per machine, and disconnected from where each robot sits on the floor.'),
        problem: L('Semua orang merasa robotnya sering berhenti. Tapi tanpa urutan penyebab, definisi yang disepakati, dan perkiraan ke depan, perbaikan jadi tebak-tebakan dan penggantian consumable selalu terlambat.', 'Everyone feels the robots stop a lot. Without ranked causes, agreed definitions and a look ahead, improvement is guesswork and consumables are always changed too late.'),
        approach: [L('Menyepakati definisi: waktu terencana, operasi, alarm, menunggu.', 'Agree the definitions: planned, operating, alarm and waiting time.'), L('Menempatkan tiap robot di layout 3D, warnanya mengikuti status terakhir.', 'Place every robot in a 3D layout, coloured by its latest status.'), L('Memutar ulang program las pada model robot 3D untuk mengecek jalur dan waktu siklus.', 'Replay the weld program on a 3D robot model to check the path and cycle time.'), L('Memeringkat alarm menurut jam yang hilang, bukan jumlah kejadian.', 'Rank alarms by hours lost, not by event count.'), L('Membandingkan model linear, kuadratik, dan Holt untuk memprediksi umur consumable dan stop time.', 'Compare linear, quadratic and Holt models to predict consumable life and stop time.')],
        arch: [L('Log kontroler robot (CSV / SQL)', 'Robot controller logs (CSV / SQL)'), L('Pembersihan dan agregasi harian', 'Cleaning and daily aggregation'), L('Metrik + model prediksi', 'Metrics + prediction models'), L('Layout 3D, robot 3D, dashboard', '3D layout, 3D robot, dashboard')],
        qa: [[L('Data dari mana', 'Where the data comes from'), L('Log siklus dan alarm dari kontroler robot (CSV / SQL).', 'Cycle and alarm logs from the robot controllers (CSV / SQL).')], [L('Siapa yang mengisi', 'Who enters it'), L('Tidak ada input harian dari operator. Yang disepakati di awal: definisi waktu jalan, stop, alarm, dan menunggu.', 'No daily operator input. Agreed up front: what counts as running, stopped, alarm and waiting.')], [L('Kalau internet mati', 'If the internet is down'), L('Dashboard membaca file log di jaringan pabrik; tidak bergantung pada cloud.', 'The dashboard reads log files on the plant network; no cloud dependency.')], [L('Cara memeriksa hasil', 'How results are checked'), L('Angka dicocokkan dengan log mentah. Model prediksi dibandingkan galatnya (MAE) pada data uji.', 'Figures are reconciled with the raw logs. Prediction models are compared by error (MAE) on test data.')]],
        stack: ['HTML', 'CSS', 'JavaScript', 'three.js', 'SVG', 'SQL', 'Python'],
        status: [[L('Dashboard, layout 3D, robot 3D', 'Dashboard, 3D layout, 3D robot'), 'built'], [L('Prediksi consumable dan stop time (statistik)', 'Consumable and stop-time prediction (statistical)'), 'built'], [L('Model prakiraan umur (LSTM), bagian dari tesis S2', 'Remaining-life model (LSTM), part of my master’s thesis'), 'research']],
        limits: L('Pabrik, lini, dan produk di demo ini fiktif (motor listrik). Semua angka dibangkitkan acak. Nama robot, kode alarm, dan hasil prediksi bukan data pabrik mana pun. Angka hasil kerja nyata tidak saya tampilkan sebelum metode ukurnya terdokumentasi.', 'The plant, lines and product in this demo are fictional (electric motorcycles). Every number is randomly generated. Robot names, alarm codes and predictions are not from any plant. I do not publish real results before the measurement method is documented.')
      },
      {
        id: 'facility-workshop', demo: 'demos/facility-workshop/index.html', img: 'assets/img/case-facility-workshop', name: 'Facility & Workshop',
        title: L('Jig, tooling, dan workshop dalam satu alur', 'Jigs, tooling and the workshop in one flow'),
        kicker: L('Manajemen fasilitas produksi', 'Production facility management'),
        summary: L('Setiap jig dan fasilitas produksi punya riwayat: drawing, approval, kalibrasi, dan work order perbaikan. Drawing bisa dilihat dalam 3D dengan area kritis yang ditandai sebelum disetujui, dan jadwal kalibrasi mengingatkan sendiri sebelum jatuh tempo.', 'Every jig and production facility has a history: drawing, approval, calibration and repair work orders. Drawings open in 3D with critical areas marked before approval, and the calibration schedule warns before anything falls due.'),
        bullets: [L('Approval drawing 3D: area kritis ditandai dan dicek sebelum tanda tangan', '3D drawing approval: critical areas marked and checked before sign-off'), L('Kalibrasi dan masa pakai: jatuh tempo terlihat jauh hari', 'Calibration and service life: due dates visible well ahead'), L('Work order workshop dari permintaan sampai selesai', 'Workshop work orders from request to done')],
        context: L('Jig las, lifting, dan tooling dibuat dan dirawat oleh workshop internal. Drawing, hasil approval, dan catatan kalibrasinya biasanya tersebar di folder, kertas, dan chat.', 'Welding jigs, lifting gear and tooling are built and maintained by an in-house workshop. Their drawings, approvals and calibration records usually live across folders, paper and chat.'),
        problem: L('Saat jig bermasalah, sulit menjawab: drawing revisi mana yang dipakai, kapan terakhir dikalibrasi, dan perbaikannya sedang di tangan siapa.', 'When a jig goes wrong it is hard to say which drawing revision is in use, when it was last calibrated, and who is handling the repair.'),
        approach: [L('Satu kartu per fasilitas: nomor, model, fungsi, lokasi, status.', 'One card per facility: number, model, function, location, status.'), L('Approval drawing dengan tampilan 3D dan daftar area kritis.', 'Drawing approval with a 3D view and a list of critical areas.'), L('Jadwal kalibrasi dan masa pakai yang mengingatkan sebelum jatuh tempo.', 'A calibration and service-life schedule that warns before due dates.'), L('Work order workshop dengan prioritas dan beban kerja per orang.', 'Workshop work orders with priority and workload per person.')],
        arch: [L('Data fasilitas + drawing', 'Facility data + drawings'), L('Approval 3D + area kritis', '3D approval + critical areas'), L('Kalibrasi, masa pakai, WO', 'Calibration, service life, WOs'), L('Ringkasan dan laporan', 'Summary and reports')],
        qa: [[L('Data dari mana', 'Where the data comes from'), L('Daftar fasilitas, drawing, dan catatan kalibrasi yang sekarang tersebar di folder dan kertas.', 'The facility list, drawings and calibration records now spread across folders and paper.')], [L('Siapa yang mengisi', 'Who enters it'), L('Drafter mengunggah drawing; atasan dan manager menyetujui di aplikasi; workshop mengisi work order.', 'Drafters upload drawings; supervisors and managers approve in the app; the workshop fills work orders.')], [L('Kalau internet mati', 'If the internet is down'), L('Aplikasi berjalan offline di browser. Sinkron ke server bersama masih direncanakan.', 'The app runs offline in the browser. Sync to a shared server is still planned.')], [L('Cara memeriksa hasil', 'How results are checked'), L('Riwayat approval dan tanggal kalibrasi bisa ditelusuri per alat. Dampak waktunya belum diukur resmi.', 'Approval history and calibration dates can be traced per tool. Time impact is not formally measured yet.')]],
        stack: ['HTML', 'CSS', 'JavaScript', 'three.js', 'localStorage'],
        status: [[L('Aplikasi offline di browser', 'Offline browser app'), 'built'], [L('Demo publik dengan data contoh', 'Public demo on sample data'), 'built'], [L('Sinkron ke server bersama', 'Sync with a shared server'), 'planned']],
        limits: L('Nomor fasilitas, drawing, nama orang, dan semua angka di demo ini dibangkitkan acak untuk pabrik motor listrik fiktif. Tidak ada data perusahaan.', 'Facility numbers, drawings, people and every number in this demo are generated for a fictional electric-motorcycle plant. No company data is used.')
      },
      {
        id: 'bom-engineering', demo: 'demos/bom-engineering/index.html', img: 'assets/img/case-bom-engineering', name: 'Material & Engineering',
        title: L('Menghitung kebutuhan material dan biaya proses dari data engineering', 'Working out material needs and process cost from engineering data'),
        kicker: L('Material, biaya proses & perubahan engineering', 'Materials, process cost & engineering changes'),
        summary: L('Satu aplikasi untuk tim Engineering: estimasi biaya pengelasan, pengecatan, dan machining langsung dari model 3D part, kebutuhan consumable dan standard time, rapat perubahan engineering mingguan, layout work center 3D, dan struktur material per model.', 'One app for an Engineering team: welding, painting and machining cost estimated straight from the part’s 3D model, consumable needs and standard time, the weekly engineering change meeting, a 3D work-centre layout, and the material structure per model.'),
        bullets: [L('Biaya las, cat, dan machining dihitung dari model 3D', 'Weld, paint and machining cost computed from the 3D model'), L('Consumable dan standard time dibandingkan dengan budget', 'Consumables and standard time compared with budget'), L('Rapat perubahan engineering dengan rekap siap kirim', 'Engineering change meeting with a ready-to-send recap')],
        context: L('Setiap part baru butuh estimasi waktu dan biaya proses sebelum harga dan jadwal bisa ditetapkan. Di saat yang sama, setiap perubahan drawing harus dirapatkan, dan kebutuhan material harus mengikuti cara produk dibuat, bukan hanya cara produk didesain.', 'Every new part needs a process time and cost estimate before price and lead time can be set. Meanwhile every drawing change has to go through a meeting, and material needs must follow how the product is built, not just how it was designed.'),
        problem: L('Estimasi biaya, kebutuhan material, dan status perubahan dikerjakan di file terpisah, bergantung pada satu-dua orang, dan sulit dipertanggungjawabkan ketika angkanya dipertanyakan.', 'Cost estimates, material needs and change status live in separate files, depend on one or two people, and are hard to defend when the numbers are questioned.'),
        approach: [L('Menulis aturan make / buy / phantom sebagai daftar yang bisa dibaca dan dicatat di tiap baris MBOM.', 'Write make / buy / phantom rules as a readable list, recorded on every MBOM line.'), L('Membaca model 3D part untuk menghitung panjang las, luas permukaan cat, dan volume buang machining.', 'Read the part’s 3D model to compute weld length, paint surface area and machining removal volume.'), L('Menyusun layout pabrik 3D dari daftar area dan work center.', 'Build the 3D plant layout from the list of areas and work centres.'), L('Mode rapat: agenda, keputusan, dan rekap siap kirim. Orang tetap yang menekan kirim.', 'Meeting mode: agenda, decisions and a recap ready to send. A person still presses send.')],
        arch: [L('CBOM, EBOM, model 3D part', 'CBOM, EBOM, 3D part models'), L('Mesin aturan + kalkulator proses', 'Rule engine + process calculator'), L('MBOM, estimasi, layout 3D', 'MBOM, estimates, 3D layout'), L('Rapat, rekap, ekspor Excel', 'Meeting, recap, Excel export')],
        qa: [[L('Data dari mana', 'Where the data comes from'), L('File Excel BOM yang sudah dipakai sekarang dan model 3D part.', 'The BOM Excel files already in use, plus 3D part models.')], [L('Siapa yang mengisi', 'Who enters it'), L('Engineer memasukkan file yang sama seperti biasa; aturan make/buy/phantom yang mengubahnya. Hasil keluar lagi sebagai Excel.', 'Engineers load the same files as usual; make/buy/phantom rules transform them. Output goes back out as Excel.')], [L('Kalau internet mati', 'If the internet is down'), L('Berjalan offline di browser, tidak butuh server.', 'Runs offline in the browser, no server needed.')], [L('Cara memeriksa hasil', 'How results are checked'), L('Asumsi tiap hitungan ditampilkan. Akurasi estimasi terhadap waktu aktual masih perlu diuji.', 'Every calculation shows its assumptions. Estimate accuracy against actual time still needs testing.')]],
        stack: ['HTML', 'CSS', 'JavaScript', 'three.js', 'ExcelJS', 'CSV'],
        status: [[L('Alat offline di browser yang membaca dan menulis Excel', 'Offline browser tool that reads and writes Excel'), 'built'], [L('Estimasi proses dari model 3D', 'Process estimates from 3D models'), 'built'], [L('Akurasi estimasi terhadap waktu aktual', 'Estimate accuracy against actual times'), 'research']],
        limits: L('Produk (motor listrik), kode item, aturan, model 3D, dan semua angka di demo ini fiktif. Estimasi proses memakai asumsi tertulis di layar, bukan standar pabrik mana pun.', 'The product (electric motorcycles), item codes, rules, 3D models and every number in this demo are fictional. Process estimates use assumptions shown on screen, not any plant’s standards.')
      }
    ],
    more: [
      { name: L('Tiga alat gratis untuk karyawan pabrik', 'Three free tools for plant staff'), tag: 'Gratis',
        text: L('Design Engineer Harian (drawing, revisi, log jam, kalkulator berat), HRD Absensi (cukup jam masuk dan pulang), dan Marketing Pipeline (inquiry sampai follow-up). Ringan, offline, bisa dipakai terus.', 'Design Engineer Daily (drawings, revisions, hours, weight calculator), HR Attendance (clock-in and clock-out only) and Marketing Pipeline (inquiry to follow-up). Light, offline, free to keep using.'), href: 'demos/work-system/tools/design-engineer.html', cta: 'open' },
      { name: L('Estimasi biaya & waktu proses manufaktur', 'Manufacturing cost and process-time estimation'), tag: 'Costing',
        text: L('Lembar kerja untuk menghitung waktu dan biaya consumable proses pengelasan, machining, painting, dan assembly di proyek baru. Asumsinya tertulis, menjadi bisa ditelusuri ulang.', 'Worksheets that estimate time and consumable cost for welding, machining, painting and assembly on new projects. The assumptions are written down, so they can be traced.'), href: '#kontak', cta: 'ask' },
      { name: L('LABORU: ekosistem produk digital', 'LABORU: a digital product ecosystem'), tag: 'Product',
        text: L('Game produktivitas pixel-art, toolkit Excel/Sheets, ebook, dan sistem dokumen perusahaan. Produk, landing page, dan alur jualannya saya rancang sendiri.', 'A pixel-art productivity game, Excel/Sheets toolkits, ebooks and company document systems. I designed the products, the landing page and the sales flow myself.'), link: 'laboru', cta: 'open' },
      { name: L('Z-ONION: landing page ekspor bawang', 'Z-ONION: an onion export landing page'), tag: 'Web',
        text: L('Identitas merek, katalog, profil perusahaan, dan landing page untuk pembeli luar negeri.', 'Brand identity, catalogue, company profile and a landing page for overseas buyers.'), link: 'zonion', cta: 'open' },
      { name: L('Monitoring robot pengelasan, versi pertama', 'Welding robot monitoring, first version'), tag: 'Dashboard',
        text: L('Dashboard yang menjadi cikal bakal Robot Welding Monitoring. Awalnya Excel interaktif, lalu saya pindahkan ke web.', 'The dashboard Robot Welding Monitoring grew out of. It started as an interactive Excel file before I moved it to the web.'), link: 'robotV1', cta: 'open' },
      { name: L('Labo: asisten tim Engineering', 'Labo: an Engineering team assistant'), tag: 'AI · WIP', wip: true,
        text: L('Asisten lokal untuk tugas-tugas tim Engineering: dari menjawab pertanyaan proses sampai menyiapkan laporan. Datanya tetap di komputer sendiri.', 'A local assistant for Engineering team tasks, from answering process questions to drafting reports. The data stays on the local machine.') }
    ],

    /* ---------------- produk ---------------- */
    featured: {
      name: 'LABORU Level Up', img: 'assets/img/laboru-lobby.webp', img2: 'assets/img/laboru-quest.webp',
      text: L('Sistem naik level untuk karyawan. Tugas menjadi quest, kebiasaan dilacak, uang dicatat. Dimainkan seperti game kantor pixel, offline di Android, iPhone, dan laptop.', 'A level-up system for employees. Tasks become quests, habits are tracked, money is logged. It plays like a pixel office game, offline on Android, iPhone and laptop.'),
      tiers: [{ k: 'core', name: 'Core', sub: L('Sistem pribadi: kerja, kebiasaan, keuangan', 'Personal system: work, habits, money') }, { k: 'ultimate', name: 'Ultimate', sub: L('Core + versi PRO, ebook, dan sistem perusahaan', 'Core + PRO version, ebooks and company systems') }],
      cta: L('Coba demo dan lihat paket', 'Try the demo and see the packages')
    },
    products: [
      { k: 'r07', name: 'Company Preparation System', img: 'assets/img/laboru-hub.webp', who: L('Pemilik usaha, tim QA', 'Business owners, QA teams'), text: L('Hub dokumen perusahaan: SOP, document control, audit & CAPA, procurement, KPI.', 'A company document hub: SOPs, document control, audit and CAPA, procurement, KPIs.') },
      { k: 'r08', name: 'Company Improvement System', who: L('Pemimpin tim', 'Team leads'), text: L('Kerangka perbaikan perusahaan dengan roadmap 90 hari.', 'A company improvement framework with a 90-day roadmap.') },
      { k: 'r09', name: 'Ebook From Zero to Financial Freedom Vol.1', img: 'assets/img/laboru-ebook.webp', who: L('Karyawan', 'Employees'), text: L('Ensiklopedia pixel-art tentang membangun ulang diri dan keuangan.', 'A pixel-art encyclopedia on rebuilding yourself and your finances.') },
      { k: 'entry_work', name: 'Entry · Work Toolkit', who: L('Karyawan', 'Employees'), text: L('Toolkit Excel & Google Sheets untuk pekerjaan dan karier.', 'An Excel and Google Sheets toolkit for work and career.') },
      { k: 'entry_habit', name: 'Entry · Habit Toolkit', who: L('Siapa saja', 'Anyone'), text: L('Pelacak kebiasaan dan tugas mingguan.', 'A habit and weekly task tracker.') },
      { k: 'entry_finance', name: 'Entry · Finance Toolkit', who: L('Siapa saja', 'Anyone'), text: L('Anggaran, pelunasan utang, dan pencatatan aset.', 'Budgeting, debt payoff and asset tracking.') },
      { k: 'r01', name: 'CV ATS Pack (180 template)', who: L('Pencari kerja', 'Job seekers'), text: L('Template CV ramah ATS.', 'ATS-friendly CV templates.') },
      { k: 'r02', name: 'Creative CV & Portfolio Pack (360 template)', who: L('Pencari kerja', 'Job seekers'), text: L('CV kreatif dan template portofolio.', 'Creative CVs and portfolio templates.') },
      { k: 'r03', name: 'Cover Letter & Email Lamaran Pack (360 template)', who: L('Pencari kerja', 'Job seekers'), text: L('Surat lamaran dan badan email siap pakai.', 'Ready-to-use cover letters and application emails.') },
      { k: 'r05', name: 'LABO Asisten (Companion App)', who: L('Siapa saja', 'Anyone'), text: L('Peliharaan virtual yang menemani rutinitas harian.', 'A virtual pet that keeps your daily routine company.') },
      { k: 'r06', name: 'Ebook Level Up Diri', who: L('Karyawan', 'Employees'), text: L('Panduan pengembangan diri bergaya pixel.', 'A pixel-style self-development guide.') },
      { k: 'upgrade', name: 'Upgrade Core → Ultimate', who: L('Pemilik Core', 'Core owners'), text: L('Naik ke Ultimate tanpa membeli ulang.', 'Move up to Ultimate without buying again.') }
    ],
    homeProducts: ['r07', 'r08'],
    /* Produk sistem perusahaan yang punya demo dashboard */
    showcase: [
      { k: 'ws', name: L('LABORU Work System: Pabrik Terhubung', 'LABORU Work System: Connected Plant'), img: 'assets/img/g/ws-overview.webp', demo: 'demos/work-system/index.html', priceTxt: L('Lihat harga', 'See prices'), href: 'harga/#ws',
        text: L('Untuk pabrik make-to-order yang semua bagiannya ingin tersambung: order, absensi, gudang, keuangan, meeting, dan dokumen ISO. Input dibuat sesedikit mungkin, olahannya yang banyak. Bisa jalan di server lokal, dan orang produksi cukup pakai WhatsApp.', 'For make-to-order plants that want every department connected: orders, attendance, warehouse, finance, meetings and ISO documents. Input is kept minimal; the processing does the heavy lifting. It runs on a local server, and the shop floor only needs WhatsApp.'),
        bullets: [L('Estimasi harga & jadwal: hari kerja, biaya, harga normal, batas bawah, harga percepatan', 'Price & lead-time estimate: days, cost, normal price, floor and rush price'), L('Kondisi orang dari jam masuk/pulang → kapasitas → jadwal → kas', 'People’s condition from clock-in/out → capacity → schedule → cash'), L('Meeting mingguan, timeline zoom, produk 3D, paket audit ISO 1 klik', 'Weekly meeting, zoomable timeline, 3D products, one-click ISO pack'), L('Tiga alat gratis untuk Design Engineer, HRD, dan Marketing', 'Three free tools for Design Engineers, HR and Marketing')] },
      { k: 'erp', name: L('LABORU ERP: Workshop Naik Kelas', 'LABORU ERP: Workshop Level-Up'), img: 'assets/img/g/erp-order.webp', demo: 'demos/laboru-erp/index.html', priceTxt: L('Lihat harga', 'See prices'), href: 'harga/#erp',
        text: L('Pengelolaan bengkel dan manufaktur kecil–menengah dari order masuk sampai serah terima. Pilih barang dari katalog, bahan dan langkah kerja langsung terurai, estimasi jadwal memperhitungkan proyek yang sedang jalan, lalu setiap tahap butuh foto dan checksheet. WhatsApp jadi jalur perintah dan laporan.', 'Workshop and small-manufacturer management from incoming order to hand-over. Pick from the catalogue, materials and work steps break down instantly, schedules account for running projects, and every stage needs a photo and checklist. WhatsApp carries the instructions and reports.'),
        bullets: [L('Katalog → bahan → langkah kerja & waktu, HPP dan harga saran otomatis', 'Catalogue → materials → work steps and time, automatic cost and suggested price'), L('Enam strategi jadwal (paralel, lembur terukur, sisip, subkon, express) dengan toleransi PERT untuk negosiasi', 'Six schedule strategies (parallel, measured overtime, priority, subcontract, express) with PERT tolerance for negotiation'), L('PO otomatis dari stok minimum, QC incoming–akhir, surat jalan, BAST, dokumen ISO 9001', 'Automatic POs from minimum stock, incoming-to-final QC, delivery notes, hand-over, ISO 9001 documents'), L('Tim & keahlian, penyusutan alat real time, umur pakai konsumabel dari laporan mandor', 'Team and skills, real-time tool depreciation, consumable life from foreman reports')] },
      { k: 'r07', name: L('Persiapan Audit ISO 9001 / 45001', 'ISO 9001 / 45001 Audit Preparation'), img: 'assets/img/g/iso-overview.webp', demo: 'demos/iso-ready/index.html',
        text: L('Checklist klausul 4–10 untuk dua standar, register dokumen, temuan audit internal dengan CAPA, dan hitung mundur ke audit. Termasuk dalam Company Preparation System.', 'Clause 4–10 checklists for both standards, a document register, internal audit findings with CAPA, and a countdown to the audit. Part of the Company Preparation System.'),
        bullets: [L('Kesiapan per klausul dan per standar', 'Readiness per clause and per standard'), L('Daftar dokumen wajib dan statusnya', 'Required documents and their status'), L('Temuan mayor, minor, OFI sampai ditutup', 'Major, minor and OFI findings through to closure')] },
      { k: 'r08', name: L('Optimasi Perusahaan', 'Company Optimisation'), img: 'assets/img/g/op-overview.webp', demo: 'demos/optimasi/index.html',
        text: L('Audit 5S per area, register kaizen (mengurangi langkah kerja, menurunkan biaya, hemat energi), kalkulator biaya per unit, serta energi dan emisi CO₂. Termasuk dalam Company Improvement System.', 'Area 5S audits, a kaizen register (process reduction, cost reduction, energy saving), a unit-cost calculator, plus energy and CO₂. Part of the Company Improvement System.'),
        bullets: [L('Skor 5S yang bisa dinilai ulang kapan saja', '5S scores you can re-rate any time'), L('Sebelum dan sesudah untuk tiap perbaikan', 'Before and after for every improvement'), L('Biaya per unit dengan asumsi tertulis', 'Unit cost with written assumptions')] }
    ],
    pipeline: [
      { name: 'Change Board Starter', text: L('Template papan perubahan engineering untuk pabrik kecil dan menengah.', 'An engineering-change board template for small and mid-size plants.') },
      { name: 'OEE Dashboard Starter', text: L('Template Excel/Sheets untuk OEE, stop time, dan pareto alarm.', 'An Excel/Sheets template for OEE, stop time and alarm Pareto.') },
      { name: 'MBOM Rule Kit', text: L('Generator MBOM dengan aturan yang bisa disesuaikan sendiri.', 'An MBOM generator with rules you can edit yourself.') }
    ],

    /* ---------------- jasa ---------------- */
    services: [
      { id: 'monitor', demo: 'demos/robot-welding/index.html', tier: 'premium', home: true, name: L('Monitoring Produksi & Mesin', 'Production & Machine Monitoring'), idr: 12000000, usd: 900, time: L('3–6 minggu', '3–6 weeks'),
        who: L('Pabrik dan supplier yang ingin melihat kondisi mesin tanpa keliling lantai produksi', 'Plants and suppliers that want machine status without walking the floor'),
        problem: L('Mesin berhenti baru ketahuan saat target sudah lewat, dan rapat pagi masih berdebat soal angka.', 'Stops are noticed only after the target is missed, and the morning meeting still argues about numbers.'),
        get: [L('Pengambilan data dari input operator, PLC/robot, atau sensor sederhana', 'Data capture from operator input, PLC/robot, or simple sensors'), L('Dashboard OEE, stop time, alarm, dan energi per unit', 'A dashboard for OEE, stop time, alarms and energy per unit'), L('Peringatan saat mesin berhenti melewati batas yang disepakati (kanal notifikasi dipilih bersama)', 'Alerts when a machine stops past an agreed limit (notification channel chosen together)'), L('Definisi metrik tertulis dan pelatihan tim', 'Written metric definitions and team training')],
        limits: L('Harga untuk satu lini sampai 10 mesin. Perangkat sensor/gateway dibeli terpisah sesuai kondisi mesin.', 'Priced for one line up to 10 machines. Sensors/gateways are bought separately to suit the machines.') },
      { id: 'reverse', tier: 'entry', home: true, name: L('Pembuatan Ulang Part & Jig', 'Part & Jig Remaking'), idr: 1500000, usd: 110, per: L('per part sederhana', 'per simple part'), time: L('3–7 hari kerja', '3–7 working days'),
        who: L('Workshop, supplier, dan bagian maintenance yang punya part atau jig tanpa gambar', 'Workshops, suppliers and maintenance teams with parts or jigs that have no drawing'),
        problem: L('Part lama rusak atau mau dibuat ulang, tapi gambarnya tidak ada dan ukurannya hanya di kepala orang.', 'An old part broke or must be remade, but there is no drawing and the sizes live in someone’s head.'),
        get: [L('Pengukuran ulang (alat ukur presisi atau hasil scan Anda)', 'Re-measurement (precision gauges or your scan)'), L('Model 3D dan gambar kerja 2D berdimensi dan bertoleransi', 'A 3D model and a dimensioned, toleranced 2D drawing'), L('Rekomendasi material dan proses (las, CNC, potong)', 'Material and process recommendations (welding, CNC, cutting)'), L('Estimasi biaya buat ulang', 'A remake cost estimate')],
        limits: L('Part kompleks (cetakan, permukaan bebas) dihitung setelah dilihat. Scan 3D pihak ketiga tidak termasuk.', 'Complex parts (moulds, free-form surfaces) are quoted after inspection. Third-party 3D scanning is not included.') },
      { id: 'ws', priceNote: L('Atau beli putus Rp50.000.000 dengan maintenance opsional.', 'Or a one-off purchase of Rp50,000,000 with optional maintenance.'), demo: 'demos/work-system/index.html', tier: 'premium', name: L('LABORU Work System: Pabrik Terhubung', 'LABORU Work System: Connected Plant'), idr: 5000000, usd: 330, per: L('per bulan', 'a month'), time: L('Uji coba gratis 3 bulan', '3-month free trial'),
        who: L('Pabrik make-to-order dengan 20–60 karyawan: fabrikasi, permesinan, peralatan', 'Make-to-order plants with 20–60 people: fabrication, machining, equipment'),
        problem: L('Order, absensi, gudang, keuangan, dan dokumen ISO jalan sendiri-sendiri. Akibatnya sulit tahu order mana yang akan telat dan kapan uang masuk.', 'Orders, attendance, warehouse, finance and ISO documents each run on their own, so it is hard to know which orders will be late and when cash arrives.'),
        get: [L('Aplikasi lengkap untuk semua bagian, dipasang di server lokal (misalnya NAS)', 'The full app for every department, installed on a local server (a NAS, for example)'), L('Estimasi & nego by data, meeting mingguan, paket audit ISO 9001 dan 45001', 'Data-driven estimates and negotiation, weekly meeting, ISO 9001 and 45001 pack'), L('Agen WhatsApp untuk orang produksi', 'A WhatsApp agent for the shop floor')],
        limits: L('Biaya WhatsApp API dari Meta dibayar terpisah. Data awal (karyawan, produk, harga) disiapkan bersama tim Anda. Setelah uji coba, semua data tetap bisa diunduh.', 'Meta’s WhatsApp API fees are billed separately. Starting data (staff, products, prices) is prepared with your team. After the trial, all data can still be downloaded.') },
      { id: 'erp', demo: 'demos/laboru-erp/index.html', tier: 'standard', home: true, name: L('LABORU ERP: Workshop Naik Kelas', 'LABORU ERP: Workshop Level-Up'), idr: 9500000, usd: 650, time: L('3–4 minggu', '3–4 weeks'),
        who: L('Pemilik/manajer bengkel, workshop fabrikasi, manufaktur skala kecil–menengah', 'Owners and managers of workshops and small-to-mid manufacturers'),
        problem: L('Order tidak pernah ditolak, tapi sulit memilih mana yang didahulukan, estimasi dan harga tidak terukur, progres harus ditanya terus ke mandor lewat WhatsApp.', 'Every order gets accepted, yet it is hard to prioritise, estimates and prices are not measured, and progress means chasing the foreman on WhatsApp.'),
        get: [L('Katalog, resep bahan, dan langkah kerja bengkel Anda dimasukkan ke LABORU ERP', 'Your catalogue, material recipes and work steps loaded into LABORU ERP'), L('Data pekerja, keahlian, alat, dan stok standar disesuaikan', 'Workers, skills, tools and standard stock set up'), L('Template pesan WhatsApp untuk mandor, pekerja, pemasok, dan pelanggan', 'WhatsApp templates for foreman, workers, suppliers and customers'), L('Alur dokumen ISO 9001 dan dua sesi pelatihan', 'An ISO 9001 document flow and two training sessions')],
        limits: L('Versi saat ini menyimpan data di perangkat (ekspor/impor untuk cadangan). Bot WhatsApp otomatis dan multi-pengguna online dihitung sebagai tahap lanjutan.', 'This version stores data on the device (export/import for backup). An automatic WhatsApp bot and online multi-user setup are quoted as a next phase.') },
      { id: 'review', demo: 'demos/optimasi/index.html#ringkasan', tier: 'entry', home: true, name: L('Bedah Data Produksi', 'Production Data Review'), idr: 1500000, usd: 95, time: L('3–5 hari kerja', '3–5 working days'),
        who: L('Pabrik atau bengkel yang laporannya masih manual', 'Plants and workshops still reporting by hand'),
        problem: L('Anda tahu laporannya makan waktu, tapi belum tahu mulai dari mana.', 'You know reporting eats time, but not where to start.'),
        get: [L('Memo temuan 2–3 halaman dari file yang Anda kirim', 'A 2–3 page findings memo from the files you send'), L('Daftar perbaikan berurut prioritas, plus perkiraan waktu dan biaya', 'A prioritised fix list with time and cost estimates'), L('Satu sesi tanya jawab 45 menit', 'One 45-minute Q&A call')],
        limits: L('Belum termasuk membuat alatnya. Biayanya dipotong jika Anda lanjut ke proyek.', 'Building the tool is not included. The fee is credited if you continue to a project.') },
      { id: 'umkm', demo: 'demos/optimasi/index.html#5s', tier: 'entry', home: true, name: L('Rapikan Bengkel: 5S & Visual Kerja', 'Workshop Tidy-up: 5S & Visual Work'), idr: 2500000, usd: 160, time: L('1–2 minggu', '1–2 weeks'),
        who: L('UMKM, bengkel pengelasan dan fabrikasi, workshop kecil', 'Small businesses, welding and fabrication shops'),
        problem: L('Alat sering dicari, urutan kerja hanya ada di kepala satu orang, dan pelanggan menunggu tanpa kabar.', 'Tools go missing, the work sequence lives in one person’s head, and customers wait without updates.'),
        get: [L('Cek 5S dari foto/video, plus satu kunjungan akhir pekan (Jabodetabek)', 'A 5S check from photos/video, plus one weekend visit (Greater Jakarta)'), L('Usulan tata letak dan label visual siap cetak', 'A layout proposal and print-ready visual labels'), L('Checksheet harian dan SOP satu halaman per pekerjaan', 'Daily checksheets and one-page SOPs per job'), L('Papan status order sederhana di Google Sheets', 'A simple order-status board in Google Sheets')],
        limits: L('Kunjungan di luar Jabodetabek dihitung terpisah. Barang dan rak tidak termasuk.', 'Visits outside Greater Jakarta are quoted separately. Shelving and materials are not included.') },
      { id: 'dashboard', demo: 'demos/robot-welding/index.html', tier: 'standard', home: true, name: L('Dashboard Produksi / OEE', 'Production / OEE Dashboard'), idr: 6000000, usd: 450, time: L('2–3 minggu', '2–3 weeks'), ex: 'robot-welding',
        who: L('Tim produksi, maintenance, Engineering', 'Production, maintenance and Engineering teams'),
        problem: L('Angka harian ada, tapi tidak pernah menjadi gambar yang dibaca di rapat pagi.', 'The daily numbers exist, but never become a picture the morning meeting reads.'),
        get: [L('Lembar input yang mengikuti cara tim mencatat sekarang', 'An input sheet that follows how the team records today'), L('Dashboard OEE, stop time, dan peringkat penyebab', 'A dashboard for OEE, stop time and ranked causes'), L('Definisi metrik tertulis yang disepakati', 'Written, agreed metric definitions'), L('Panduan penggunaan dan 30 hari perbaikan', 'A user guide and 30 days of fixes')],
        limits: L('Untuk satu lini atau maksimal 15 mesin. Pengambilan data otomatis dari mesin dihitung terpisah.', 'For one line or up to 15 machines. Automatic data capture from machines is quoted separately.') },
      { id: 'automation', demo: 'demos/optimasi/index.html#kaizen', tier: 'standard', home: true, name: L('Otomasi Excel / Google Sheets', 'Excel / Google Sheets Automation'), idr: 3500000, usd: 250, time: L('1–2 minggu per alur', '1–2 weeks per workflow'),
        who: L('Admin produksi, PPIC, engineering', 'Production admin, PPIC, engineering'),
        problem: L('Pekerjaan salin-tempel yang sama diulang tiap hari atau tiap minggu.', 'The same copy-and-paste job is repeated every day or every week.'),
        get: [L('Satu alur kerja yang jalan dengan satu klik atau terjadwal', 'One workflow that runs on a click or on a schedule'), L('Pengecekan kesalahan input', 'Input error checks'), L('Catatan cara kerja supaya tim Anda bisa merawatnya', 'Working notes so your team can maintain it')],
        limits: L('Satu alur per paket. Akses ke sistem lain mengikuti izin yang Anda punya.', 'One workflow per package. Access to other systems depends on the permissions you hold.') },
      { id: 'iso', demo: 'demos/iso-ready/index.html', tier: 'standard', name: L('Persiapan Audit ISO 9001 / 45001', 'ISO 9001 / 45001 Audit Preparation'), idr: 5000000, usd: 380, time: L('3–4 minggu', '3–4 weeks'),
        who: L('Pabrik kecil-menengah yang mau sertifikasi atau perpanjangan', 'Small and mid-size plants certifying or renewing'),
        problem: L('Audit tinggal beberapa minggu, dokumennya masih tersebar di banyak folder.', 'The audit is weeks away and the documents are scattered across folders.'),
        get: [L('Cek celah terhadap klausul standar', 'A gap check against the standard’s clauses'), L('Daftar dokumen yang kurang, plus templatnya', 'A list of missing documents, with templates'), L('Simulasi audit internal dan daftar temuan', 'A mock internal audit and a findings list')],
        limits: L('Saya bukan lembaga sertifikasi. Keputusan lulus tetap di auditor.', 'I am not a certification body. The pass decision stays with the auditor.') },
      { id: 'change', demo: 'demos/bom-engineering/index.html', tier: 'standard', name: L('Papan Perubahan Engineering', 'Engineering Change Board'), idr: 7500000, usd: 600, time: L('2–3 minggu', '2–3 weeks'), ex: 'bom-engineering',
        who: L('Engineering, PPIC, procurement', 'Engineering, PPIC, procurement'),
        problem: L('Tidak jelas perubahan drawing sedang ditunggu siapa.', 'Nobody can tell who a drawing change is waiting on.'),
        get: [L('Papan kasus yang membaca sheet rapat Anda', 'A case board that reads your meeting sheet'), L('Waktu standar per departemen dan tanda terlambat', 'Standard times per department and late flags'), L('Mode rapat dan rekap otomatis', 'Meeting mode and an automatic recap')],
        limits: L('Tanpa integrasi ERP. Email tetap dikirim oleh orang.', 'No ERP integration. Emails are still sent by a person.') },
      { id: 'costing', demo: 'demos/optimasi/index.html#biaya', tier: 'standard', name: L('Model Estimasi Biaya & Waktu Proses', 'Cost & Process-Time Model'), idr: 6000000, usd: 450, time: L('2–3 minggu', '2–3 weeks'),
        who: L('Bengkel fabrikasi, tim estimasi', 'Fabrication shops, estimating teams'),
        problem: L('Penawaran dihitung berdasarkan perkiraan, dan selisih dengan biaya aktual baru terlihat di akhir.', 'Quotes are built on guesses, and the gap to actual cost only shows at the end.'),
        get: [L('Kalkulator biaya pengelasan, fabrikasi, painting, atau assembly', 'A cost calculator for welding, fabrication, painting or assembly'), L('Asumsi yang tertulis dan bisa diubah', 'Written assumptions you can change'), L('Perbandingan estimasi dengan aktual', 'An estimate-versus-actual comparison')],
        limits: L('Tarif dan data waktu dari Anda. Saya tidak memakai data dari tempat lain.', 'Rates and time data come from you. I do not use data from anywhere else.') },
      { id: 'bom', demo: 'demos/bom-engineering/index.html', tier: 'premium', name: L('Struktur Bill of Material & Generator MBOM', 'BOM Structuring & MBOM Generator'), idr: 12000000, usd: 900, time: L('3–5 minggu', '3–5 weeks'), ex: 'bom-engineering',
        who: L('Production engineering, PPIC', 'Production engineering, PPIC'),
        problem: L('Konversi EBOM ke MBOM bergantung pada satu-dua orang.', 'EBOM-to-MBOM conversion depends on one or two people.'),
        get: [L('Aturan make/buy/phantom Anda, ditulis dan diurutkan', 'Your make/buy/phantom rules, written down and ordered'), L('Generator yang membaca dan menulis format Excel Anda', 'A generator that reads and writes your Excel layout'), L('Daftar tinjau untuk baris yang bertentangan', 'A review list for conflicting lines')],
        limits: L('Satu keluarga produk per paket. Aturan disusun bersama orang yang paham proses Anda.', 'One product family per package. Rules are written with the people who know your process.') },
      { id: 'robot', demo: 'demos/robot-welding/index.html', tier: 'premium', name: L('Analitik Robot Pengelasan atau Mesin', 'Welding Robot or Machine Analytics'), idr: 18000000, usd: 1400, time: L('4–8 minggu', '4–8 weeks'), ex: 'robot-welding',
        who: L('Maintenance, production engineering', 'Maintenance, production engineering'),
        problem: L('Waktu berhenti tinggi, tapi penyebab terbesarnya belum pernah diurutkan.', 'Stop time is high, but the biggest causes have never been ranked.'),
        get: [L('Analisis stop time dan alarm dari log yang ada', 'Stop-time and alarm analysis from your existing logs'), L('Dashboard dan register countermeasure', 'A dashboard and a countermeasure register'), L('Prototipe prakiraan umur consumable, jika datanya cukup', 'A consumable-life forecasting prototype, if the data allows')],
        limits: L('Bergantung pada log yang tersedia. Prakiraan masih prototipe, bukan jaminan.', 'Depends on the logs available. The forecast is a prototype, not a guarantee.') },
      { id: 'retainer', demo: 'demos/optimasi/index.html', tier: 'premium', name: L('Pendampingan Bulanan', 'Monthly Support'), idr: 4000000, usd: 300, per: L('per bulan', 'a month'), time: L('Minimal 3 bulan', '3-month minimum'),
        who: L('Klien yang sudah menjalankan satu proyek', 'Clients who have completed one project'),
        problem: L('Alatnya sudah jalan, tapi permintaan terus bertambah.', 'The tool is running, but the requests keep coming.'),
        get: [L('Jatah jam untuk perbaikan dan fitur baru', 'A monthly block of hours for fixes and additions'), L('Ringkasan tertulis tiap akhir bulan', 'A written summary at each month end')],
        limits: L('Jam yang tidak terpakai tidak dibawa ke bulan berikutnya.', 'Unused hours do not roll over.') }
    ],
    tiers: { entry: L('Awal', 'Entry'), standard: L('Standar', 'Standard'), premium: L('Premium', 'Premium') },

    /* ---------------- katalog jasa (Done-For-You) ----------------
       Saya yang mengerjakan, mengajari langsung, atau mendampingi sampai selesai. Tidak ada template untuk dikerjakan sendiri.
       Harga dalam ribu rupiah, urutan: Simple, Standard, Professional, Advanced. null = tidak tersedia.
       plus: true = harga Advanced adalah "mulai dari". last: 'custom' | 'monthly' menggantikan angka Advanced.
       rel: id proyek perusahaan (daftar services) untuk lingkup yang lebih besar. Tambah jasa = tambah satu baris di items. */
    catalog: {
      levels: [
        { k: 'free', n: L('Gratis · Perkenalan', 'Free · Intro'), p: 'Rp0', d: L('Konsultasi 10 menit (perorangan) atau 20 menit (perusahaan), demo, dan rekomendasi awal.', 'A 10-minute consult (individuals) or 20 minutes (companies), a demo of past work and a first recommendation.') },
        { k: 'simple', n: 'Simple', p: L('Rp25–100 rb', 'Rp25–100k'), d: L('Perbaikan kecil, dokumen singkat, atau sesi singkat.', 'Small fixes, a short document or a short session.') },
        { k: 'standard', n: 'Standard', p: L('Rp100–300 rb', 'Rp100–300k'), d: L('Saya kerjakan sampai selesai, hasil siap dipakai.', 'I finish the job; the result is ready to use.') },
        { k: 'pro', n: 'Professional', p: L('Rp300–750 rb', 'Rp300–750k'), d: L('Lebih lengkap: desain, personalisasi, dan pendampingan.', 'More complete: design, personalisation and support.') },
        { k: 'adv', n: 'Advanced', p: L('Rp750 rb–5 jt+', 'Rp750k–5m+'), d: L('Dibuat khusus, diimplementasikan, dan dilatihkan.', 'Custom-built, implemented and trained.') },
        { k: 'ent', n: 'Enterprise', p: L('Sesuai penawaran', 'By quotation'), d: L('Proyek perusahaan, lintas departemen, dan kontrak maintenance.', 'Company projects, cross-department work and maintenance contracts.'), to: 'k-pabrik' }
      ],
      /* isi tiap paket. Kategori kelas memakai 'teach', lainnya 'work'. */
      pkg: {
        work: [
          ['Bantuan singkat atau perbaikan sederhana', 'Hasil dalam bentuk file', '1 kali revisi kecil'],
          ['Saya kerjakan sampai selesai, siap dipakai', 'Penjelasan singkat cara memakai hasilnya', '2 kali revisi'],
          ['Desain dan isi disesuaikan dengan kebutuhan Anda', 'Konsultasi kebutuhan sebelum mulai', 'Pendampingan saat mulai dipakai', 'Revisi sesuai kesepakatan'],
          ['Dibuat khusus dari nol', 'Konsultasi mendalam dan implementasi', 'Training langsung untuk pengguna', 'Pendampingan setelah serah terima']
        ],
        teach: [
          ['Sesi 30–45 menit, satu topik', 'Belajar langsung dari kasus Anda'],
          ['Sesi 60–90 menit', 'Praktik dengan file atau tugas Anda sendiri', 'Catatan ringkas setelah sesi'],
          ['Sesi 2 jam dengan target yang disepakati', 'Latihan terarah dan umpan balik', 'Tanya jawab lewat chat 7 hari'],
          ['Paket beberapa sesi', 'Materi disusun sesuai target Anda', 'Pendampingan sampai bisa mandiri']
        ]
      },
      cats: [
        { k: 'pabrik', n: L('Proyek perusahaan & pabrik', 'Company & plant projects'), d: L('Sistem monitoring, ERP, otomasi, dan audit untuk pabrik, workshop, dan UMKM.', 'Monitoring systems, ERP, automation and audits for plants, workshops and small businesses.'), svc: true },
        { k: 'engineering', n: L('Engineering & manufaktur', 'Engineering & manufacturing'), d: L('Gambar teknik, BOM, SOP, dan analisis produksi per pekerjaan.', 'Technical drawings, BOMs, SOPs and production analysis, per job.') },
        { k: 'office', n: L('Office, data & produktivitas', 'Office, data & productivity'), d: L('Excel, Google Sheets, laporan otomatis, dan presentasi.', 'Excel, Google Sheets, automated reports and presentations.') },
        { k: 'otomasi', n: L('AI & otomasi bisnis', 'AI & business automation'), d: L('Chatbot, otomasi WhatsApp dan email, CRM, dan alat internal.', 'Chatbots, WhatsApp and email automation, CRM and internal tools.') },
        { k: 'website', n: L('Website & digital', 'Websites & digital'), d: L('Portofolio, landing page, company profile, dan web aplikasi.', 'Portfolios, landing pages, company profiles and web apps.') },
        { k: 'karier', n: L('Karier & personal branding', 'Career & personal branding'), d: L('CV, LinkedIn, portofolio, dan persiapan interview.', 'CVs, LinkedIn, portfolios and interview prep.') },
        { k: 'akademik', n: L('Akademik & kreatif', 'Academic & creative'), d: L('Visualisasi riset, poster, infografis, dan format dokumen.', 'Research visuals, posters, infographics and document formatting.'),
          note: 'Khusus dukungan teknis: editing, format, dan visualisasi. Saya tidak menulis tugas, skripsi, atau artikel ilmiah atas nama Anda.' },
        { k: 'kelas', n: L('Kelas privat', 'Private lessons'), d: L('Saya yang mengajar langsung: Excel, AI, AutoCAD, CV, manufaktur.', 'I teach you directly: Excel, AI, AutoCAD, CVs, manufacturing.'), pkg: 'teach',
          note: 'Harga per sesi untuk satu orang. Paket Advanced bisa berisi beberapa sesi. Kelas kelompok dan pelatihan perusahaan dihitung terpisah.' }
      ],
      items: [
        /* engineering */
        { id: 'autocad', c: 'engineering', n: 'Gambar AutoCAD 2D', d: 'Gambar ulang atau rapikan gambar kerja 2D dari sketsa, foto, atau file lama.', u: 'per gambar', p: [50, 150, 300, 750] },
        { id: 'model3d', c: 'engineering', n: 'Model 3D part & assembly', d: 'Model 3D dari gambar 2D, ukuran manual, atau sampel part.', u: 'per part', p: [100, 250, 500, 1000], plus: true, rel: 'reverse' },
        { id: 'techdraw', c: 'engineering', n: 'Gambar teknik lengkap', d: 'Gambar kerja berdimensi, toleransi, dan daftar part siap diproduksi.', u: 'per gambar', p: [50, 150, 350, 750] },
        { id: 'bom-prep', c: 'engineering', n: 'Penyusunan BOM', d: 'Bill of Material rapi dari gambar atau daftar part yang berantakan.', u: 'per produk', p: [100, 250, 500, 1000], plus: true, rel: 'bom' },
        { id: 'mbom', c: 'engineering', n: 'Struktur MBOM', d: 'Ubah EBOM menjadi MBOM sesuai urutan proses dan aturan make/buy Anda.', u: 'per produk', p: [150, 350, 750, 2000], plus: true, rel: 'bom' },
        { id: 'flow', c: 'engineering', n: 'Diagram alir proses', d: 'Alur proses produksi atau administrasi yang mudah dibaca semua orang.', u: 'per alur', p: [100, 250, 500, 1000], plus: true },
        { id: 'sop', c: 'engineering', n: 'Penyusunan SOP', d: 'SOP dan instruksi kerja bergambar, satu halaman per pekerjaan.', u: 'per SOP', p: [100, 250, 500, 1000], plus: true, rel: 'umkm' },
        { id: 'oee', c: 'engineering', n: 'Dashboard OEE', d: 'Dashboard OEE, stop time, dan penyebab berhenti dari data yang sudah Anda catat.', u: 'per dashboard', p: [250, 500, 1000, 3000], plus: true, rel: 'dashboard' },
        { id: 'downtime', c: 'engineering', n: 'Analisis downtime', d: 'Urutkan penyebab mesin berhenti dan usulan tindakannya.', u: 'per mesin/lini', p: [150, 350, 750, 2000], plus: true, rel: 'robot' },
        { id: 'costdown', c: 'engineering', n: 'Analisis pengurangan biaya', d: 'Cari pemborosan di proses dan hitung perkiraan penghematannya.', u: 'per proses', p: [250, 500, 1000], last: 'custom', rel: 'costing' },
        /* office */
        { id: 'formula', c: 'office', n: 'Rumus Excel', d: 'Rumus yang salah, lambat, atau belum ada, saya buatkan dan jelaskan.', u: 'per kasus', p: [25, 75, 150, 300] },
        { id: 'excel-auto', c: 'office', n: 'Otomasi Excel', d: 'Pekerjaan salin-tempel berulang jadi satu klik.', u: 'per alur', p: [75, 200, 400, 750], rel: 'automation' },
        { id: 'excel-dash', c: 'office', n: 'Dashboard Excel', d: 'Ringkasan visual dari data Excel Anda, siap dipakai rapat.', u: 'per dashboard', p: [100, 250, 500, 1000], plus: true },
        { id: 'cleaning', c: 'office', n: 'Perapian data', d: 'Data dobel, format campur, dan kolom berantakan dirapikan.', u: 'per file', p: [50, 150, 300, 500] },
        { id: 'ppt', c: 'office', n: 'Presentasi PowerPoint', d: 'Slide rapi dan mudah dibaca untuk kerja, kampus, atau pitching.', u: 'per presentasi', p: [50, 150, 300, 750] },
        { id: 'word', c: 'office', n: 'Format dokumen Word', d: 'Daftar isi, penomoran, heading, dan tata letak dirapikan.', u: 'per dokumen', p: [35, 100, 200, 400] },
        { id: 'report', c: 'office', n: 'Laporan otomatis', d: 'Laporan harian atau mingguan yang tersusun sendiri dari data mentah.', u: 'per laporan', p: [100, 300, 750, 1500], plus: true, rel: 'automation' },
        { id: 'gsheets', c: 'office', n: 'Sistem Google Sheets', d: 'Form, database, dan rekap di Google Sheets untuk tim kecil.', u: 'per sistem', p: [100, 250, 500, 1000], plus: true },
        /* AI & otomasi */
        { id: 'chatbot', c: 'otomasi', n: 'Chatbot AI', d: 'Chatbot yang menjawab pertanyaan pelanggan dari informasi usaha Anda.', u: 'per bot', p: [150, 350, 750, 2000], plus: true },
        { id: 'wa-auto', c: 'otomasi', n: 'Otomasi WhatsApp', d: 'Balasan otomatis, label pelanggan, dan pengingat pesanan.', u: 'per alur', p: [150, 350, 750, 2000], plus: true,
          note: 'Memakai fitur resmi WhatsApp Business atau API resmi. Biaya API dari Meta dibayar terpisah. Tidak untuk kirim pesan massal ke nomor yang tidak memberi izin.' },
        { id: 'email-auto', c: 'otomasi', n: 'Otomasi email', d: 'Email konfirmasi, tindak lanjut, dan laporan terkirim sendiri.', u: 'per alur', p: [100, 250, 500, 1500], plus: true },
        { id: 'crm', c: 'otomasi', n: 'CRM sederhana', d: 'Daftar pelanggan, status penawaran, dan jadwal tindak lanjut di satu tempat.', u: 'per sistem', p: [250, 500, 1000, 3000], plus: true },
        { id: 'workflow', c: 'otomasi', n: 'Otomasi alur kerja', d: 'Hubungkan form, sheet, email, dan notifikasi supaya tidak diketik ulang.', u: 'per alur', p: [150, 350, 750, 2000], plus: true },
        { id: 'ai-report', c: 'otomasi', n: 'Laporan dengan AI', d: 'Ringkasan laporan dari data mentah dengan bantuan AI, dicek manusia.', u: 'per laporan', p: [150, 350, 750, 2000], plus: true },
        { id: 'tools', c: 'otomasi', n: 'Aplikasi internal', d: 'Aplikasi kecil untuk kebutuhan khusus tim Anda.', u: 'per aplikasi', p: [250, 750, 1500, 5000], plus: true, rel: 'erp' },
        /* website */
        { id: 'web-porto', c: 'website', n: 'Website portofolio', d: 'Website pribadi untuk menunjukkan pengalaman dan hasil kerja.', u: 'per website', p: [150, 300, 500, 1000], plus: true, hot: true },
        { id: 'landing', c: 'website', n: 'Landing page', d: 'Satu halaman untuk satu produk atau promo, dengan tombol WhatsApp.', u: 'per halaman', p: [250, 500, 1000, 2000], plus: true },
        { id: 'compro', c: 'website', n: 'Company profile', d: 'Website profil perusahaan: layanan, portofolio, dan kontak.', u: 'per website', p: [500, 1000, 2000, 5000], plus: true },
        { id: 'web-umkm', c: 'website', n: 'Website UMKM', d: 'Website usaha kecil dengan katalog produk dan pemesanan lewat WhatsApp.', u: 'per website', p: [350, 750, 1500, 3000], plus: true },
        { id: 'web-org', c: 'website', n: 'Website organisasi', d: 'Website komunitas, himpunan, atau acara.', u: 'per website', p: [250, 500, 1000, 2000], plus: true },
        { id: 'web-catalog', c: 'website', n: 'Website katalog', d: 'Katalog produk dengan filter dan halaman detail.', u: 'per website', p: [500, 1000, 2000, 4000], plus: true },
        { id: 'webapp', c: 'website', n: 'Web aplikasi', d: 'Aplikasi berbasis web untuk proses bisnis tertentu.', u: 'per aplikasi', p: [null, 1000, 3000, 5000], plus: true },
        { id: 'web-care', c: 'website', n: 'Perawatan website', d: 'Update isi, perbaikan, dan cek rutin website yang sudah jalan.', u: 'per bulan', p: [50, 150, 300], last: 'monthly' },
        /* karier */
        { id: 'cv', c: 'karier', n: 'Pembuatan CV', d: 'CV baru yang rapi dan sesuai lowongan yang dituju.', u: 'per CV', p: [50, 100, 200, 350], hot: true },
        { id: 'cv-redesign', c: 'karier', n: 'Desain ulang CV', d: 'CV lama dirapikan tampilan dan kalimatnya.', u: 'per CV', p: [35, 75, 150, 250] },
        { id: 'linkedin', c: 'karier', n: 'Optimasi LinkedIn', d: 'Headline, ringkasan, dan pengalaman ditulis ulang supaya mudah ditemukan.', u: 'per profil', p: [50, 125, 250, 400] },
        { id: 'porto-pdf', c: 'karier', n: 'Portofolio PDF', d: 'Portofolio hasil kerja dalam satu file PDF yang mudah dikirim.', u: 'per portofolio', p: [75, 150, 250, 400] },
        { id: 'cover', c: 'karier', n: 'Surat lamaran', d: 'Surat lamaran dan isi email lamaran untuk satu lowongan.', u: 'per surat', p: [35, 75, 125, 200] },
        { id: 'branding', c: 'karier', n: 'Personal branding', d: 'Arah profil, foto, bio, dan contoh postingan untuk LinkedIn atau Instagram.', u: 'per paket', p: [null, 200, 400, 750] },
        { id: 'interview', c: 'karier', n: 'Persiapan interview', d: 'Latihan tanya jawab sesuai posisi, dengan catatan perbaikan.', u: 'per paket', p: [50, 150, 300, 500] },
        /* akademik & kreatif */
        { id: 'research-viz', c: 'akademik', n: 'Visualisasi riset', d: 'Grafik dan diagram dari data penelitian Anda, rapi untuk laporan atau sidang.', u: 'per paket', p: [100, 250, 500, 1000], plus: true },
        { id: 'poster', c: 'akademik', n: 'Poster riset', d: 'Poster ilmiah atau poster lomba dari materi yang sudah Anda tulis.', u: 'per poster', p: [100, 250, 500, 750] },
        { id: 'journal', c: 'akademik', n: 'Ringkasan jurnal', d: 'Ringkasan isi jurnal untuk membantu Anda memahami dan mencari referensi.', u: 'per jurnal', p: [50, 125, 250, 500] },
        { id: 'infographic', c: 'akademik', n: 'Infografis', d: 'Informasi padat dibuat jadi satu gambar yang mudah dibaca.', u: 'per infografis', p: [75, 200, 400, 750] },
        { id: 'proposal-fmt', c: 'akademik', n: 'Format proposal', d: 'Proposal kegiatan atau penelitian dirapikan sesuai pedoman.', u: 'per dokumen', p: [50, 150, 300, 500] },
        { id: 'acad-porto', c: 'akademik', n: 'Portofolio akademik', d: 'Kumpulan karya, prestasi, dan riset untuk beasiswa atau S2.', u: 'per portofolio', p: [100, 250, 500, 1000], plus: true },
        { id: 'biz-proposal', c: 'akademik', n: 'Proposal bisnis', d: 'Proposal penawaran atau kerja sama yang rapi dan meyakinkan.', u: 'per proposal', p: [150, 350, 750, 1500], plus: true },
        /* kelas privat */
        { id: 'c-excel', c: 'kelas', n: 'Kelas Excel', d: 'Dari rumus dasar sampai dashboard, memakai file kerja Anda.', u: 'per sesi', p: [50, 125, 250, 500], hot: true },
        { id: 'c-ai', c: 'kelas', n: 'Kelas AI untuk kerja', d: 'Memakai ChatGPT, Claude, dan Gemini untuk pekerjaan sehari-hari dengan aman.', u: 'per sesi', p: [50, 150, 300, 750] },
        { id: 'c-autocad', c: 'kelas', n: 'Kelas AutoCAD', d: 'Menggambar 2D dari nol sampai gambar kerja.', u: 'per sesi', p: [75, 150, 300, 750] },
        { id: 'c-web', c: 'kelas', n: 'Kelas membuat website', d: 'Membuat dan mengunggah website sendiri sampai online.', u: 'per sesi', p: [75, 200, 400, 1000] },
        { id: 'c-career', c: 'kelas', n: 'Coaching CV, LinkedIn & portofolio', d: 'Menyusun sendiri CV, profil LinkedIn, dan portofolio dengan bimbingan.', u: 'per sesi', p: [50, 150, 300, 500] },
        { id: 'c-mfg', c: 'kelas', n: 'Dasar-dasar manufaktur', d: 'Alur produksi, QC, PPIC, dan istilah pabrik untuk pemula.', u: 'per sesi', p: [75, 200, 400, 1000] },
        { id: 'c-bom', c: 'kelas', n: 'Pelatihan BOM & MBOM', d: 'Membaca dan menyusun BOM serta MBOM.', u: 'per sesi', p: [100, 250, 500, 1500] },
        { id: 'c-oee', c: 'kelas', n: 'Pelatihan OEE & monitoring produksi', d: 'Menghitung OEE dan membaca data produksi untuk rapat.', u: 'per sesi', p: [100, 250, 500, 1500] },
        { id: 'c-data', c: 'kelas', n: 'Kelas analisis data', d: 'Mengolah dan membaca data dengan Excel atau Google Sheets.', u: 'per sesi', p: [75, 200, 400, 1000] },
        { id: 'c-present', c: 'kelas', n: 'Kelas presentasi', d: 'Menyusun slide dan berlatih membawakannya.', u: 'per sesi', p: [50, 150, 300, 750] },
        { id: 'c-research', c: 'kelas', n: 'Kelas alat riset', d: 'Mendeley/Zotero, olah data, dan grafik untuk penelitian.', u: 'per sesi', p: [75, 200, 400, 1000] }
      ]
    },

    /* ---------------- tentang ---------------- */
    story: [
      L('Saya tumbuh di Sidoarjo. Bapak saya welder maintenance di pabrik baja, dan sepulang kerja pun tangannya jarang diam. Gerobak dan mesin arum manisnya dia bikin sendiri, belakangan lapak sprei. Saya sering duduk di sebelahnya, nonton. Mungkin dari situ kebiasaan saya terbentuk: tiap lihat barang, yang pertama terlintas adalah “ini dibuatnya gimana”.',
        'I grew up in Sidoarjo. My dad was a maintenance welder at a steel mill, and even after his shift his hands were rarely still. He built his own cotton-candy cart and machine, and later a bedsheet stall. I used to sit next to him and watch. That is probably where the habit comes from: whenever I see a thing, my first thought is how it was made.'),
      L('Di SMK saya masuk Teknik Pengelasan Kapal. Isinya ternyata bukan cuma ngelas. Kami juga dirotasi ke gambar rancang bangun kapal, konstruksi baja, kelistrikan, interior, sampai permesinan kapal. Ujian kompetensi las saya lulus dengan nilai 95.',
        'At vocational school I took ship welding. It turned out to be more than welding: we rotated through ship design drawing, steel construction, marine electrical, outfitting and marine machinery. I passed the welding competency exam with a score of 95.'),
      L('Saya kuliah di UNESA, tapi kalau jujur, kelas yang paling banyak mengajari saya justru bengkel Garnesa Racing Team. Masuknya sebagai staf chassis, lalu dipercaya jadi General Manager untuk sekitar 50 orang di lima divisi. Caranya sederhana: buku regulasi lomba saya baca sampai habis, tiap divisi saya minta menghitung desainnya sampai simulasi MATLAB, lalu jadwal, anggaran, KPI anggota, dan evaluasi bulanan saya pegang satu per satu. Dari situ saya belajar bahwa mengatur orang juga pekerjaan teknik: butuh data, jadwal, dan evaluasi.',
        'I studied at UNESA, but honestly my best classroom was the Garnesa Racing Team workshop. I joined as chassis staff and was later trusted as General Manager for about 50 people across five divisions. My approach was simple: read the rule book cover to cover, have each division calculate its design down to a MATLAB simulation, then own the schedule, budget, member KPIs and monthly reviews one by one. It taught me that managing people is engineering too: it needs data, a schedule and reviews.'),
      L('Setelah lulus, jalur kerja saya kelihatan acak kalau dibaca di CV: pengawas stockpile batubara, general affair, programmer CNC molding, QC sekaligus MR ISO, lalu production engineer di pabrik alat berat. Tapi kalau disambung, polanya jelas. Saya pernah memegang barang dari bahan mentah, mesin yang membentuknya, inspeksinya, dokumennya, sampai rapat yang memutuskan nasibnya. Itu yang bikin saya gampang nyambung dengan orang lantai produksi maupun orang kantor.',
        'After graduating, my career looks random on a CV: coal stockpile supervisor, general affairs, mould CNC programmer, QC plus ISO management representative, then production engineer at a heavy-equipment plant. Joined up, the pattern is clear. I have handled a product from raw material, through the machine that shapes it, its inspection and its paperwork, to the meeting that decides its fate. That is why I get along with both the shop floor and the office.'),
      L('Sekarang, di luar jam kerja, saya kuliah S2 Teknik Mesin dengan riset predictive maintenance robot las, dan membangun LABORU. Klien uji coba pertamanya pabrik peralatan material handling yang ingin semua bagiannya tersambung, dari order masuk sampai uang diterima. Demonya ada di bawah, dengan identitas dan data yang sudah disamarkan. Pegangan saya masih sama: tidak ada yang tidak bisa dipelajari, tinggal mau atau tidak.',
        'Now, outside working hours, I am doing a master’s in mechanical engineering on welding-robot predictive maintenance, and building LABORU. Its first trial client is a material-handling equipment plant that wanted every department connected, from incoming order to cash received. The demo is below, with the identity and data masked. My rule has not changed: there is nothing you can’t learn; it comes down to whether you want to.')
    ],
    beliefs: [
      L('Pabrik jarang kekurangan data. Yang sering kurang itu bentuknya: datanya ada, tapi tidak bisa langsung dibaca.', 'Plants rarely lack data. What they lack is shape: the data is there, but nobody can read it at a glance.'),
      L('Input boleh sedikit, olahannya yang harus banyak. Orang lapangan tidak punya waktu mengisi form panjang.', 'Keep the input small and the processing big. Shop-floor people have no time for long forms.'),
      L('Rapi dulu, baru cepat. 5S yang benar-benar jalan kelihatan di lantai, bukan di poster dinding.', 'Tidy first, then fast. 5S that really works shows on the floor, not on a wall poster.'),
      L('Mencegah salah lebih murah daripada memeriksa salah. Itu inti poka-yoke, dan berlaku juga untuk form input.', 'Preventing a mistake is cheaper than catching it. That is the heart of poka-yoke, and it applies to input forms too.'),
      L('Kalau dashboard tidak dibuka saat rapat, yang perlu diperbaiki desainnya, bukan orangnya.', 'If a dashboard is not opened in the meeting, fix the design, not the people.'),
      L('Angka tanpa definisi dan periode masih opini.', 'A number without a definition and a period is still an opinion.')
    ],
        /* Riwayat: urut terbaru. o = kunci di daftar org (untuk link situs resmi). */
    timeline: [
      { y: '2024 –', o: 'hcmi', now: true, what: L('Production Engineer', 'Production Engineer'), where: L('Pabrik alat berat, Cikarang', 'Heavy-equipment plant, Cikarang'),
        text: L('Menyusun MBOM proyek dari CBOM dan EBOM, mengestimasi waktu proses dan biaya consumable (pengelasan, machining, painting, assembly), memimpin dua rapat mingguan lintas departemen, dan sejak Juli 2025 mengolah data robot pengelasan menjadi dashboard monitoring.', 'Build project MBOMs from CBOM and EBOM, estimate process time and consumable cost (welding, machining, painting, assembly), run two weekly cross-department meetings, and since July 2025 turn welding robot data into a monitoring dashboard.') },
      { y: '2023 – 2024', o: 'kawamura', what: L('Quality Control & MR ISO', 'Quality Control & ISO Management Rep.'), where: L('Fabrikasi conveyor dan jig, Karawang', 'Conveyor and jig fabrication, Karawang'),
        text: L('Membuat checksheet dan go/no-go gauge, inspeksi incoming, proses, dan assembly. Sebagai management representative, saya menjalankan audit internal sampai mendampingi audit eksternal perpanjangan ISO 9001 dan ISO 45001.', 'Built checksheets and go/no-go gauges; inspected incoming, in-process and final assembly. As management representative I ran internal audits through to the external renewal audit for ISO 9001 and ISO 45001.') },
      { y: '2022', o: 'gen', what: L('CNC Programmer', 'CNC Programmer'), where: L('Molding body motor listrik, Sidoarjo', 'Electric-motorbike body moulds, Sidoarjo'),
        text: L('Membuat program NC dengan Mastercam dan PowerMill untuk core dan cavity molding, setting tool dan titik nol, menjalankan sekaligus merawat mesin CNC.', 'Wrote NC programs in Mastercam and PowerMill for mould cores and cavities, set tools and work zero, ran and maintained the CNC machines.') },
      { y: '2021 – 2022', o: 'drb', what: L('Pengawas Stockpile, lalu General Affair', 'Stockpile Supervisor, then General Affairs'), where: L('Semarang dan Surabaya', 'Semarang and Surabaya'),
        text: L('Mengawasi penerimaan batubara dari tongkang, surat jalan, logbook, dan estimasi stok. Di Surabaya mengurus payroll proyek perumahan dan mengawasi vendor part bending motor listrik.', 'Supervised coal receipts from barges, delivery notes, logbooks and stock estimates. In Surabaya, handled payroll for a housing project and oversaw a vendor making bent-plate parts for electric motorbikes.') },
      { y: '2021', o: 'pal', what: L('Magang Welding Engineer', 'Welding Engineering Intern'), where: L('Galangan kapal BUMN, Surabaya', 'State shipyard, Surabaya'),
        text: L('Dua bulan di proyek refurbishment cone crusher mengikuti WPS: preheating, pengelasan, dan PWHT. Hasilnya saya tulis menjadi makalah seminar nasional.', 'Two months on a cone-crusher refurbishment following the WPS: preheating, welding and PWHT. I wrote it up as a national seminar paper.') },
      { y: '2019 – 2021', o: 'garnesa', what: L('Staf Chassis → General Manager', 'Chassis Staff → General Manager'), where: L('Tim mobil hemat energi UNESA', 'UNESA energy-efficient car team'),
        text: L('Dari merancang chassis aluminium hollow dengan sambungan rivet, sampai memimpin lima divisi (engine, chassis, body, electric, non-teknis). Body pertama fiberglass hand lay-up, yang kedua karbon vacuum infusion.', 'From designing a riveted hollow-aluminium chassis to leading five divisions (engine, chassis, body, electric, non-technical). The first body was hand-laid fibreglass, the second vacuum-infused carbon.') },
      { y: '2018', o: 'ispat', what: L('Praktik Kerja, Maintenance', 'Work Placement, Maintenance'), where: L('Pabrik wire rod, Sidoarjo', 'Wire-rod mill, Sidoarjo'),
        text: L('Tiga bulan di bagian refurbishment: perbaikan roll produksi dengan pengelasan.', 'Three months in refurbishment: repairing production rolls by welding.') },
      { y: '2016', o: 'lintech', what: L('Praktik Kerja, Welder GMAW', 'Work Placement, GMAW Welder'), where: L('Fabrikasi baja, Surabaya', 'Steel fabrication, Surabaya'),
        text: L('Tiga bulan ikut proyek pagar workshop 3×5 m dan cerobong Ø3 m × 10 m: membaca gambar, pengelasan, assembly, sandblasting, painting, sampai packing.', 'Three months on a 3×5 m workshop fence and a Ø3 m × 10 m stack: reading drawings, welding, assembly, sandblasting, painting and packing.') }
    ],
    education: [
      { o: 'unesa', y: '2025 –', h: L('S2 Teknik Mesin', 'MEng, Mechanical Engineering'), sub: L('IPK sementara 3,87 dari 28 SKS · sedang semester 3', 'Interim GPA 3.87/4 over 28 credits · in semester 3'),
        items: [L('Artificial Intelligence, Metode Numerik & Simulasi, Matematika Rekayasa', 'Artificial Intelligence, Numerical Methods & Simulation, Engineering Mathematics'), L('Analisis Kegagalan Mekanika, Material & Proses Manufaktur, Nanomaterial', 'Mechanical Failure Analysis, Materials & Manufacturing Processes, Nanomaterials'), L('Technopreneurship, Teknologi Penanganan Pencemaran Lingkungan', 'Technopreneurship, Pollution Control Technology'), L('Sedang: Produk Komposit, Energi Hidrogen, Fuel Cell', 'Current: Composite Products, Hydrogen Energy, Fuel Cells'), L('Tesis: predictive maintenance robot pengelasan (LSTM, RUL) untuk efisiensi dan dekarbonisasi', 'Thesis: welding robot predictive maintenance (LSTM, RUL) for efficiency and decarbonisation')] },
      { o: 'unesa', y: '2018 –', h: L('S1 Pendidikan Teknik Mesin', 'BEd, Mechanical Engineering Education'), sub: L('Lulus 7 semester · IPK 3,62', 'Finished in 7 semesters · GPA 3.62/4'),
        items: [L('Elemen mesin, mekanika teknik, termodinamika, mekanika fluida', 'Machine elements, engineering mechanics, thermodynamics, fluid mechanics'), L('CNC, teknologi & praktik pengelasan, teknik pembentukan, CAD', 'CNC, welding technology and practice, forming, CAD'), L('K3, pengendalian mutu, statistik, perawatan mesin, alat ukur', 'Occupational safety, quality control, statistics, maintenance, metrology'), L('PLP: mengajar FCAW 1F–3F selama 3 bulan di SMK Semen Gresik', 'Teaching placement: FCAW 1F–3F for 3 months at a vocational school'), L('Skripsi: video pembelajaran YouTube teknik pengelasan FCAW', 'Thesis: YouTube learning videos for FCAW welding')] },
      { o: 'smk', y: '– 2018', h: L('SMK Teknik Pengelasan Kapal', 'Vocational School, Ship Welding'), sub: L('Sertifikat kompetensi nilai 95', 'Competency certificate, score 95'),
        items: [L('Pengelasan OAW, SMAW, FCAW, dan dasar GMAW', 'OAW, SMAW, FCAW and basic GMAW welding'), L('Rotasi: rancang bangun kapal (AutoCAD), konstruksi baja & NDT, kelistrikan, interior, permesinan kapal', 'Rotations: ship design (AutoCAD), steel construction & NDT, electrical, outfitting, marine machinery'), L('Gambar teknik manual dan dasar bahasa Jepang', 'Manual technical drawing and basic Japanese')] }
    ],
    certs: [
      { y: '', h: L('Operasi Robot Welding Panasonic', 'Panasonic Welding Robot Operation'), by: L('Pelatihan di tempat kerja', 'Workplace training') },
      { y: '', h: 'Siemens NX Basic CAD', by: L('Pelatihan di tempat kerja', 'Workplace training') },
      { y: '', h: 'Siemens NX Weld Assistant', by: L('Pelatihan di tempat kerja', 'Workplace training') },
      { y: '', h: L('Activity-Based Costing', 'Activity-Based Costing'), by: L('Pelatihan di tempat kerja', 'Workplace training') },
      { y: '2023', h: L('Basic to Advance P&ID (10 jam)', 'Basic to Advanced P&ID (10 hours)'), by: 'Kelas Engineer · PT Zaada Bana Engineering' },
      { y: '', h: 'TOEFL 517', by: L('Kampung Inggris Pare, 6 bulan', 'Pare English village, 6 months') },
      { y: '', h: L('Pemrograman Python', 'Python Programming'), by: L('Kursus', 'Course') },
      { y: '2018', h: L('Sertifikat Kompetensi Teknik Pengelasan Kapal · nilai 95', 'Ship Welding Competency Certificate · score 95'), by: L('SMKN 3 Buduran × PT Dok dan Perkapalan Surabaya', 'SMKN 3 Buduran × PT Dok dan Perkapalan Surabaya') }
    ],
    orgs: [
      { h: 'Garnesa Racing Team', o: 'garnesa', text: L('General Manager dan Kepala Scrutineering. Panitia scrutineering KMHE 2021: merekrut dan melatih 15 orang untuk inspeksi dimensi, rem, keselamatan, berat, suara, dan grounding.', 'General Manager and Head of Scrutineering. On the KMHE 2021 scrutineering committee I recruited and trained 15 inspectors for dimensions, brakes, safety, weight, noise and grounding.') },
      { h: 'SCEMIC', text: L('Komunitas riset Teknik Mesin: karya tulis ilmiah dan PKM kewirausahaan.', 'Mechanical engineering research community: scientific writing and student enterprise programs.') },
      { h: L('Robot KECE UNESA', 'Robot KECE UNESA'), text: L('Ikut mengembangkan robot pembantu penanganan pasien COVID-19 yang diserahkan ke Pemprov Jawa Timur.', 'Helped develop a COVID-19 patient-care robot handed over to the East Java provincial government.'), url: 'https://unesa.ac.id/unesa-serahkan-bantuan-robot-kece-ke-pemprov-jatim-untuk-tangani-pasien-covid/' },
      { h: L('KKN Penanggulangan Bencana', 'Disaster-response community service'), text: L('Prototipe alat deteksi banjir dan peta rawan banjir di Sidoarjo, plus relawan vaksinasi COVID-19.', 'A flood-detector prototype and a flood-risk map for Sidoarjo, plus COVID-19 vaccination volunteering.') }
    ],

    /* ---------------- kapabilitas ---------------- */
    levels: { daily: L('Dipakai harian', 'Used daily'), project: L('Dipakai di proyek', 'Used in projects'), growing: L('Sedang dikembangkan', 'Developing'), research: L('Riset', 'Research'), field: L('Dasar lapangan', 'Shop-floor foundation') },
    caps: [
      [L('Struktur Bill of Material / MBOM (CBOM → EBOM → MBOM)', 'BOM / MBOM structuring (CBOM → EBOM → MBOM)'), L('Pekerjaan harian, BOM Engineering', 'Daily work, BOM Engineering'), 'daily'],
      [L('Estimasi waktu proses dan biaya consumable', 'Process-time and consumable cost estimation'), L('Pengelasan, machining, painting, assembly', 'Welding, machining, painting, assembly'), 'daily'],
      [L('Memimpin rapat lintas departemen', 'Running cross-department meetings'), L('Dua rapat mingguan, dashboard perubahan komponen', 'Two weekly meetings, change dashboard'), 'daily'],
      [L('Dashboard dan otomasi Excel / Google Sheets', 'Excel / Google Sheets dashboards and automation'), L('Produk LABORU, alat kerja internal', 'LABORU products, internal tools'), 'daily'],
      [L('Analisis robot pengelasan: OEE, stop time, alarm', 'Welding robot analysis: OEE, stop time, alarms'), L('Robot Welding Monitoring, rapat monitoring dua mingguan', 'Robot Welding Monitoring, fortnightly monitoring meeting'), 'project'],
      [L('Sistem mutu: ISO 9001 dan ISO 45001', 'Quality systems: ISO 9001 and ISO 45001'), L('MR untuk audit perpanjangan', 'MR for a renewal audit'), 'project'],
      [L('5S, Kaizen, K3, Poka-Yoke (go/no-go gauge)', '5S, Kaizen, safety, poka-yoke (go/no-go gauges)'), L('QC fabrikasi, pabrik alat berat', 'Fabrication QC, heavy-equipment plant'), 'project'],
      [L('Planning: roadmap, jadwal, anggaran, KPI tim', 'Planning: roadmap, schedule, budget, team KPIs'), L('Garnesa, 50 anggota', 'Garnesa, 50 members'), 'project'],
      [L('CAD: AutoCAD, Inventor, Siemens NX', 'CAD: AutoCAD, Inventor, Siemens NX'), L('SMK, Garnesa, pelatihan NX', 'School, Garnesa, NX training'), 'project'],
      [L('Alat web: HTML, CSS, JavaScript', 'Web tools: HTML, CSS, JavaScript'), L('Tiga demo di situs ini', 'The three demos on this site'), 'project'],
      [L('Python, SQL, PostgreSQL', 'Python, SQL, PostgreSQL'), L('Backend monitoring robot (berjalan)', 'Robot monitoring backend (in progress)'), 'growing'],
      [L('Predictive maintenance: LSTM, RUL', 'Predictive maintenance: LSTM, RUL'), L('Tesis S2', 'Master’s thesis'), 'research'],
      [L('CNC: Mastercam, PowerMill, setting dan operasi', 'CNC: Mastercam, PowerMill, setup and operation'), L('Programmer CNC molding', 'Mould CNC programmer'), 'field'],
      [L('Pengelasan: SMAW, FCAW, GMAW, OAW', 'Welding: SMAW, FCAW, GMAW, OAW'), L('SMK, tiga kali magang', 'School, three placements'), 'field'],
      [L('Komposit: fiberglass hand lay-up, karbon vacuum infusion', 'Composites: hand-laid fibreglass, vacuum-infused carbon'), L('Body mobil Garnesa', 'Garnesa car bodies'), 'field']
    ],
    path: [
      { h: L('Kerja lapangan', 'Field work'), items: [L('Pengelasan, CNC, inspeksi', 'Welding, CNC, inspection')] },
      { h: L('Engineering', 'Engineering'), items: [L('Bill of Material, costing, waktu proses', 'BOM, costing, process time')] },
      { h: L('Sistem kerja', 'Work systems'), items: [L('5S, Kaizen, ISO, K3', '5S, Kaizen, ISO, safety')] },
      { h: L('Visualisasi', 'Visualisation'), items: [L('Dashboard yang dibaca di rapat', 'Dashboards read in meetings')] },
      { h: L('Otomasi', 'Automation'), items: [L('Excel, Python, draf email', 'Excel, Python, email drafts')] },
      { h: L('Data & ML', 'Data & ML'), items: [L('PostgreSQL, prakiraan umur', 'PostgreSQL, life forecasting')] },
      { h: L('Produk & jasa', 'Products & services'), items: [L('LABORU, proyek pabrik dan UMKM', 'LABORU, plant and small-business projects')] }
    ],
    method: [
      { h: L('Ikuti alurnya dulu', 'Follow the flow first'), text: L('Sebelum bikin apa-apa, saya ikuti satu barang atau satu dokumen dari awal sampai akhir: lahir di mana, lewat meja siapa, diputuskan di rapat apa. Masalahnya biasanya ketemu di sini, bukan di Excel.', 'Before building anything, I follow one part or one document from start to finish: where it is born, whose desk it crosses, which meeting decides it. The problem usually shows up here, not in Excel.') },
      { h: L('Sepakati arti angkanya', 'Agree what the numbers mean'), text: L('“Telat” dihitung dari deadline customer atau rencana internal? Hal kecil begini yang bikin rapat ribut kalau tidak disepakati dari awal, jadi saya tulis dulu definisinya.', 'Is “late” measured against the customer’s deadline or the internal plan? Small things like this start arguments in meetings, so I write the definitions down first.') },
      { h: L('Tampilkan apa adanya', 'Show it as it is'), text: L('Versi pertama saya buat dari data mentah, termasuk bagian yang tidak enak dilihat. Lebih baik jelek di awal daripada dipoles lalu tidak dipercaya.', 'The first version uses the raw data, including the parts nobody likes to see. Better ugly at the start than polished and not believed.') },
      { h: L('Input sesedikit mungkin', 'As little input as possible'), text: L('Kalau cukup jam masuk dan jam pulang, saya tidak akan minta orang mengisi sepuluh kolom. Sisanya biar sistem yang menghitung. Pencegah salah input juga saya pasang di titik ini.', 'If clock-in and clock-out are enough, I will not ask anyone to fill ten fields. The system works out the rest. Mistake-proofing goes in right here too.') },
      { h: L('Serahkan, lalu temani', 'Hand over, then stay close'), text: L('Ada panduan, 30 hari perbaikan, dan catatan hasil yang bisa dicek ulang orang lain. Biasanya setelah itu muncul permintaan baru, dan itu tanda alatnya benar-benar dipakai.', 'You get a guide, 30 days of fixes and a results log others can re-check. New requests usually follow, which is the sign the tool is actually being used.') }
    ],
    research: {
      title: L('Efisiensi energi dan prediksi perawatan robot pengelasan', 'Energy efficiency and predictive maintenance for welding robots'),
      text: L('Tesis S2 saya mencoba menyambungkan tiga hal yang biasanya dilaporkan sendiri-sendiri: berapa lama robot berhenti, berapa energi yang habis untuk tiap kilo kawat, dan kapan consumable harus diganti sebelum rusak.', 'My master’s thesis connects three things usually reported separately: robot stop time, energy per unit of weld output, and when consumables need changing.'),
      points: [
        [L('Metrik energi', 'Energy metric'), L('Specific energy consumption: kWh per satuan kawat pengelasan yang terdeposit.', 'Specific energy consumption: kWh per unit of wire deposited.')],
        [L('Emisi', 'Emissions'), L('Scope 2 berbasis lokasi mengikuti GHG Protocol.', 'Location-based Scope 2 following the GHG Protocol.')],
        [L('Model', 'Models'), L('LSTM dibandingkan dengan regresi linear dan polinomial untuk memperkirakan sisa umur (RUL).', 'LSTM compared with linear and polynomial regression for remaining useful life (RUL).')],
        [L('Ukuran galat', 'Error measure'), L('MAE, karena lebih mudah dibaca orang lapangan daripada RMSE.', 'MAE, because shop-floor people read it more easily than RMSE.')],
        [L('Status', 'Status'), L('Data mulai terambil otomatis dari sebagian robot. Hasil belum saya publikasikan sebelum validasinya selesai.', 'Data is now captured automatically from some robots. I am not publishing results before validation is complete.')]
      ]
    },
    faq: [
      [L('Bagaimana cara kerjanya?', 'How does the work happen?'), L('Jarak jauh dan tertulis. Saya mengerjakannya malam hari dan akhir pekan (WIB). Seminggu sekali ada update tertulis, dan kalau perlu kita telepon sebentar.', 'Remotely and in writing. I work evenings and weekends (UTC+7). There is a written update once a week, and a short call when needed.')],
      [L('Bisa datang ke lokasi?', 'Can you come on site?'), L('Bisa, akhir pekan untuk area Jabodetabek dan sekitarnya. Di luar itu ongkos perjalanannya dihitung terpisah.', 'Yes, on weekends around Greater Jakarta. Further away, travel is quoted separately.')],
      [L('Ada versi gratisnya?', 'Is there a free version?'), L('Ada. Tiga alat kecil untuk Design Engineer, HRD, dan Marketing boleh dipakai terus tanpa bayar. Datanya tersimpan di browser masing-masing. Kalau nanti butuh semua bagian tersambung, baru pindah ke versi lengkap.', 'Yes. Three small tools for Design Engineers, HR and Marketing are free to keep using. Data stays in each person’s browser. When you need every department connected, move to the full version.')],
      [L('WiFi kami cuma di kantor. Masih bisa?', 'Our WiFi only covers the office. Will it work?'), L('Bisa untuk sebagian aplikasi. Versi lengkap bisa jalan di server lokal seperti NAS di kantor. Lapor lewat WhatsApp untuk orang produksi masih tahap pengembangan (bot ke nomor resmi belum aktif). Kalau nanti LAN diperluas, tablet di workshop tinggal membuka alamat yang sama.', 'For some apps, yes. The full version runs on a local server such as an office NAS. Shop-floor reporting over WhatsApp is still in development (the bot on an official number is not live yet). If the LAN is extended later, a workshop tablet just opens the same address.')],
      [L('Usaha saya kecil. Masih cocok?', 'My business is small. Is it still a fit?'), L('Cocok. Paket Rapikan Bengkel dan Bedah Data memang dibuat untuk UMKM dan bengkel yang mau naik kelas tanpa beli sistem mahal.', 'Yes. The Workshop Tidy-up and Data Review packages exist for small businesses and workshops that want to level up without buying an expensive system.')],
      [L('Data kami rahasia.', 'Our data is confidential.'), L('Saya siap tanda tangan NDA. Nama part, pemasok, dan harga boleh disamarkan, karena yang saya butuhkan strukturnya. File saya hapus setelah proyek selesai.', 'I am happy to sign an NDA. Mask part names, suppliers and prices if you like; I only need the structure. Files are deleted when the project ends.')],
      [L('Pembayarannya bagaimana?', 'How does payment work?'), L('Bedah Data dibayar di awal. Proyek lain 50% di awal dan 50% saat serah terima, pakai invoice. LABORU Work System bisa langganan bulanan atau beli putus, setelah uji coba gratis 3 bulan.', 'The Data Review is paid upfront. Other projects are 50% upfront and 50% at hand-over, with an invoice. LABORU Work System is monthly or a one-off licence, after a free 3-month trial.')],
      [L('Kalau ada yang error setelah serah terima?', 'What if something breaks after hand-over?'), L('Perbaikan bug gratis 30 hari. Kalau lingkupnya berubah, kita bicarakan sebagai pekerjaan baru.', 'Bug fixes are free for 30 days. If the scope changes, we treat it as new work.')],
      [L('Bisa mulai dari Excel yang sudah kami pakai?', 'Can you start from the Excel we already use?'), L('Bisa, dan memang itu yang saya sarankan. Alat yang mengikuti kebiasaan tim lebih mungkin dipakai.', 'Yes, and that is what I recommend. A tool that follows the team’s habits is more likely to be used.')],
      [L('Anda masih bekerja penuh waktu. Kalau nanti sibuk, sistemnya bagaimana?', 'You still have a full-time job. What happens to the system if you get busy?'), L('Sistemnya berjalan di komputer atau server Anda sendiri, tidak bergantung pada server saya. Saat serah terima, semua file dan panduan pemakaian ikut diserahkan, dan tim Anda dilatih sampai bisa memakainya tanpa saya.', 'The system runs on your own computer or server, not on mine. At hand-over you get every file and a user guide, and your team is trained until it can run without me.')],
      [L('Apakah demo ini memakai data pabrik tempat Anda bekerja?', 'Do these demos use data from the plant where you work?'), L('Tidak. Semua demo dibangun ulang dari nol dengan pabrik motor listrik fiktif: nama part, kode item, orang, dan angkanya rekaan. Yang saya bawa hanya pengalaman cara menyelesaikan masalahnya.', 'No. Every demo was rebuilt from scratch around a fictional electric-motorcycle plant: part names, item codes, people and numbers are made up. What I bring is the experience of how to solve the problem.')],
      [L('Pekerjaan apa yang tidak Anda ambil?', 'What work do you not take?'), L('Pekerjaan yang bersinggungan dengan pemberi kerja saya, pemasoknya, atau pesaing langsungnya, dan pekerjaan yang mengharuskan saya hadir di lokasi pada jam kerja.', 'Work that touches my employer, its suppliers or its direct competitors, and work that needs me on site during working hours.')]
    ]
  };
})();

/* ---------------- tampilan utama (Ringkas = garis besar, Mendalam = semua) ---------------- */
(function () {
  'use strict';
  var L = function (id, en) { return { id: id, en: en }; }, S = window.SITE;
  S.v2 = {
    hello: L('Halo, saya', 'Hello, I’m'),
    bigword: 'PORTOFOLIO',
    role: L('Production Engineer · process improvement · data & otomasi manufaktur', 'Production engineer · process improvement · manufacturing data & automation'),
    line: L('Saya membantu perusahaan manufaktur menyederhanakan pekerjaan, menghubungkan data operasional, dan memperbaiki proses: dari kebutuhan material dan pembelian, jadwal produksi, monitoring mesin, sampai laporan manajemen.', 'I help manufacturers simplify work, connect operational data and improve processes: from material needs and purchasing to production schedules, machine monitoring and management reports.'),
    see: L('Lihat pekerjaan saya', 'See my work'),
    heroFeat: [
      ['wrench', L('Teknik', 'Engineering'), L('Pengelasan, fabrikasi, CNC, inspeksi, estimasi biaya, dan kebutuhan material.', 'Welding, fabrication, CNC, inspection, cost estimates and material planning.')],
      ['board', L('Produksi & manajemen', 'Production & management'), L('Perencanaan produksi, koordinasi antarbagian, improvement, dan persiapan audit ISO.', 'Production planning, cross-department coordination, improvement and ISO audit preparation.')],
      ['chart', L('Otomasi pekerjaan & laporan', 'Automating work & reports'), L('Laporan otomatis, dashboard, monitoring mesin, dan aplikasi operasional.', 'Automatic reports, dashboards, machine monitoring and operations apps.')]
    ],
    stats: [[L('sejak', 'since'), '2016', L('di dunia manufaktur', 'in manufacturing')], ['7', '', L('pabrik & bengkel tempat saya belajar dan bekerja', 'plants and shops I’ve learned and worked in')], ['10', '', L('alat bantu & demo yang bisa dicoba (7 demo + 3 alat gratis)', 'tools & demos you can try (7 demos + 3 free tools)')]],
    places: L('Pernah belajar dan bekerja di', 'Learned and worked at'),
    placeList: ['smk', 'lintech', 'ispat', 'unesa', 'garnesa', 'pal', 'drb', 'gen', 'kawamura', 'hcmi', 'laboru'],
    s1: { n: '01 / KARYA', a: L('Lihat dulu,', 'Look first,'), b: L('baru membaca.', 'read later.'), lead: L('Cuplikan alat yang saya bangun. Klik untuk memperbesar. Semua demo saya bangun ulang dari nol di luar jam kerja, memakai pabrik motor listrik fiktif. Tidak ada data, kode, drawing, atau proses dari pemberi kerja mana pun.', 'Previews of tools I’ve built. Click to enlarge. I rebuilt every demo from scratch outside working hours, around a fictional electric-motorcycle plant. No data, code, drawings or processes from any employer.') },
    filters: [['all', L('Semua', 'All')], ['analitik', L('Analitik', 'Analytics')], ['workflow', L('Fasilitas & workflow', 'Facility & workflow')], ['bom', L('Material & engineering', 'Material & engineering')], ['sistem', L('ERP, ISO & optimasi', 'ERP, ISO & optimisation')], ['laboru', L('Game & produk', 'Games & products')]],
    s3: { n: '02 / SINGKATNYA', a: L('Berawal dari', 'It started'), b: L('pekerjaan lapangan.', 'on the shop floor.'),
      text: L('Sejak 2016 saya bekerja di manufaktur: pengelasan dan fabrikasi, lalu CNC, quality control, sampai production engineer. Jadi saya melihat pekerjaan dari dua sisi: bagaimana dikerjakan di lapangan, dan bagaimana hasilnya dikelola. Banyak waktu ternyata habis untuk mengolah data, membuat laporan, mencari dokumen, dan mengejar koordinasi. Dari situ saya mulai membuat alat bantu sendiri: awalnya spreadsheet, lalu dashboard, aplikasi, visualisasi 3D, dan monitoring. Teknologi seharusnya membuat orang bekerja lebih mudah, bukan menambah pekerjaan baru.', 'Since 2016 I have worked in manufacturing: welding and fabrication, then CNC, quality control, and production engineering. So I see work from both sides: how it is done on the floor, and how the result is managed. A lot of time turned out to go into processing data, writing reports, hunting for documents and chasing coordination. That is where I started building my own tools: spreadsheets first, then dashboards, apps, 3D views and monitoring. Technology should make work easier, not add more of it.'),
      pillars: [
        [L('Visualisasi', 'Visualisation'), L('Catatan, spreadsheet, dan file yang tersebar jadi satu tampilan yang mudah dibaca, tanpa harus dicari dulu.', 'Notes, spreadsheets and scattered files turned into one readable view, with no hunting.'), 'eye'],
        [L('Otomatisasi', 'Automation'), L('Mengurangi pekerjaan berulang: memindahkan data, membuat laporan, menghitung kebutuhan, menyiapkan dokumen.', 'Fewer repetitive tasks: moving data, building reports, working out needs, preparing documents.'), 'gear'],
        [L('Analisis proses', 'Process analysis'), L('Data produksi dan mesin diurutkan sampai terlihat bagian mana yang paling banyak makan waktu.', 'Production and machine data ranked until it shows where the most time goes.'), 'chart'],
        [L('Perhitungan biaya', 'Costing'), L('Kebutuhan material, waktu pengerjaan, consumable, dan biaya proses dihitung dengan asumsi tertulis.', 'Material needs, labour time, consumables and process cost worked out with written assumptions.'), 'coin'],
        [L('Perbaikan berkelanjutan', 'Continuous improvement'), L('Kaizen, 5S, Poka-Yoke, dan standardisasi untuk memperbaiki cara kerja sedikit demi sedikit.', 'Kaizen, 5S, poka-yoke and standard work to improve the way work is done, step by step.'), 'up'],
        [L('Efisiensi energi', 'Energy efficiency'), L('Pemakaian listrik dibandingkan dengan hasil kerja, lalu dicari peluang hematnya.', 'Power use compared with output, then the savings are found.'), 'leaf']
      ],
      stdLbl: L('Terbiasa bekerja dengan standar Jepang', 'Used to Japanese standards'),
      std: ['5S', 'Kaizen', 'K3 · Safety', 'Poka-Yoke', 'ISO 9001', 'ISO 45001'],
      who: L('Saya senang pekerjaan yang butuh ketelitian dan perbaikan terus-menerus, baik di pabrik besar, organisasi, maupun bengkel kecil yang ingin mengembangkan cara kerjanya.', 'What I enjoy: untangling messy processes, whether in a large plant, an organisation, or a small workshop that wants to level up.'),
      quote: L('Tidak ada yang tidak bisa. Tinggal mau atau tidak.', 'Nothing is impossible to learn. It comes down to whether you want to.') },
    s2: { n: '03 / PENCAPAIAN', a: L('Pencapaian', 'My'), b: L('saya.', 'achievements.'), bigSub: L('Juara 1 nasional, Sistem Kemudi & Pengereman, KMHE 2020', 'National 1st place, Steering & Braking, KMHE 2020') },
    /* [tahun, judul, keterangan, link opsional] */
    awards: [
      ['2020', L('Juara 1 Sistem Kemudi & Pengereman', '1st place, Steering & Braking'), L('Kontes Mobil Hemat Energi nasional, kategori Urban · saya General Manager tim', 'National energy-efficient car contest, Urban class · I was team General Manager')],
      ['2020', L('Lolos Shell Eco-marathon Asia', 'Qualified for Shell Eco-marathon Asia'), L('Lolos sampai fase 3', 'Passed through phase 3'), 'https://www.shellecomarathon.com/'],
      ['2019', L('Juara 3 Urban Diesel · 87 km/liter', '3rd place, Urban Diesel · 87 km/litre'), L('KMHE 2019 di Universitas Negeri Malang · tim inti chassis dan time keeper', 'KMHE 2019 in Malang · core chassis team and time keeper'), 'https://unesa.ac.id/persiapan-terbatas-garnesa-racing-team-sabet-juara-3-kategori-urban-diesel-kmhe-2019/']
    ],
    s4: { n: '04 / PERJALANAN', a: L('Membuat semuanya', 'Making everything'), b: L('terukur.', 'measurable.'), w1: L('Kemenangan kecil.', 'Little wins.'), w2: L('Arti besar.', 'Big meaning.') },
    /* garis besar untuk Ringkas */
    outline: [
      ['2016', L('Mulai di welding engineering', 'Started in welding engineering'), L('SMK Teknik Pengelasan Kapal', 'Ship welding school')],
      ['2018', L('Kuliah dan tim mobil hemat energi', 'University and an energy-efficient car team'), L('UNESA · Garnesa Racing Team', 'UNESA · Garnesa Racing Team')],
      ['2021', L('Masuk dunia kerja', 'Started working'), L('Stockpile, CNC, quality control', 'Stockpile, CNC, quality control')],
      ['2024', L('Production engineer', 'Production engineer'), L('Pabrik alat berat, Cikarang', 'Heavy-equipment plant, Cikarang'), 1],
      ['2025', L('S2 dan LABORU', 'Master’s and LABORU'), L('Riset robot pengelasan · produk digital', 'Welding robot research · digital products')]
    ],
    wins: [L('Lulus S1 dalam 7 semester', 'Finished my bachelor’s in 7 semesters'), L('Memimpin sekitar 50 orang lewat 5 kepala divisi', 'Led about 50 people through 5 division heads'), L('Ikut membangun robot pembantu pasien COVID-19', 'Helped build a COVID-19 patient-care robot'), L('IPK S2 sementara 3,87 sambil kerja penuh waktu', 'Master’s GPA 3.87 so far while working full time')],
    nudge: { a: L('Ini versi singkatnya.', 'That’s the short version.'), text: L('Yang tidak muat di sini ada di Mendalam: cerita di balik tiap pekerjaan, cara saya membereskan masalah, studi kasus lengkap, riwayat, dan produk.', 'The full version lives in Deep dive: case studies, how I work, full history, education, certificates and products.'), cta: L('Buka versi lengkap', 'Open the full version'), bubble: L('Yang detail ada di sebelah. Ayo saya antar.', 'The details are next door. Let me take you.') },
    s5: { n: '05 / DI LUAR JAM KERJA', a: L('Saya juga', 'I also'), b: L('membuat game.', 'make games.'), text: L('LABORU itu game kantor pixel untuk mengatur kerja, kebiasaan, dan uang. Labo, si bulat hijau di pojok kanan bawah, adalah maskotnya.', 'LABORU is a pixel office game for organising work, habits and money. Labo, the round green one in the bottom corner, is its mascot.'), cta: L('Mengenal LABORU', 'Meet LABORU') },
    s6: { a: L('Ada pekerjaan yang ingin', 'Something at work you want'), b: L('dibuat lebih sederhana?', 'to make simpler?'), text: L('Mungkin ada laporan yang masih dibuat manual, pembelian material yang sulit dipantau, atau informasi produksi yang tersebar di banyak file. Ceritakan saja kondisinya. Tidak harus langsung membuat sistem baru: kita mulai dari masalahnya dulu. Saya balas sendiri, biasanya malam hari.', 'Maybe a report is still built by hand, material purchasing is hard to track, or production information is spread across many files. Just tell me how it is. No need to start with a new system: we start with the problem. I reply myself, usually in the evening.'),
      side: L('Belum yakin mau tanya apa? Labo bisa bantu cari jawabannya dulu.', 'Not sure what to ask yet? Labo can help you find the answer first.'),
      deep: L('Butuh detail lengkap? Buka versi Mendalam.', 'Need the full detail? Open the Deep dive.') },
    deepIntro: L('Versi lengkap · cerita, cara kerja, dan studi kasus', 'Full version · the story, the way I work, and case studies'),
    close: L('Tutup', 'Close'), prev: L('Sebelumnya', 'Previous'), next: L('Berikutnya', 'Next'), open: L('Buka demo', 'Open demo'), readCase: L('Baca studi kasus', 'Read the case study')
  };
  /* w×h = ukuran asli gambar, supaya tampil proporsional tanpa terpotong */
  var W = [720, 450], P = [360, 613], H = [720, 405];
  /* Pratinjau 3D: f = nama gambar di demos/pabrik-3d/foto, v = klip di assets/klip, ke = titik di tur */
  S.p3d = {
    a: L('Pabrik motor listrik,', 'An electric motorcycle plant,'), b: L('dibangun dalam 3D.', 'built in 3D.'),
    lead: L('Pabrik contoh ini fiktif. Klik gambar untuk masuk ke titik itu, lalu putar sendiri modelnya.', 'This sample plant is fictional. Click a picture to step into that spot, then rotate the model yourself.'),
    btn: L('Putar seluruh pabrik dalam 3D', 'Rotate the whole plant in 3D'), size: L('unduh 4,6 MB', '4.6 MB download'),
    list: [
      { v: 'cat', ke: 'cat-ed', g: L('Painting', 'Painting'), t: L('Dari bak anti karat sampai booth cat', 'From the anti-rust tanks to the paint booth') },
      { v: 'pabrik', ke: 'pabrik', g: L('Layout', 'Layout'), t: L('Seluruh pabrik dari udara', 'The whole plant from above') },
      { f: 'las', ke: 'las', g: L('Pengelasan', 'Welding'), t: L('Barisan robot las', 'A row of welding robots') },
      { f: 'rakit-tahap', ke: 'rakit-tahap', g: L('Perakitan', 'Assembly'), t: L('Rangka jadi motor di satu conveyor', 'Frame to finished bike on one conveyor') },
      { f: 'qc-lintasan', ke: 'qc-lintasan', g: L('Pemeriksaan', 'Inspection'), t: L('Lintasan uji motor', 'The bike test track') },
      { f: 'cat-spray', ke: 'cat-spray', g: L('Painting', 'Painting'), t: L('Semprot manual', 'Manual spray') },
      { f: 'cat-cover', ke: 'cat-cover', g: L('Painting', 'Painting'), t: L('Booth cat untuk cover', 'Paint booth for covers') },
      { f: 'welder', ke: 'welder', g: L('Pengelasan', 'Welding'), t: L('Welder di sambungan sulit', 'A welder on the hard joints') },
      { f: 'motor_urai', ke: 'motor_urai', g: L('Produk', 'Product'), t: L('Motor terurai per part', 'The bike, part by part') }
    ]
  };
  S.gallery = [
    { f: 'p3d-tur', t: 'workflow', demo: 'demos/pabrik-3d/index.html', cap: L('Tur pabrik 3D · dari gudang sampai kirim', '3D factory tour · from warehouse to dispatch'), s: W },
    { f: 'ws-overview', t: 'sistem', demo: 'demos/work-system/index.html', cap: L('LABORU Work System · ringkasan direktur', 'LABORU Work System · director overview'), s: W },
    { f: 'ws-nego', t: 'sistem', demo: 'demos/work-system/index.html#knego', cap: L('Estimasi harga & waktu penyelesaian', 'Pricing & lead-time estimate'), s: W },
    { f: 'ws-absensi', t: 'sistem', demo: 'demos/work-system/index.html#kat', cap: L('Absensi: jam masuk jadi kondisi & kapasitas', 'Attendance: clock-in becomes condition & capacity'), s: W },
    { f: 'rw-l3d', t: 'analitik', c: 'robot-welding', cap: L('Robot Welding · layout pabrik 3D dengan status robot', 'Robot Welding · 3D plant layout with robot status'), s: W },
    { f: 'bom-k3d', t: 'bom', c: 'bom-engineering', cap: L('Estimasi deposit las dari model 3D', 'Weld deposit estimate from the 3D model'), s: W },
    { f: 'fac-appr', t: 'workflow', c: 'facility-workshop', cap: L('Approval drawing 3D dengan area kritis', '3D drawing approval with critical areas'), s: W },
    { f: 'rw-r3d', t: 'analitik', c: 'robot-welding', cap: L('Robot 3D dan simulasi program las', '3D robot and weld program simulation'), s: W },
    { f: 'bom-l3d', t: 'bom', c: 'bom-engineering', cap: L('Pabrik motor listrik 3D dan jalur supply', '3D electric-motorcycle plant and supply routes'), s: W },
    { f: 'rw-pred', t: 'analitik', c: 'robot-welding', cap: L('Prediksi consumable dan stop time (tiga model)', 'Consumable and stop-time prediction (three models)'), s: W },
    { f: 'fac-cal', t: 'workflow', c: 'facility-workshop', cap: L('Jadwal kalibrasi dan masa pakai', 'Calibration and service-life schedule'), s: W },
    { f: 'bom-p3d', t: 'bom', c: 'bom-engineering', cap: L('Estimasi luas pengecatan dari model 3D', 'Paint area estimate from the 3D model'), s: W },
    { f: 'rw-sum', t: 'analitik', c: 'robot-welding', cap: L('Ringkasan OEE dan penyebab berhenti', 'OEE summary and stop causes'), s: W },
    { f: 'fac-fd', t: 'workflow', c: 'facility-workshop', cap: L('Daftar fasilitas, jig, dan drawing', 'Facility, jig and drawing list'), s: W },
    { f: 'bom-m3d', t: 'bom', c: 'bom-engineering', cap: L('Estimasi waktu machining dari model 3D', 'Machining time estimate from the 3D model'), s: W },
    { f: 'fac-sum', t: 'workflow', c: 'facility-workshop', cap: L('Ringkasan workshop: telat, overdue, beban', 'Workshop summary: late, overdue, load'), s: W },
    { f: 'rw-crane', t: 'analitik', c: 'robot-welding', cap: L('Aktivitas hoist dan energi', 'Hoist activity and energy'), s: W },
    { f: 'bom-meet', t: 'bom', c: 'bom-engineering', cap: L('Rapat perubahan engineering dan MBOM', 'Engineering change meeting and MBOM'), s: W },
    { f: 'fac-wo', t: 'workflow', c: 'facility-workshop', cap: L('Work order workshop', 'Workshop work orders'), s: W },
    { f: 'lb-title', t: 'laboru', cap: L('LABORU · layar judul', 'LABORU · title screen'), s: P, link: 'laboru' },
    { f: 'erp-order', t: 'sistem', demo: 'demos/laboru-erp/index.html#order', cap: L('LABORU ERP · order, estimasi & strategi', 'LABORU ERP · order, estimate & strategy'), s: W },
    { f: 'iso-overview', t: 'sistem', demo: 'demos/iso-ready/index.html', cap: L('Persiapan audit ISO · kesiapan per klausul', 'ISO audit prep · readiness per clause'), s: W },
    { f: 'op-overview', t: 'sistem', demo: 'demos/optimasi/index.html', cap: L('Optimasi perusahaan · biaya, energi, 5S', 'Company optimisation · cost, energy, 5S'), s: W },
    { f: 'lb-lobby', t: 'laboru', cap: L('LABORU · lobi kantor pixel', 'LABORU · pixel office lobby'), s: H, link: 'laboru' },
    { f: 'lb-ratrace', t: 'laboru', cap: L('LABORU · game rat race', 'LABORU · rat-race game'), s: P, link: 'laboru' },
    { f: 'lb-quest', t: 'laboru', cap: L('LABORU · papan quest', 'LABORU · quest board'), s: H, link: 'laboru' },
    { f: 'lb-pet', t: 'laboru', cap: L('LABORU · peliharaan Labo', 'LABORU · Labo the pet'), s: P, link: 'laboru' },
    { f: 'erp-proj', t: 'sistem', demo: 'demos/laboru-erp/index.html#proyek', cap: L('LABORU ERP · alur proyek ISO 9001', 'LABORU ERP · ISO 9001 project flow'), s: W },
    { f: 'erp-wa', t: 'sistem', demo: 'demos/laboru-erp/index.html#wa', cap: L('LABORU ERP · pusat WhatsApp & bot', 'LABORU ERP · WhatsApp hub and bot'), s: W },
    { f: 'erp-dash', t: 'sistem', demo: 'demos/laboru-erp/index.html', cap: L('LABORU ERP · dashboard & saran keputusan', 'LABORU ERP · dashboard and decision tips'), s: W },
    { f: 'op-5s', t: 'sistem', demo: 'demos/optimasi/index.html#5s', cap: L('Audit 5S per area', '5S audit per area'), s: W },
    { f: 'iso-find', t: 'sistem', demo: 'demos/iso-ready/index.html#temuan', cap: L('Temuan audit dan CAPA', 'Audit findings and CAPA'), s: W },
    { f: 'op-cost', t: 'sistem', demo: 'demos/optimasi/index.html#biaya', cap: L('Kalkulator biaya per unit', 'Unit cost calculator'), s: W },
    { f: 'op-energy', t: 'sistem', demo: 'demos/optimasi/index.html#energi', cap: L('Energi dan emisi CO₂', 'Energy and CO₂ emissions'), s: W },
    { f: 'iso-check', t: 'sistem', demo: 'demos/iso-ready/index.html#checklist', cap: L('Checklist klausul ISO', 'ISO clause checklist'), s: W },
    { f: 'lb-hub', t: 'laboru', cap: L('Sistem operasional perusahaan (LABORU)', 'Company operations system (LABORU)'), s: W, link: 'laboru' },
    { f: 'ws-timeline', t: 'sistem', demo: 'demos/work-system/index.html#ktl', cap: L('Timeline order, rencana vs aktual', 'Order timeline, plan vs actual'), s: W },
    { f: 'ws-meeting', t: 'sistem', demo: 'demos/work-system/index.html#kmeet', cap: L('Meeting mingguan format tabel', 'Weekly meeting in table format'), s: W },
    { f: 'ws-3d', t: 'sistem', demo: 'demos/work-system/index.html#k3d', cap: L('Produk 3D untuk presentasi ke customer', '3D products for customer presentations'), s: W },
    { f: 'ws-iso', t: 'sistem', demo: 'demos/work-system/index.html#kiso', cap: L('Paket audit ISO 9001 & 45001 satu klik', 'One-click ISO 9001 & 45001 audit pack'), s: W },
    { f: 'ws-database', t: 'sistem', demo: 'demos/work-system/index.html#kdb', cap: L('Database proyek untuk bahan nego', 'Project database for negotiation'), s: W },
    { f: 'ws-tool-de', t: 'sistem', demo: 'demos/work-system/tools/design-engineer.html', cap: L('Gratis · Design Engineer Harian', 'Free · Design Engineer Daily'), s: W },
    { f: 'ws-tool-hrd', t: 'sistem', demo: 'demos/work-system/tools/hrd-absensi.html', cap: L('Gratis · HRD Absensi & Kondisi', 'Free · HR Attendance & Condition'), s: W },
    { f: 'ws-tool-mkt', t: 'sistem', demo: 'demos/work-system/tools/marketing.html', cap: L('Gratis · Marketing Pipeline', 'Free · Marketing Pipeline'), s: W },
    { f: 'lb-ebook', t: 'laboru', cap: L('Ebook pixel-art 500 halaman', '500-page pixel-art ebook'), s: [720, 1018], link: 'laboru' }
  ];
  /* ===== Penawaran (mode Mendalam) ===== */
  S.offers = [
    { k: 'monitor', icon: 'monitor', n: L('Monitoring Produksi & Mesin', 'Production & Machine Monitoring'), tag: L('Lihat kondisi mesin dan produksi tanpa keliling pabrik.', 'See machine and production status without walking the floor.'),
      pain: L('Mesin berhenti baru ketahuan saat target lewat. Angka OEE dan energi diperdebatkan di rapat.', 'Stops are noticed after the target is missed. OEE and energy numbers get argued in meetings.'),
      build: [L('Data dari operator, PLC/robot, atau sensor sederhana', 'Data from operators, PLC/robots or simple sensors'), L('Dashboard OEE, stop time, alarm, kWh per unit', 'OEE, stop time, alarm and kWh-per-unit dashboard'), L('Peringatan saat mesin berhenti melewati batas yang disepakati (kanal notifikasi dipilih bersama)', 'Alerts when a machine stops past an agreed limit (notification channel chosen together)')],
      demos: [['demos/robot-welding/index.html', L('Robot Welding Monitoring', 'Robot Welding Monitoring')], ['demos/optimasi/index.html#energi', L('Energi & CO₂', 'Energy & CO₂')]], svc: 'monitor', lab: 'monitor' },
    { k: 'auto', icon: 'auto', n: L('Otomasi Pekerjaan & Administrasi', 'Work & Admin Automation'), tag: L('Pekerjaan berulang dipangkas, waktu proses turun.', 'Repetitive work cut, process time down.'),
      pain: L('Admin mengetik ulang laporan, follow-up lewat chat satu per satu, PO dibuat manual.', 'Admins retype reports, chase follow-ups one chat at a time, and raise POs by hand.'),
      build: [L('Laporan harian dan rekap rapat yang tersusun sendiri', 'Daily reports and meeting recaps that build themselves'), L('PO otomatis dari stok minimum', 'Automatic POs from minimum stock'), L('Notifikasi perintah kerja lewat kanal yang disepakati (bot WhatsApp resmi masih dikembangkan)', 'Work-order notifications over an agreed channel (official WhatsApp bot still in development)')],
      demos: [['demos/laboru-erp/index.html#wa', L('Pusat WhatsApp & bot (demo)', 'WhatsApp hub & bot (demo)')], ['demos/bom-engineering/index.html', L('Rekap rapat otomatis', 'Automatic meeting recap')]], svc: 'automation', lab: 'auto' },
    { k: 'tools', icon: 'tools', n: L('Engineering, Material & Costing', 'Engineering, Material & Costing'), tag: L('Estimasi biaya, Bill of Material, dan dokumen mutu yang terukur.', 'Measured costing, bills of material and quality documents.'),
      pain: L('Penawaran dihitung pakai perkiraan, konversi Bill of Material bergantung satu orang, audit ISO serba mendadak.', 'Quotes rely on guesses, BOM conversion depends on one person, and ISO audits are always a rush.'),
      build: [L('Estimasi dari model 3D: deposit las, luas cat, machining', 'Estimates from 3D models: weld deposit, paint area, machining'), L('Generator Bill of Material dengan aturan yang bisa diubah', 'A BOM generator with editable rules'), L('Checklist dan dokumen ISO 9001/45001', 'ISO 9001/45001 checklists and documents')],
      demos: [['demos/bom-engineering/index.html', L('Material & Engineering', 'Material & Engineering')], ['demos/optimasi/index.html#biaya', L('Kalkulator biaya', 'Cost calculator')], ['demos/iso-ready/index.html', L('Persiapan audit ISO', 'ISO audit prep')]], svc: 'costing', lab: 'tools' },
    { k: 'reverse', icon: 'reverse', n: L('Pembuatan Ulang Part & Jig', 'Part & Jig Remaking'), tag: L('Part atau jig tanpa gambar, diukur dan digambar ulang sesuai kebutuhan fabrikasi.', 'Parts or jigs without drawings, measured and redrawn to suit fabrication.'),
      pain: L('Part rusak harus dibuat ulang, tapi gambarnya hilang. Hasil tiruan sering tidak pas.', 'A broken part must be remade, but the drawing is gone. Copies often don’t fit.'),
      build: [L('Ukur ulang dengan alat ukur presisi atau dari hasil scan', 'Re-measure with precision gauges or from a scan'), L('Model 3D dan gambar kerja 2D bertoleransi', 'A 3D model and a toleranced 2D drawing'), L('Siap untuk fabrikasi, CNC, atau vendor', 'Ready for fabrication, CNC or a vendor')],
      demos: [['#lab', L('Lihat di Lab 3D', 'See it in the 3D lab')]], svc: 'reverse', lab: 'reverse' }
  ];
  /* Target pelanggan, urut prioritas closing. Link personal: ?untuk=<key> */
  S.segments = [
    { k: 'workshop', n: L('Workshop & fabrikasi', 'Workshops & fabrication'), pain: L('Order menumpuk, tidak ada yang ditolak, tapi susah memilih mana yang didahulukan. Harga dan waktu selesai masih perkiraan, progres harus ditanya terus ke mandor.', 'Orders pile up and none are refused, yet prioritising is hard. Prices and finish dates are guesses, and progress means chasing the foreman.'),
      win: L('Estimasi harga dan jadwal yang terukur, progres terlihat tanpa menelepon mandor.', 'Measured prices and schedules, progress visible without calling the foreman.'),
      offers: ['auto', 'tools', 'reverse'], demos: [['demos/laboru-erp/index.html#order', L('LABORU ERP · order & estimasi', 'LABORU ERP · order & estimate')], ['demos/optimasi/index.html#biaya', L('Kalkulator biaya per unit', 'Unit cost calculator')], ['demos/optimasi/index.html#5s', L('Audit 5S bengkel', 'Workshop 5S audit')]] },
    { k: 'supplier', n: L('Supplier komponen pabrik', 'Factory component suppliers'), pain: L('Pelanggan pabrik menuntut mutu, dokumen, dan ketepatan kirim. Harga harus bersaing tapi biaya sebenarnya belum terhitung rinci.', 'Factory customers demand quality, documents and on-time delivery. Prices must compete while true costs are not yet itemised.'),
      win: L('Dokumen mutu siap audit, biaya per part jelas, pengiriman terpantau.', 'Audit-ready quality documents, clear cost per part, tracked deliveries.'),
      offers: ['tools', 'auto', 'monitor'], demos: [['demos/iso-ready/index.html', L('Persiapan audit ISO', 'ISO audit preparation')], ['demos/optimasi/index.html#biaya', L('Estimasi biaya per part', 'Cost per part')], ['demos/laboru-erp/index.html#proyek', L('QC & dokumen tiap tahap', 'QC & documents per stage')]] },
    { k: 'manufaktur', n: L('Manufaktur kecil–menengah', 'Small & mid-size manufacturers'), pain: L('Bill of Material diolah manual, perubahan engineering sering nyangkut, dan kapasitas produksi tidak terlihat jelas.', 'BOMs are handled by hand, engineering changes get stuck, and production capacity is unclear.'),
      win: L('Struktur produk rapi, perubahan terlacak, kapasitas dan biaya terlihat.', 'Clean product structures, tracked changes, visible capacity and cost.'),
      offers: ['tools', 'monitor', 'auto'], demos: [['demos/bom-engineering/index.html', L('Generator Bill of Material', 'Bill of Material generator')], ['demos/bom-engineering/index.html', L('Monitoring perubahan engineering', 'Engineering change meeting')], ['demos/work-system/index.html', L('Sistem kerja pabrik', 'Factory work system')]] },
    { k: 'kontraktor', n: L('Kontraktor industri', 'Industrial contractors'), pain: L('Owner minta laporan progres rutin, material dan tenaga harus pas, dokumentasi lapangan tercecer di chat.', 'Owners want regular progress reports, materials and labour must fit, and site records are scattered in chats.'),
      win: L('Laporan progres yang rapi untuk owner, kebutuhan material dan tenaga terhitung.', 'Tidy progress reports for owners, calculated material and labour needs.'),
      offers: ['auto', 'tools', 'monitor'], demos: [['demos/laboru-erp/index.html#proyek', L('Alur proyek berfoto', 'Photo-backed project flow')], ['demos/laboru-erp/index.html#wa', L('Laporan lewat WhatsApp (demo)', 'Reports over WhatsApp (demo)')], ['demos/work-system/index.html', L('Sistem kerja terhubung', 'Connected work system')]] },
    { k: 'monitoring', n: L('Pabrik yang butuh monitoring', 'Plants that need monitoring'), pain: L('Mesin atau robot sering berhenti, penyebab terbesarnya belum pernah diurutkan, dan pemakaian energi tidak terpantau.', 'Machines or robots stop often, the biggest causes have never been ranked, and energy use is untracked.'),
      win: L('Penyebab berhenti terurut, energi per unit terlihat, tindakan perbaikan tercatat.', 'Ranked stop causes, visible energy per unit, logged countermeasures.'),
      offers: ['monitor', 'auto', 'tools'], demos: [['demos/robot-welding/index.html', L('Analitik robot las', 'Welding robot analytics')], ['demos/optimasi/index.html#energi', L('Energi & CO₂', 'Energy & CO₂')], ['demos/robot-welding/index.html', L('Register countermeasure', 'Countermeasure register')]] }
  ];
  S.engage = {
    steps: [[L('Ngobrol 20 menit', '20-minute call'), L('Gratis. Anda cerita masalahnya, saya tanya alur dan datanya.', 'Free. You describe the problem; I ask about the flow and the data.')], [L('Bedah & proposal', 'Review & proposal'), L('Dalam 2 hari kerja: lingkup, jadwal, harga tetap.', 'Within 2 working days: scope, schedule, fixed price.')], [L('Bangun bertahap', 'Build in stages'), L('Demo setiap minggu dengan data Anda. Arah bisa dikoreksi lebih awal.', 'A weekly demo on your data, so the direction can be corrected early.')], [L('Serah terima', 'Hand-over'), L('Pelatihan tim, panduan, dan 30 hari perbaikan gratis.', 'Team training, a guide, and 30 days of free fixes.')]],
    trust: [L('Siap tanda tangan NDA', 'Ready to sign an NDA'), L('Data tetap milik Anda', 'Your data stays yours'), L('Termin 50% di awal, 50% saat serah terima', '50% upfront, 50% at hand-over'), L('Latar engineer lapangan: las, CNC, QC, ISO, Bill of Material', 'Shop-floor engineering background: welding, CNC, QC, ISO, BOM')]
  };
  S.v2.sell = { n: 'SOLUSI', a: L('Pilih usaha Anda.', 'Pick your business.'), b: L('Saya tunjukkan yang relevan.', 'I’ll show what’s relevant.'), lead: L('Empat solusi manufaktur utama: monitoring, otomasi, engineering & material, serta facility & workshop. Pilih masalah yang paling dekat dengan kondisi Anda; setiap solusi punya demo yang bisa dicoba.', 'Four core manufacturing solutions: monitoring, automation, engineering & material, and facility & workshop. Pick the problem closest to yours; each has a demo you can try.'),
    from: L('Mulai', 'From'), see3d: L('Lihat sorotan', 'See highlights'), quote: L('Minta penawaran', 'Ask for a quote'), copy: L('Salin link untuk dibagikan', 'Copy a link to share'), copied: L('Link tersalin', 'Link copied'), forU: L('Disiapkan untuk', 'Prepared for'), book: L('Jadwalkan 20 menit', 'Book 20 minutes'), pain: L('Yang biasa terjadi', 'What usually happens'), win: L('Yang Anda dapat', 'What you get'), try: L('Coba demo yang relevan', 'Try the relevant demos'), build: L('Yang saya bangun', 'What I build') };
  S.v2.lab = { n: '3D & PREDIKTIF', a: L('Sorotan dari aplikasi', 'Highlights from the apps'), b: L('yang saya bangun.', 'I have built.'), lead: L('Menu 3D untuk menghitung pengelasan, pengecatan, dan machining langsung dari model, serta grafik prediktif yang memperkirakan kapan mesin atau consumable perlu ditangani. Semua memakai data contoh.', '3D menus that compute welding, painting and machining straight from the model, plus predictive charts that estimate when a machine or consumable needs attention. All on sample data.') };
  /* sorotan: tambah item saat cuplikan aplikasi baru tersedia. kind: 3d | prediktif */
  S.highlights = [
    { f: 'rw-l3d', kind: '3d', href: 'demos/robot-welding/index.html', t: L('Layout pabrik 3D dengan status robot', '3D plant layout with robot status'), d: L('Pabrik motor listrik contoh dari gudang sampai lintasan uji. Titik robot berwarna sesuai status terakhirnya.', 'A sample electric-motorcycle plant, from warehouse to test track. Robot markers are coloured by latest status.') },
    { f: 'rw-r3d', kind: '3d', href: 'demos/robot-welding/index.html', t: L('Robot 3D & simulasi program las', '3D robot & weld program simulation'), d: L('Program diputar langkah demi langkah: cari kampuh, las, putar positioner. Dua versi dibandingkan waktu siklusnya.', 'The program plays step by step: seam search, weld, positioner turn. Two versions are compared by cycle time.') },
    { f: 'rw-pred', kind: 'prediktif', href: 'demos/robot-welding/index.html', t: L('Prediksi consumable dan stop time', 'Consumable and stop-time prediction'), d: L('Tiga model (linear, kuadratik, Holt) dibandingkan dengan galat MAE untuk memperkirakan kapan consumable diganti dan berapa jam berhenti.', 'Three models (linear, quadratic, Holt) compared by MAE to estimate when consumables need changing and how many hours will be lost.') },
    { f: 'bom-k3d', kind: '3d', href: 'demos/bom-engineering/index.html', t: L('Estimasi deposit las dari model 3D', 'Weld deposit estimate from the 3D model'), d: L('Panjang dan ukuran las dibaca dari model part untuk menghitung berat kawat dan waktu las.', 'Weld length and size are read from the part model to compute wire weight and weld time.') },
    { f: 'bom-p3d', kind: '3d', href: 'demos/bom-engineering/index.html', t: L('Estimasi pengecatan dari model 3D', 'Painting estimate from the 3D model'), d: L('Luas permukaan per sisi dihitung dari model untuk kebutuhan cat dan waktu proses.', 'Surface area per face is computed from the model for paint usage and process time.') },
    { f: 'bom-m3d', kind: '3d', href: 'demos/bom-engineering/index.html', t: L('Estimasi machining dari model 3D', 'Machining estimate from the 3D model'), d: L('Fitur yang perlu dimesin dikenali dari model, lalu waktu prosesnya diperkirakan.', 'Features that need machining are found on the model, then their process time is estimated.') },
    { f: 'fac-appr', kind: '3d', href: 'demos/facility-workshop/index.html', t: L('Approval drawing 3D & area kritis', '3D drawing approval & critical areas'), d: L('Area kritis ditandai di drawing sebelum jig atau fasilitas disetujui.', 'Critical areas are marked on the drawing before a jig or facility is approved.') },
    { f: 'fac-cal', kind: 'prediktif', href: 'demos/facility-workshop/index.html', t: L('Kalibrasi & masa pakai', 'Calibration & service life'), d: L('Jatuh tempo kalibrasi dan sisa masa pakai fasilitas terlihat jauh hari.', 'Calibration due dates and remaining service life are visible well ahead.') },
    { f: 'op-overview', kind: 'prediktif', href: 'demos/optimasi/index.html', t: L('Tren biaya & energi per unit', 'Cost & energy per unit trends'), d: L('Indeks biaya dan kWh per unit terhadap target, untuk melihat dampak tiap perbaikan.', 'Cost index and kWh per unit against target, to see the impact of each improvement.') }
  ];
  S.v2.ks = { a: L('Cara kerja sama', 'How we work'), b: L('jelas dari awal.', 'clear from day one.'), lead: L('Mulai dari satu masalah. Tidak perlu ganti sistem, tidak perlu kontrak panjang.', 'Start with one problem. No system replacement, no long contract.'), book: L('Jadwalkan 20 menit gratis', 'Book a free 20-minute call'), price: L('Lihat harga jasa', 'See service prices') };
  S.v2.lineDeep = L('Banyak pekerjaan di pabrik sebenarnya tidak perlu selama yang berjalan sekarang. Waktunya habis untuk mencari data, memindahkan informasi antarfile, menyusun laporan, menghitung kebutuhan, dan menunggu konfirmasi bagian lain. Saya memahami prosesnya dulu, merapikan aliran datanya, lalu membangun alat bantu yang sesuai dengan kebutuhan tim.', 'A lot of plant work takes longer than it needs to. The time goes into finding data, moving information between files, building reports, working out requirements and waiting for other departments to confirm. I learn the process first, tidy the data flow, then build tools that fit the team.');
  S.hero = ['rw-l3d', 'bom-k3d', 'fac-appr', 'lb-hub'];
})();

/* ==========================================================================
   MAKE VALUE VISIBLE — lapisan kredibilitas (mode Mendalam + halaman bukti/).
   Aturan isi: tidak ada angka hasil tanpa definisi, periode, metode, dan izin.
   Level bukti: 1 Konsep · 2 Demo berfungsi · 3 Prototipe tervalidasi ·
   4 Dipakai operasional · 5 Dampak terukur. Jangan naikkan level tanpa bukti.
   ========================================================================== */
(function () {
  'use strict';
  var L = function (id, en) { return { id: id, en: en }; };
  var S = window.SITE;
  S.mvv = {
    brand: L('Make value visible', 'Make value visible'),
    /* ---- rantai nilai ---- */
    chain: {
      n: L('Dari pekerjaan manual ke perbaikan', 'From manual work to improvement'),
      a: L('Mulai dari pekerjaan', 'Start with the work'), b: L('yang paling menyita waktu.', 'that takes the most time.'),
      lead: L('Semua alat di sini lahir dari permintaan nyata: atasan di bagian robot, bagian Bill of Material, dan bagian jig & fasilitas, lalu teman yang punya pabrik conveyor. Satu per satu dibuat offline, dipakai, lalu disambung jadi satu alur. Anda tidak harus membeli semuanya. Mulai dari tahap yang paling sakit.', 'Every tool here started as a real request: my seniors in robotics, Bill of Materials, and jigs & facilities, then a friend who runs a conveyor plant. Each was built offline, used, then joined into one flow. You don’t have to buy all of it. Start where it hurts most.'),
      steps: [
        { h: L('Otomasi', 'Automate'), d: L('Buang kerja manual yang berulang.', 'Remove repetitive manual work.'), x: L('BOM, tracker, administrasi proyek, jig & fasilitas', 'BOM, trackers, project admin, jigs & facilities'), demo: 'demos/bom-engineering/index.html' },
        { h: L('Kumpulkan', 'Collect'), d: L('Satukan data yang tercecer.', 'Bring scattered data together.'), x: L('Work order, catatan produksi, log robot, consumable, material', 'Work orders, production records, robot logs, consumables, material'), demo: 'demos/work-system/index.html' },
        { h: L('Pantau', 'Monitor'), d: L('Kondisi produksi terlihat tanpa keliling.', 'See production without walking the floor.'), x: L('Dashboard, KPI, OEE, downtime, progres, biaya', 'Dashboards, KPIs, OEE, downtime, progress, cost'), demo: 'demos/robot-welding/index.html' },
        { h: L('Analisis', 'Analyse'), d: L('Temukan penyebab, bukan tebakan.', 'Find causes, not guesses.'), x: L('Tren, Pareto, akar masalah, bottleneck, biaya', 'Trends, Pareto, root cause, bottlenecks, cost'), demo: 'demos/robot-insight/index.html' },
        { h: L('Prediksi', 'Predict'), d: L('Tahu lebih dulu sebelum berhenti.', 'Know before it stops.'), x: L('Prakiraan consumable & stop time, kalibrasi, umur pakai', 'Consumable & stop-time forecasts, calibration, service life'), demo: 'demos/robot-welding/index.html' },
        { h: L('Optimasi', 'Optimise'), d: L('Ubah analisis jadi tindakan dan rupiah.', 'Turn analysis into action and money.'), x: L('Produktivitas, biaya, energi, CO₂e per unit', 'Productivity, cost, energy, CO₂e per unit'), demo: 'demos/optimasi/index.html' }
      ],
      out: L('Tidak harus enam tahap sekaligus. Perusahaan bisa mulai dari satu pekerjaan, lalu menambah fungsi saat memang diperlukan.', 'You don’t need all six stages at once. Start with one job, and add more only when it’s actually needed.')
    },
    /* ---- persona: cermin masalah ---- */
    personas: {
      n: L('Siapa yang ingin dibantu', 'Who this helps'),
      a: L('Setiap posisi', 'Every role'), b: L('melihat masalah yang berbeda.', 'sees a different problem.'),
      lead: L('Masalah di pabrik sering saling berhubungan, tapi setiap orang punya tanggung jawab dan informasi yang berbeda. Pilih posisi yang paling dekat dengan pekerjaan Anda.', 'Plant problems are connected, but each person has different responsibilities and information. Pick the role closest to yours.'),
      list: [
        { who: L('Owner / direktur', 'Owner / director'), q: L('“Area mana yang paling banyak makan biaya dan kapasitas, dan saya baru tahu setelah bulan tutup?”', '“Which area eats the most cost and capacity, and why do I only find out after month-end?”'), proof: L('Yang bisa dilihat: progres pekerjaan, estimasi biaya, kapasitas, arus kas, dan hitungan biaya masalah sekarang dibanding biaya uji coba.', 'What you can see: work progress, cost estimates, capacity, cash flow, and the cost of today’s problem against the cost of a pilot.'), to: 'demos/work-system/index.html' },
        { who: L('Plant manager', 'Plant manager'), q: L('“Berapa lama saya harus menunggu laporan dari beberapa bagian sebelum tahu kondisi produksi?”', '“How long do I wait for reports from several sections before I know how production is doing?”'), proof: L('Yang bisa dilihat: KPI, pencapaian target, keterlambatan, masalah utama, dan status tindak lanjut di satu tampilan.', 'What you can see: KPIs, target attainment, delays, top issues and follow-up status in one view.'), to: 'demos/optimasi/index.html' },
        { who: L('Production manager', 'Production manager'), q: L('“Robot sering berhenti. Tapi kalau ditanya penyebab terbesarnya, jawaban tiap orang beda.”', '“The robots stop a lot. Ask for the biggest cause and everyone answers differently.”'), proof: L('Yang bisa dilihat: OEE, waktu berhenti, penyebab berhenti diurutkan menurut jam yang hilang, dan kebutuhan consumable.', 'What you can see: OEE, stop time, stop causes ranked by hours lost, and consumable needs.'), to: 'demos/robot-welding/index.html' },
        { who: L('Engineering manager', 'Engineering manager'), q: L('“Berapa jam engineer saya habis untuk mengolah, mengecek, dan memperbarui data yang sebenarnya bisa otomatis?”', '“How many engineering hours go into processing, checking and updating data that could be automatic?”'), proof: L('Yang bisa dilihat: estimasi biaya proses, standard time, struktur material, perubahan engineering, dan kebutuhan material, dengan aturan yang tertulis.', 'What you can see: process cost estimates, standard time, material structure, engineering changes and material needs, with written rules.'), to: 'demos/bom-engineering/index.html' },
        { who: L('Maintenance / facility', 'Maintenance / facility'), q: L('“Jig bermasalah. Drawing revisi mana yang dipakai, kapan terakhir kalibrasi, dan perbaikannya di tangan siapa?”', '“A jig fails. Which drawing revision is in use, when was it last calibrated, and who has the repair?”'), proof: L('Yang bisa dilihat: daftar aset, revisi drawing, jadwal kalibrasi, masa pakai, dan status perbaikan.', 'What you can see: the asset list, drawing revisions, calibration schedule, service life and repair status.'), to: 'demos/facility-workshop/index.html' },
        { who: L('IT manager', 'IT manager'), q: L('“Data kami keluar ke mana? Siapa yang bisa akses? Kalau pembuatnya pergi, siapa yang merawat?”', '“Where does our data go? Who can access it? If the builder leaves, who maintains it?”'), proof: L('Yang dibahas: lokasi penyimpanan, hak akses, integrasi, backup, dokumentasi, dan pemeliharaan. Beberapa alat bisa berjalan offline di browser atau di server lokal, sesuai rancangan.', 'What we discuss: storage location, access rights, integration, backups, documentation and maintenance. Some tools run offline in the browser or on a local server, depending on the design.'), to: 'bukti/#teknis' },
        { who: L('Procurement', 'Procurement'), q: L('“Lingkupnya apa, deliverable-nya apa, dan bagaimana kalau hasilnya tidak sesuai?”', '“What’s the scope, the deliverables, and what if it doesn’t match?”'), proof: L('Yang bisa diperiksa: ruang lingkup, hasil pekerjaan, jadwal, biaya, kriteria penerimaan, batas revisi, dan termin pembayaran.', 'What you can check: scope, deliverables, schedule, cost, acceptance criteria, revision limits and payment terms.'), to: 'harga/' }
      ]
    },
    /* ---- level bukti ---- */
    evidence: {
      n: L('Kredibilitas', 'Credibility'),
      a: L('Setiap pekerjaan di sini', 'Everything shown here'), b: L('bisa diperiksa dasarnya.', 'can be checked.'),
      lead: L('Setiap produk diberi label jujur. Demo publik selalu memakai data sintetis. Versi kerja yang dipakai di tempat kerja tidak dibuka datanya, dan tempat kerja saya bukan klien komersial dan tidak memberi endorsement. Level 1–5 adalah klasifikasi yang saya susun sendiri, bukan standar industri.', 'Each product carries an honest label. Public demos always use synthetic data. Versions used at work don’t expose data, and my employer is not a commercial client and gives no endorsement.'),
      levels: [
        { h: L('Konsep', 'Concept'), d: L('Ide, rancangan, prototipe awal, atau simulasi.', 'Idea, design, early prototype or simulation.') },
        { h: L('Demo berfungsi', 'Functional demo'), d: L('Bisa dijalankan dengan data contoh.', 'Runs on sample data.') },
        { h: L('Prototipe tervalidasi', 'Validated prototype'), d: L('Diuji pada skenario nyata, hasil uji terdokumentasi.', 'Tested on real scenarios, results documented.') },
        { h: L('Dipakai operasional', 'In operation'), d: L('Dipakai dalam kerja nyata, pengguna dan periode jelas.', 'Used in real work, with clear users and period.') },
        { h: L('Dampak terukur', 'Measured impact'), d: L('Ada baseline, hasil aktual, metode, dan validasi.', 'Baseline, actual result, method and validation.') }
      ],
      head: [L('Produk', 'Product'), L('Asal permintaan', 'Origin'), L('Demo publik', 'Public demo'), L('Versi kerja', 'Working version'), L('Yang belum terbukti', 'Not yet proven')],
      rows: [
        [L('Robot Welding Monitoring', 'Robot Welding Monitoring'), L('Atasan bagian robot', 'Senior, robotics section'), 2, [4, L('dipakai di rapat monitoring', 'used in monitoring meetings')], L('Angka perbaikan belum dipublikasikan; model umur (LSTM) masih riset S2', 'Improvement figures not published; life model (LSTM) still master’s research')],
        [L('Material & Engineering', 'Material & Engineering'), L('Atasan bagian Bill of Material', 'Senior, BOM section'), 2, [4, L('dipakai di pekerjaan harian', 'used in daily work')], L('Akurasi estimasi proses terhadap waktu aktual', 'Process-estimate accuracy vs actual time')],
        [L('Facility & Workshop', 'Facility & Workshop'), L('Atasan bagian jig & fasilitas', 'Senior, jigs & facilities'), 2, [4, L('dipakai bagian jig & fasilitas', 'used by the jigs & facilities section')], L('Angka hasil belum dipublikasikan; sinkron ke server bersama', 'Results not published; shared-server sync')],
        [L('LABORU Work System', 'LABORU Work System'), L('Teman, pabrik conveyor & fasilitas', 'A friend’s conveyor & facility plant'), 2, [3, L('uji coba 3 bulan sedang berjalan', '3-month trial in progress')], L('Hasil uji coba; bot WhatsApp ke nomor resmi', 'Trial results; WhatsApp bot on an official number')],
        [L('Optimasi biaya, energi & CO₂e', 'Cost, energy & CO₂e optimisation'), L('Inisiatif sendiri dari analisis', 'Self-initiated from analysis'), 2, [1, L('kerangka analisis', 'analysis framework')], L('Baseline energi dari pabrik nyata', 'An energy baseline from a real plant')],
        [L('Predictive maintenance', 'Predictive maintenance'), L('Tesis S2', 'Master’s thesis'), 2, [1, L('riset', 'research')], L('Validasi model pada data historis yang cukup', 'Model validation on enough history')]
      ],
      rule: L('Tidak ada yang saya beri level 5. Level 5 baru diberikan setelah ada baseline, periode ukur, metode, dan izin untuk menampilkannya.', 'Nothing is labelled level 5 yet. Level 5 needs a baseline, a measurement period, a method, and permission to show it.'),
      cta: L('Buka bukti 12 bagian per produk', 'Open the 12-part evidence per product')
    },
    /* ---- tangga penawaran ---- */
    ladder: {
      n: L('Cara membeli', 'How to buy'),
      a: L('Tidak perlu langsung', 'No need to start'), b: L('membeli sistem besar.', 'with a big system.'),
      lead: L('Kita mulai dari satu proses. Setiap tahap punya hasil yang jelas, dan Anda lanjut hanya kalau hasilnya sesuai kebutuhan. Langkah yang paling mudah dibeli: uji coba terbatas untuk satu masalah operasional. Harga ada di halaman Harga.', 'We start with one process. Each step has a clear output, and you move on only if it fits your needs. The easiest first purchase: a limited pilot on one operational problem. Prices are on the Prices page.'),
      steps: [
        { h: L('Diskusi awal gratis', 'Free first call'), d: L('20 menit. Satu pekerjaan dibahas: alurnya sekarang, bagian yang paling menyita waktu, data yang ada, dan cocok tidaknya diotomasi. Pemetaan mendalam tidak termasuk.', '20 minutes on one job: how it runs now, where the time goes, what data exists, and whether automation fits. In-depth mapping is not included.'), t: L('Masuk', 'Entry') },
        { h: L('Pemetaan proses (berbayar)', 'Process mapping (paid)'), d: L('Alur kerja sekarang, kondisi awal (baseline), akar masalah, hitungan manfaat, dan lingkup uji coba.', 'Current workflow, baseline, root cause, benefit calculation and pilot scope.'), t: L('Masuk', 'Entry') },
        { h: L('Uji coba satu masalah', 'One-problem pilot'), d: L('Satu masalah, satu lingkup. Contoh: satu laporan produksi manual, satu area robot las, satu estimasi biaya & material, atau satu administrasi jig. Termasuk uji, dokumentasi, pelatihan, serah terima.', 'One problem, one scope. For example one manual production report, one welding-robot area, one cost & material estimate, or one jig admin process. Includes tests, docs, training and hand-over.'), t: L('Inti', 'Core') },
        { h: L('Sistem operasional terhubung', 'Connected operations system'), d: L('Beberapa proses disambung: alur data, dashboard, KPI, laporan rapat.', 'Several processes joined: data flow, dashboards, KPIs, meeting reports.'), t: L('Inti', 'Core') },
        { h: L('Analisis & prediksi', 'Analysis & prediction'), d: L('Kalau data sudah cukup dan konsisten: analisis kinerja, model prakiraan, rencana perbaikan. Akurasi model diuji dulu sebelum dipakai mengambil keputusan.', 'Once the data is sufficient and consistent: performance analysis, forecasting, improvement plan. Model accuracy is tested before it drives decisions.'), t: L('Lanjut', 'Expand') },
        { h: L('Pendampingan bulanan', 'Monthly support'), d: L('Perawatan, penambahan fitur, review berkala, pelatihan user baru.', 'Maintenance, enhancements, periodic reviews, new-user training.'), t: L('Berulang', 'Recurring') }
      ],
      terms: [L('Siap tanda tangan NDA', 'Ready to sign an NDA'), L('Data tetap milik Anda', 'Your data stays yours'), L('Lingkup, durasi, deliverable, dan kriteria terima ditulis sebelum mulai', 'Scope, duration, deliverables and acceptance criteria written before starting'), L('Batas revisi jelas', 'Clear revision limits'), L('Termin 50% di awal, 50% saat serah terima', '50% upfront, 50% at hand-over'), L('30 hari perbaikan gratis setelah serah terima', '30 days of free fixes after hand-over')]
    },
    /* ---- counter-tesis ---- */
    objections: {
      n: L('Counter-tesis', 'Counter-thesis'),
      a: L('Mungkin ada alasan', 'There may be reasons'), b: L('untuk tidak memakai jasa saya.', 'not to hire me.'),
      lead: L('Saya tulis sendiri alasan orang menolak, supaya Anda tidak perlu menebak. Di setiap alasan ada jawaban jujurnya, termasuk kapan Anda memang lebih baik tidak membeli.', 'I wrote down the reasons people say no, so you don’t have to guess. Each has an honest answer, including when you really are better off not buying.'),
      list: [
        [L('“Produknya kebanyakan. Spesialisnya apa?”', '“Too many products. What’s the speciality?”'), L('Benar, katalognya lebar. Intinya satu: memangkas kerja manual di produksi dan engineering, lalu membuatnya terlihat. Kita mulai dari satu masalah saja.', 'True, the catalogue is wide. The core is one thing: cutting manual production and engineering work, then making it visible. We start with one problem.')],
        [L('“Terlalu teknis, saya tidak paham manfaatnya.”', '“Too technical, I don’t see the benefit.”'), L('Setiap produk punya ringkasan satu paragraf: untuk siapa, masalah apa, dampak apa. Detail teknis hanya untuk yang mau memeriksa.', 'Each product has a one-paragraph summary: who, what problem, what impact. Technical detail is only for those who want to check.')],
        [L('“Demonya tidak sama dengan proses saya.”', '“The demo doesn’t match my process.”'), L('Wajar. Demo memakai pabrik fiktif. Di cek proses, kita coba dengan contoh data Anda supaya Anda bisa menilai sendiri.', 'Fair. Demos use a fictional plant. In the process check we try a sample of your data so you can judge yourself.')],
        [L('“Mana bukti hasilnya?”', '“Where’s the proof of results?”'), L('Angka hasil kerja nyata belum saya publikasikan karena belum ada izin dan metode ukurnya belum lengkap. Yang saya janjikan: baseline diukur bersama di awal, hasil diukur dengan cara yang sama di akhir.', 'I haven’t published real results: no permission yet and the measurement method isn’t complete. My promise: we measure the baseline together at the start, and the result the same way at the end.')],
        [L('“Itu cuma demo, belum dipakai di lapangan.”', '“It’s just a demo, not used in the field.”'), L('Lihat tabel level bukti. Demo publik memang level 2. Versi kerjanya dipakai di pekerjaan harian dan rapat, tapi datanya tidak boleh saya buka.', 'See the evidence table. Public demos are level 2. The working versions are used in daily work and meetings, but I can’t open their data.')],
        [L('“ROI-nya tidak jelas.”', '“The ROI is unclear.”'), L('Kita hitung bersama: jam kerja yang habis × biaya per jam, ditambah biaya salah atau terlambat. Saya pisahkan penghematan nyata, biaya yang terhindar, dan kapasitas yang dibebaskan.', 'We calculate together: hours spent × cost per hour, plus the cost of errors or delays. I separate hard savings, cost avoidance, and freed capacity.')],
        [L('“Takut biayanya membengkak.”', '“Afraid the cost will balloon.”'), L('Harga tetap per lingkup. Tambahan di luar lingkup ditulis dan disetujui dulu, tidak ada tagihan kejutan.', 'Fixed price per scope. Anything extra is written and approved first; no surprise invoices.')],
        [L('“Offline itu terbatas.”', '“Offline is limiting.”'), L('Betul untuk kolaborasi lintas lokasi. Kelebihannya: jalan tanpa server dan data tidak keluar. Kalau butuh berbagi, kita pakai tukar data terjadwal atau server lokal.', 'True for multi-site collaboration. The upside: no server, and data never leaves. If you need sharing, we use scheduled data exchange or a local server.')],
        [L('“Data perusahaan kami aman?”', '“Is our company data safe?”'), L('Siap NDA. Data tetap milik Anda dan tetap di perangkat Anda. Saya tidak butuh akses ke sistem yang tidak relevan.', 'NDA-ready. Your data stays yours, on your devices. I don’t need access to unrelated systems.')],
        [L('“Nanti kami tergantung pada pembuatnya.”', '“We’ll depend on the builder.”'), L('Serah terima mencakup panduan, pelatihan tim, dan file sumber. Pendampingan bulanan opsional, bukan syarat.', 'Hand-over includes a guide, team training and source files. Monthly support is optional, not required.')],
        [L('“Takut implementasinya mengganggu produksi.”', '“Afraid implementation will disrupt production.”'), L('Pilot berjalan berdampingan dengan cara lama. Kalau tidak cocok, cara lama tetap ada. Tidak ada yang dimatikan sebelum yang baru terbukti.', 'The pilot runs alongside the old way. If it doesn’t fit, the old way is still there. Nothing is switched off before the new one proves itself.')],
        [L('“Belum ada referensi klien.”', '“No client references yet.”'), L('Benar, ini jujur. Gantinya: demo yang bisa Anda coba sendiri, level bukti yang terbuka, dan pilot kecil dengan risiko kecil.', 'True, and I say so. Instead: demos you can try yourself, open evidence levels, and a small pilot with small risk.')],
        [L('“Masalahnya belum mendesak.”', '“It isn’t urgent.”'), L('Mungkin memang belum. Coba hitung: berapa jam per minggu habis untuk mengumpulkan laporan? Kalau angkanya kecil, tunda saja. Saya tidak akan memaksa.', 'Maybe not. Try this: how many hours a week go into collecting reports? If it’s small, wait. I won’t push.')],
        [L('“Keputusannya bukan di saya.”', '“It’s not my decision.”'), L('Saya siapkan ringkasan satu halaman untuk atasan Anda: masalah, biaya masalah, lingkup pilot, risiko. Anda tinggal bawa ke rapat.', 'I’ll prepare a one-page summary for your boss: problem, cost of the problem, pilot scope, risks. You just take it to the meeting.')],
        [L('“Excel saja sudah cukup.”', '“Excel is enough.”'), L('Kalau prosesnya sederhana dan dipegang satu orang, Excel memang lebih murah, dan saya akan bilang begitu. Sistem baru masuk akal kalau banyak orang, banyak revisi, dan pengecekan berulang.', 'If the process is simple and owned by one person, Excel really is cheaper, and I’ll tell you so. A new system makes sense with many people, many revisions and repeated checks.')]
      ]
    },
    /* ---- standar ukur ---- */
    measure: {
      n: L('Standar ukur', 'Measurement standard'),
      a: L('Setiap angka', 'Every number'), b: L('harus punya dasar hitungnya.', 'needs a basis.'),
      lead: L('Setiap hasil yang nanti saya tampilkan wajib punya baseline, periode, metode, dan faktor lain yang ikut berpengaruh.', 'Every result I show must have a baseline, a period, a method, and the other factors involved.'),
      dims: [[L('Produktivitas', 'Productivity'), L('Output per jam, cycle time', 'Output per hour, cycle time')], [L('Waktu', 'Time'), L('Waktu proses, waktu menyusun laporan', 'Processing time, report preparation time')], [L('Mutu', 'Quality'), L('Error rate, rework', 'Error rate, rework')], [L('Mesin', 'Equipment'), L('Availability, downtime, utilisasi', 'Availability, downtime, utilisation')], [L('Engineering', 'Engineering'), L('Waktu olah BOM, akurasi revisi', 'BOM processing time, revision accuracy')], [L('Proyek', 'Project'), L('Deviasi jadwal, tingkat selesai', 'Schedule variance, completion rate')], [L('Keuangan', 'Financial'), L('Biaya tenaga, consumable, penghematan', 'Labour, consumables, savings')], [L('Energi & lingkungan', 'Energy & environment'), L('kWh per unit, CO₂e per unit', 'kWh per unit, CO₂e per unit')], [L('Prediksi', 'Prediction'), L('MAE, RMSE, precision, recall', 'MAE, RMSE, precision, recall')]],
      formulas: [[L('Hemat waktu', 'Time saving'), '(T sebelum − T sesudah) ÷ T sebelum × 100%'], [L('Turun error', 'Error reduction'), '(E sebelum − E sesudah) ÷ E sebelum × 100%'], [L('Manfaat tahunan', 'Annual benefit'), L('manfaat per bulan × 12, hanya jika polanya sudah stabil. Hasil pilot beberapa minggu tidak disetahunkan.', 'monthly benefit × 12, only once the pattern is stable. A few weeks of pilot data are not annualised.')]],
      kinds: [[L('Penghematan nyata', 'Hard savings'), L('Pengeluaran yang benar-benar turun.', 'Spending that actually fell.')], [L('Biaya terhindar', 'Cost avoidance'), L('Biaya yang tidak jadi keluar.', 'Cost that didn’t happen.')], [L('Peluang kapasitas', 'Capacity opportunity'), L('Jam yang dibebaskan, belum tentu jadi uang.', 'Freed hours, not necessarily cash.')]]
    },
    /* ---- purnajual ---- */
    after: {
      n: L('Setelah serah terima', 'After hand-over'),
      a: L('Setelah pekerjaan selesai,', 'After the work is done,'), b: L('solusinya harus benar-benar dipakai.', 'it has to actually get used.'),
      lead: L('Ada pengujian, dokumentasi, pelatihan pengguna, dan saya yang menghubungi duluan untuk memastikan semuanya berjalan.', 'Testing, documentation, user training, and I get in touch first to make sure it’s all running.'),
      steps: [[L('Hari 1', 'Day 1'), L('Pastikan sistem jalan dan user bisa memakai.', 'Confirm it runs and users can use it.')], [L('Hari 3', 'Day 3'), L('Tanya kendala awal.', 'Ask about early issues.')], [L('Hari 7', 'Day 7'), L('Cek alur kerja sudah sesuai.', 'Check the workflow fits.')], [L('Hari 14', 'Day 14'), L('Cari hambatan pakai, tambah pelatihan bila perlu.', 'Find adoption blockers, add training if needed.')], [L('Hari 30', 'Day 30'), L('Review hasil terhadap baseline.', 'Review results against the baseline.')], [L('Hari 60–90', 'Day 60–90'), L('Evaluasi lanjutan dan peluang berikutnya.', 'Follow-up review and next opportunities.')]],
      quote: L('Selamat siang Pak, saya Auzan. Saya mau memastikan sistem yang kemarin sudah membantu tim Bapak, bukan sekadar selesai dibuat. Ada bagian yang masih terasa menyulitkan?', 'Good afternoon, this is Auzan. I want to make sure the system is actually helping your team, not just delivered. Is any part still getting in the way?')
    },
    impact: {
      n: L('Hasil pekerjaan', 'Results'),
      a: L('Pekerjaan yang berhasil saya sederhanakan.', 'Work I’ve made simpler.'),
      note: L('Per kejadian. Perkiraan dari pemakaian versi kerja, belum diaudit pihak ketiga. Rincian 19 pekerjaan ada di Mendalam. Demo memakai pabrik motor listrik fiktif.', 'Estimates from using the working versions, not third-party audited. Demos use a fictional electric-motorcycle plant.'),
      more: L('Lihat cara kerjanya', 'See how it works'),
      list: [
        { t0: L('1 hari', '1 day'), t1: L('15 menit', '15 min'), what: L('Estimasi cost part baru', 'New-part cost estimate'), kind: L('Engineering', 'Engineering'), to: 'case-bom-engineering', demo: 'demos/bom-engineering/index.html' },
        { t0: L('1 hari', '1 day'), t1: L('30 menit', '30 min'), what: L('Harga & jadwal pekerjaan', 'Price & lead time for a job'), kind: L('Project', 'Project'), to: 'case-work-system', demo: 'demos/work-system/index.html' },
        { t0: L('4 jam', '4 hours'), t1: L('30 menit', '30 min'), what: L('Approval drawing jig', 'Jig drawing approval'), kind: L('Fasilitas', 'Facility'), to: 'case-facility-workshop', demo: 'demos/facility-workshop/index.html' },
        { t0: L('2 jam', '2 hours'), t1: L('15 menit', '15 min'), what: L('Bahan rapat robot las', 'Welding-robot meeting pack'), kind: L('Produksi', 'Production'), to: 'case-robot-welding', demo: 'demos/robot-welding/index.html' }
      ]
    },
    /* Fitur yang memotong waktu. img dari assets/img/fitur (tangkapan demo, data fiktif). t = perkiraan, kecuali ok:true. */
    feats: {
      n: L('Alat bantu & contoh pekerjaan', 'Tools & examples'),
      a: L('Pekerjaan yang saya', 'Jobs I built'), b: L('buatkan alat bantunya.', 'tools for.'),
      lead: L('Tangkapan layar asli dari alat yang saya bangun. Setiap fitur menjawab satu pekerjaan yang biasanya makan jam. Semua demo saya bangun ulang dari nol di luar jam kerja, memakai pabrik motor listrik fiktif: tidak ada data, kode, drawing, atau proses dari pemberi kerja mana pun.', 'Real screenshots of tools I built. Each feature answers one job that usually eats hours. Every demo was rebuilt from scratch outside work hours, using a fictional electric-motorcycle plant: no data, code, drawings or processes from any employer.'),
      all: L('Semua', 'All'), more: L('Lihat 18 fitur', 'See all 18 features'), open: L('Coba di demo', 'Try in the demo'),
      pain: L('Dulu', 'Before'), does: L('Sekarang', 'Now'),
      note: L('Waktu adalah perkiraan per kejadian dari pengalaman kerja, akan diukur ulang di pilot Anda.', 'Times are per-occurrence estimates from work experience, re-measured in your pilot.'),
      ov: ['cost', 'consum', 'loss', 'predict', 'approval', 'nego'],
      groups: [
        { k: 'eng', n: L('Engineering', 'Engineering') }, { k: 'prod', n: L('Produksi & robot', 'Production & robots') },
        { k: 'fac', n: L('Fasilitas & workshop', 'Facility & workshop') }, { k: 'pm', n: L('Project & owner', 'Project & owner') }
      ],
      list: [
        { id: 'cost', g: 'eng', img: 'cost', demo: 'demos/optimasi/index.html', t0: L('1 hari', '1 day'), t1: L('15 menit', '15 min'),
          n: L('Kalkulator biaya proses per unit', 'Cost per unit'), pain: L('Biaya part baru dihitung manual dari banyak file, angkanya beda tiap orang.', 'New-part cost built by hand from many files; every person gets a different number.'), does: L('Isi waktu proses, kawat, gas, listrik, overhead: biaya per unit dan komposisinya keluar saat itu juga. Asumsi tertulis.', 'Enter process time, wire, gas, power, overhead: unit cost and its breakdown appear instantly. Assumptions written down.') },
        { id: 'stdtime', g: 'eng', img: 'stdtime', demo: 'demos/bom-engineering/index.html', t0: L('3 jam', '3 hours'), t1: L('20 menit', '20 min'),
          n: L('Pengolahan time study & standard time', 'Standard time from time studies'), pain: L('Time study tercecer di form dan video, selisih dengan budget baru ketahuan saat biaya lewat.', 'Time studies scattered across forms and videos; the gap to budget shows only when cost overruns.'), does: L('Semua time study per proses di satu tabel. Standard time yang naik atau turun dari budget langsung ditandai.', 'All time studies per process in one table. Standard time drifting above or below budget is flagged.') },
        { id: 'paint', g: 'eng', img: 'paint', demo: 'demos/bom-engineering/index.html', t0: L('2 jam', '2 hours'), t1: L('5 menit', '5 min'),
          n: L('Estimasi biaya cat dari model CAD', 'Paint cost from CAD area'), pain: L('Luas cat ditaksir per part, biaya cat per unit tidak pernah pasti.', 'Paint area guessed per part; paint cost per unit is never certain.'), does: L('Luas permukaan diambil dari model CAD, dikali harga cat: biaya per part dan selisih ke budget.', 'Surface area taken from the CAD model, times paint price: cost per part and variance to budget.') },
        { id: 'consum', g: 'eng', img: 'consum', demo: 'demos/bom-engineering/index.html', t0: L('2 jam', '2 hours'), t1: L('5 menit', '5 min'),
          n: L('Estimasi kawat las dari model 3D', 'Weld wire from the 3D model'), pain: L('Pemakaian kawat las per part pakai angka lama, stok sering kurang atau berlebih.', 'Wire use per part relies on old figures; stock runs short or piles up.'), does: L('Berat deposit las dihitung dari 3D, dibandingkan data robot dan standar consumable.', 'Weld deposit weight computed from 3D, compared with robot data and consumable standards.') },
        { id: 'ecn', g: 'eng', img: 'ecn', demo: 'demos/bom-engineering/index.html', t0: L('3 jam', '3 hours'), t1: L('15 menit', '15 min'),
          n: L('Monitoring perubahan engineering', 'Engineering change meeting'), pain: L('Status perubahan dikejar lewat chat ke tiap PIC, tabel rapat disusun ulang tiap minggu.', 'Change status chased by chat with each owner; the meeting table rebuilt every week.'), does: L('Satu tabel per minggu: status, PIC, tanggal rilis, follow-up. Ekspor Excel dan rekap email satu klik.', 'One weekly table: status, owner, release date, follow-up. Excel export and email recap in one click.') },
        { id: 'wc3d', g: 'eng', img: 'wc3d', demo: 'demos/bom-engineering/index.html', t0: L('1 hari', '1 day'), t1: L('30 menit', '30 min'),
          n: L('Visualisasi layout work center 3D', '3D work-center layout'), pain: L('Mau pindah mesin atau tambah line, layout digambar ulang dan jalur supply dihitung kira-kira.', 'Moving a machine or adding a line means redrawing the layout and guessing supply routes.'), does: L('Work center, storage, dan fasilitas di layout 3D. Jalur supply dan jarak terlihat sebelum ada yang dipindah.', 'Work centers, storage and facilities in 3D. Supply routes and distances visible before anything moves.') },
        { id: 'loss', g: 'prod', img: 'loss', demo: 'demos/robot-welding/index.html', t0: L('2 jam', '2 hours'), t1: L('1 menit', '1 min'),
          n: L('Analisis Pareto downtime robot', 'Robot stop-cause Pareto'), pain: L('Penyebab stop dicari dari log robot satu per satu sebelum rapat.', 'Stop causes dug out of each robot log before the meeting.'), does: L('Pareto menit stop per penyebab dan per robot, plus peta jam rawan dalam seminggu.', 'Pareto of stop minutes by cause and robot, plus a heat map of risky hours in the week.') },
        { id: 'predict', g: 'prod', img: 'predict', demo: 'demos/robot-welding/index.html', t0: L('45 menit', '45 min'), t1: L('10 menit', '10 min'),
          n: L('Analisis alarm & prediksi consumable', 'Alarm & consumable prediction'), pain: L('Robot berhenti mendadak karena nozzle atau liner telat diganti.', 'Robots stop suddenly because a nozzle or liner was changed too late.'), does: L('Alarm yang akan muncul dan consumable yang akan habis diperkirakan dari pola, jadi diganti sebelum stop.', 'Upcoming alarms and worn consumables forecast from patterns, so they are changed before a stop.') },
        { id: 'crane', g: 'prod', img: 'crane', demo: 'demos/robot-welding/index.html', t0: L('20 menit', '20 min'), t1: L('5 menit', '5 min'),
          n: L('Monitoring antrean crane antar-area', 'Crane queue between cells'), pain: L('Operator menunggu crane tanpa tahu urutan, dua sel berebut di jam yang sama.', 'Operators wait for the crane with no order; two cells fight for it at the same time.'), does: L('Permintaan crane masuk antrian, waktu tunggu dan sel yang rebutan terlihat per jam.', 'Crane requests join a queue; waiting time and contested cells visible by the hour.') },
        { id: 'report', g: 'prod', img: 'report', demo: 'demos/robot-welding/index.html', t0: L('1 hari', '1 day'), t1: L('1 jam', '1 hour'),
          n: L('Laporan PowerPoint otomatis', 'Automatic PPT report'), pain: L('Laporan bulanan ke atasan disusun dari screenshot dan angka yang disalin ulang.', 'The monthly report is assembled from screenshots and retyped numbers.'), does: L('Pilih periode, laporan PowerPoint dari template keluar berisi grafik dan angka terbaru.', 'Pick a period; a PowerPoint from your template comes out with the latest charts and numbers.') },
        { id: 'ideas', g: 'prod', img: 'ideas', demo: 'demos/robot-welding/index.html', t0: L('4 jam', '4 hours'), t1: L('30 menit', '30 min'),
          n: L('Peluang perbaikan dari data', 'Improvement ideas from data'), pain: L('Proposal improvement dimulai dari kertas kosong, ROI dihitung belakangan.', 'Improvement proposals start from a blank page; ROI comes later.'), does: L('Ide disusun otomatis dari data robot, lengkap dengan biaya, ROI, dan waktu balik modal.', 'Ideas generated from robot data, with cost, ROI and payback time.') },
        { id: 'approval', g: 'fac', img: 'approval', demo: 'demos/facility-workshop/index.html', t0: L('4 jam', '4 hours'), t1: L('30 menit', '30 min'),
          n: L('Persetujuan drawing digital', 'Digital drawing approval'), pain: L('Drawing jig dicetak lalu dibawa keliling untuk tanda tangan drafter, atasan, manager.', 'Jig drawings printed and walked around for drafter, supervisor and manager signatures.'), does: L('Drawing antre per peran, stamp dan revisi tercatat, siapa yang menahan terlihat.', 'Drawings queue by role; stamps and revisions are logged; who is holding it is visible.') },
        { id: 'calib', g: 'fac', img: 'calib', demo: 'demos/facility-workshop/index.html', t0: L('4 jam', '4 hours'), t1: L('10 menit', '10 min'),
          n: L('Monitoring kalibrasi & umur alat', 'Calibration & tool life'), pain: L('Jatuh tempo kalibrasi dicek manual, alat lewat jadwal baru ketahuan saat audit.', 'Calibration due dates checked by hand; overdue tools found only at audit.'), does: L('Timeline kalibrasi semua jig dan alat angkat, reminder email sebelum jatuh tempo.', 'Calibration timeline for every jig and lifting tool, email reminders before due.') },
        { id: 'wsched', g: 'fac', img: 'wsched', demo: 'demos/facility-workshop/index.html', t0: L('2 jam', '2 hours'), t1: L('5 menit', '5 min'),
          n: L('Penjadwalan pekerjaan workshop', 'Automatic workshop schedule'), pain: L('Jadwal pekerja disusun di papan, order yang akan telat baru ketahuan saat telat.', 'Worker schedules drawn on a board; late orders noticed only once late.'), does: L('Work order dijadwalkan per orang sesuai skill dan jam. Estimasi selesai dan biaya antrian dihitung ulang otomatis.', 'Work orders scheduled per person by skill and hours. Finish estimate and queue cost recalculated automatically.') },
        { id: 'nego', g: 'pm', img: 'nego', demo: 'demos/work-system/index.html', t0: L('1 hari', '1 day'), t1: L('30 menit', '30 min'),
          n: L('Estimasi harga & waktu penyelesaian', 'Price & lead-time estimate'), pain: L('Harga dan jadwal penawaran ditebak, percepatan disanggupi tanpa hitung kapasitas.', 'Quote price and lead time guessed; rush orders accepted without checking capacity.'), does: L('Isi 6 kolom, sisanya dihitung dari proyek selesai dan kapasitas hari ini: harga, lama kerja, peluang menang.', 'Fill 6 fields; the rest comes from past projects and today’s capacity: price, lead time, win chance.') },
        { id: 'o2c', g: 'pm', img: 'o2c', demo: 'demos/work-system/index.html', t0: L('1 jam', '1 hour'), t1: L('5 menit', '5 min'),
          n: L('Alur order sampai pembayaran', 'Order to cash'), pain: L('Posisi order ditanya ke mandor, sales, dan finance satu per satu.', 'Order status asked of the foreman, sales and finance one by one.'), does: L('Timeline order rencana vs aktual dari inquiry, penawaran, produksi, sampai pembayaran. Yang macet dan siapa PIC-nya terlihat.', 'One board from inquiry, quote and production to payment. What is stuck and who owns it is visible.') },
        { id: 'cash', g: 'pm', img: 'cash', demo: 'demos/work-system/index.html', t0: L('3 jam', '3 hours'), t1: L('5 menit', '5 min'),
          n: L('Proyeksi arus kas 12 minggu', '12-week cash flow'), pain: L('Kas, piutang, dan margin direkap di Excel menjelang akhir bulan.', 'Cash, receivables and margin compiled in Excel near month-end.'), does: L('Kas masuk, order, piutang lewat tempo, dan proyeksi 12 minggu diperbarui dari order yang berjalan.', 'Cash in, orders, overdue receivables and a 12-week projection updated from running orders.') },
        { id: 'iso', g: 'pm', img: 'iso', demo: 'demos/work-system/index.html', t0: L('10 hari', '10 days'), t1: L('3 hari', '3 days'),
          n: L('Persiapan dokumen audit ISO', 'One-click ISO audit pack'), pain: L('Menjelang audit, dokumen dan rekaman dicari dan dirapikan berminggu-minggu.', 'Before audits, documents and records are hunted and tidied for weeks.'), does: L('Kesiapan per klausul ISO 9001 dan 45001, celah dokumen kritis, dan paket semua dokumen audit dalam satu klik.', 'Readiness per ISO 9001 and 45001 clause, critical document gaps, and every audit document packed in one click.') }
      ]
    },
    /* Peta waktu terbuang. b/a = menit per kejadian, f = kejadian per bulan.
       ok: true = angka dikonfirmasi pemilik; false = perkiraan awal, wajib dicek sebelum dipakai jualan. */
    waste: {
      n: L('Pekerjaan yang paling menyita waktu', 'Work that eats the most time'),
      a: L('Pekerjaan kecil yang berulang,', 'Small jobs repeated often'), b: L('kalau dikumpulkan jadi besar.', 'add up to a lot.'),
      lead: L('Dilihat dari kursi engineering manager dan project manager: pekerjaan yang paling banyak menghabiskan jam orang mahal, berapa kali terjadi sebulan, dan berapa jam yang kembali.', 'From the engineering and project manager’s chair: the work that burns the most expensive hours, how often it happens per month, and how many hours come back.'),
      head: [L('Pekerjaan', 'Work'), L('Sebelum → sesudah', 'Before → after'), L('Per bulan', 'Per month'), L('Jam kembali / bulan', 'Hours back / month')],
      est: L('perkiraan', 'estimate'),
      total: L('jam kembali per bulan, satu tim', 'hours back per month, one team'),
      note: L('Hitungan: (menit sebelum − menit sesudah) × kejadian per bulan. Angka bertanda “perkiraan” berasal dari pengalaman kerja dan akan diukur ulang di pilot Anda. Jam kembali adalah peluang kapasitas, belum tentu penghematan uang. 1 hari kerja dihitung 8 jam. Total dihitung dari angka sebelum pembulatan, jadi jumlah baris yang sudah dibulatkan bisa selisih 1–2 jam.', 'Calculation: (minutes before − minutes after) × occurrences per month. “Estimate” figures come from work experience and will be re-measured in your pilot. Hours back are capacity, not necessarily cash savings.'),
      roles: [
        { r: L('Engineering manager', 'Engineering manager'), items: [
          { w: L('Menghitung estimasi biaya part baru (las, cat, machining, consumable, standard time)', 'New-part cost estimate (welding, paint, machining, consumables, standard time)'), b: 480, a: 15, f: 8, ok: false, demo: 'demos/bom-engineering/index.html' },
          { w: L('Menyusun MBOM dari EBOM dan aturan proses produksi', 'MBOM from EBOM per model'), b: 480, a: 5, f: 4, ok: true, demo: 'demos/bom-engineering/index.html' },
          { w: L('Memantau status perubahan engineering (ECN) dari tiap penanggung jawab', 'Chasing engineering-change status with each owner'), b: 30, a: 2, f: 40, ok: false, demo: 'demos/bom-engineering/index.html' },
          { w: L('Menyiapkan rekap perubahan engineering untuk rapat mingguan', 'Preparing the weekly change-meeting table'), b: 180, a: 15, f: 4, ok: false, demo: 'demos/bom-engineering/index.html' },
          { w: L('Memeriksa dampak perubahan engineering ke struktur material', 'Checking a revision’s impact up/down the BOM'), b: 120, a: 5, f: 10, ok: false, demo: 'demos/bom-engineering/index.html' },
          { w: L('Menyusun anggaran consumable dan daftar kebutuhan material bulanan', 'Monthly consumable budget & picking list'), b: 480, a: 30, f: 1, ok: false, demo: 'demos/bom-engineering/index.html' }
        ] },
        { r: L('Production / robot', 'Production / robots'), items: [
          { w: L('Menyiapkan data monitoring robot las untuk rapat evaluasi', 'Welding-robot monitoring meeting pack'), b: 120, a: 15, f: 2, ok: true, demo: 'demos/robot-welding/index.html' },
          { w: L('Menyusun laporan performa produksi bulanan', 'Monthly report to management (slides)'), b: 480, a: 60, f: 1, ok: false, demo: 'demos/robot-welding/index.html' },
          { w: L('Menangani berhenti mendadak karena consumable telat diganti', 'Sudden stops from late consumable changes'), b: 45, a: 10, f: 12, ok: false, demo: 'demos/robot-welding/index.html' },
          { w: L('Mengatur antrean crane antar-area produksi', 'Scheduling the crane queue between cells'), b: 20, a: 5, f: 40, ok: false, demo: 'demos/robot-welding/index.html' }
        ] },
        { r: L('Facility & workshop', 'Facility & workshop'), items: [
          { w: L('Menelusuri riwayat pemakaian dan perbaikan satu jig', 'Finding one jig’s history'), b: 60, a: 2, f: 15, ok: true, demo: 'demos/facility-workshop/index.html' },
          { w: L('Memantau jadwal kalibrasi peralatan dan alat ukur', 'Checking calibration due dates for all tools'), b: 240, a: 10, f: 1, ok: false, demo: 'demos/facility-workshop/index.html' },
          { w: L('Memproses persetujuan drawing jig (cetak, keliling tanda tangan)', 'Jig drawing approval (print, walk for signatures)'), b: 240, a: 30, f: 4, ok: false, demo: 'demos/facility-workshop/index.html' }
        ] },
        { r: L('Project manager / owner', 'Project manager / owner'), items: [
          { w: L('Menghitung estimasi harga dan jadwal penawaran, termasuk percepatan', 'Pricing & scheduling for negotiation, incl. rush'), b: 480, a: 30, f: 6, ok: false, demo: 'demos/work-system/index.html' },
          { w: L('Memeriksa progres pekerjaan ke tiap penanggung jawab', 'Asking the foreman for project progress'), b: 60, a: 5, f: 22, ok: false, demo: 'demos/work-system/index.html' },
          { w: L('Menggabungkan data produksi dan kehadiran harian', 'Daily production & attendance recap'), b: 60, a: 5, f: 22, ok: true, demo: 'demos/work-system/index.html' },
          { w: L('Menyiapkan laporan rapat mingguan manajemen', 'Director’s weekly meeting pack'), b: 180, a: 20, f: 4, ok: false, demo: 'demos/work-system/index.html' },
          { w: L('Menyiapkan purchase order dari batas stok minimum', 'Raising POs from minimum-stock checks'), b: 120, a: 10, f: 4, ok: false, demo: 'demos/laboru-erp/index.html' },
          { w: L('Menyiapkan dokumen dan bukti audit ISO 9001 / 45001', 'ISO 9001 / 45001 audit preparation'), b: 4800, a: 1440, f: 0.17, ok: false, demo: 'demos/iso-ready/index.html' }
        ] }
      ]
    },
    wa: L('Halo Auzan, saya lihat portofolio Anda. Saya ingin diskusi awal 20 menit untuk: ', 'Hi Auzan, I saw your portfolio. I’d like a free 20-minute first call about: ')
  };
})();

/* ==========================================================================
   BUKTI PRODUK — halaman bukti/ (12 bagian per produk). Bahasa Indonesia saja.
   Dampak terukur sengaja dikosongkan sampai ada baseline + izin publikasi.
   ========================================================================== */
(function () {
  'use strict';
  var S = window.SITE;
  S.proof = {
    impl: [['Assessment', 'Bedah alur kerja sekarang, siapa pemakainya, data apa yang ada.'], ['Validasi data', 'Cek contoh data: format, kelengkapan, definisi yang disepakati.'], ['Prototipe', 'Versi pertama dengan contoh data Anda, demo tiap minggu.'], ['Pilot', 'Dipakai berdampingan dengan cara lama pada satu lini atau satu tim.'], ['Evaluasi', 'Ukur hasil dengan cara yang sama seperti baseline.'], ['Deployment', 'Serah terima, panduan, pelatihan, 30 hari perbaikan gratis.']],
    offer: [['Assessment', 'Peta alur, baseline, business case, lingkup pilot.'], ['Pilot', 'Satu proses, satu tim, lingkup dan kriteria terima tertulis.'], ['Implementasi', 'Perluasan ke lini atau tim lain setelah pilot terbukti.'], ['Pelatihan', 'User harian dan admin, dengan panduan tertulis.'], ['Perawatan', 'Pendampingan bulanan, opsional.']],
    items: [
      { k: 'robot', time: '2 jam → 15 menit · bahan rapat', name: 'Robot Welding Monitoring', tag: 'Pantau · Analisis · Prediksi', demo: '../demos/robot-welding/index.html', img: '../assets/img/case-robot-welding-800.webp', origin: 'Permintaan atasan bagian robot', pub: 2, work: [4, 'Versi kerja dipakai di rapat monitoring; data tidak dibuka'],
        exec: ['Production manager, welding engineer, maintenance.', 'Robot sering berhenti, tapi penyebab terbesarnya tidak pernah diurutkan dengan definisi yang sama.', 'Rapat membahas penyebab yang paling banyak menghabiskan jam, bukan yang paling diingat; consumable diganti sebelum terlambat.'],
        problems: ['Log siklus dan alarm tersimpan per mesin, mentah, jarang dibaca.', 'Stop time, machine time, dan arc time dihitung manual sebelum rapat.', 'Definisi berhenti berbeda antar orang, jadi angkanya diperdebatkan.', 'Penggantian consumable reaktif: diganti setelah bermasalah.'],
        risk: 'Kalau dibiarkan: jam produksi hilang tanpa terlihat, perbaikan berdasarkan tebakan, dan stop mendadak berulang.',
        before: ['Ambil log dari tiap robot', 'Rekap di Excel', 'Hitung stop time manual', 'Debat definisi di rapat', 'Ganti consumable setelah rusak'],
        after: ['Log dibaca otomatis', 'OEE & stop time terhitung dengan definisi tertulis', 'Pareto penyebab menurut jam hilang', 'Layout 3D menunjukkan status tiap sel', 'Prakiraan consumable & stop time minggu depan'],
        arch: ['Input: log siklus & alarm (CSV/Excel)', 'Proses: parsing, definisi OEE, agregasi', 'Simpan: file lokal / SQL', 'Aplikasi: dashboard web, layout & robot 3D', 'Output: laporan rapat, prakiraan'],
        features: [['OEE & stop time', 'Production manager', 'Satu angka yang disepakati'], ['Pareto penyebab berhenti', 'Welding engineer', 'Fokus pada penyebab terbesar'], ['Layout pabrik 3D', 'Plant manager', 'Kondisi lini tanpa keliling'], ['Robot 3D & simulasi program', 'Welding engineer', 'Cek jalur dan waktu siklus'], ['Prakiraan consumable', 'Maintenance', 'Ganti sebelum terlambat']],
        metrics: [['Waktu menyiapkan bahan rapat', 'Jam per rapat, sebelum vs sesudah', '2 jam → 15 menit'], ['Stop time per minggu', 'Jam, dari log, definisi tertulis'], ['Availability / OEE', '% per sel, periode sama'], ['Stop mendadak karena consumable', 'Kejadian per bulan'], ['Akurasi prakiraan', 'MAE terhadap aktual']],
        tech: [['Mode', 'Offline di browser; backend SQL/Python opsional'], ['Platform', 'Browser modern di PC kantor'], ['Data', 'Ekspor log robot (CSV/Excel)'], ['Integrasi', 'Belum langsung ke controller robot; lewat ekspor terjadwal'], ['Keamanan', 'Data tidak keluar dari perangkat; siap NDA'], ['Backup', 'File ekspor dan basis data lokal']],
        limits: [['Bergantung pada kualitas log', 'Cek mutu data dan definisi disepakati di awal'], ['Belum tersambung real-time ke controller', 'Pilot lewat ekspor terjadwal; real-time sebagai tahap lanjut'], ['Model umur (LSTM) masih riset', 'Yang dipakai sekarang statistik sederhana yang bisa dijelaskan'], ['Angka perbaikan belum dipublikasikan', 'Baseline diukur bersama di pilot Anda']],
        story: ['Informasi performa robot tersebar di log tiap mesin. Tim harus mengumpulkan dan memeriksanya dulu sebelum bisa dipakai untuk evaluasi.', 'Membangun alur pengumpulan data, pengolahan otomatis, visualisasi kinerja, dan analisis histori.', 'Stop time, machine time, arc time, dan consumable menjadi informasi untuk melihat di mana jam produksi hilang.', 'Hasil terukur akan ditampilkan bersama baseline, periode ukur, dan faktor lain yang ikut berpengaruh, setelah ada izin.', 'Data yang sudah rapi menjadi dasar predictive maintenance.'] },
      { k: 'bom', time: '1 hari → 15 menit · estimasi cost part', name: 'Material & Engineering', tag: 'Otomasi · Kumpulkan', demo: '../demos/bom-engineering/index.html', img: '../assets/img/case-bom-engineering-800.webp', origin: 'Permintaan atasan bagian Bill of Material', pub: 2, work: [4, 'Versi kerja dipakai di pekerjaan harian; data tidak dibuka'],
        exec: ['Engineering manager, BOM specialist, production engineer.', 'Konversi BOM, status perubahan engineering, dan estimasi proses dikerjakan di file terpisah dan bergantung pada satu-dua orang.', 'MBOM keluar dari aturan tertulis, setiap baris ada alasannya, dan status perubahan terlihat di satu papan.'],
        problems: ['Ribuan baris BOM diolah manual di Excel untuk setiap model.', 'Aturan make, buy, phantom ada di kepala orang, bukan tertulis.', 'Perubahan drawing nyangkut tanpa tahu di meja siapa.', 'Estimasi waktu proses dan consumable untuk part baru dihitung ulang dari nol.'],
        risk: 'Kalau dibiarkan: salah input lolos ke produksi, revisi lambat, dan pekerjaan berhenti saat orang kuncinya cuti.',
        before: ['Salin EBOM ke Excel', 'Ubah manual jadi MBOM', 'Cek ulang baris per baris', 'Tanya status perubahan lewat chat', 'Hitung estimasi proses manual'],
        after: ['Impor EBOM', 'Aturan make/buy/phantom diterapkan otomatis', 'Validasi dan alasan per baris', 'Papan perubahan untuk rapat mingguan', 'Estimasi las, cat, machining dari model 3D'],
        arch: ['Input: EBOM Excel/CSV, model 3D', 'Proses: aturan konversi, validasi', 'Simpan: file lokal', 'Aplikasi: alat offline di browser', 'Output: MBOM Excel, papan perubahan, estimasi'],
        features: [['Generator CBOM → EBOM → MBOM', 'BOM specialist', 'Detik, bukan setengah hari'], ['Validasi & alasan per baris', 'Engineering manager', 'Hasil bisa dipertanggungjawabkan'], ['Papan perubahan engineering', 'Rapat lintas bagian', 'Tahu nyangkut di mana'], ['Estimasi proses dari model 3D', 'Production engineer', 'Estimasi awal lebih cepat']],
        metrics: [['Waktu estimasi cost part baru', 'Jam per part, sebelum vs sesudah', '1 hari → 15 menit'], ['Akurasi estimasi proses', 'Selisih terhadap waktu aktual'], ['Umur perubahan terbuka', 'Hari dari revisi sampai selesai'], ['Waktu olah BOM per model', 'Jam, sebelum vs sesudah', '1 hari → 5 menit']],
        tech: [['Mode', 'Offline di browser, tanpa server'], ['Platform', 'Browser modern di PC kantor'], ['Data', 'Baca dan tulis Excel (ExcelJS)'], ['Integrasi', 'Ekspor format unggah ERP; belum API langsung'], ['Keamanan', 'File tidak keluar dari perangkat'], ['Backup', 'File Excel hasil dan aturan tersimpan']],
        limits: [['Belum terhubung langsung ke ERP', 'Pilot lewat ekspor/impor terstruktur'], ['Aturan harus ditulis bersama di awal', 'Sesi penulisan aturan masuk lingkup assessment'], ['Estimasi 3D memakai asumsi tertulis', 'Dikalibrasi dengan waktu aktual saat pilot']],
        story: ['Pekerjaan administrasi engineering memakan waktu engineer dan bergantung pada orang tertentu.', 'Mengubah aturan yang ada di kepala menjadi aturan tertulis yang dijalankan alat.', 'Setiap baris MBOM membawa alasan, setiap perubahan punya pemilik dan umur.', 'Hasil terukur akan ditampilkan dengan baseline dan periode setelah ada izin.', 'Data BOM dan estimasi yang rapi menjadi dasar analisis biaya per produk.'] },
      { k: 'facility', time: '1 jam → 2 menit · riwayat satu jig', name: 'Facility & Workshop', tag: 'Otomasi · Pantau · Prediksi', demo: '../demos/facility-workshop/index.html', img: '../assets/img/case-facility-workshop-800.webp', origin: 'Permintaan atasan bagian jig & fasilitas', pub: 2, work: [4, 'Versi kerja dipakai bagian jig & fasilitas; data tidak dibuka'],
        exec: ['Facility manager, manufacturing engineer, maintenance.', 'Drawing, approval, kalibrasi, dan perbaikan jig tersebar di folder, kertas, dan chat.', 'Setiap aset punya riwayat lengkap dan jadwal kalibrasi mengingatkan sendiri.'],
        problems: ['Sulit tahu drawing revisi mana yang dipakai.', 'Jatuh tempo kalibrasi terlewat.', 'Status perbaikan harus ditanya satu per satu.', 'Area kritis jig dibahas tanpa visual yang sama.'],
        risk: 'Kalau dibiarkan: jig tidak terkalibrasi dipakai produksi, risiko mutu dan keselamatan, dan audit sulit dijawab.',
        before: ['Cari drawing di folder', 'Cek kalibrasi di kertas', 'Tanya status lewat chat', 'Approval lewat cetakan'],
        after: ['Register aset dengan riwayat', 'Pengingat kalibrasi & masa pakai', 'Work order perbaikan berstatus', 'Approval drawing 3D dengan area kritis'],
        arch: ['Input: daftar aset, drawing, jadwal', 'Proses: status, jatuh tempo, approval', 'Simpan: localStorage / file', 'Aplikasi: alat offline di browser', 'Output: daftar jatuh tempo, riwayat, laporan'],
        features: [['Register aset & riwayat', 'Facility', 'Satu sumber kebenaran'], ['Kalibrasi & masa pakai', 'Maintenance', 'Tidak ada jatuh tempo terlewat'], ['Work order', 'Workshop', 'Status perbaikan jelas'], ['Approval drawing 3D', 'Engineering', 'Area kritis disepakati']],
        metrics: [['Waktu mencari riwayat satu jig', 'Menit per permintaan', '1 jam → 2 menit'], ['Kalibrasi terlambat', 'Jumlah aset lewat jatuh tempo per bulan'], ['Umur work order', 'Hari dari buka sampai tutup']],
        tech: [['Mode', 'Offline di browser'], ['Platform', 'Browser modern'], ['Data', 'localStorage, ekspor/impor file'], ['Integrasi', 'Belum sinkron server bersama'], ['Keamanan', 'Data di perangkat sendiri'], ['Backup', 'Ekspor file berkala']],
        limits: [['Belum sinkron antar perangkat', 'Tukar file terjadwal; server lokal sebagai tahap lanjut'], ['Data tersimpan di browser', 'Prosedur backup ekspor mingguan'], ['Angka hasil belum dipublikasikan', 'Baseline diukur bersama di pilot Anda']],
        story: ['Informasi fasilitas, inspeksi, dan kalibrasi tersebar dan bergantung pada ingatan.', 'Membangun register aset dengan riwayat, pengingat, dan approval visual.', 'Jatuh tempo dan status perbaikan terlihat sebelum menjadi masalah.', 'Hasil terukur akan ditampilkan bersama baseline dan periode setelah ada izin.', 'Riwayat kalibrasi dan perbaikan menjadi dasar prakiraan masa pakai.'] },
      { k: 'worksys', time: '1 jam → 5 menit · rekap harian', name: 'LABORU Work System', tag: 'Kumpulkan · Pantau · Optimasi', demo: '../demos/work-system/index.html', img: '../assets/img/case-work-system-800.webp', origin: 'Permintaan teman, pabrik conveyor & fasilitas pendukung', pub: 2, work: [3, 'Uji coba 3 bulan sedang berjalan'],
        exec: ['Owner / direktur pabrik pesanan, project manager.', 'Order mana yang telat, kapan uang masuk, dan harga aman kalau dipercepat tidak bisa dijawab cepat.', 'Kapasitas dari kehadiran nyata, jadwal, dan arus kas terlihat dalam satu sistem.'],
        problems: ['Data tercecer di buku absen, grup WhatsApp, dan Excel tiap bagian.', 'Progres proyek harus ditanya terus ke mandor.', 'Harga percepatan ditebak.', 'Persiapan audit ISO dikerjakan mendadak.'],
        risk: 'Kalau dibiarkan: proyek telat tanpa peringatan, margin tergerus, dan kas tidak terduga.',
        before: ['Absen di buku', 'Progres lewat chat', 'Jadwal di kepala', 'Harga nego ditebak'],
        after: ['Jam masuk menentukan kapasitas hari itu', 'Kapasitas menentukan jadwal', 'Jadwal menentukan kapan uang masuk', 'Estimasi harga percepatan dari histori'],
        arch: ['Input: absensi, order, progres', 'Proses: kapasitas, jadwal, kas', 'Simpan: server lokal', 'Aplikasi: web (WhatsApp direncanakan)', 'Output: rapat mingguan, estimasi, dokumen ISO'],
        features: [['16 tahap order sampai bayar', 'Owner', 'Tahu order yang berisiko'], ['Kapasitas dari kehadiran', 'Produksi', 'Jadwal realistis'], ['Estimasi harga percepatan', 'Marketing', 'Nego dengan angka'], ['Meeting mingguan', 'Semua bagian', 'Satu bahan rapat']],
        metrics: [['Rekap harian produksi & absensi', 'Menit per hari', '1 jam → 5 menit'], ['Order terlambat', '% per bulan'], ['Deviasi jadwal', 'Hari rencana vs aktual'], ['Waktu menyiapkan rapat', 'Jam per minggu']],
        tech: [['Mode', 'Server lokal di pabrik; offline-friendly'], ['Platform', 'Browser (WhatsApp direncanakan)'], ['Data', 'Basis data lokal'], ['Integrasi', 'WhatsApp Cloud API direncanakan'], ['Keamanan', 'Data di server pabrik sendiri'], ['Backup', 'Backup harian server lokal']],
        limits: [['Hasil uji coba belum selesai', 'Ditampilkan setelah periode uji dan izin'], ['WiFi hanya di kantor', 'Rencana: orang produksi lapor lewat WhatsApp (belum aktif)'], ['Bot WhatsApp belum ke nomor resmi', 'Tahap berikutnya setelah uji coba']],
        story: ['Pabrik pesanan dengan 16 bagian; data tercecer, direktur sulit melihat risiko order.', 'Menyambung semua tahap dari inquiry sampai pembayaran dalam satu sistem.', 'Kehadiran nyata menjadi kapasitas, kapasitas menjadi jadwal, jadwal menjadi arus kas.', 'Uji coba 3 bulan sedang berjalan; hasil ditampilkan setelah selesai dan diizinkan.', 'Histori proyek menjadi dasar estimasi harga dan perencanaan kapasitas.'] }
    ]
  };
})();
