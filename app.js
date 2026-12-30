/* ==========================================================================
   Gladius Gym — System Monitoring Interactive Web Application (app.js)
   Pure Vanilla JavaScript · Zero External Libraries
   ========================================================================== */

(function () {
  'use strict';

  /* ------------------------------------------------------------------------
     1. MASTER DATASETS (100% Faithful to Wireframes in Tampilan/)
     ------------------------------------------------------------------------ */

  const MONTHS_SHORT_ID = [
    'Jan', 'Feb', 'Mar', 'Apr', 'Mei', 'Jun',
    'Jul', 'Agu', 'Sep', 'Okt', 'Nov', 'Des'
  ];

  const MONTHS_FULL_ID = [
    'Januari', 'Februari', 'Maret', 'April', 'Mei', 'Juni',
    'Juli', 'Agustus', 'September', 'Oktober', 'November', 'Desember'
  ];

  const DAYS_SHORT_ID = ['Min', 'Sen', 'Sel', 'Rab', 'Kam', 'Jum', 'Sab'];

  // Sidebar Menus per Role
  const SIDEBAR_MENUS = {
    GM: [
      { id: 'monitoring', label: 'Monitoring Member' },
      { id: 'popularitas-program', label: 'Popularitas Program' },
      { id: 'manajemen-cabang', label: 'Manajemen Cabang' },
      { id: 'manajemen-sdm', label: 'Manajemen SDM & BM' },
      { id: 'laporan-permintaan', label: 'Laporan & Permintaan' }
    ],
    BM: [
      { id: 'monitoring', label: 'Monitoring Member' },
      { id: 'manajemen-program', label: 'Manajemen Program' },
      { id: 'popularitas-cabang', label: 'Popularitas Cabang' },
      { id: 'laporan-cabang', label: 'Laporan Cabang' }
    ]
  };

  // GM01 Initial Physical Branches (6 Units -> 4 Cities, 4 Aktif, 1 Persiapan, 1 Maintenance, 2 Unassigned, 1,850 Lockers)
  const INITIAL_GM_BRANCHES = [
    {
      id: 'cb-1',
      seq: '01',
      code: 'CB-JKT-001',
      name: 'Gladius Pusat (HQ-01)',
      city: 'Jakarta Selatan',
      cityGroup: 'Jakarta',
      shortLocTag: 'Jakarta 01',
      targetDate: '2021-01-12',
      dateNote: 'Diresmikan 12 Jan 2021',
      status: 'Aktif Berjalan',
      bmId: 'BM-001',
      unassignedTitle: 'Belum Ditugaskan',
      unassignedSub: 'Lowongan Terbuka',
      address: 'Kebayoran Baru, Jakarta Selatan',
      phone: '+62 21-7281-9900',
      lockers: 450
    },
    {
      id: 'cb-2',
      seq: '02',
      code: 'CB-SBY-001',
      name: 'Gladius Surabaya Timur',
      city: 'Surabaya',
      cityGroup: 'Surabaya',
      shortLocTag: 'Surabaya 01',
      targetDate: '2022-05-18',
      dateNote: 'Diresmikan 18 Mei 2022',
      status: 'Aktif Berjalan',
      bmId: 'BM-002',
      unassignedTitle: 'Belum Ditugaskan',
      unassignedSub: 'Lowongan Terbuka',
      address: 'Gubeng, Kota Surabaya, Jawa Timur',
      phone: '+62 31-5034-1188',
      lockers: 350
    },
    {
      id: 'cb-3',
      seq: '03',
      code: 'CB-BDG-002',
      name: 'Gladius Bandung Utara',
      city: 'Bandung',
      cityGroup: 'Bandung',
      shortLocTag: 'Bandung 02',
      targetDate: '2024-12-01',
      dateNote: 'Target Buka 01 Des 2024',
      status: 'Persiapan Buka',
      bmId: null,
      unassignedTitle: 'Belum Ditugaskan',
      unassignedSub: 'Lowongan Terbuka',
      address: 'Dago Atas No. 142, Bandung',
      phone: '+62 22-2501-7788',
      lockers: 250
    },
    {
      id: 'cb-4',
      seq: '04',
      code: 'CB-SBY-002',
      name: 'Gladius Surabaya Barat',
      city: 'Surabaya',
      cityGroup: 'Surabaya',
      shortLocTag: 'Surabaya 02',
      targetDate: '2024-11-15',
      dateNote: 'Renovasi Fasilitas',
      status: 'Renovasi / Maint',
      bmId: null,
      unassignedTitle: 'Relokasi Internal BM',
      unassignedSub: 'Prev: BM-004',
      address: 'Mayjen Sungkono, Surabaya',
      phone: '+62 31-5678-2231',
      lockers: 300
    },
    {
      id: 'cb-5',
      seq: '05',
      code: 'CB-BDG-001',
      name: 'Gladius Bandung Pusat',
      city: 'Bandung',
      cityGroup: 'Bandung',
      shortLocTag: 'Bandung 01',
      targetDate: '2022-03-10',
      dateNote: 'Diresmikan 10 Mar 2022',
      status: 'Aktif Berjalan',
      bmId: 'BM-005',
      unassignedTitle: 'Belum Ditugaskan',
      unassignedSub: 'Lowongan Terbuka',
      address: 'Jl. Riau No. 45, Kota Bandung',
      phone: '+62 22-4201-8890',
      lockers: 280
    },
    {
      id: 'cb-6',
      seq: '06',
      code: 'CB-SMG-001',
      name: 'Gladius Semarang Tengah',
      city: 'Semarang',
      cityGroup: 'Semarang',
      shortLocTag: 'Semarang 01',
      targetDate: '2023-08-05',
      dateNote: 'Diresmikan 05 Agu 2023',
      status: 'Aktif Berjalan',
      bmId: 'BM-006',
      unassignedTitle: 'Belum Ditugaskan',
      unassignedSub: 'Lowongan Terbuka',
      address: 'Simpang Lima No. 18, Semarang',
      phone: '+62 24-8412-3300',
      lockers: 220
    }
  ];

  // GM02 Initial Branch Manager Roster (8 Personnel -> 4 Bertugas, 4 Standby)
  const INITIAL_BM_ROSTER = [
    {
      id: 'BM-001',
      initials: 'AP',
      name: 'Arya Prasetyo',
      tableDisplayName: 'Arya Prasetyo, S.Or',
      tenure: 'Tenur 2.5 Thn',
      status: 'Bertugas',
      branchId: 'cb-1',
      rosterBranchLabel: 'Gladius Pusat (HQ-01)',
      nik: '3174011205910001',
      phone: '+62 811-1920-4401',
      address: 'Jl. Senopati No. 28, Kebayoran Baru, Jakarta Selatan',
      photoUrl: null,
      featured: true
    },
    {
      id: 'BM-002',
      initials: 'BW',
      name: 'Bambang Wicaksono',
      tableDisplayName: 'Bambang Wicaksono',
      tenure: 'Tenur 1.8 Thn',
      status: 'Bertugas',
      branchId: 'cb-2',
      rosterBranchLabel: 'Surabaya 01',
      nik: '3578042108900002',
      phone: '+62 812-3301-8821',
      address: 'Jl. Darmo Permai III No. 14, Kota Surabaya',
      photoUrl: null,
      featured: true
    },
    {
      id: 'BM-003',
      initials: 'RS',
      name: 'Ratna Sartika, M.M.',
      tableDisplayName: 'Ratna Sartika, M.M.',
      tenure: 'Tenur Baru',
      status: 'Standby',
      branchId: null,
      rosterBranchLabel: null,
      nik: '3273084511930003',
      phone: '+62 813-2209-7741',
      address: 'Jl. Setiabudi No. 84, Kota Bandung',
      photoUrl: null,
      featured: true
    },
    {
      id: 'BM-004',
      initials: 'HG',
      name: 'Hendra Gunawan',
      tableDisplayName: 'Hendra Gunawan',
      tenure: 'Tenur 1.4 Thn',
      status: 'Standby',
      branchId: null,
      rosterBranchLabel: null,
      nik: '3578110903890004',
      phone: '+62 815-5042-9910',
      address: 'Jl. Raya Kupang Indah No. 19, Kota Surabaya',
      photoUrl: null,
      featured: true
    },
    {
      id: 'BM-005',
      initials: 'MY',
      name: 'Mulyono, S.Or',
      tableDisplayName: 'Mulyono, S.Or',
      tenure: 'Tenur 2.1 Thn',
      status: 'Bertugas',
      branchId: 'cb-5',
      rosterBranchLabel: 'Gladius Bandung Pusat',
      nik: '3273041902880005',
      phone: '+62 812-2041-5512',
      address: 'Jl. Buah Batu No. 102, Kota Bandung',
      photoUrl: null,
      featured: false
    },
    {
      id: 'BM-006',
      initials: 'DK',
      name: 'Dian Kusuma, S.E.',
      tableDisplayName: 'Dian Kusuma, S.E.',
      tenure: 'Tenur 1.3 Thn',
      status: 'Bertugas',
      branchId: 'cb-6',
      rosterBranchLabel: 'Gladius Semarang Tengah',
      nik: '3374062507920006',
      phone: '+62 813-9012-3340',
      address: 'Jl. Pandanaran No. 54, Kota Semarang',
      photoUrl: null,
      featured: false
    },
    {
      id: 'BM-007',
      initials: 'FN',
      name: 'Fajar Nugroho',
      tableDisplayName: 'Fajar Nugroho',
      tenure: 'Tenur Baru',
      status: 'Standby',
      branchId: null,
      rosterBranchLabel: null,
      nik: '3171091404940007',
      phone: '+62 817-6612-0921',
      address: 'Jl. Cempaka Putih Tengah No. 12, Jakarta Pusat',
      photoUrl: null,
      featured: false
    },
    {
      id: 'BM-008',
      initials: 'LP',
      name: 'Larasati Putri, S.M.',
      tableDisplayName: 'Larasati Putri, S.M.',
      tenure: 'Tenur Baru',
      status: 'Standby',
      branchId: null,
      rosterBranchLabel: null,
      nik: '3471025109930008',
      phone: '+62 818-7731-4109',
      address: 'Jl. Kaliurang Km 6.5, Sleman, Yogyakarta',
      photoUrl: null,
      featured: false
    }
  ];

  // GM02 Initial Audit Trail Logs (5 entries, 4 shown initially)
  const INITIAL_BM_AUDIT_LOGS = [
    {
      date: '20 Okt 2024',
      time: '14:12',
      bmName: 'Hendra Gunawan',
      bmId: 'BM-004',
      mutation: 'CB-SBY-002 → Standby',
      skStatus: 'Selesai (Renovasi)',
      auth: 'GM.Hermanto'
    },
    {
      date: '01 Sep 2024',
      time: '09:30',
      bmName: 'Bambang Wicaksono',
      bmId: 'BM-002',
      mutation: 'Baru → CB-SBY-001',
      skStatus: 'SK Aktif',
      auth: 'GM.Hermanto'
    },
    {
      date: '15 Agu 2024',
      time: '11:20',
      bmName: 'Ratna Sartika',
      bmId: 'BM-003',
      mutation: 'Rekrutmen → Standby',
      skStatus: 'Lulus Seleksi',
      auth: 'GM.Hermanto'
    },
    {
      date: '10 Jan 2023',
      time: '08:00',
      bmName: 'Arya Prasetyo',
      bmId: 'BM-001',
      mutation: 'Baru → HQ-01',
      skStatus: 'SK Aktif',
      auth: 'GM.Hermanto'
    },
    {
      date: '14 Mar 2022',
      time: '08:30',
      bmName: 'Mulyono, S.Or',
      bmId: 'BM-005',
      mutation: 'Baru → CB-BDG-001',
      skStatus: 'SK Aktif',
      auth: 'GM.Hermanto'
    }
  ];

  // GM05 & BM05 Unified Centralized Damage Reports Dataset (Two-Way Synced)
  const INITIAL_DAMAGE_REPORTS = [
    {
      id: '#REP-2024-089',
      bmOrder: 5,
      status: 'Pending Review',
      branchShort: 'Cab. Sudirman',
      branchFull: 'Pusat Sudirman',
      reportDateISO: '2024-10-18',
      dateShort: '18 Okt 2024',
      submittedAt: '18 Okt 2024 · 14:22 WIB',
      equipmentName: 'Treadmill Matrix T7Xi',
      cardTitle: 'Treadmill Matrix T7Xi – Motor Overheat',
      serialNumber: 'MX-T7-99201',
      reporterName: 'Hendra Wijaya',
      reporterFull: 'Hendra Wijaya (BM01)',
      urgencyLevel: 'Tinggi',
      urgency: 'Urgensi Tinggi',
      excerpt:
        'Alat mati mendadak saat kecepatan > 12 km/h dengan bau sangit terbakar. Kode error controller: ERR-904.',
      attachmentName: 'Attachment_01.jpg',
      attachmentSize: '2.4 MB',
      attachmentCaption:
        'Dokumentasi kompartemen drive motor Treadmill Matrix T7Xi (Cardio Deck Unit #04) — indikasi lilitan stator gosong dan kode ERR-904 pada panel kontrol.',
      chronology:
        'Insiden terjadi saat peak hour pagi (07:45). Motor penggerak utama mengeluarkan asap tipis dan bergetar hebat. Saklar MCB lokal unit anjlok otomatis. Teknisi in-house cabang memeriksa lilitan motor gosong dan menyarankan penggantian drive motor assembly resmi Matrix.',
      zoneImpact: 'Zona alat: Cardio Deck · Dampak: kapasitas lari -1 unit',
      vendorName: 'PT. Prima Fit Perkasa',
      slaNote: '7×24 jam kerja.',
      decision: 'Disetujui',
      estimatedArrival: '7 Hari Kerja (Vendor Matrix Resmi)',
      targetDate: '2024-10-25',
      bmEstimateSub: null,
      gmNote: 'Alokasikan ke budget CAPEX Q4 Cabang Sudirman kode akun: 5210-MAINT.',
      bmPendingNote:
        'Menunggu telaah GM. Indikasi drive motor overheat & kode ERR-904 telah diteruskan ke pusat.',
      gmDecidedBy: null,
      defaultDecision: 'Disetujui',
      defaultEstimate: '7 Hari Kerja (Vendor Matrix Resmi)',
      defaultTargetDate: '2024-10-25',
      defaultNote: 'Alokasikan ke budget CAPEX Q4 Cabang Sudirman kode akun: 5210-MAINT.',
      timeline: [
        {
          tag: 'Incoming',
          tone: '',
          text: 'Laporan dibuat oleh BM Hendra Wijaya (#REP-2024-089)',
          time: '18 Okt 2024 · 14:22:10'
        },
        {
          tag: 'Verified',
          tone: 'verified',
          text: 'Lampiran foto & kode serial Matrix divalidasi sistem.',
          time: '18 Okt 2024 · 14:25:02'
        },
        {
          tag: 'Routed',
          tone: '',
          text: 'Tiket di-assign ke antrean GM Otorisasi (D. Hermanto).',
          time: '18 Okt 2024 · 14:30:00'
        }
      ]
    },
    {
      id: '#REP-2024-088',
      bmOrder: 6,
      status: 'Disetujui',
      branchShort: 'Cab. BSD City',
      branchFull: 'Cabang BSD City',
      reportDateISO: '2024-10-17',
      dateShort: '17 Okt 2024',
      submittedAt: '17 Okt 2024 · 11:05 WIB',
      equipmentName: 'Smith Machine',
      cardTitle: 'Smith Machine – Linear Bearing Aus',
      serialNumber: 'SM-PRO-44108',
      reporterName: 'Ricky Ananda',
      reporterFull: 'Ricky Ananda (BM02)',
      urgencyLevel: 'Sedang',
      urgency: 'Urgensi Sedang',
      excerpt:
        'Gerakan bar macet pada rack notch level 4 dan 6. Rawan menjatuhkan beban mendadak pada member.',
      attachmentName: 'Bearing_Smith_BSD.jpg',
      attachmentSize: '1.8 MB',
      attachmentCaption:
        'Dokumentasi keausan alur peluru sleeve linear bearing kiri pada guide rod Smith Machine SM-PRO-44108.',
      chronology:
        'Ditemukan gesekan kasar pada guide rod kiri saat inspeksi harian pukul 10:30. Pelumasan ulang tidak mengatasi keausan linear sleeve bearing sehingga unit dikunci sementara demi keselamatan member.',
      zoneImpact: 'Zona alat: Free Weight & Squat Area · Dampak: 1 station Smith non-aktif',
      vendorName: 'CV. Karya Teknik Fitness',
      slaNote: '5×24 jam kerja.',
      decision: 'Disetujui',
      estimatedArrival: '5 Hari Kerja (Teknisi Rekanan)',
      targetDate: '2024-10-22',
      bmEstimateSub: '(5 HARI KERJA)',
      gmNote: 'Disetujui penggantian sepasang linear bearing segera demi keamanan member.',
      bmPendingNote: '',
      gmDecidedBy: 'By: D. Hermanto (GM) · 17 Okt 15:20',
      defaultDecision: 'Disetujui',
      defaultEstimate: '5 Hari Kerja (Teknisi Rekanan)',
      defaultTargetDate: '2024-10-22',
      defaultNote: 'Disetujui penggantian sepasang linear bearing segera demi keamanan member.',
      timeline: [
        {
          tag: 'Incoming',
          tone: '',
          text: 'Laporan dibuat oleh BM Ricky Ananda (#REP-2024-088)',
          time: '17 Okt 2024 · 11:05:14'
        },
        {
          tag: 'Verified',
          tone: 'verified',
          text: 'Lampiran foto & nomor seri Smith Machine terverifikasi.',
          time: '17 Okt 2024 · 11:09:40'
        },
        {
          tag: 'Approved',
          tone: 'approved',
          text: 'Disetujui oleh GM D. Hermanto — Target selesai 22 Okt 2024.',
          time: '17 Okt 2024 · 15:20:00'
        }
      ]
    },
    {
      id: '#REP-2024-087',
      bmOrder: 7,
      status: 'Ditolak',
      branchShort: 'Cab. Bandung 01',
      branchFull: 'Cabang Bandung 01',
      reportDateISO: '2024-10-16',
      dateShort: '16 Okt 2024',
      submittedAt: '16 Okt 2024 · 09:15 WIB',
      equipmentName: 'Cable Crossover',
      cardTitle: 'Cable Crossover – Pulley Cover Retak',
      serialNumber: 'CC-GLD-20819',
      reporterName: 'Fajar Santoso',
      reporterFull: 'Fajar Santoso (BM03)',
      urgencyLevel: 'Rendah',
      urgency: 'Urgensi Rendah',
      excerpt:
        'Cover casing mika pelindung pulley retak kosmetik. Fungsi pulley & kabel sling masih bergerak normal.',
      attachmentName: 'Pulley_Cover_BDG.jpg',
      attachmentSize: '1.1 MB',
      attachmentCaption:
        'Dokumentasi retak rambut sepanjang 4 cm pada penutup mika luar katrol atas Cable Crossover CC-GLD-20819.',
      chronology:
        'Retak rambut sepanjang 4 cm pada penutup plastik luar akibat benturan pin beban. Kabel baja, bearing katrol, dan pengunci beban dalam kondisi normal dan aman beroperasi.',
      zoneImpact: 'Zona alat: Functional Zone · Dampak: operasional normal (kosmetik)',
      vendorName: 'Teknisi Internal Gladius',
      slaNote: 'Pemeliharaan rutin cabang.',
      decision: 'Ditolak',
      estimatedArrival: '',
      targetDate: '',
      bmEstimateSub: null,
      gmNote:
        'Kerusakan bersifat kosmetik ringan. Lakukan penambalan akrilik in-house cabang dan ajukan kembali pada jadwal pemeliharaan kuartal depan.',
      bmPendingNote: '',
      gmDecidedBy: 'By: D. Hermanto (GM) · 16 Okt 13:45',
      defaultDecision: 'Ditolak',
      defaultEstimate: '',
      defaultTargetDate: '',
      defaultNote:
        'Kerusakan bersifat kosmetik ringan. Lakukan penambalan akrilik in-house cabang dan ajukan kembali pada jadwal pemeliharaan kuartal depan.',
      timeline: [
        {
          tag: 'Incoming',
          tone: '',
          text: 'Laporan dibuat oleh BM Fajar Santoso (#REP-2024-087)',
          time: '16 Okt 2024 · 09:15:00'
        },
        {
          tag: 'Verified',
          tone: 'verified',
          text: 'Lampiran foto & kode serial Cable Crossover divalidasi.',
          time: '16 Okt 2024 · 09:18:22'
        },
        {
          tag: 'Rejected',
          tone: 'rejected',
          text: 'Ditolak oleh GM D. Hermanto — Penanganan mandiri in-house cabang.',
          time: '16 Okt 2024 · 13:45:10'
        }
      ]
    },
    {
      id: '#DMG-042',
      bmOrder: 1,
      status: 'Disetujui',
      branchShort: 'Cab. Bandung',
      branchFull: 'Cabang Bandung',
      reportDateISO: '2024-10-18',
      dateShort: '18 Okt 2024',
      submittedAt: '18 Okt 2024 · 10:15 WIB',
      equipmentName: 'Treadmill Commercial X7',
      cardTitle: 'Treadmill Commercial X7 – Belt & Deck Sensor',
      serialNumber: 'TM-SDR-004',
      reporterName: 'Mulyono',
      reporterFull: 'Mulyono (BM05)',
      urgencyLevel: 'Tinggi',
      urgency: 'Urgensi Tinggi',
      excerpt:
        'Running belt selip tajam pada kecepatan tinggi dan sensor deck menampilkan peringatan hold gym use.',
      attachmentName: 'DMG042_Treadmill_X7.jpg',
      attachmentSize: '2.1 MB',
      attachmentCaption:
        'Dokumentasi keausan deck dan roller penggerak Treadmill Commercial X7 (SER: TM-SDR-004).',
      chronology:
        'Unit Treadmill Commercial X7 dihentikan sementara dari pemakaian member karena belt tersendat saat beban > 80 kg. Membutuhkan penggantian sparepart roller & belt resmi dari gudang logistik pusat.',
      zoneImpact: 'Zona alat: Cardio Area · Dampak: Hold gym use (1 unit)',
      vendorName: 'Logistik Pusat Gladius',
      slaNote: '3×24 jam kerja.',
      decision: 'Disetujui',
      estimatedArrival: '3 Hari Kerja (Ekspedisi Logistik Pusat)',
      targetDate: '2024-10-24',
      bmEstimateSub: '(3 HARI)',
      gmNote:
        'Telah disetujui, sparepart dikirim 21 Okt via ekspedisi khusus logistik pusat.',
      bmPendingNote: '',
      gmDecidedBy: 'By: D. Hermanto (GM) · 19 Okt 14:10',
      defaultDecision: 'Disetujui',
      defaultEstimate: '3 Hari Kerja (Ekspedisi Logistik Pusat)',
      defaultTargetDate: '2024-10-24',
      defaultNote:
        'Telah disetujui, sparepart dikirim 21 Okt via ekspedisi khusus logistik pusat.',
      timeline: [
        {
          tag: 'Incoming',
          tone: '',
          text: 'Laporan dibuat oleh BM Mulyono (#DMG-042)',
          time: '18 Okt 2024 · 10:15:00'
        },
        {
          tag: 'Verified',
          tone: 'verified',
          text: 'Kode seri TM-SDR-004 & foto kerusakan terverifikasi.',
          time: '18 Okt 2024 · 10:22:18'
        },
        {
          tag: 'Approved',
          tone: 'approved',
          text: 'Disetujui oleh GM D. Hermanto — Sparepart dikirim via ekspedisi pusat.',
          time: '19 Okt 2024 · 14:10:00'
        }
      ]
    },
    {
      id: '#DMG-041',
      bmOrder: 2,
      status: 'Pending Review',
      branchShort: 'Cab. Bandung',
      branchFull: 'Cabang Bandung',
      reportDateISO: '2024-10-19',
      dateShort: '19 Okt 2024',
      submittedAt: '19 Okt 2024 · 16:05 WIB',
      equipmentName: 'Dual Cable Cross Cable Pulley',
      cardTitle: 'Dual Cable Cross Cable Pulley – Sling Putus',
      serialNumber: 'CBL-SDR-012',
      reporterName: 'Mulyono',
      reporterFull: 'Mulyono (BM05)',
      urgencyLevel: 'Sedang',
      urgency: 'Urgensi Sedang',
      excerpt:
        'Serat kawat sling sisi kanan terkelupas dan putus pada tarikan beban menengah.',
      attachmentName: 'DMG041_DualCable_Sling.jpg',
      attachmentSize: '1.9 MB',
      attachmentCaption:
        'Dokumentasi serat baja kabel sling putus pada Dual Cable Cross (SER: CBL-SDR-012).',
      chronology:
        'Sisi kanan Dual Cable Cross dikunci sementara setelah ditemukan serat kabel baja terputus dekat sambungan karabiner. Lampiran spesifikasi kabel telah disiapkan untuk vendor Matrix Fitness.',
      zoneImpact: 'Zona alat: Strength & Cable · Dampak: 1 sisi pulley non-aktif',
      vendorName: 'Matrix Fitness Service',
      slaNote: '4×24 jam kerja.',
      decision: 'Disetujui',
      estimatedArrival: '4 Hari Kerja (Vendor Matrix Fitness)',
      targetDate: '2024-10-26',
      bmEstimateSub: null,
      gmNote: '',
      bmPendingNote:
        'Menunggu telaah GM. Lampiran teknis kabel putus telah diteruskan ke vendor Matrix Fitness.',
      gmDecidedBy: null,
      defaultDecision: 'Disetujui',
      defaultEstimate: '4 Hari Kerja (Vendor Matrix Fitness)',
      defaultTargetDate: '2024-10-26',
      defaultNote: '',
      timeline: [
        {
          tag: 'Incoming',
          tone: '',
          text: 'Laporan dibuat oleh BM Mulyono (#DMG-041)',
          time: '19 Okt 2024 · 16:05:11'
        },
        {
          tag: 'Routed',
          tone: '',
          text: 'Tiket menunggu keputusan otorisasi GM (D. Hermanto).',
          time: '19 Okt 2024 · 16:10:00'
        }
      ]
    },
    {
      id: '#DMG-039',
      bmOrder: 3,
      status: 'Ditolak',
      branchShort: 'Cab. Bandung',
      branchFull: 'Cabang Bandung',
      reportDateISO: '2024-10-15',
      dateShort: '15 Okt 2024',
      submittedAt: '15 Okt 2024 · 11:40 WIB',
      equipmentName: 'Leg Press 45-Degree Plate Loaded',
      cardTitle: 'Leg Press 45-Degree Plate Loaded – Bantalan Sobek',
      serialNumber: 'PL-SDR-007',
      reporterName: 'Mulyono',
      reporterFull: 'Mulyono (BM05)',
      urgencyLevel: 'Rendah',
      urgency: 'Urgensi Rendah',
      excerpt:
        'Lapisan kulit sintetis sandaran punggung sobek minor sepanjang 5 cm.',
      attachmentName: 'DMG039_LegPress_Pad.jpg',
      attachmentSize: '1.3 MB',
      attachmentCaption:
        'Dokumentasi robekan minor lapisan vinyl sandaran Leg Press 45-Degree (SER: PL-SDR-007).',
      chronology:
        'Bantalan sandaran punggung mengalami sobek permukaan kulit sintetis namun struktur rangka dan rel beban tetap berfungsi normal.',
      zoneImpact: 'Zona alat: Lower Body Zone · Dampak: operasional tetap berjalan',
      vendorName: 'Kas Operasional Cabang',
      slaNote: 'Penanganan mandiri cabang.',
      decision: 'Ditolak',
      estimatedArrival: '',
      targetDate: '',
      bmEstimateSub: null,
      gmNote:
        'Bantalan sobek minor. Mohon lakukan re-upholstery mandiri menggunakan kas operasional cabang (Limit IDR 500k).',
      bmPendingNote: '',
      gmDecidedBy: null,
      defaultDecision: 'Ditolak',
      defaultEstimate: '',
      defaultTargetDate: '',
      defaultNote:
        'Bantalan sobek minor. Mohon lakukan re-upholstery mandiri menggunakan kas operasional cabang (Limit IDR 500k).',
      timeline: [
        {
          tag: 'Incoming',
          tone: '',
          text: 'Laporan dibuat oleh BM Mulyono (#DMG-039)',
          time: '15 Okt 2024 · 11:40:00'
        },
        {
          tag: 'Rejected',
          tone: 'rejected',
          text: 'Ditolak GM — Re-upholstery mandiri via kas operasional cabang.',
          time: '15 Okt 2024 · 16:05:00'
        }
      ]
    },
    {
      id: '#DMG-038',
      bmOrder: 4,
      status: 'Disetujui',
      branchShort: 'Cab. Bandung',
      branchFull: 'Cabang Bandung',
      reportDateISO: '2024-10-12',
      dateShort: '12 Okt 2024',
      submittedAt: '12 Okt 2024 · 09:20 WIB',
      equipmentName: 'Olympic Barbell 20KG (Bent)',
      cardTitle: 'Olympic Barbell 20KG (Bent) – Batang Melengkung',
      serialNumber: 'BAR-SDR-088',
      reporterName: 'Mulyono',
      reporterFull: 'Mulyono (BM05)',
      urgencyLevel: 'Tinggi',
      urgency: 'Urgensi Tinggi',
      excerpt:
        'Shaft barbell melengkung permanen dan sleeve bearing macet setelah jatuh pada safety pin.',
      attachmentName: 'DMG038_Olympic_Barbell.jpg',
      attachmentSize: '1.6 MB',
      attachmentCaption:
        'Dokumentasi kelengkungan batang Olympic Barbell 20KG (SER: BAR-SDR-088).',
      chronology:
        'Unit barbell ditarik dari area squat rack (Hold gym use) karena batang tidak presisi dan berisiko mencederai pergelangan member.',
      zoneImpact: 'Zona alat: Powerlifting Platform · Dampak: Hold gym use (1 bar)',
      vendorName: 'Eleiko Sport Distributor',
      slaNote: 'Penggantian unit baru.',
      decision: 'Disetujui',
      estimatedArrival: 'TERKIRIM',
      targetDate: '2024-10-18',
      bmEstimateSub: 'TERKIRIM',
      gmNote:
        'Barbell pengganti Eleiko Sport Training sudah tiba di pos satpam Sudirman. Harap sign delivery order.',
      bmPendingNote: '',
      gmDecidedBy: null,
      defaultDecision: 'Disetujui',
      defaultEstimate: 'TERKIRIM',
      defaultTargetDate: '2024-10-18',
      defaultNote:
        'Barbell pengganti Eleiko Sport Training sudah tiba di pos satpam Sudirman. Harap sign delivery order.',
      timeline: [
        {
          tag: 'Incoming',
          tone: '',
          text: 'Laporan dibuat oleh BM Mulyono (#DMG-038)',
          time: '12 Okt 2024 · 09:20:00'
        },
        {
          tag: 'Approved',
          tone: 'approved',
          text: 'Disetujui oleh GM D. Hermanto — Unit pengganti Eleiko dikirim.',
          time: '13 Okt 2024 · 10:00:00'
        }
      ]
    }
  ];

  // GM06 Centralized Branch Ideas & Feedback Dataset (Synced ready for BM06)
  const INITIAL_BRANCH_IDEAS = [
    {
      id: 'IDE-2024-018',
      branchShort: 'Cab. Sudirman',
      branchName: 'Sudirman',
      status: 'Belum Dibalas',
      cardTitle: 'PENYESUAIAN JAM OPERASIONAL',
      detailTitle: 'Penyesuaian Jam Operasional Cabang',
      excerpt:
        'Perpanjangan jam buka pada hari kerja untuk mengakomodasi member setelah pulang kantor.',
      reporterName: 'Hendra Wijaya',
      reporterFull: 'Hendra Wijaya (BM)',
      category: 'Operasional',
      dateShort: '24 Okt 2024',
      submittedAt: '24 Okt 2024, 08:30 WIB',
      descriptionParagraphs: [
        'Mengusulkan perpanjangan jam operasional cabang Sudirman dari pukul 21.00 menjadi 22.00 pada Senin–Jumat.',
        'Banyak member baru dapat berlatih setelah pukul 20.00. Penyesuaian ini diharapkan memberi waktu latihan yang lebih leluasa tanpa mengubah jadwal akhir pekan.'
      ],
      selectedReplyStatus: 'Ditanggapi',
      gmReplyText: '',
      draftReplyText: '',
      respondedAt: null,
      history: [
        { ts: '24 Okt 2024 · 08:30 WIB', text: 'Ide dikirim oleh BM Hendra Wijaya.' },
        { ts: '24 Okt 2024 · 08:30 WIB', text: 'Status: Belum dibalas. Menunggu respons GM.' }
      ]
    },
    {
      id: 'IDE-2024-017',
      branchShort: 'Cab. BSD City',
      branchName: 'BSD City',
      status: 'Belum Dibalas',
      cardTitle: 'SURVEI KEPUASAN MEMBER',
      detailTitle: 'Survei Kepuasan Member Pasca Latihan',
      excerpt:
        'Formulir evaluasi singkat setelah sesi latihan untuk meningkatkan kualitas layanan member.',
      reporterName: 'Rizky Ananda',
      reporterFull: 'Rizky Ananda (BM)',
      category: 'Layanan Member',
      dateShort: '23 Okt 2024',
      submittedAt: '23 Okt 2024, 16:15 WIB',
      descriptionParagraphs: [
        'Mengusulkan pemasangan QR code survei kepuasan 3 pertanyaan di meja resepsionis dan area loker Cabang BSD City.',
        'Umpan balik mingguan akan membantu evaluasi kebersihan fasilitas serta keramahan staf operasional secara terukur.'
      ],
      selectedReplyStatus: 'Diterima',
      gmReplyText: '',
      draftReplyText: '',
      respondedAt: null,
      history: [
        { ts: '23 Okt 2024 · 16:15 WIB', text: 'Ide dikirim oleh BM Rizky Ananda.' },
        { ts: '23 Okt 2024 · 16:15 WIB', text: 'Status: Belum dibalas. Menunggu respons GM.' }
      ]
    },
    {
      id: 'IDE-2024-016',
      branchShort: 'Cab. Bandung 01',
      branchName: 'Bandung 01',
      status: 'Diterima',
      cardTitle: 'PENAMBAHAN LOKER MEMBER',
      detailTitle: 'Penambahan Loker Penyimpanan Member',
      excerpt:
        'Usulan penambahan loker untuk mengurangi antrean penyimpanan barang pada jam sibuk.',
      reporterName: 'Fajar Santoso',
      reporterFull: 'Fajar Santoso (BM)',
      category: 'Fasilitas',
      dateShort: '22 Okt 2024',
      submittedAt: '22 Okt 2024, 10:10 WIB',
      descriptionParagraphs: [
        'Okupansi loker pria dan wanita mencapai 98% pada jam puncak pukul 18.00–20.30 di Cabang Bandung 01.',
        'Mengusulkan penambahan 2 modul loker baru (30 pintu) di koridor ruang ganti utama.'
      ],
      selectedReplyStatus: 'Diterima',
      gmReplyText:
        'Usulan disetujui. Pengadaan 30 pintu loker tambahan dialokasikan ke anggaran fasilitas Cabang Bandung 01 bulan November 2024.',
      draftReplyText: '',
      respondedAt: '22 Okt 2024 · 15:40 WIB',
      history: [
        { ts: '22 Okt 2024 · 10:10 WIB', text: 'Ide dikirim oleh BM Fajar Santoso.' },
        {
          ts: '22 Okt 2024 · 15:40 WIB',
          text: 'GM D. Hermanto memperbarui status menjadi Diterima beserta arahan pengadaan.'
        }
      ]
    },
    {
      id: 'IDE-2024-015',
      branchShort: 'Cab. Depok',
      branchName: 'Depok',
      status: 'Ditolak',
      cardTitle: 'KELAS LATIHAN TENGAH MALAM',
      detailTitle: 'Program Kelas Latihan Tengah Malam',
      excerpt:
        'Usulan program latihan malam dengan pendampingan instruktur khusus.',
      reporterName: 'Dian Pratama',
      reporterFull: 'Dian Pratama (BM)',
      category: 'Program Baru',
      dateShort: '21 Okt 2024',
      submittedAt: '21 Okt 2024, 13:20 WIB',
      descriptionParagraphs: [
        'Mengusulkan pembukaan sesi kelas kelompok pukul 22.30–23.45 setiap Jumat dan Sabtu malam di Cabang Depok.',
        'Membutuhkan penugasan lembur 2 instruktur tetap dan perpanjangan operasional AC gedung.'
      ],
      selectedReplyStatus: 'Ditolak',
      gmReplyText:
        'Belum dapat disetujui karena pembatasan jam akses pengelola gedung Depok pukul 22.00 serta rasio biaya utilitas malam.',
      draftReplyText: '',
      respondedAt: '21 Okt 2024 · 17:05 WIB',
      history: [
        { ts: '21 Okt 2024 · 13:20 WIB', text: 'Ide dikirim oleh BM Dian Pratama.' },
        {
          ts: '21 Okt 2024 · 17:05 WIB',
          text: 'GM D. Hermanto memperbarui status menjadi Ditolak.'
        }
      ]
    }
  ];

  // All 7 Branches (Sum = 12,450 Total Global, 8,920 Active Global = 71.6%)
  const BRANCHES = [
    {
      id: 'sudirman',
      name: 'Cabang Sudirman',
      total: 2500,
      active: 1855,
      inactive: 645,
      ratio: 74.2,
      diff: 2.6,
      peakDay: 'Sabtu',
      peakTime: '18:00 - 20:00',
      peakHourLabel: '18:00',
      peakHourIdx: 12, // 18:00 (index 12 from 06:00)
      hourly: [18, 23, 30, 35, 39, 43, 51, 45, 43, 52, 60, 74, 92, 84, 62, 38],
      patterns: {
        minggu_ini: {
          totalText: '8.420',
          peakVal: '1.620',
          peakIdx: 5,
          labels: ['Sen', 'Sel', 'Rab', 'Kam', 'Jum', 'Sab', 'Min'],
          heights: [49, 52, 55, 56, 61, 81, 67]
        },
        minggu_lalu: {
          totalText: '8.140',
          peakVal: '1.560',
          peakIdx: 5,
          labels: ['Sen', 'Sel', 'Rab', 'Kam', 'Jum', 'Sab', 'Min'],
          heights: [46, 50, 53, 54, 59, 78, 64]
        },
        bulan_ini: {
          totalText: '34.420',
          peakVal: '1.620',
          peakIdx: 3,
          labels: ['M1<br>(1-7 Okt)', 'M2<br>(8-14 Okt)', 'M3<br>(15-21 Okt)', 'M4<br>(22-28 Okt)', 'M5<br>(29-31 Okt)'],
          heights: [49, 55, 61, 81, 67]
        },
        bulan_lalu: {
          totalText: '32.890',
          peakVal: '1.540',
          peakIdx: 2,
          labels: ['M1<br>(1-7 Sep)', 'M2<br>(8-14 Sep)', 'M3<br>(15-21 Sep)', 'M4<br>(22-30 Sep)'],
          heights: [48, 56, 77, 63]
        },
        tahun_ini: {
          totalText: '138.420',
          peakVal: '42.234',
          peakIdx: 5,
          labels: ['Jan', 'Feb', 'Maret', 'April', 'Mei', 'Juni', 'Juli', 'Agus', 'Sept', 'Okt', 'Nov', 'Des'],
          heights: [49, 52, 55, 56, 61, 81, 67, 67, 67, 67, 67, 67]
        }
      }
    },
    {
      id: 'surabaya',
      name: 'Cabang Surabaya Timur',
      total: 2000,
      active: 1370,
      inactive: 630,
      ratio: 68.5,
      diff: -3.1,
      peakDay: 'Jumat',
      peakTime: '17:00 - 19:00',
      peakHourLabel: '17:00',
      peakHourIdx: 11, // 17:00
      hourly: [13, 18, 22, 26, 29, 34, 41, 36, 32, 40, 60, 82, 69, 47, 30, 21],
      patterns: {
        minggu_ini: {
          totalText: '6.150',
          peakVal: '1.280',
          peakIdx: 4,
          labels: ['Sen', 'Sel', 'Rab', 'Kam', 'Jum', 'Sab', 'Min'],
          heights: [37, 39, 41, 45, 64, 47, 39]
        },
        minggu_lalu: {
          totalText: '5.980',
          peakVal: '1.210',
          peakIdx: 4,
          labels: ['Sen', 'Sel', 'Rab', 'Kam', 'Jum', 'Sab', 'Min'],
          heights: [35, 38, 40, 44, 61, 45, 37]
        },
        bulan_ini: {
          totalText: '25.150',
          peakVal: '1.280',
          peakIdx: 3,
          labels: ['M1<br>(1-7 Okt)', 'M2<br>(8-14 Okt)', 'M3<br>(15-21 Okt)', 'M4<br>(22-28 Okt)', 'M5<br>(29-31 Okt)'],
          heights: [61, 55, 61, 78, 67]
        },
        bulan_lalu: {
          totalText: '24.120',
          peakVal: '1.230',
          peakIdx: 2,
          labels: ['M1<br>(1-7 Sep)', 'M2<br>(8-14 Sep)', 'M3<br>(15-21 Sep)', 'M4<br>(22-30 Sep)'],
          heights: [52, 57, 74, 60]
        },
        tahun_ini: {
          totalText: '306.150',
          peakVal: '52.024',
          peakIdx: 5,
          labels: ['Jan', 'Feb', 'Maret', 'April', 'Mei', 'Juni', 'Juli', 'Agus', 'Sept', 'Okt', 'Nov', 'Des'],
          heights: [47, 50, 53, 55, 59, 78, 65, 65, 65, 65, 65, 65]
        }
      }
    },
    {
      id: 'bandung_utara',
      name: 'Cabang Bandung Utara',
      total: 1800,
      active: 1278,
      inactive: 522,
      ratio: 71.0,
      diff: -0.6,
      peakDay: 'Kamis',
      peakTime: '18:00 - 20:00',
      peakHourLabel: '19:00',
      peakHourIdx: 13,
      hourly: [16, 20, 25, 31, 34, 38, 46, 40, 38, 49, 64, 76, 84, 90, 58, 32],
      patterns: {
        minggu_ini: {
          totalText: '5.640',
          peakVal: '1.190',
          peakIdx: 3,
          labels: ['Sen', 'Sel', 'Rab', 'Kam', 'Jum', 'Sab', 'Min'],
          heights: [44, 38, 52, 72, 55, 62, 46]
        },
        minggu_lalu: {
          totalText: '5.490',
          peakVal: '1.150',
          peakIdx: 3,
          labels: ['Sen', 'Sel', 'Rab', 'Kam', 'Jum', 'Sab', 'Min'],
          heights: [42, 36, 50, 70, 53, 60, 45]
        },
        bulan_ini: {
          totalText: '22.840',
          peakVal: '1.190',
          peakIdx: 3,
          labels: ['M1<br>(1-7 Okt)', 'M2<br>(8-14 Okt)', 'M3<br>(15-21 Okt)', 'M4<br>(22-28 Okt)', 'M5<br>(29-31 Okt)'],
          heights: [48, 52, 58, 75, 61]
        },
        bulan_lalu: {
          totalText: '21.950',
          peakVal: '1.140',
          peakIdx: 2,
          labels: ['M1<br>(1-7 Sep)', 'M2<br>(8-14 Sep)', 'M3<br>(15-21 Sep)', 'M4<br>(22-30 Sep)'],
          heights: [46, 51, 72, 58]
        },
        tahun_ini: {
          totalText: '112.400',
          peakVal: '36.810',
          peakIdx: 5,
          labels: ['Jan', 'Feb', 'Maret', 'April', 'Mei', 'Juni', 'Juli', 'Agus', 'Sept', 'Okt', 'Nov', 'Des'],
          heights: [45, 48, 51, 54, 58, 76, 62, 61, 63, 64, 62, 60]
        }
      }
    },
    {
      id: 'semarang',
      name: 'Cabang Semarang',
      total: 1650,
      active: 1195,
      inactive: 455,
      ratio: 72.4,
      diff: 0.8,
      peakDay: 'Sabtu',
      peakTime: '17:00 - 19:00',
      peakHourLabel: '18:00',
      peakHourIdx: 12,
      hourly: [15, 21, 26, 30, 35, 39, 45, 41, 39, 48, 58, 72, 86, 77, 54, 31],
      patterns: {
        minggu_ini: {
          totalText: '5.310',
          peakVal: '1.140',
          peakIdx: 5,
          labels: ['Sen', 'Sel', 'Rab', 'Kam', 'Jum', 'Sab', 'Min'],
          heights: [42, 45, 48, 50, 56, 74, 58]
        },
        minggu_lalu: {
          totalText: '5.180',
          peakVal: '1.105',
          peakIdx: 5,
          labels: ['Sen', 'Sel', 'Rab', 'Kam', 'Jum', 'Sab', 'Min'],
          heights: [40, 43, 47, 49, 54, 72, 56]
        },
        bulan_ini: {
          totalText: '21.620',
          peakVal: '1.140',
          peakIdx: 3,
          labels: ['M1<br>(1-7 Okt)', 'M2<br>(8-14 Okt)', 'M3<br>(15-21 Okt)', 'M4<br>(22-28 Okt)', 'M5<br>(29-31 Okt)'],
          heights: [47, 51, 57, 74, 60]
        },
        bulan_lalu: {
          totalText: '20.880',
          peakVal: '1.090',
          peakIdx: 2,
          labels: ['M1<br>(1-7 Sep)', 'M2<br>(8-14 Sep)', 'M3<br>(15-21 Sep)', 'M4<br>(22-30 Sep)'],
          heights: [45, 50, 70, 57]
        },
        tahun_ini: {
          totalText: '104.250',
          peakVal: '33.920',
          peakIdx: 5,
          labels: ['Jan', 'Feb', 'Maret', 'April', 'Mei', 'Juni', 'Juli', 'Agus', 'Sept', 'Okt', 'Nov', 'Des'],
          heights: [44, 47, 50, 52, 57, 74, 60, 60, 61, 62, 60, 59]
        }
      }
    },
    {
      id: 'medan',
      name: 'Cabang Medan',
      total: 1720,
      active: 1204,
      inactive: 516,
      ratio: 70.0,
      diff: -1.6,
      peakDay: 'Jumat',
      peakTime: '18:00 - 20:00',
      peakHourLabel: '18:00',
      peakHourIdx: 12,
      hourly: [14, 19, 24, 28, 32, 36, 44, 39, 36, 46, 56, 70, 84, 75, 50, 29],
      patterns: {
        minggu_ini: {
          totalText: '5.190',
          peakVal: '1.110',
          peakIdx: 4,
          labels: ['Sen', 'Sel', 'Rab', 'Kam', 'Jum', 'Sab', 'Min'],
          heights: [40, 42, 46, 49, 71, 57, 46]
        },
        minggu_lalu: {
          totalText: '5.040',
          peakVal: '1.080',
          peakIdx: 4,
          labels: ['Sen', 'Sel', 'Rab', 'Kam', 'Jum', 'Sab', 'Min'],
          heights: [39, 41, 44, 48, 69, 55, 44]
        },
        bulan_ini: {
          totalText: '20.940',
          peakVal: '1.110',
          peakIdx: 3,
          labels: ['M1<br>(1-7 Okt)', 'M2<br>(8-14 Okt)', 'M3<br>(15-21 Okt)', 'M4<br>(22-28 Okt)', 'M5<br>(29-31 Okt)'],
          heights: [45, 49, 55, 72, 58]
        },
        bulan_lalu: {
          totalText: '20.110',
          peakVal: '1.060',
          peakIdx: 2,
          labels: ['M1<br>(1-7 Sep)', 'M2<br>(8-14 Sep)', 'M3<br>(15-21 Sep)', 'M4<br>(22-30 Sep)'],
          heights: [44, 48, 69, 55]
        },
        tahun_ini: {
          totalText: '98.760',
          peakVal: '31.450',
          peakIdx: 5,
          labels: ['Jan', 'Feb', 'Maret', 'April', 'Mei', 'Juni', 'Juli', 'Agus', 'Sept', 'Okt', 'Nov', 'Des'],
          heights: [42, 45, 48, 51, 55, 73, 58, 58, 59, 60, 58, 57]
        }
      }
    },
    {
      id: 'makassar',
      name: 'Cabang Makassar',
      total: 1430,
      active: 1030,
      inactive: 400,
      ratio: 72.0,
      diff: 0.4,
      peakDay: 'Sabtu',
      peakTime: '17:00 - 19:00',
      peakHourLabel: '17:00',
      peakHourIdx: 11,
      hourly: [15, 20, 24, 29, 33, 37, 43, 38, 35, 45, 62, 83, 72, 51, 34, 22],
      patterns: {
        minggu_ini: {
          totalText: '4.680',
          peakVal: '1.020',
          peakIdx: 5,
          labels: ['Sen', 'Sel', 'Rab', 'Kam', 'Jum', 'Sab', 'Min'],
          heights: [38, 40, 44, 47, 53, 70, 54]
        },
        minggu_lalu: {
          totalText: '4.520',
          peakVal: '985',
          peakIdx: 5,
          labels: ['Sen', 'Sel', 'Rab', 'Kam', 'Jum', 'Sab', 'Min'],
          heights: [36, 39, 42, 46, 51, 68, 52]
        },
        bulan_ini: {
          totalText: '18.920',
          peakVal: '1.020',
          peakIdx: 3,
          labels: ['M1<br>(1-7 Okt)', 'M2<br>(8-14 Okt)', 'M3<br>(15-21 Okt)', 'M4<br>(22-28 Okt)', 'M5<br>(29-31 Okt)'],
          heights: [44, 48, 53, 70, 56]
        },
        bulan_lalu: {
          totalText: '18.210',
          peakVal: '990',
          peakIdx: 2,
          labels: ['M1<br>(1-7 Sep)', 'M2<br>(8-14 Sep)', 'M3<br>(15-21 Sep)', 'M4<br>(22-30 Sep)'],
          heights: [42, 47, 68, 54]
        },
        tahun_ini: {
          totalText: '89.340',
          peakVal: '28.640',
          peakIdx: 5,
          labels: ['Jan', 'Feb', 'Maret', 'April', 'Mei', 'Juni', 'Juli', 'Agus', 'Sept', 'Okt', 'Nov', 'Des'],
          heights: [41, 44, 47, 49, 53, 71, 57, 56, 58, 59, 57, 55]
        }
      }
    },
    {
      id: 'bali',
      name: 'Cabang Bali',
      total: 1350,
      active: 988,
      inactive: 362,
      ratio: 73.2,
      diff: 1.6,
      peakDay: 'Sabtu',
      peakTime: '16:00 - 18:00',
      peakHourLabel: '17:00',
      peakHourIdx: 11,
      hourly: [22, 28, 34, 38, 42, 45, 48, 44, 42, 54, 70, 86, 74, 53, 36, 24],
      patterns: {
        minggu_ini: {
          totalText: '4.890',
          peakVal: '1.080',
          peakIdx: 5,
          labels: ['Sen', 'Sel', 'Rab', 'Kam', 'Jum', 'Sab', 'Min'],
          heights: [42, 44, 47, 50, 56, 73, 59]
        },
        minggu_lalu: {
          totalText: '4.740',
          peakVal: '1.040',
          peakIdx: 5,
          labels: ['Sen', 'Sel', 'Rab', 'Kam', 'Jum', 'Sab', 'Min'],
          heights: [40, 43, 45, 48, 54, 71, 57]
        },
        bulan_ini: {
          totalText: '19.540',
          peakVal: '1.080',
          peakIdx: 3,
          labels: ['M1<br>(1-7 Okt)', 'M2<br>(8-14 Okt)', 'M3<br>(15-21 Okt)', 'M4<br>(22-28 Okt)', 'M5<br>(29-31 Okt)'],
          heights: [46, 50, 56, 73, 60]
        },
        bulan_lalu: {
          totalText: '18.980',
          peakVal: '1.030',
          peakIdx: 2,
          labels: ['M1<br>(1-7 Sep)', 'M2<br>(8-14 Sep)', 'M3<br>(15-21 Sep)', 'M4<br>(22-30 Sep)'],
          heights: [45, 49, 70, 58]
        },
        tahun_ini: {
          totalText: '94.120',
          peakVal: '29.880',
          peakIdx: 5,
          labels: ['Jan', 'Feb', 'Maret', 'April', 'Mei', 'Juni', 'Juli', 'Agus', 'Sept', 'Okt', 'Nov', 'Des'],
          heights: [43, 46, 49, 52, 56, 74, 60, 61, 61, 62, 60, 59]
        }
      }
    }
  ];

  // GM03 Tab 1 Datasets (Minggu, Bulan, Tahun, Kustom)
  const GM_KEAKTIFAN_DATA = {
    minggu: {
      title: 'Tren Mingguan Keaktifan Anggota (W38 - W42)',
      duration: '7 Hari',
      identicalTag: false,
      trend: [
        { pct: 68.2, period: 'W38 (Sep 4)', members: '11,880 member' },
        { pct: 69.5, period: 'W39 (Okt 1)', members: '12,010 member' },
        { pct: 70.1, period: 'W40 (Okt 2)', members: '12,210 member' },
        { pct: 70.9, period: 'W41 (Okt 3)', members: '12,340 member' },
        { pct: 71.6, period: 'W42 (14-20 Okt)', members: '12,450 member', current: true }
      ],
      chartTitle: 'Grafik Kunjungan Harian',
      badgeBPrimary: false,
      optionsA: [
        { label: '01 - 07 Okt 2026', checkin: 29480, pct: 69.5, avg: '4,211/hari', bars: [45, 52, 58, 64, 75, 92, 66], peakIdx: 5 },
        { label: '24 - 30 Sep 2026', checkin: 28640, pct: 68.2, avg: '4,091/hari', bars: [42, 49, 55, 61, 72, 88, 63], peakIdx: 5 },
        { label: '17 - 23 Sep 2026', checkin: 28120, pct: 67.8, avg: '4,017/hari', bars: [40, 47, 54, 59, 70, 86, 60], peakIdx: 5 }
      ],
      optionsB: [
        { label: '08 - 14 Okt 2026', checkin: 31120, pct: 70.9, avgBase: '4,445/hari', growthAvg: '+5.5%', bars: [48, 55, 62, 68, 80, 100, 70], peakIdx: 5 },
        { label: '15 - 21 Okt 2026', checkin: 31890, pct: 71.6, avgBase: '4,555/hari', growthAvg: '+8.2%', bars: [50, 58, 65, 71, 84, 100, 74], peakIdx: 5 }
      ],
      ticks: ['H1', 'H2', 'H3', 'H4', 'H5', 'H6', 'H7']
    },
    bulan: {
      title: 'Tren Bulanan Keaktifan Anggota (Jun - Okt 2026)',
      duration: '1 Bulan',
      identicalTag: false,
      trend: [
        { pct: 68.2, period: 'Jun 2026', members: '11,880 member' },
        { pct: 69.5, period: 'Jul 2026', members: '12,010 member' },
        { pct: 70.1, period: 'Agus 2026', members: '12,210 member' },
        { pct: 70.9, period: 'Sep 2026', members: '12,340 member' },
        { pct: 71.6, period: 'Okt 2026', members: '12,450 member', current: true }
      ],
      chartTitle: 'Grafik Kunjungan Mingguan',
      badgeBPrimary: true,
      optionsA: [
        { label: 'September 2026', checkin: 29480, pct: 69.5, avg: '4,211/minggu', bars: [55, 68, 92, 58], peakIdx: 2 },
        { label: 'Agustus 2026', checkin: 28910, pct: 70.1, avg: '4,130/minggu', bars: [52, 65, 89, 56], peakIdx: 2 },
        { label: 'Juli 2026', checkin: 28340, pct: 69.5, avg: '4,048/minggu', bars: [50, 62, 86, 54], peakIdx: 2 }
      ],
      optionsB: [
        { label: 'Oktober 2026', checkin: 31120, pct: 70.9, avgBase: '4,445/minggu', growthAvg: '+5.5%', bars: [58, 72, 100, 62], peakIdx: 2 },
        { label: 'September 2026', checkin: 29480, pct: 69.5, avgBase: '4,211/minggu', growthAvg: '+0.0%', bars: [55, 68, 92, 58], peakIdx: 2 }
      ],
      ticks: ['M1', 'M2', 'M3 (Puncak)', 'M4']
    },
    tahun: {
      title: 'Tren Tahunan Keaktifan Anggota (2022 - 2026)',
      duration: '1 Tahun',
      identicalTag: true,
      trend: [
        { pct: 68.2, period: '2022', members: '11,880 member' },
        { pct: 69.5, period: '2023', members: '12,010 member' },
        { pct: 70.1, period: '2024', members: '12,210 member' },
        { pct: 70.9, period: '2025', members: '12,340 member' },
        { pct: 71.6, period: '2026', members: '12,450 member', current: true }
      ],
      chartTitle: 'Grafik Kunjungan Bulanan',
      badgeBPrimary: true,
      optionsA: [
        { label: '2025', checkin: 29480, pct: 69.5, avg: '4,211/bulan', bars: [45, 52, 58, 64, 75, 92, 66, 45, 58, 50, 62, 56], peakIdx: 5 },
        { label: '2024', checkin: 28450, pct: 70.1, avg: '4,064/bulan', bars: [42, 49, 55, 60, 72, 88, 63, 44, 55, 48, 59, 53], peakIdx: 5 }
      ],
      optionsB: [
        { label: '2026', checkin: 31120, pct: 70.9, avgBase: '4,445/bulan', growthAvg: '+5.5%', bars: [48, 55, 62, 68, 80, 98, 70, 60, 50, 70, 56, 52], peakIdx: 5 },
        { label: '2025', checkin: 29480, pct: 69.5, avgBase: '4,211/bulan', growthAvg: '+0.0%', bars: [45, 52, 58, 64, 75, 92, 66, 45, 58, 50, 62, 56], peakIdx: 5 }
      ],
      ticks: ['Jan', 'Feb', 'Mar', 'Apr', 'Mei', 'Juni', 'Juli', 'Agust', 'Sept', 'Okt', 'Nov', 'Des']
    },
    kustom: {
      title: 'Tren Keaktifan Anggota (01 Sep - 15 Okt 2026)',
      duration: '14 Hari',
      identicalTag: true,
      trend: [
        { pct: 68.2, period: '01 Sep', members: '11,880 member' },
        { pct: 69.5, period: '8 Sep', members: '12,010 member' },
        { pct: 70.1, period: '15 Sep', members: '12,210 member' },
        { pct: 70.9, period: '22 Sep', members: '22 Sep' === '22 Sep' ? '12,340 member' : '' },
        { pct: 71.6, period: '15 Okt', members: '12,450 member', current: true }
      ],
      chartTitle: 'Distribusi Kunjungan Harian',
      badgeBPrimary: true,
      optionsA: [
        { label: '01 - 14 Sep 2026', checkin: 29480, pct: 69.5, avg: '4,211/hari', bars: [45, 50, 56, 62, 70, 92, 65, 42, 48, 58, 52, 64, 78, 72], peakIdx: 5 },
        { label: '15 - 28 Sep 2026', checkin: 30110, pct: 70.1, avg: '4,301/hari', bars: [47, 52, 58, 64, 72, 94, 67, 45, 51, 60, 55, 67, 80, 74], peakIdx: 5 }
      ],
      optionsB: [
        { label: '01 - 14 Okt 2026', checkin: 31120, pct: 70.9, avgBase: '4,445/hari', growthAvg: '+5.5%', bars: [48, 54, 60, 66, 75, 70, 68, 50, 54, 44, 60, 82, 70, 68], peakIdx: 11 },
        { label: '15 - 28 Okt 2026', checkin: 31740, pct: 71.6, avgBase: '4,534/hari', growthAvg: '+7.7%', bars: [50, 56, 62, 68, 77, 73, 70, 53, 57, 48, 63, 86, 74, 71], peakIdx: 11 }
      ],
      ticks: ['H1', 'H2', 'H3', 'H4', 'H5', 'H6', 'H7', 'H8', 'H9', 'H10', 'H11', 'H12', 'H13', 'H14']
    }
  };

  // Unified Single Source of Truth for Branch Manager (BM03) Branches & Time Ranges
  const BM_BRANCH_PROFILES = {
    bandung: {
      id: 'bandung',
      name: 'Cabang Bandung',
      topbarLabel: 'Cabang (Bandung)',
      codePrefix: 'BDG',
      targetPct: 70.0,
      ranges: {
        minggu: {
          total: 2450,
          active: 1820,
          prevTotal: 2400,
          prevRatio: 70.9,
          lowVisitRatio: 410 / 630,
          comparePrefix: 'vs minggu lalu',
          activeDesc: 'Tercatat min. 3 kunjungan/minggu (Senin - Minggu berjalan)',
          inactiveDesc: 'Kurang dari 3 kunjungan atau 0 sesi dalam 7 hari terakhir',
          currentPeriodLabel: 'W42 (14-20 Okt)',
          history: [
            { pct: 68.2, period: 'W38 (Sep 4)', count: 2300 },
            { pct: 69.5, period: 'W39 (Okt 1)', count: 2310 },
            { pct: 70.1, period: 'W40 (Okt 2)', count: 2350 },
            { pct: 70.9, period: 'W41 (Okt 3)', count: 2400 }
          ]
        },
        bulan: {
          total: 2450,
          active: 1808,
          prevTotal: 2365,
          prevRatio: 70.9,
          lowVisitRatio: 418 / 642,
          comparePrefix: 'vs bulan lalu',
          activeDesc: 'Tercatat rata-rata min. 3 kunjungan/minggu pada bulan berjalan',
          inactiveDesc: 'Kurang dari 3 kunjungan/minggu atau 0 sesi dalam 30 hari terakhir',
          currentPeriodLabel: 'Okt 2026',
          history: [
            { pct: 68.2, period: 'Jun 2026', count: 2210 },
            { pct: 69.5, period: 'Jul 2026', count: 2260 },
            { pct: 70.1, period: 'Agus 2026', count: 2310 },
            { pct: 70.9, period: 'Sep 2026', count: 2365 }
          ]
        },
        tahun: {
          total: 2450,
          active: 1791,
          prevTotal: 2190,
          prevRatio: 70.9,
          lowVisitRatio: 428 / 659,
          comparePrefix: 'vs tahun lalu',
          activeDesc: 'Tercatat konsisten min. 3 kunjungan/minggu sepanjang tahun berjalan',
          inactiveDesc: 'Rata-rata kurang dari 3 kunjungan/minggu sepanjang tahun berjalan',
          currentPeriodLabel: '2026',
          history: [
            { pct: 68.2, period: '2022', count: 1890 },
            { pct: 69.5, period: '2023', count: 1980 },
            { pct: 70.1, period: '2024', count: 2080 },
            { pct: 70.9, period: '2025', count: 2190 }
          ]
        },
        kustom: {
          total: 2450,
          active: 1813,
          prevTotal: 2330,
          prevRatio: 70.9,
          lowVisitRatio: 414 / 637,
          comparePrefix: 'Periode berjalan',
          activeDesc: 'Tercatat min. 3 kunjungan/minggu pada rentang tanggal terpilih',
          inactiveDesc: 'Kurang dari 3 kunjungan/minggu atau 0 sesi pada rentang terpilih',
          currentPeriodLabel: '15 Okt',
          history: [
            { pct: 68.2, period: '01 Sep', count: 2330 },
            { pct: 69.5, period: '8 Sep', count: 2355 },
            { pct: 70.1, period: '15 Sep', count: 2380 },
            { pct: 70.9, period: '22 Sep', count: 2410 }
          ]
        }
      }
    },
    sudirman: {
      id: 'sudirman',
      name: 'Cabang Sudirman',
      topbarLabel: 'Cabang (Sudirman)',
      codePrefix: 'SDR',
      targetPct: 70.0,
      ranges: {
        minggu: {
          total: 2500,
          active: 1855,
          prevTotal: 2440,
          prevRatio: 72.8,
          lowVisitRatio: 420 / 645,
          comparePrefix: 'vs minggu lalu',
          activeDesc: 'Tercatat min. 3 kunjungan/minggu (Senin - Minggu berjalan)',
          inactiveDesc: 'Kurang dari 3 kunjungan atau 0 sesi dalam 7 hari terakhir',
          currentPeriodLabel: 'W42 (14-20 Okt)',
          history: [
            { pct: 70.4, period: 'W38 (Sep 4)', count: 2330 },
            { pct: 71.2, period: 'W39 (Okt 1)', count: 2365 },
            { pct: 72.0, period: 'W40 (Okt 2)', count: 2400 },
            { pct: 72.8, period: 'W41 (Okt 3)', count: 2440 }
          ]
        },
        bulan: {
          total: 2500,
          active: 1845,
          prevTotal: 2405,
          prevRatio: 72.5,
          lowVisitRatio: 426 / 655,
          comparePrefix: 'vs bulan lalu',
          activeDesc: 'Tercatat rata-rata min. 3 kunjungan/minggu pada bulan berjalan',
          inactiveDesc: 'Kurang dari 3 kunjungan/minggu atau 0 sesi dalam 30 hari terakhir',
          currentPeriodLabel: 'Okt 2026',
          history: [
            { pct: 69.8, period: 'Jun 2026', count: 2240 },
            { pct: 70.6, period: 'Jul 2026', count: 2295 },
            { pct: 71.5, period: 'Agus 2026', count: 2350 },
            { pct: 72.5, period: 'Sep 2026', count: 2405 }
          ]
        },
        tahun: {
          total: 2500,
          active: 1835,
          prevTotal: 2220,
          prevRatio: 71.8,
          lowVisitRatio: 432 / 665,
          comparePrefix: 'vs tahun lalu',
          activeDesc: 'Tercatat konsisten min. 3 kunjungan/minggu sepanjang tahun berjalan',
          inactiveDesc: 'Rata-rata kurang dari 3 kunjungan/minggu sepanjang tahun berjalan',
          currentPeriodLabel: '2026',
          history: [
            { pct: 68.9, period: '2022', count: 1920 },
            { pct: 69.7, period: '2023', count: 2010 },
            { pct: 70.8, period: '2024', count: 2115 },
            { pct: 71.8, period: '2025', count: 2220 }
          ]
        },
        kustom: {
          total: 2500,
          active: 1850,
          prevTotal: 2380,
          prevRatio: 72.4,
          lowVisitRatio: 422 / 650,
          comparePrefix: 'Periode berjalan',
          activeDesc: 'Tercatat min. 3 kunjungan/minggu pada rentang tanggal terpilih',
          inactiveDesc: 'Kurang dari 3 kunjungan/minggu atau 0 sesi pada rentang terpilih',
          currentPeriodLabel: '15 Okt',
          history: [
            { pct: 70.2, period: '01 Sep', count: 2380 },
            { pct: 71.0, period: '8 Sep', count: 2410 },
            { pct: 71.8, period: '15 Sep', count: 2440 },
            { pct: 72.4, period: '22 Sep', count: 2470 }
          ]
        }
      }
    },
    surabaya: {
      id: 'surabaya',
      name: 'Cabang Surabaya Timur',
      topbarLabel: 'Cabang (Surabaya Timur)',
      codePrefix: 'SBY',
      targetPct: 70.0,
      ranges: {
        minggu: {
          total: 2000,
          active: 1370,
          prevTotal: 1970,
          prevRatio: 67.8,
          lowVisitRatio: 390 / 630,
          comparePrefix: 'vs minggu lalu',
          activeDesc: 'Tercatat min. 3 kunjungan/minggu (Senin - Minggu berjalan)',
          inactiveDesc: 'Kurang dari 3 kunjungan atau 0 sesi dalam 7 hari terakhir',
          currentPeriodLabel: 'W42 (14-20 Okt)',
          history: [
            { pct: 65.8, period: 'W38 (Sep 4)', count: 1890 },
            { pct: 66.4, period: 'W39 (Okt 1)', count: 1915 },
            { pct: 67.1, period: 'W40 (Okt 2)', count: 1940 },
            { pct: 67.8, period: 'W41 (Okt 3)', count: 1970 }
          ]
        },
        bulan: {
          total: 2000,
          active: 1364,
          prevTotal: 1940,
          prevRatio: 67.5,
          lowVisitRatio: 394 / 636,
          comparePrefix: 'vs bulan lalu',
          activeDesc: 'Tercatat rata-rata min. 3 kunjungan/minggu pada bulan berjalan',
          inactiveDesc: 'Kurang dari 3 kunjungan/minggu atau 0 sesi dalam 30 hari terakhir',
          currentPeriodLabel: 'Okt 2026',
          history: [
            { pct: 65.2, period: 'Jun 2026', count: 1830 },
            { pct: 66.0, period: 'Jul 2026', count: 1865 },
            { pct: 66.8, period: 'Agus 2026', count: 1900 },
            { pct: 67.5, period: 'Sep 2026', count: 1940 }
          ]
        },
        tahun: {
          total: 2000,
          active: 1358,
          prevTotal: 1810,
          prevRatio: 67.0,
          lowVisitRatio: 398 / 642,
          comparePrefix: 'vs tahun lalu',
          activeDesc: 'Tercatat konsisten min. 3 kunjungan/minggu sepanjang tahun berjalan',
          inactiveDesc: 'Rata-rata kurang dari 3 kunjungan/minggu sepanjang tahun berjalan',
          currentPeriodLabel: '2026',
          history: [
            { pct: 64.1, period: '2022', count: 1560 },
            { pct: 65.0, period: '2023', count: 1640 },
            { pct: 66.1, period: '2024', count: 1725 },
            { pct: 67.0, period: '2025', count: 1810 }
          ]
        },
        kustom: {
          total: 2000,
          active: 1368,
          prevTotal: 1925,
          prevRatio: 67.6,
          lowVisitRatio: 392 / 632,
          comparePrefix: 'Periode berjalan',
          activeDesc: 'Tercatat min. 3 kunjungan/minggu pada rentang tanggal terpilih',
          inactiveDesc: 'Kurang dari 3 kunjungan/minggu atau 0 sesi pada rentang terpilih',
          currentPeriodLabel: '15 Okt',
          history: [
            { pct: 65.6, period: '01 Sep', count: 1925 },
            { pct: 66.3, period: '8 Sep', count: 1945 },
            { pct: 67.0, period: '15 Sep', count: 1965 },
            { pct: 67.6, period: '22 Sep', count: 1985 }
          ]
        }
      }
    }
  };

  // BM03 Tab 1 Dual-Period Datasets (Minggu, Bulan, Tahun, Kustom)
  const BM_KEAKTIFAN_DATA = {
    minggu: {
      title: 'Tren Mingguan Keaktifan Anggota (W38 - W42)',
      duration: '7 Hari',
      identicalTag: false,
      chartTitle: 'Grafik Kunjungan Harian',
      badgeBPrimary: false,
      optionsA: [
        { label: '01 - 07 Okt 2026', checkin: 2121, pct: 69.5, avg: '299/hari', bars: [45, 52, 58, 64, 75, 92, 66], peakIdx: 5 },
        { label: '24 - 30 Sep 2026', checkin: 2045, pct: 68.2, avg: '292/hari', bars: [42, 49, 55, 61, 72, 88, 63], peakIdx: 5 }
      ],
      optionsB: [
        { label: '08 - 14 Okt 2026', checkin: 31120, pct: 70.9, avgBase: '300/hari', growthAvg: '+5.5%', bars: [48, 55, 62, 68, 80, 100, 70], peakIdx: 5 },
        { label: '15 - 21 Okt 2026', checkin: 2290, pct: 74.3, avgBase: '327/hari', growthAvg: '+9.3%', bars: [51, 57, 65, 70, 83, 100, 73], peakIdx: 5 }
      ],
      ticks: ['H1', 'H2', 'H3', 'H4', 'H5', 'H6', 'H7']
    },
    bulan: {
      title: 'Tren Bulanan Keaktifan Anggota (Jun - Okt 2026)',
      duration: '1 Bulan',
      identicalTag: false,
      chartTitle: 'Grafik Kunjungan Mingguan',
      badgeBPrimary: true,
      optionsA: [
        { label: 'September 2026', checkin: 2232, pct: 69.5, avg: '1,000/minggu', bars: [55, 68, 92, 58], peakIdx: 2 },
        { label: 'Agustus 2026', checkin: 2180, pct: 70.1, avg: '975/minggu', bars: [52, 65, 88, 56], peakIdx: 2 }
      ],
      optionsB: [
        { label: 'Oktober 2026', checkin: 31120, pct: 70.9, avgBase: '1,100/minggu', growthAvg: '+5.5%', bars: [58, 72, 100, 62], peakIdx: 2 },
        { label: 'September 2026', checkin: 2232, pct: 69.5, avgBase: '1,000/minggu', growthAvg: '+0.0%', bars: [55, 68, 92, 58], peakIdx: 2 }
      ],
      ticks: ['M1', 'M2', 'M3 (Puncak)', 'M4']
    },
    tahun: {
      title: 'Tren Tahunan Keaktifan Anggota (2022 - 2026)',
      duration: '1 Tahun',
      identicalTag: true,
      chartTitle: 'Grafik Kunjungan Bulanan',
      badgeBPrimary: true,
      optionsA: [
        { label: '2025', checkin: 2222, pct: 69.5, avg: '4,211/hari', bars: [45, 52, 58, 64, 75, 92, 66, 45, 58, 50, 62, 68], peakIdx: 5 },
        { label: '2024', checkin: 2140, pct: 70.1, avg: '4,020/hari', bars: [42, 49, 55, 60, 72, 88, 63, 44, 55, 48, 59, 64], peakIdx: 5 }
      ],
      optionsB: [
        { label: '2026', checkin: 31120, pct: 70.9, avgBase: '4,445/bulan', growthAvg: '+5.5%', bars: [48, 55, 62, 68, 80, 98, 70, 60, 50, 70, 56, 52], peakIdx: 5 },
        { label: '2025', checkin: 2222, pct: 69.5, avgBase: '4,211/bulan', growthAvg: '+0.0%', bars: [45, 52, 58, 64, 75, 92, 66, 45, 58, 50, 62, 68], peakIdx: 5 }
      ],
      ticks: ['Jan', 'Feb', 'Mar', 'Apr', 'Mei', 'Juni', 'Juli', 'Agust', 'Sept', 'Okt', 'Nov', 'Des']
    },
    kustom: {
      title: 'Tren Keaktifan Anggota (01 Sep - 15 Okt 2026)',
      duration: '14 Hari',
      identicalTag: true,
      chartTitle: 'Distribusi Kunjungan Harian',
      badgeBPrimary: true,
      optionsA: [
        { label: '01 - 14 Sep 2026', checkin: 2500, pct: 69.5, avg: '4,211/hari', bars: [45, 50, 56, 62, 70, 92, 65, 42, 48, 58, 52, 64, 78, 72], peakIdx: 5 },
        { label: '15 - 28 Sep 2026', checkin: 2580, pct: 70.1, avg: '4,290/hari', bars: [47, 52, 58, 64, 72, 94, 67, 45, 51, 60, 55, 67, 80, 74], peakIdx: 5 }
      ],
      optionsB: [
        { label: '01 - 14 Okt 2026', checkin: 31120, pct: 70.9, avgBase: '4,445/hari', growthAvg: '+5.5%', bars: [48, 54, 60, 66, 75, 70, 68, 50, 54, 44, 60, 82, 70, 68], peakIdx: 11 },
        { label: '15 - 28 Okt 2026', checkin: 2740, pct: 74.0, avgBase: '4,530/hari', growthAvg: '+7.5%', bars: [50, 56, 62, 68, 77, 73, 70, 53, 57, 48, 63, 86, 74, 71], peakIdx: 11 }
      ],
      ticks: ['H1', 'H2', 'H3', 'H4', 'H5', 'H6', 'H7', 'H8', 'H9', 'H10', 'H11', 'H12', 'H13', 'H14']
    }
  };

  // Initial Saved Presets (GM03 Preset Parameter Modal)
  const INITIAL_PRESETS = [
    {
      id: 'preset-1',
      name: 'Evaluasi Mingguan Semua Cabang',
      meta: 'Minggu Ini · Semua Cabang (5) · Rentang Waktu: Minggu',
      gmTab: 'keaktifan',
      gmRange: 'minggu',
      branches: ['sudirman', 'surabaya', 'bandung_utara']
    },
    {
      id: 'preset-2',
      name: 'Komparasi Bulanan 3 Cabang Utama',
      meta: 'Bulan Ini · Sudirman, Surabaya Timur, Bandung Utara · Rentang Waktu: Bulan',
      gmTab: 'keaktifan',
      gmRange: 'bulan',
      branches: ['sudirman', 'surabaya', 'bandung_utara']
    },
    {
      id: 'preset-3',
      name: 'Tren Kustom 14 Hari (Sudirman & Surabaya)',
      meta: '01 - 14 Sep 2026 · Sudirman, Surabaya Timur · Rentang Waktu: Kustom',
      gmTab: 'keaktifan',
      gmRange: 'kustom',
      branches: ['sudirman', 'surabaya']
    },
    {
      id: 'preset-4',
      name: 'Tinjauan Tahunan Regional',
      meta: 'Tahun Ini · Semua Cabang (5) · Rentang Waktu: Tahun',
      gmTab: 'keaktifan',
      gmRange: 'tahun',
      branches: ['sudirman', 'surabaya', 'bandung_utara', 'semarang', 'medan']
    }
  ];

  // Initial Branch Members (BM03 · AC7 Daftar & Profil Member)
  const INITIAL_MEMBERS = [
    {
      id: 'MBR-BDG-0142',
      name: 'Wildan Indi',
      nikMasked: '3273xxxxxxxxxxxx',
      phone: '0812-xxxx-xxxx',
      branch: 'Cabang Bandung',
      address: 'Jl. Riau No. 45, Bandung',
      status: 'Aktif',
      freq: 4,
      photoUrl: null,
      historyNote: '4 kunjungan minggu ini · 21–24 Okt 2024',
      history: [
        { date: '24 Okt 2026', time: '18:15 WIB', type: 'Gym', method: 'Tap Kartu' },
        { date: '23 Okt 2026', time: '17:30 WIB', type: 'Program: -----', method: 'Tap Kartu' },
        { date: '22 Okt 2026', time: '18:05 WIB', type: 'Gym', method: 'Tap Kartu' },
        { date: '21 Okt 2026', time: '06:45 WIB', type: 'Gym', method: 'Tap Kartu' }
      ]
    },
    {
      id: 'MBR-BDG-0143',
      name: 'Bagas Dwi',
      nikMasked: '1923xxxxxxxxxxxx',
      phone: '0813-xxxx-xxxx',
      branch: 'Cabang Bandung',
      address: 'Jl. Ir. H. Juanda (Dago) No. 112, Bandung',
      status: 'Aktif',
      freq: 3,
      photoUrl: null,
      historyNote: '3 kunjungan minggu ini · 20–24 Okt 2026',
      history: [
        { date: '24 Okt 2026', time: '19:05 WIB', type: 'Gym', method: 'Tap Kartu' },
        { date: '22 Okt 2026', time: '18:40 WIB', type: 'Program: HIIT', method: 'Tap Kartu' },
        { date: '20 Okt 2026', time: '07:10 WIB', type: 'Gym', method: 'Tap Kartu' }
      ]
    },
    {
      id: 'MBR-BDG-0144',
      name: 'Azim Khuluq',
      nikMasked: '1358xxxxxxxxxxxx',
      phone: '0857-xxxx-xxxx',
      branch: 'Cabang Bandung',
      address: 'Jl. Buah Batu No. 88, Bandung',
      status: 'Tidak Aktif',
      freq: 1,
      photoUrl: null,
      historyNote: '1 kunjungan minggu ini · Di bawah ambang 3x/minggu',
      history: [
        { date: '19 Okt 2026', time: '16:20 WIB', type: 'Gym', method: 'Tap Kartu' }
      ]
    },
    {
      id: 'MBR-BDG-0145',
      name: 'Refky Syahrin',
      nikMasked: '3496xxxxxxxxxxxx',
      phone: '0821-xxxx-xxxx',
      branch: 'Cabang Bandung',
      address: 'Jl. Setiabudi No. 29, Bandung',
      status: 'Aktif',
      freq: 5,
      photoUrl: null,
      historyNote: '5 kunjungan minggu ini · 20–24 Okt 2026',
      history: [
        { date: '24 Okt 2026', time: '18:00 WIB', type: 'Gym', method: 'Tap Kartu' },
        { date: '23 Okt 2026', time: '18:30 WIB', type: 'Program: Strength', method: 'Tap Kartu' },
        { date: '22 Okt 2026', time: '17:50 WIB', type: 'Gym', method: 'Tap Kartu' },
        { date: '21 Okt 2026', time: '18:10 WIB', type: 'Gym', method: 'Tap Kartu' },
        { date: '20 Okt 2026', time: '06:30 WIB', type: 'Gym', method: 'Tap Kartu' }
      ]
    },
    {
      id: 'MBR-BDG-0146',
      name: 'Rizky Pratama',
      nikMasked: '2305xxxxxxxxxxxx',
      phone: '0819-xxxx-xxxx',
      branch: 'Cabang Bandung',
      address: 'Jl. Antapani Raya No. 17, Bandung',
      status: 'Tidak Aktif',
      freq: 0,
      photoUrl: null,
      historyNote: '0 kunjungan minggu ini · Terakhir hadir 10 Okt 2026',
      history: [
        { date: '10 Okt 2026', time: '19:15 WIB', type: 'Gym', method: 'Tap Kartu' }
      ]
    },
    // Page 2 Members for Interactive Pagination
    {
      id: 'MBR-BDG-0141',
      name: 'Nadia Kusuma',
      nikMasked: '3273xxxxxxxxxxxx',
      phone: '0811-xxxx-xxxx',
      branch: 'Cabang Bandung',
      address: 'Jl. Cihampelas No. 64, Bandung',
      status: 'Aktif',
      freq: 4,
      photoUrl: null,
      historyNote: '4 kunjungan minggu ini · 20–24 Okt 2026',
      history: [
        { date: '24 Okt 2026', time: '07:05 WIB', type: 'Program: Yoga', method: 'Tap Kartu' },
        { date: '22 Okt 2026', time: '17:45 WIB', type: 'Gym', method: 'Tap Kartu' },
        { date: '21 Okt 2026', time: '18:20 WIB', type: 'Gym', method: 'Tap Kartu' },
        { date: '20 Okt 2026', time: '07:15 WIB', type: 'Gym', method: 'Tap Kartu' }
      ]
    },
    {
      id: 'MBR-BDG-0140',
      name: 'Bagas Saputra',
      nikMasked: '3204xxxxxxxxxxxx',
      phone: '0852-xxxx-xxxx',
      branch: 'Cabang Bandung',
      address: 'Jl. Soekarno Hatta No. 310, Bandung',
      status: 'Aktif',
      freq: 3,
      photoUrl: null,
      historyNote: '3 kunjungan minggu ini · 21–24 Okt 2026',
      history: [
        { date: '24 Okt 2026', time: '19:30 WIB', type: 'Gym', method: 'Tap Kartu' },
        { date: '22 Okt 2026', time: '19:10 WIB', type: 'Gym', method: 'Tap Kartu' },
        { date: '21 Okt 2026', time: '18:55 WIB', type: 'Gym', method: 'Tap Kartu' }
      ]
    },
    {
      id: 'MBR-BDG-0139',
      name: 'Siti Rahmawati',
      nikMasked: '3273xxxxxxxxxxxx',
      phone: '0878-xxxx-xxxx',
      branch: 'Cabang Bandung',
      address: 'Jl. Pasteur No. 51, Bandung',
      status: 'Tidak Aktif',
      freq: 1,
      photoUrl: null,
      historyNote: '1 kunjungan minggu ini · 21 Okt 2026',
      history: [
        { date: '21 Okt 2026', time: '10:05 WIB', type: 'Gym', method: 'Tap Kartu' }
      ]
    }
  ];

  /* ------------------------------------------------------------------------
     2. CENTRAL APPLICATION STATE
     ------------------------------------------------------------------------ */
  const state = {
    role: 'GM', // 'GM' | 'BM'
    activeMenu: 'monitoring', // sidebar menu id

    // GM03 State
    gmTab: 'keaktifan', // 'keaktifan' | 'perbandingan' | 'pola'
    gmRange: 'minggu', // 'minggu' | 'bulan' | 'tahun' | 'kustom'
    gmPeriodIdxA: 0,
    gmPeriodIdxB: 0,
    gmCustomOverride: null, // populated when user clicks Terapkan on custom inline date inputs

    // GM03 Tab 2 (AC2) Branch Comparison
    ac2Branches: ['sudirman', 'surabaya', 'bandung_utara'],
    ac2TempBranches: ['sudirman', 'surabaya', 'bandung_utara'],
    ac2Search: '',

    // GM03 Tab 3 (AC4 & AC5) Visit Pattern
    polaBranches: ['sudirman', 'surabaya'],
    polaTempBranches: ['sudirman', 'surabaya'],
    polaSearch: '',
    polaPeriod: 'minggu_ini', // 'minggu_ini' | 'minggu_lalu' | 'bulan_ini' | 'bulan_lalu' | 'tahun_ini' | 'kustom_applied'
    polaPeriodLabel: 'Minggu Ini, Senin–Minggu',

    // Custom Calendar Date Picker State (Default Oct 2026: 12 Okt - 20 Okt 2026 = 9 Hari)
    dpYear: 2026,
    dpMonth: 9, // 0-indexed: 9 = Oktober
    dpStart: '2026-10-12',
    dpEnd: '2026-10-20',
    dpPickingStep: 0, // 0 = next click starts new selection, 1 = next click sets end date
    dpAppliedStart: '2026-10-12',
    dpAppliedEnd: '2026-10-20',

    // Presets Modal State
    presets: INITIAL_PRESETS.slice(),
    selectedPresetId: 'preset-1',

    // BM03 & BM01 State
    bmBranchId: 'bandung', // 'bandung' | 'sudirman' | 'surabaya'
    bmView: 'monitoring', // 'monitoring' | 'pendaftaran'
    bmTab: 'pola', // 'pola' | 'daftar'
    bmRange: 'minggu', // 'minggu' | 'bulan' | 'tahun' | 'kustom'
    bmPeriodIdxA: 0,
    bmPeriodIdxB: 0,
    bmCustomOverride: null,
    bmCustomDates: null,

    // BM Newly Registered Member Counters per Branch
    bmAddedByBranch: {
      bandung: 0,
      sudirman: 0,
      surabaya: 0
    },

    // BM03 AC7 Member Directory
    members: INITIAL_MEMBERS.slice(),
    memberSearch: '',
    memberFilter: 'all', // 'all' | 'Aktif' | 'Tidak Aktif'
    memberPage: 1,
    memberPageSize: 5,
    selectedMemberId: 'MBR-BDG-0142',
    nextMemberSeq: 147,

    // BM01 Registration Draft
    pendingRegistration: null,
    uploadedPhotoDataUrl: null,

    // GM01 (Manajemen Cabang) & GM02 (Manajemen SDM & BM) State
    gmBranches: INITIAL_GM_BRANCHES.map((b) => Object.assign({}, b)),
    gm01Search: '',
    gm01StatusFilter: 'all', // 'all' | 'Aktif Berjalan' | 'Persiapan Buka' | 'Renovasi'
    gm01Page: 1,
    gm01PageSize: 4,
    gm01ShowAll: false,
    gm01EditingBranchId: null,
    nextBranchSeq: 7,

    gmBMRoster: INITIAL_BM_ROSTER.map((m) => Object.assign({}, m)),
    gmBMAuditLogs: INITIAL_BM_AUDIT_LOGS.map((l) => Object.assign({}, l)),
    gm02ShowAllRoster: false,
    gm02ProfileBMId: null,
    gm02AssignBMId: null,
    gm02UploadedPhotoUrl: null,
    nextBMSeq: 9,

    // GM05 (Laporan Kerusakan Alat) & GM06 (Ide & Masukan Cabang) Centralized State
    damageReports: INITIAL_DAMAGE_REPORTS.map((r) =>
      Object.assign({}, r, {
        timeline: r.timeline.map((t) => Object.assign({}, t))
      })
    ),
    branchIdeas: INITIAL_BRANCH_IDEAS.map((i) =>
      Object.assign({}, i, {
        descriptionParagraphs: i.descriptionParagraphs.slice(),
        history: i.history.map((h) => Object.assign({}, h))
      })
    ),
    gmLaporanTab: 'kerusakan', // 'kerusakan' | 'ide'
    gm05Search: '',
    gm05SelectedId: '#REP-2024-089',
    gm05DecisionChoice: 'Disetujui', // 'Disetujui' | 'Ditolak'
    gm05FormLoadedForId: null,

    gm06Category: 'Semua',
    gm06StatusFilter: 'Semua',
    gm06Search: '',
    gm06SelectedId: 'IDE-2024-018',
    gm06ReplyStatusChoice: 'Ditanggapi', // 'Diterima' | 'Ditolak' | 'Ditanggapi'
    gm06FormLoadedForId: null,

    // BM05 (Laporan Kerusakan Alat) & BM06 (Ide & Masukan Cabang) UI State
    bmLaporanTab: 'kerusakan', // 'kerusakan' | 'ide'
    bm05UrgencyFilter: 'Semua', // 'Semua' | 'Tinggi' | 'Sedang' | 'Rendah'
    bm05Search: '',
    bm05Page: 1,
    bm05PageSize: 8,
    bm05PendingFile: null,
    nextDamageSeq: 43,

    bm06PendingFile: null,
    bm06HistoryFilter: 'Semua',
    nextIdeaSeq: 19,

    // Green Success Modal Return Target & Role
    greenSuccessTargetMenu: 'manajemen-cabang',
    greenSuccessTargetRole: 'GM'
  };

  /* ------------------------------------------------------------------------
     3. HELPER UTILITIES
     ------------------------------------------------------------------------ */
  function $(id) {
    return document.getElementById(id);
  }

  function formatNumberCommas(n) {
    return Number(n).toLocaleString('en-US');
  }

  function formatNumberDots(n) {
    return Number(n).toLocaleString('id-ID');
  }

  function formatDecimalComma(num, digits) {
    return Number(num)
      .toFixed(typeof digits === 'number' ? digits : 1)
      .replace('.', ',');
  }

  function getActiveBMBranchProfile() {
    return BM_BRANCH_PROFILES[state.bmBranchId] || BM_BRANCH_PROFILES.bandung;
  }

  function getTotalAddedBMMembers() {
    return Object.values(state.bmAddedByBranch).reduce((acc, n) => acc + n, 0);
  }

  function getBMComputedSnapshot() {
    const profile = getActiveBMBranchProfile();
    const rangeKey = state.bmRange;
    const base = profile.ranges[rangeKey] || profile.ranges.minggu;
    const added = state.bmAddedByBranch[profile.id] || 0;

    let prevTotal = base.prevTotal;
    const prevRatio = base.prevRatio;
    let currentPeriodLabel = base.currentPeriodLabel;
    let history = base.history;

    if (rangeKey === 'kustom' && state.bmCustomDates) {
      const days = daysBetweenInclusive(state.bmCustomDates.start, state.bmCustomDates.end);
      const estDelta = Math.max(
        10,
        Math.round((base.total - base.prevTotal) * Math.min(2.4, days / 45))
      );
      prevTotal = Math.max(100, base.total - estDelta);
      const startDt = parseISODate(state.bmCustomDates.start);
      const endDt = parseISODate(state.bmCustomDates.end);
      const step = Math.max(1, Math.floor((days - 1) / 4));

      history = base.history.map((h, idx) => {
        const dt = new Date(startDt);
        dt.setDate(startDt.getDate() + idx * step);
        return {
          pct: h.pct,
          period: `${dt.getDate()} ${MONTHS_SHORT_ID[dt.getMonth()]}`,
          count: Math.round(prevTotal + ((base.total - prevTotal) * idx) / 4)
        };
      });
      currentPeriodLabel = `${String(endDt.getDate()).padStart(2, '0')} ${MONTHS_SHORT_ID[endDt.getMonth()]}`;
    }

    const total = base.total + added;
    const active = base.active + added;
    const inactive = Math.max(0, total - active);

    const activePctNum = Number(((active / total) * 100).toFixed(1));
    const inactivePctNum = Number((100 - activePctNum).toFixed(1));

    // Card 1: Total Member Cabang
    const memberDelta = total - prevTotal;
    const growthPctNum = prevTotal > 0 ? (memberDelta / prevTotal) * 100 : 0;
    const isGrowthPos = memberDelta >= 0;

    const card1Sub =
      rangeKey === 'kustom'
        ? `Periode berjalan (${formatNumberDots(prevTotal)})`
        : `${base.comparePrefix} (${formatNumberDots(prevTotal)})`;
    const card1Strong = `${isGrowthPos ? '+' : ''}${formatNumberDots(memberDelta)} member baru`;
    const card1Badge = `${isGrowthPos ? '+' : ''}${formatDecimalComma(growthPctNum, 1)}%`;

    // Card 2: Member Aktif
    const isTargetMet = activePctNum >= profile.targetPct;
    const card2Sub = `Target cabang: ${formatDecimalComma(profile.targetPct, 1)}%`;
    const card2Strong =
      rangeKey === 'kustom'
        ? `Periode berjalan: ${formatDecimalComma(prevRatio, 1)}%`
        : `${base.comparePrefix}: ${formatDecimalComma(prevRatio, 1)}%`;
    const card2Badge = isTargetMet ? 'Tercapai' : 'Belum Tercapai';

    // Card 3: Member Tidak Aktif
    const lowVisit = Math.round(inactive * base.lowVisitRatio);
    const zeroVisit = Math.max(0, inactive - lowVisit);
    const card3Sub = `1–2 kunjungan: ${formatNumberDots(lowVisit)}`;
    const card3Strong = `0 kunjungan: ${formatNumberDots(zeroVisit)}`;
    const card3Badge = 'Perlu Cek';

    // 5-bar Trend derived directly from the exact same numbers
    const trend = history
      .map((h) => ({
        pct: h.pct,
        period: h.period,
        members: `${formatNumberDots(h.count)} member`
      }))
      .concat([
        {
          pct: activePctNum,
          period: currentPeriodLabel,
          members: `${formatNumberDots(total)} member`,
          current: true
        }
      ]);

    return {
      profile,
      total,
      active,
      inactive,
      activePctNum,
      inactivePctNum,
      activeDesc: base.activeDesc,
      inactiveDesc: base.inactiveDesc,
      card1Sub,
      card1Strong,
      card1Badge,
      isGrowthPos,
      card2Sub,
      card2Strong,
      card2Badge,
      isTargetMet,
      card3Sub,
      card3Strong,
      card3Badge,
      trend
    };
  }

  function parseISODate(iso) {
    const parts = iso.split('-').map(Number);
    return new Date(parts[0], parts[1] - 1, parts[2]);
  }

  function toISODate(dateObj) {
    const y = dateObj.getFullYear();
    const m = String(dateObj.getMonth() + 1).padStart(2, '0');
    const d = String(dateObj.getDate()).padStart(2, '0');
    return `${y}-${m}-${d}`;
  }

  function formatShortDateID(iso, includeYear) {
    const dt = parseISODate(iso);
    const d = String(dt.getDate()).padStart(2, '0');
    const m = MONTHS_SHORT_ID[dt.getMonth()];
    return includeYear ? `${d} ${m} ${dt.getFullYear()}` : `${d} ${m}`;
  }

  function daysBetweenInclusive(startIso, endIso) {
    const a = parseISODate(startIso);
    const b = parseISODate(endIso);
    const diff = Math.round((b - a) / (1000 * 60 * 60 * 24));
    return Math.max(1, diff + 1);
  }

  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  function showToast(message, type) {
    const container = $('toast-container');
    const el = document.createElement('div');
    el.className = `toast-item ${type || ''}`.trim();
    el.innerHTML = `<span>${escapeHtml(message)}</span>`;
    container.appendChild(el);
    setTimeout(() => {
      if (el.parentNode) {
        el.style.opacity = '0';
        el.style.transition = 'opacity 0.2s ease';
        setTimeout(() => el.remove(), 200);
      }
    }, 3200);
  }

  function closeAllPopovers() {
    $('topbar-branch-menu').classList.add('hidden');
    $('notif-popover').classList.add('hidden');
    $('ac2-branch-popover').classList.add('hidden');
    $('btn-ac2-add-branch').classList.remove('open');
    $('pola-branch-popover').classList.add('hidden');
    $('btn-pola-add-branch').classList.remove('open');
    $('pola-periode-menu').classList.add('hidden');
    $('pola-datepicker-popover').classList.add('hidden');
    $('btn-pola-periode').classList.remove('open');
  }

  /* ------------------------------------------------------------------------
     4. RENDER: SIDEBAR, TOPBAR & FOOTER
     ------------------------------------------------------------------------ */
  function renderShell() {
    const isGM = state.role === 'GM';

    // Sidebar Role Header & Switcher Buttons
    $('sidebar-role-title').textContent = isGM ? 'GENERAL MANAGER' : 'BRANCH MANAGER';
    $('sidebar-role-code').textContent = isGM ? 'GM' : 'BM';
    $('btn-role-gm').classList.toggle('active', isGM);
    $('btn-role-bm').classList.toggle('active', !isGM);

    // User Profile Card
    $('user-avatar').textContent = isGM ? 'DH' : 'M';
    $('user-name').textContent = isGM ? 'D. Hermanto' : 'Mulyono';
    $('user-role').textContent = isGM ? 'GM Operasional' : 'BM Operasional';
    $('user-swap-badge').textContent = isGM ? '⇄ BM' : '⇄ GM';

    // Topbar Cabang Display
    const bmProfile = getActiveBMBranchProfile();
    $('topbar-branch-label').textContent = isGM
      ? 'Cabang Pusat (Jakarta HQ)'
      : bmProfile.topbarLabel;

    // Highlight active quick-nav item in Topbar Dropdown
    document.querySelectorAll('[data-quick-nav]').forEach((btn) => {
      const target = btn.getAttribute('data-quick-nav');
      let active = false;
      if (isGM && state.activeMenu === 'monitoring') {
        active =
          (target === 'gm-keaktifan' && state.gmTab === 'keaktifan') ||
          (target === 'gm-perbandingan' && state.gmTab === 'perbandingan') ||
          (target === 'gm-pola' && state.gmTab === 'pola');
      } else if (!isGM && state.activeMenu === 'monitoring') {
        active =
          (target === 'bm-pendaftaran' && state.bmView === 'pendaftaran') ||
          (target === 'bm-daftar' && state.bmView === 'monitoring' && state.bmTab === 'daftar');
      }
      btn.classList.toggle('active', active);
    });

    document.querySelectorAll('[data-bm-branch]').forEach((btn) => {
      const bId = btn.getAttribute('data-bm-branch');
      const isAct =
        !isGM &&
        state.activeMenu === 'monitoring' &&
        state.bmView === 'monitoring' &&
        state.bmTab === 'pola' &&
        state.bmBranchId === bId;
      btn.classList.toggle('active', isAct);
    });

    // Sidebar Nav Links
    const navEl = $('sidebar-nav');
    const items = SIDEBAR_MENUS[state.role];
    navEl.innerHTML = items
      .map(
        (item) => `
        <button type="button" class="nav-link ${state.activeMenu === item.id ? 'active' : ''}" data-menu-id="${item.id}">
          <span>${escapeHtml(item.label)}</span>
        </button>`
      )
      .join('');

    navEl.querySelectorAll('[data-menu-id]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const menuId = btn.getAttribute('data-menu-id');
        handleSidebarClick(menuId);
      });
    });

    // Main View Visibility
    const viewGM = $('view-gm-monitoring');
    const viewGMCabang = $('view-gm-cabang');
    const viewGMSdm = $('view-gm-sdm');
    const viewGMLaporan = $('view-gm-laporan');
    const viewBM = $('view-bm-monitoring');
    const viewBMReg = $('view-bm-pendaftaran');
    const viewBMLaporan = $('view-bm-laporan');
    const viewSec = $('view-secondary-module');

    viewGM.classList.add('hidden');
    viewGMCabang.classList.add('hidden');
    viewGMSdm.classList.add('hidden');
    viewGMLaporan.classList.add('hidden');
    viewBM.classList.add('hidden');
    viewBMReg.classList.add('hidden');
    viewBMLaporan.classList.add('hidden');
    viewSec.classList.add('hidden');

    if (isGM && state.activeMenu === 'manajemen-cabang') {
      viewGMCabang.classList.remove('hidden');
      renderGM01View();
    } else if (isGM && state.activeMenu === 'manajemen-sdm') {
      viewGMSdm.classList.remove('hidden');
      renderGM02View();
    } else if (isGM && state.activeMenu === 'laporan-permintaan') {
      viewGMLaporan.classList.remove('hidden');
      renderGMLaporanView();
    } else if (!isGM && state.activeMenu === 'laporan-cabang') {
      viewBMLaporan.classList.remove('hidden');
      renderBMLaporanView();
    } else if (state.activeMenu !== 'monitoring') {
      viewSec.classList.remove('hidden');
      renderSecondaryModule();
    } else if (isGM) {
      viewGM.classList.remove('hidden');
      renderGMView();
    } else {
      if (state.bmView === 'pendaftaran') {
        viewBMReg.classList.remove('hidden');
      } else {
        viewBM.classList.remove('hidden');
        renderBMView();
      }
    }

    // Dynamic Page Footer
    const leftNote = $('footer-left-note');
    const rightNote = $('footer-right-note');
    if (isGM && state.activeMenu === 'monitoring' && state.gmTab === 'pola') {
      leftNote.textContent = '* Sumber data: Aktivitas tap kartu member saat masuk gym atau mengikuti program.';
      rightNote.textContent = 'Ilustrasi distribusi mingguan';
    } else {
      leftNote.textContent = '';
      rightNote.textContent = 'Gladius Management Dashboard';
    }
  }

  function handleSidebarClick(menuId) {
    closeAllPopovers();
    state.activeMenu = menuId;
    if (menuId === 'monitoring' && state.role === 'BM') {
      state.bmView = 'monitoring';
    }
    renderShell();
  }

  function renderSecondaryModule() {
    const item = SIDEBAR_MENUS[state.role].find((m) => m.id === state.activeMenu);
    const bmName = getActiveBMBranchProfile().name.toUpperCase();
    const descEl = $('sec-module-desc');

    if (state.role === 'GM' && state.activeMenu === 'laporan-permintaan') {
      $('sec-module-role').textContent = 'GENERAL MANAGER · GM05 & GM06';
      $('sec-module-title').textContent = 'Laporan & Permintaan';
      descEl.textContent =
        'Modul Laporan Operasional, Permintaan Anggaran/Perbaikan Alat (GM05), serta Ide & Masukan Cabang (GM06) telah disiapkan dan akan diimplementasikan pada tahap pengembangan berikutnya.';
      return;
    }

    $('sec-module-role').textContent =
      state.role === 'GM' ? 'GENERAL MANAGER · MODUL SISTEM' : `BRANCH MANAGER · ${bmName}`;
    $('sec-module-title').textContent = item ? item.label : 'Modul Sistem';
    descEl.textContent =
      'Modul ini terhubung dengan ekosistem Gladius Management Dashboard. Silakan gunakan menu Monitoring Member, Manajemen Cabang (GM01), atau Manajemen SDM & BM (GM02).';
  }

  /* ------------------------------------------------------------------------
     5. RENDER: GENERAL MANAGER (GM03)
     ------------------------------------------------------------------------ */
  function renderGMView() {
    // Global KPI (reflects dynamic additions if user added new members in BM!)
    const extraMembers = getTotalAddedBMMembers();
    const globalTotal = 12450 + extraMembers;
    const globalActive = 8920 + extraMembers;
    const globalInactive = globalTotal - globalActive;
    const globalRatio = ((globalActive / globalTotal) * 100).toFixed(1);

    $('gm-kpi-total').textContent = formatNumberCommas(globalTotal);
    $('gm-kpi-active').textContent = formatNumberCommas(globalActive);
    $('gm-kpi-inactive').textContent = formatNumberCommas(globalInactive);
    $('gm-kpi-ratio').textContent = `${globalRatio}%`;

    // GM Tabs Active State
    document.querySelectorAll('[data-gm-tab]').forEach((btn) => {
      btn.classList.toggle('active', btn.getAttribute('data-gm-tab') === state.gmTab);
    });

    // Show/hide range control (only on Tab 1)
    $('gm-range-control').classList.toggle('hidden', state.gmTab !== 'keaktifan');

    // Panels
    $('gm-panel-keaktifan').classList.toggle('hidden', state.gmTab !== 'keaktifan');
    $('gm-panel-perbandingan').classList.toggle('hidden', state.gmTab !== 'perbandingan');
    $('gm-panel-pola').classList.toggle('hidden', state.gmTab !== 'pola');

    if (state.gmTab === 'keaktifan') {
      renderGMKeaktifan();
    } else if (state.gmTab === 'perbandingan') {
      renderGMPerbandingan();
    } else if (state.gmTab === 'pola') {
      renderGMPola();
    }
  }

  /* --- Shared Trend + Dual Period Renderer for GM03 Tab 1 & BM03 Tab 1 --- */
  function buildCustomOverrideData(startIso, endIso, isBM) {
    const days = daysBetweenInclusive(startIso, endIso);
    const startDt = parseISODate(startIso);
    const step = Math.max(1, Math.floor((days - 1) / 4));
    const bmSnap = isBM ? getBMComputedSnapshot() : null;
    const baseCounts = isBM
      ? bmSnap.trend.map((t) => t.members)
      : ['11,880 member', '12,010 member', '12,210 member', '12,340 member', '12,450 member'];
    const pcts = isBM
      ? bmSnap.trend.map((t) => t.pct)
      : [68.2, 69.5, 70.1, 70.9, 71.6];

    const trend = pcts.map((pct, idx) => {
      const dt = new Date(startDt);
      if (idx === 4) {
        const endDt = parseISODate(endIso);
        return {
          pct,
          period: `${String(endDt.getDate()).padStart(2, '0')} ${MONTHS_SHORT_ID[endDt.getMonth()]}`,
          members: baseCounts[idx],
          current: true
        };
      }
      dt.setDate(startDt.getDate() + idx * step);
      return {
        pct,
        period: `${dt.getDate()} ${MONTHS_SHORT_ID[dt.getMonth()]}`,
        members: baseCounts[idx]
      };
    });

    const barCount = Math.min(14, Math.max(5, days > 14 ? 14 : days));
    const ticks = Array.from({ length: barCount }, (_, i) => `H${i + 1}`);
    const barsA = ticks.map((_, i) => 44 + ((i * 11) % 38));
    const peakA = Math.min(barCount - 1, Math.floor(barCount * 0.42));
    barsA[peakA] = 92;

    const barsB = ticks.map((_, i) => 48 + ((i * 13) % 36));
    const peakB = Math.min(barCount - 1, Math.floor(barCount * 0.8));
    barsB[peakB] = 86;

    const compareDays = Math.min(days, 30);
    return {
      title: `Tren Keaktifan Anggota (${formatShortDateID(startIso, false)} - ${formatShortDateID(endIso, true)})`,
      duration: `${compareDays} Hari`,
      identicalTag: true,
      trend,
      chartTitle: 'Distribusi Kunjungan Harian',
      badgeBPrimary: true,
      optionsA: [
        {
          label: `Periode Awal (${compareDays} Hari)`,
          checkin: isBM ? 2500 : 29480,
          pct: 69.5,
          avg: '4,211/hari',
          bars: barsA,
          peakIdx: peakA
        }
      ],
      optionsB: [
        {
          label: `${formatShortDateID(startIso, false)} - ${formatShortDateID(endIso, true)}`,
          checkin: 31120,
          pct: 70.9,
          avgBase: '4,445/hari',
          growthAvg: '+5.5%',
          bars: barsB,
          peakIdx: peakB
        }
      ],
      ticks
    };
  }

  function renderTrendAndDualPeriod(prefix, dataset, rangeKey, idxA, idxB, onChangePeriod) {
    // Segmented buttons active state
    document.querySelectorAll(`[data-${prefix}-range]`).forEach((btn) => {
      btn.classList.toggle('active', btn.getAttribute(`data-${prefix}-range`) === rangeKey);
    });

    const isKustom = rangeKey === 'kustom';
    $(`${prefix}-trend-title`).textContent = dataset.title;
    $(`${prefix}-trend-top-legend`).classList.toggle('hidden', isKustom);
    $(`${prefix}-custom-bar`).classList.toggle('hidden', !isKustom);
    $(`${prefix}-trend-bottom-legend`).classList.toggle('hidden', !isKustom);

    // 5-Column Trend Grid
    $(`${prefix}-trend-grid`).innerHTML = dataset.trend
      .map(
        (col) => `
        <div class="trend-col ${col.current ? 'current' : ''}">
          <div class="trend-pct">
            ${col.pct.toFixed(1)}%${col.current ? ' <span class="trend-pct-running">(Berjalan)</span>' : ''}
          </div>
          <div class="trend-pair-box" title="Aktif: ${col.pct.toFixed(1)}% · Tidak Aktif: ${(100 - col.pct).toFixed(1)}%">
            <div class="trend-bar-active" style="height: ${col.pct}%;"></div>
            <div class="trend-bar-inactive" style="height: ${(100 - col.pct).toFixed(1)}%;"></div>
          </div>
          <div class="trend-period">${escapeHtml(col.period)}</div>
          <div class="trend-members">${escapeHtml(col.members)}</div>
        </div>`
      )
      .join('');

    // Dual Period Comparison
    $(`${prefix}-identical-tag`).classList.toggle('hidden', !dataset.identicalTag);
    $(`${prefix}-compare-duration`).textContent = dataset.duration;

    const safeIdxA = Math.min(idxA, dataset.optionsA.length - 1);
    const safeIdxB = Math.min(idxB, dataset.optionsB.length - 1);
    const optA = dataset.optionsA[safeIdxA];
    const optB = dataset.optionsB[safeIdxB];
    const diffPct = (optB.pct - optA.pct).toFixed(1);
    const isPosGrowth = Number(diffPct) >= 0;
    const growthLabel = `${isPosGrowth ? '+' : ''}${diffPct}% pertumbuhan`;
    const colCount = dataset.ticks.length;

    const buildBarsHtml = (bars, peakIdx) =>
      bars
        .map((h, i) => {
          const isPeak = i === peakIdx;
          const tick = dataset.ticks[i] || '';
          return `
            <div class="bar-col" title="${escapeHtml(tick)}: Indeks ${h}%">
              <div class="bar-slot">
                <div class="bar-fill ${isPeak ? 'peak' : ''}" style="height: ${h}%;"></div>
              </div>
              <span class="bar-tick ${isPeak ? 'peak' : ''}">${escapeHtml(tick)}</span>
            </div>`;
        })
        .join('');

    const gridEl = $(`${prefix}-dual-period-grid`);
    gridEl.innerHTML = `
      <!-- Periode A -->
      <div class="period-card">
        <div class="period-card-top">
          <div>
            <div class="period-label">Periode A</div>
            <select class="period-select" id="${prefix}-select-period-a" aria-label="Pilih Periode A">
              ${dataset.optionsA
                .map(
                  (o, idx) =>
                    `<option value="${idx}" ${idx === safeIdxA ? 'selected' : ''}>${escapeHtml(o.label)}</option>`
                )
                .join('')}
            </select>
          </div>
          <span class="badge badge-neutral">${escapeHtml(dataset.duration)}</span>
        </div>

        <div class="period-metrics">
          <div class="metric-box">
            <div class="metric-box-label">Total Check-in</div>
            <div class="metric-box-val">${formatNumberCommas(optA.checkin)}</div>
          </div>
          <div class="metric-box">
            <div class="metric-box-label">Persentase Aktif</div>
            <div class="metric-box-val">${optA.pct.toFixed(1)}%</div>
          </div>
        </div>

        <div class="mini-chart-box">
          <div class="mini-chart-head">
            <span class="mini-chart-title">${escapeHtml(dataset.chartTitle)}</span>
            <span class="mini-chart-avg">Rata-rata: ${escapeHtml(optA.avg)}</span>
          </div>
          <div class="bars-row" style="grid-template-columns: repeat(${colCount}, 1fr); gap: ${colCount > 10 ? '5px' : '8px'};">
            ${buildBarsHtml(optA.bars, optA.peakIdx)}
          </div>
        </div>
      </div>

      <!-- Periode B -->
      <div class="period-card">
        <div class="period-card-top">
          <div>
            <div class="period-label">Periode B</div>
            <select class="period-select" id="${prefix}-select-period-b" aria-label="Pilih Periode B">
              ${dataset.optionsB
                .map(
                  (o, idx) =>
                    `<option value="${idx}" ${idx === safeIdxB ? 'selected' : ''}>${escapeHtml(o.label)}</option>`
                )
                .join('')}
            </select>
          </div>
          <span class="badge ${dataset.badgeBPrimary ? 'badge-primary' : 'badge-neutral'}">${escapeHtml(dataset.duration)}</span>
        </div>

        <div class="period-metrics">
          <div class="metric-box">
            <div class="metric-box-label">Total Check-in</div>
            <div class="metric-box-val">${formatNumberCommas(optB.checkin)}</div>
          </div>
          <div class="metric-box">
            <div class="metric-box-val">${optB.pct.toFixed(1)}%</div>
            <div class="metric-box-sub ${isPosGrowth ? 'text-pos' : 'text-neg'}">${escapeHtml(growthLabel)}</div>
          </div>
        </div>

        <div class="mini-chart-box">
          <div class="mini-chart-head">
            <span class="mini-chart-title">${escapeHtml(dataset.chartTitle)}</span>
            <span class="mini-chart-avg">Rata-rata: ${escapeHtml(optB.avgBase)} <span class="${isPosGrowth ? 'text-pos' : 'text-neg'}">(${escapeHtml(optB.growthAvg)})</span></span>
          </div>
          <div class="bars-row" style="grid-template-columns: repeat(${colCount}, 1fr); gap: ${colCount > 10 ? '5px' : '8px'};">
            ${buildBarsHtml(optB.bars, optB.peakIdx)}
          </div>
        </div>
      </div>`;

    $(`${prefix}-select-period-a`).addEventListener('change', (e) => {
      onChangePeriod(Number(e.target.value), safeIdxB);
    });
    $(`${prefix}-select-period-b`).addEventListener('change', (e) => {
      onChangePeriod(safeIdxA, Number(e.target.value));
    });
  }

  function renderGMKeaktifan() {
    const dataset =
      state.gmRange === 'kustom' && state.gmCustomOverride
        ? state.gmCustomOverride
        : GM_KEAKTIFAN_DATA[state.gmRange];

    renderTrendAndDualPeriod(
      'gm',
      dataset,
      state.gmRange,
      state.gmPeriodIdxA,
      state.gmPeriodIdxB,
      (newA, newB) => {
        state.gmPeriodIdxA = newA;
        state.gmPeriodIdxB = newB;
        renderGMKeaktifan();
      }
    );
  }

  /* --- GM03 Tab 2: Perbandingan Antar Cabang (AC2) --- */
  function renderBranchChecklist(containerId, applyBtnId, selectedIds, searchQuery, onToggle) {
    const q = searchQuery.trim().toLowerCase();
    const filtered = BRANCHES.filter((b) => b.name.toLowerCase().includes(q));
    const listEl = $(containerId);

    if (filtered.length === 0) {
      listEl.innerHTML = `<div style="padding: 12px 8px; font-size: 0.82rem; color: var(--text-secondary); text-align: center;">Cabang tidak ditemukan</div>`;
    } else {
      listEl.innerHTML = filtered
        .map((b) => {
          const checked = selectedIds.includes(b.id);
          return `
            <button type="button" class="check-row ${checked ? 'checked' : ''}" data-check-branch="${b.id}">
              <span class="check-box">${checked ? '&#10003;' : ''}</span>
              <span>${escapeHtml(b.name)}</span>
            </button>`;
        })
        .join('');

      listEl.querySelectorAll('[data-check-branch]').forEach((btn) => {
        btn.addEventListener('click', (e) => {
          e.stopPropagation();
          onToggle(btn.getAttribute('data-check-branch'));
        });
      });
    }

    $(applyBtnId).textContent = `Terapkan (${selectedIds.length})`;
  }

  function renderGMPerbandingan() {
    const selected = BRANCHES.filter((b) => state.ac2Branches.includes(b.id));

    // Chips
    const chipsEl = $('ac2-chips-list');
    chipsEl.innerHTML = selected
      .map(
        (b) => `
        <span class="branch-chip">
          <span>${escapeHtml(b.name)}</span>
          <button type="button" class="chip-remove-btn" data-remove-ac2="${b.id}" title="Hapus ${escapeHtml(b.name)}">&times;</button>
        </span>`
      )
      .join('');

    chipsEl.querySelectorAll('[data-remove-ac2]').forEach((btn) => {
      btn.addEventListener('click', () => {
        if (state.ac2Branches.length <= 2) {
          showToast('Minimal pilih 2 cabang untuk perbandingan.', 'error');
          return;
        }
        const id = btn.getAttribute('data-remove-ac2');
        state.ac2Branches = state.ac2Branches.filter((x) => x !== id);
        renderGMPerbandingan();
      });
    });

    // Grouped Vertical Bars (Scale max = 2000)
    const barsWrap = $('ac2-grouped-bars');
    const labelsWrap = $('ac2-x-labels');
    const colsCss = `repeat(${selected.length}, 1fr)`;
    barsWrap.style.gridTemplateColumns = colsCss;
    labelsWrap.style.gridTemplateColumns = colsCss;

    barsWrap.innerHTML = selected
      .map((b) => {
        const activeH = Math.min(96, Math.round((b.active / 2000) * 93));
        const inactiveH = Math.min(96, Math.round((b.inactive / 2000) * 93));
        return `
          <div class="branch-bar-pair">
            <div class="v-bar-col" title="${escapeHtml(b.name)} · Aktif: ${b.active} member (${b.ratio.toFixed(1)}%)">
              <span class="v-bar-val">${b.ratio.toFixed(1)}%</span>
              <div class="v-bar active" style="height: ${activeH}%;"></div>
            </div>
            <div class="v-bar-col" title="${escapeHtml(b.name)} · Tidak Aktif: ${b.inactive} member">
              <div class="v-bar inactive" style="height: ${inactiveH}%;"></div>
            </div>
          </div>`;
      })
      .join('');

    labelsWrap.innerHTML = selected.map((b) => `<span>${escapeHtml(b.name)}</span>`).join('');

    // Table Rows
    $('ac2-table-body').innerHTML = selected
      .map((b) => {
        const isPos = b.diff >= 0;
        const diffText = `${isPos ? '+' : ''}${b.diff.toFixed(1)}%`;
        return `
          <tr>
            <td><strong>${escapeHtml(b.name)}</strong></td>
            <td class="num">${b.total}</td>
            <td class="num">${b.active}</td>
            <td class="num">${b.inactive}</td>
            <td class="ratio-cell">
              <div class="ratio-pct">${b.ratio.toFixed(1)}%</div>
              <div class="progress-track">
                <div class="progress-fill" style="width: ${b.ratio}%;"></div>
              </div>
            </td>
            <td class="center">
              <span class="badge ${isPos ? 'badge-pos' : 'badge-neg'}">${diffText}</span>
            </td>
          </tr>`;
      })
      .join('');
  }

  /* --- GM03 Tab 3: Pola Kunjungan Cabang (AC4 & AC5) --- */
  function buildCustomPatternForBranch(branch, startIso, endIso) {
    const days = daysBetweenInclusive(startIso, endIso);
    const barCount = Math.min(12, Math.max(3, days));
    const startDt = parseISODate(startIso);
    const step = days > 12 ? Math.max(1, Math.floor(days / barCount)) : 1;

    // Exact match to wireframe "after kustom.png" when 12 Okt - 20 Okt 2026 (9 days) is selected!
    const isDefault9Days = startIso === '2026-10-12' && endIso === '2026-10-20';
    if (isDefault9Days && (branch.id === 'sudirman' || branch.id === 'surabaya')) {
      return {
        totalText: branch.id === 'sudirman' ? '8.420' : '6.150',
        peakVal: branch.id === 'sudirman' ? '1.620' : '',
        peakIdx: 5,
        labelPeakIdx: branch.id === 'sudirman' ? 5 : 4,
        labels: ['Sen', 'Sel', 'Rab', 'Kam', 'Jum', 'Sab', 'Min', 'Sen', 'Sel'],
        heights: [49, 52, 55, 56, 61, 81, 67, 67, 67]
      };
    }

    const labels = [];
    const heights = [];
    let peakIdx = 0;
    let maxH = 0;

    for (let i = 0; i < barCount; i++) {
      const dt = new Date(startDt);
      dt.setDate(startDt.getDate() + i * step);
      const dayIdx = dt.getDay(); // 0=Min .. 6=Sab
      labels.push(days <= 12 ? DAYS_SHORT_ID[dayIdx] : `${dt.getDate()}/${dt.getMonth() + 1}`);
      const base = dayIdx === 6 || dayIdx === 5 ? 78 : 46 + ((dayIdx * 5 + i * 3) % 22);
      heights.push(base);
      if (base > maxH) {
        maxH = base;
        peakIdx = i;
      }
    }

    const approxTotal = Math.round((branch.total * 0.36 * days) / 1) * 1;
    return {
      totalText: formatNumberDots(approxTotal),
      peakVal: formatNumberDots(Math.round(branch.total * 0.64)),
      peakIdx,
      labelPeakIdx: peakIdx,
      labels,
      heights
    };
  }

  function renderGMPola() {
    const selected = BRANCHES.filter((b) => state.polaBranches.includes(b.id));
    $('pola-periode-label').textContent = state.polaPeriodLabel;

    // Highlight active menu item in Periode dropdown
    document.querySelectorAll('[data-pola-period]').forEach((btn) => {
      const key = btn.getAttribute('data-pola-period');
      const isAct =
        key === state.polaPeriod || (key === 'kustom' && state.polaPeriod === 'kustom_applied');
      btn.classList.toggle('active', isAct);
      btn.querySelector('.periode-check-icon').innerHTML = isAct ? '&#10003;' : '';
    });

    // Chips
    const chipsEl = $('pola-chips-list');
    chipsEl.innerHTML = selected
      .map(
        (b) => `
        <span class="branch-chip">
          <span>${escapeHtml(b.name)}</span>
          <button type="button" class="chip-remove-btn" data-remove-pola="${b.id}" title="Hapus ${escapeHtml(b.name)}">&times;</button>
        </span>`
      )
      .join('');

    chipsEl.querySelectorAll('[data-remove-pola]').forEach((btn) => {
      btn.addEventListener('click', () => {
        if (state.polaBranches.length <= 1) {
          showToast('Minimal tampilkan 1 cabang pada pola kunjungan.', 'error');
          return;
        }
        const id = btn.getAttribute('data-remove-pola');
        state.polaBranches = state.polaBranches.filter((x) => x !== id);
        renderGMPola();
      });
    });

    // Pattern Cards Grid
    const cardsGrid = $('pola-cards-grid');
    cardsGrid.style.gridTemplateColumns = selected.length === 1 ? '1fr' : 'repeat(2, 1fr)';

    cardsGrid.innerHTML = selected
      .map((branch) => {
        const pattern =
          state.polaPeriod === 'kustom_applied'
            ? buildCustomPatternForBranch(branch, state.dpAppliedStart, state.dpAppliedEnd)
            : branch.patterns[state.polaPeriod] || branch.patterns.minggu_ini;

        const colCount = pattern.labels.length;
        const maxBarW = colCount > 9 ? '24px' : colCount === 5 ? '56px' : '42px';
        const labelPeakIdx =
          typeof pattern.labelPeakIdx === 'number' ? pattern.labelPeakIdx : pattern.peakIdx;

        const topBarsHtml = pattern.heights
          .map((h, idx) => {
            const isPeak = idx === pattern.peakIdx;
            return `
              <div class="p-bar-wrap" title="${pattern.labels[idx].replace(/<br>/g, ' ')}">
                ${isPeak && pattern.peakVal ? `<span class="p-bar-top-val">${escapeHtml(pattern.peakVal)}</span>` : ''}
                <div class="p-bar ${isPeak ? 'peak' : ''}" style="height: ${h}%; max-width: ${maxBarW};"></div>
              </div>`;
          })
          .join('');

        const topLabelsHtml = pattern.labels
          .map(
            (lbl, idx) =>
              `<span class="${idx === labelPeakIdx ? 'x-peak' : ''}">${lbl}</span>`
          )
          .join('');

        const hourlyBarsHtml = branch.hourly
          .map((h, idx) => {
            const isPeak = idx === branch.peakHourIdx;
            const hr = String(6 + idx).padStart(2, '0') + ':00';
            return `
              <div class="p-bar-wrap" title="Pukul ${hr}">
                ${isPeak ? `<span class="p-bar-top-val">${escapeHtml(branch.peakHourLabel)}</span>` : ''}
                <div class="p-bar hourly ${isPeak ? 'peak' : ''}" style="height: ${h}%;"></div>
              </div>`;
          })
          .join('');

        return `
          <article class="pattern-card">
            <div class="pattern-card-head">
              <h2 class="pattern-branch-name">${escapeHtml(branch.name)}</h2>
              <span class="total-visit-pill">Total: ${escapeHtml(pattern.totalText)} Kunjungan</span>
            </div>

            <div>
              <h3 class="subchart-title">Pola Kunjungan per Hari (Sen-Min)</h3>
              <div class="axis-plot">
                <div class="y-axis sm">
                  <span>2.000</span>
                  <span>1.000</span>
                  <span>0</span>
                </div>
                <div class="plot-canvas sm">
                  <div class="pattern-bars" style="grid-template-columns: repeat(${colCount}, 1fr); gap: ${colCount > 8 ? '6px' : '12px'};">
                    ${topBarsHtml}
                  </div>
                </div>
              </div>
              <div class="pattern-x-labels" style="grid-template-columns: repeat(${colCount}, 1fr); gap: ${colCount > 8 ? '6px' : '12px'};">
                ${topLabelsHtml}
              </div>
            </div>

            <div>
              <h3 class="subchart-title">Pola Kunjungan per Waktu (Jam Operasional)</h3>
              <div class="axis-plot">
                <div class="y-axis xs">
                  <span>1.200</span>
                  <span>600</span>
                  <span>0</span>
                </div>
                <div class="plot-canvas xs">
                  <div class="pattern-bars" style="grid-template-columns: repeat(16, 1fr); gap: 5px;">
                    ${hourlyBarsHtml}
                  </div>
                </div>
              </div>
              <div class="pattern-x-hourly">
                <span>06:00</span>
                <span>09:00</span>
                <span>12:00</span>
                <span>15:00</span>
                <span class="x-peak">18:00</span>
                <span>21:00</span>
              </div>
            </div>

            <div class="peak-summary-strip">
              <span>Puncak Hari: <strong>${escapeHtml(branch.peakDay)}</strong></span>
              <span class="sep">|</span>
              <span>Puncak Waktu: <strong>${escapeHtml(branch.peakTime)}</strong></span>
            </div>
          </article>`;
      })
      .join('');
  }

  /* --- Interactive Calendar Date Picker Popover (GM Tab 3) --- */
  function renderDatePicker() {
    $('dp-month-title').textContent = `${MONTHS_FULL_ID[state.dpMonth]} ${state.dpYear}`;
    $('dp-start-display').textContent = `Mulai: ${formatShortDateID(state.dpStart, true)}`;
    $('dp-end-display').textContent = `Selesai: ${formatShortDateID(state.dpEnd, true)}`;
    const dur = daysBetweenInclusive(state.dpStart, state.dpEnd);
    $('dp-duration-text').textContent = `Durasi: ${dur} Hari`;

    // Monday-first weekday headers: S(Sen), S(Sel), R(Rab), K(Kam), J(Jum), S(Sab), M(Min)
    const firstOfMonth = new Date(state.dpYear, state.dpMonth, 1);
    const daysInMonth = new Date(state.dpYear, state.dpMonth + 1, 0).getDate();
    // Convert JS getDay() (0=Sun..6=Sat) to Monday-first index (0=Mon..6=Sun)
    const leadingBlanks = (firstOfMonth.getDay() + 6) % 7;

    const cells = [];
    for (let b = 0; b < leadingBlanks; b++) {
      cells.push(`<span class="dp-day-cell"></span>`);
    }

    for (let day = 1; day <= daysInMonth; day++) {
      const iso = `${state.dpYear}-${String(state.dpMonth + 1).padStart(2, '0')}-${String(day).padStart(2, '0')}`;
      const isEdge = iso === state.dpStart || iso === state.dpEnd;
      const isInRange = iso > state.dpStart && iso < state.dpEnd;
      const cls = isEdge ? 'range-edge' : isInRange ? 'in-range' : '';
      cells.push(
        `<button type="button" class="dp-day-cell ${cls}" data-dp-date="${iso}">${day}</button>`
      );
    }

    const gridEl = $('dp-days-grid');
    gridEl.innerHTML = cells.join('');

    gridEl.querySelectorAll('[data-dp-date]').forEach((btn) => {
      btn.addEventListener('click', (e) => {
        e.stopPropagation();
        const clickedIso = btn.getAttribute('data-dp-date');
        if (state.dpPickingStep === 0) {
          state.dpStart = clickedIso;
          state.dpEnd = clickedIso;
          state.dpPickingStep = 1;
        } else {
          if (clickedIso < state.dpStart) {
            state.dpEnd = state.dpStart;
            state.dpStart = clickedIso;
          } else {
            state.dpEnd = clickedIso;
          }
          state.dpPickingStep = 0;
        }
        document.querySelectorAll('[data-dp-quick]').forEach((q) => {
          q.classList.toggle('active', q.getAttribute('data-dp-quick') === 'kustom');
        });
        renderDatePicker();
      });
    });
  }

  /* ------------------------------------------------------------------------
     6. RENDER: PRESET PARAMETER MODAL (GM03)
     ------------------------------------------------------------------------ */
  function renderPresetModal() {
    const container = $('preset-list-container');
    container.innerHTML = state.presets
      .map((p) => {
        const selected = p.id === state.selectedPresetId;
        return `
          <div class="preset-item ${selected ? 'selected' : ''}" data-preset-id="${p.id}">
            <div class="preset-item-left">
              <span class="radio-dot" aria-hidden="true"></span>
              <div>
                <div class="preset-name">${escapeHtml(p.name)}</div>
                <div class="preset-meta">${escapeHtml(p.meta)}</div>
              </div>
            </div>
            <button type="button" class="preset-trash-btn" data-delete-preset="${p.id}" title="Hapus preset">
              <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                <polyline points="3 6 5 6 21 6"></polyline>
                <path d="M19 6l-1 14a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2L5 6"></path>
                <path d="M10 11v6"></path>
                <path d="M14 11v6"></path>
                <path d="M9 6V4a1 1 0 0 1 1-1h4a1 1 0 0 1 1 1v2"></path>
              </svg>
            </button>
          </div>`;
      })
      .join('');

    container.querySelectorAll('[data-preset-id]').forEach((row) => {
      row.addEventListener('click', (e) => {
        if (e.target.closest('[data-delete-preset]')) return;
        state.selectedPresetId = row.getAttribute('data-preset-id');
        renderPresetModal();
      });
    });

    container.querySelectorAll('[data-delete-preset]').forEach((btn) => {
      btn.addEventListener('click', (e) => {
        e.stopPropagation();
        if (state.presets.length <= 1) {
          showToast('Minimal harus ada 1 preset tersimpan.', 'error');
          return;
        }
        const delId = btn.getAttribute('data-delete-preset');
        state.presets = state.presets.filter((p) => p.id !== delId);
        if (state.selectedPresetId === delId) {
          state.selectedPresetId = state.presets[0].id;
        }
        renderPresetModal();
        showToast('Preset parameter dihapus.');
      });
    });
  }

  /* ------------------------------------------------------------------------
     7. RENDER: BRANCH MANAGER (BM03, AC7 & BM01)
     ------------------------------------------------------------------------ */
  function renderBMKpiCards(snap) {
    // Card 1: Total Member Cabang
    $('bm-kpi-total').textContent = formatNumberCommas(snap.total);
    $('bm-kpi-total-desc').textContent = `Terdaftar resmi di ${snap.profile.name} aktif dan non-aktif`;
    $('bm-kpi-1-sub').textContent = snap.card1Sub;
    $('bm-kpi-1-strong').textContent = snap.card1Strong;
    const badge1 = $('bm-kpi-1-badge');
    badge1.textContent = snap.card1Badge;
    badge1.className = `kpi-bm-pill ${snap.isGrowthPos ? 'pos' : 'neg'}`;

    // Card 2: Member Aktif
    $('bm-kpi-active').textContent = formatNumberCommas(snap.active);
    $('bm-kpi-active-pct').textContent = `${snap.activePctNum.toFixed(1)}%`;
    $('bm-kpi-active-desc').textContent = snap.activeDesc;
    $('bm-kpi-2-sub').textContent = snap.card2Sub;
    $('bm-kpi-2-strong').textContent = snap.card2Strong;
    const badge2 = $('bm-kpi-2-badge');
    badge2.textContent = snap.card2Badge;
    badge2.className = `kpi-bm-pill ${snap.isTargetMet ? 'pos' : 'neg'}`;

    // Card 3: Member Tidak Aktif
    $('bm-kpi-inactive').textContent = formatNumberCommas(snap.inactive);
    $('bm-kpi-inactive-pct').textContent = `${snap.inactivePctNum.toFixed(1)}%`;
    $('bm-kpi-inactive-desc').textContent = snap.inactiveDesc;
    $('bm-kpi-3-sub').textContent = snap.card3Sub;
    $('bm-kpi-3-strong').textContent = snap.card3Strong;
    const badge3 = $('bm-kpi-3-badge');
    badge3.textContent = snap.card3Badge;
    badge3.className = 'kpi-bm-pill neg';
  }

  function renderBMView() {
    const isDaftar = state.bmTab === 'daftar';
    const snap = getBMComputedSnapshot();

    // Header tags & buttons based on active BM branch & sub-tab
    $('bm-loc-tag').textContent = isDaftar ? snap.profile.name : `LOC: ${snap.profile.name}`;
    $('bm-page-subtitle').textContent = `Data member dan riwayat kunjungan ${snap.profile.name}.`;
    $('bm-page-subtitle').classList.toggle('hidden', !isDaftar);
    $('btn-bm-add-member').classList.toggle('hidden', !isDaftar);

    // Update all 3 Branch KPI Cards from unified snapshot
    renderBMKpiCards(snap);

    // BM Tabs Active State
    document.querySelectorAll('[data-bm-tab]').forEach((btn) => {
      btn.classList.toggle('active', btn.getAttribute('data-bm-tab') === state.bmTab);
    });

    $('bm-range-control').classList.toggle('hidden', isDaftar);
    $('bm-panel-pola').classList.toggle('hidden', isDaftar);
    $('bm-panel-daftar').classList.toggle('hidden', !isDaftar);

    if (!isDaftar) {
      renderBMPola(snap);
    } else {
      renderBMDaftarMember(snap);
    }
  }

  function renderBMPola(existingSnap) {
    const snap = existingSnap || getBMComputedSnapshot();
    $('bm-trend-subtitle').textContent = `Visualisasi perbandingan volume member aktif (min. 3x/minggu) dan tidak aktif ${snap.profile.name}.`;

    const baseData =
      state.bmRange === 'kustom' && state.bmCustomOverride
        ? state.bmCustomOverride
        : BM_KEAKTIFAN_DATA[state.bmRange];

    // Use unified trend array so W42 / current running bar always matches Card 2 ratio!
    const dataset = Object.assign({}, baseData, {
      trend: snap.trend
    });

    renderTrendAndDualPeriod(
      'bm',
      dataset,
      state.bmRange,
      state.bmPeriodIdxA,
      state.bmPeriodIdxB,
      (newA, newB) => {
        state.bmPeriodIdxA = newA;
        state.bmPeriodIdxB = newB;
        renderBMPola();
      }
    );
  }

  function getFilteredMembers() {
    const q = state.memberSearch.trim().toLowerCase();
    return state.members.filter((m) => {
      const matchFilter = state.memberFilter === 'all' || m.status === state.memberFilter;
      const matchSearch =
        !q ||
        m.name.toLowerCase().includes(q) ||
        m.id.toLowerCase().includes(q) ||
        m.nikMasked.toLowerCase().includes(q);
      return matchFilter && matchSearch;
    });
  }

  function renderBMDaftarMember(existingSnap) {
    const snap = existingSnap || getBMComputedSnapshot();
    // Filter pills active state
    document.querySelectorAll('[data-member-filter]').forEach((btn) => {
      btn.classList.toggle('active', btn.getAttribute('data-member-filter') === state.memberFilter);
    });

    const filtered = getFilteredMembers();
    const totalPages = Math.max(1, Math.ceil(filtered.length / state.memberPageSize));
    if (state.memberPage > totalPages) state.memberPage = totalPages;

    const startIdx = (state.memberPage - 1) * state.memberPageSize;
    const pageItems = filtered.slice(startIdx, startIdx + state.memberPageSize);

    // Ensure a valid member is selected
    let selectedMember = state.members.find((m) => m.id === state.selectedMemberId);
    if (!selectedMember && pageItems.length > 0) {
      selectedMember = pageItems[0];
      state.selectedMemberId = selectedMember.id;
    }

    const listEl = $('bm-member-list');
    if (pageItems.length === 0) {
      listEl.innerHTML = `<div class="empty-list-state">Tidak ada member yang sesuai dengan pencarian/filter.</div>`;
    } else {
      listEl.innerHTML = pageItems
        .map((m) => {
          const isSelected = m.id === state.selectedMemberId;
          const isPos = m.status === 'Aktif';
          return `
            <button type="button" class="member-row ${isSelected ? 'selected' : ''}" data-select-member="${m.id}">
              <div class="member-row-top">
                <span class="member-row-name">${escapeHtml(m.name)}</span>
                <span class="badge ${isPos ? 'badge-pos' : 'badge-neg'}">${escapeHtml(m.status)}</span>
              </div>
              <div class="member-row-nik">NIK : ${escapeHtml(m.nikMasked)}</div>
              <div class="member-row-bottom">
                <span class="member-row-id">ID : ${escapeHtml(m.id)}</span>
                <span class="member-row-freq">${m.freq}x/minggu</span>
              </div>
            </button>`;
        })
        .join('');

      listEl.querySelectorAll('[data-select-member]').forEach((btn) => {
        btn.addEventListener('click', () => {
          state.selectedMemberId = btn.getAttribute('data-select-member');
          renderBMDaftarMember();
        });
      });
    }

    // Pagination Display
    const dispTotal =
      state.memberFilter === 'all' && !state.memberSearch.trim()
        ? formatNumberDots(snap.total)
        : formatNumberDots(filtered.length);
    const rangeStart = filtered.length === 0 ? 0 : startIdx + 1;
    const rangeEnd = startIdx + pageItems.length;
    $('bm-pagination-info').textContent = `${rangeStart}-${rangeEnd} dari ${dispTotal}`;

    const pageBtnsEl = $('bm-pagination-btns');
    let pagesHtml = `<button type="button" class="page-btn" data-member-page="${state.memberPage - 1}" ${state.memberPage <= 1 ? 'disabled' : ''}>Prev</button>`;
    for (let p = 1; p <= totalPages; p++) {
      pagesHtml += `<button type="button" class="page-btn ${p === state.memberPage ? 'active' : ''}" data-member-page="${p}">${p}</button>`;
    }
    pagesHtml += `<button type="button" class="page-btn" data-member-page="${state.memberPage + 1}" ${state.memberPage >= totalPages ? 'disabled' : ''}>Next</button>`;
    pageBtnsEl.innerHTML = pagesHtml;

    pageBtnsEl.querySelectorAll('[data-member-page]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const nextP = Number(btn.getAttribute('data-member-page'));
        if (nextP >= 1 && nextP <= totalPages) {
          state.memberPage = nextP;
          renderBMDaftarMember();
        }
      });
    });

    // Render Right Profile Panel
    renderMemberProfile(selectedMember);
  }

  function renderMemberProfile(member) {
    const profileEl = $('bm-member-profile');
    if (!member) {
      profileEl.innerHTML = `<div class="empty-list-state">Pilih member dari daftar di sebelah kiri untuk melihat profil &amp; riwayat kunjungan.</div>`;
      return;
    }

    const isPos = member.status === 'Aktif';
    const photoHtml = member.photoUrl
      ? `<img src="${member.photoUrl}" alt="Foto ${escapeHtml(member.name)}" />`
      : `
        <svg width="34" height="34" viewBox="0 0 24 24" fill="none" stroke="#9A9AA6" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
          <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"></path>
          <circle cx="12" cy="7" r="4"></circle>
        </svg>
        <span>[Foto Member]</span>`;

    const historyRows = member.history
      .map(
        (h) => `
        <tr>
          <td><strong>${escapeHtml(h.date)}</strong></td>
          <td style="color: var(--text-secondary);">${escapeHtml(h.time)}</td>
          <td><span class="visit-type-pill">${escapeHtml(h.type)}</span></td>
          <td style="color: var(--text-secondary);">${escapeHtml(h.method)}</td>
        </tr>`
      )
      .join('');

    profileEl.innerHTML = `
      <h2 class="section-title">Profil &amp; Riwayat Kunjungan Member</h2>

      <div class="profile-top-grid">
        <div class="profile-photo-box">
          ${photoHtml}
        </div>

        <div>
          <h3 class="profile-name">${escapeHtml(member.name)}</h3>
          <div class="profile-status-banner ${isPos ? 'pos' : 'neg'}">
            ${escapeHtml(member.status)} (${member.freq} Kunjungan/Minggu)
          </div>

          <div class="profile-meta-grid">
            <div>
              <div class="meta-label">ID Member</div>
              <div class="meta-val">${escapeHtml(member.id)}</div>
            </div>
            <div>
              <div class="meta-label">Nama Cabang</div>
              <div class="meta-val">${escapeHtml(member.branch)}</div>
            </div>
            <div>
              <div class="meta-label">NIK</div>
              <div class="meta-val">${escapeHtml(member.nikMasked)}</div>
            </div>
            <div>
              <div class="meta-label">No. Telepon</div>
              <div class="meta-val">${escapeHtml(member.phone)}</div>
            </div>
            <div class="meta-item-full">
              <div class="meta-label">Alamat Lengkap</div>
              <div class="meta-val">${escapeHtml(member.address)}</div>
            </div>
          </div>
        </div>
      </div>

      <div class="history-header">
        <h3 class="section-title" style="font-size: 0.98rem;">Riwayat Kunjungan Member</h3>
        <span class="badge badge-neutral" style="padding: 5px 12px;">Sumber: Tap Kartu Member</span>
      </div>

      <table class="data-table">
        <thead>
          <tr>
            <th>Tanggal<br />Kunjungan</th>
            <th>Waktu</th>
            <th>Jenis Kunjungan</th>
            <th>Metode</th>
          </tr>
        </thead>
        <tbody>
          ${historyRows}
        </tbody>
      </table>

      <div style="margin-top: 14px; font-size: 0.8rem; color: var(--text-secondary);">
        ${escapeHtml(member.historyNote)}
      </div>`;
  }

  /* ------------------------------------------------------------------------
     7B. RENDER & CONTROLLERS: GM01 (MANAJEMEN CABANG) & GM02 (SDM & BM)
     ------------------------------------------------------------------------ */
  function pad2(num) {
    return String(num).padStart(2, '0');
  }

  function getInitialsFromName(fullName) {
    const clean = fullName.split(',')[0].trim();
    const parts = clean.split(/\s+/).filter(Boolean);
    if (parts.length === 0) return 'BM';
    if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase();
    return (parts[0][0] + parts[parts.length - 1][0]).toUpperCase();
  }

  function generateBranchCodeFromCity(cityStr, seqNum) {
    const c = cityStr.trim().toLowerCase();
    let code = 'GLD';
    if (c.includes('jakarta')) code = 'JKT';
    else if (c.includes('surabaya')) code = 'SBY';
    else if (c.includes('bandung')) code = 'BDG';
    else if (c.includes('semarang')) code = 'SMG';
    else if (c.includes('medan')) code = 'MDN';
    else if (c.includes('makassar')) code = 'MKS';
    else if (c.includes('bali') || c.includes('denpasar')) code = 'BLI';
    else if (c.includes('yogya') || c.includes('jogja')) code = 'YGY';
    else {
      const letters = cityStr.replace(/[^a-zA-Z]/g, '').toUpperCase();
      code = (letters.slice(0, 3) || 'GLD').padEnd(3, 'X');
    }
    return `CB-${code}-${String(seqNum).padStart(3, '0')}`;
  }

  function getUnassignedBranchesSummary(includeActionNote) {
    const unassigned = state.gmBranches.filter((b) => !b.bmId);
    if (unassigned.length === 0) {
      return 'Seluruh cabang telah memiliki BM aktif';
    }
    const tags = unassigned.slice(0, 3).map((b) => b.shortLocTag || b.cityGroup || b.city);
    if (unassigned.length > 3) {
      tags.push(`+${unassigned.length - 3} lainnya`);
    }
    if (includeActionNote) {
      tags.push('Perlu tindakan');
    }
    return tags.join(' · ');
  }

  function showGreenSuccessModal(titleText, buttonText, targetMenuId, targetRole) {
    $('gm-green-success-title').textContent = titleText;
    $('btn-gm-green-success-ok').textContent = buttonText;
    state.greenSuccessTargetMenu = targetMenuId || state.activeMenu;
    state.greenSuccessTargetRole = targetRole || state.role;
    $('gm-green-success-modal').classList.remove('hidden');
  }

  function renderGM01View() {
    const all = state.gmBranches;
    const totalCount = all.length;
    const unassignedCount = all.filter((b) => !b.bmId).length;
    const totalLockers = all.reduce((sum, b) => sum + (Number(b.lockers) || 0), 0);

    const uniqueCities = new Set(
      all.map((b) => (b.cityGroup || b.city || '').trim().toLowerCase()).filter(Boolean)
    ).size;
    const aktifCount = all.filter((b) => b.status === 'Aktif Berjalan').length;
    const persiapanCount = all.filter((b) => b.status === 'Persiapan Buka').length;
    const maintCount = all.filter((b) => b.status.startsWith('Renovasi')).length;

    // Update 3 KPI Cards
    $('gm01-kpi-total').textContent = `${pad2(totalCount)} unit fisik`;
    $('gm01-kpi-total-sub').textContent = `${uniqueCities} kota · ${aktifCount} aktif · ${persiapanCount} persiapan · ${maintCount} maintenance`;
    $('gm01-kpi-unassigned').textContent = `${pad2(unassignedCount)} lokasi`;
    $('gm01-kpi-unassigned-sub').textContent = getUnassignedBranchesSummary(true);
    $('gm01-kpi-lockers').textContent = `${formatNumberCommas(totalLockers)} slot`;

    // Highlight active status filter pill
    document.querySelectorAll('[data-gm01-status]').forEach((btn) => {
      btn.classList.toggle(
        'active',
        btn.getAttribute('data-gm01-status') === state.gm01StatusFilter
      );
    });

    // Filter branches
    const q = state.gm01Search.trim().toLowerCase();
    const filtered = all.filter((b) => {
      const matchStatus =
        state.gm01StatusFilter === 'all' ||
        (state.gm01StatusFilter === 'Renovasi'
          ? b.status.startsWith('Renovasi')
          : b.status === state.gm01StatusFilter);

      if (!matchStatus) return false;
      if (!q) return true;

      const bm = b.bmId ? state.gmBMRoster.find((m) => m.id === b.bmId) : null;
      const bmName = bm ? (bm.tableDisplayName || bm.name).toLowerCase() : '';
      return (
        b.name.toLowerCase().includes(q) ||
        b.code.toLowerCase().includes(q) ||
        b.city.toLowerCase().includes(q) ||
        b.address.toLowerCase().includes(q) ||
        bmName.includes(q)
      );
    });

    const isFiltered = Boolean(q) || state.gm01StatusFilter !== 'all';
    const effectivePageSize = state.gm01ShowAll || isFiltered ? Math.max(1, filtered.length) : state.gm01PageSize;
    const totalPages = Math.max(1, Math.ceil(filtered.length / effectivePageSize));
    if (state.gm01Page > totalPages) state.gm01Page = totalPages;

    const startIdx = (state.gm01Page - 1) * effectivePageSize;
    const visibleRows = filtered.slice(startIdx, startIdx + effectivePageSize);

    $('gm01-count-badge').textContent = `${visibleRows.length} dari ${totalCount} cabang`;
    $('gm01-foot-summary').textContent = `Menampilkan ${visibleRows.length} dari ${totalCount} Cabang Terdaftar`;

    const tbody = $('gm01-table-body');
    if (visibleRows.length === 0) {
      tbody.innerHTML = `
        <tr>
          <td colspan="5" class="center" style="padding: 28px; color: var(--text-secondary);">
            Tidak ada cabang gym yang cocok dengan kata kunci atau filter status.
          </td>
        </tr>`;
    } else {
      tbody.innerHTML = visibleRows
        .map((b) => {
          const assignedBM = b.bmId ? state.gmBMRoster.find((m) => m.id === b.bmId) : null;
          const isAssigned = Boolean(assignedBM);
          const bmTitle = isAssigned
            ? assignedBM.tableDisplayName || assignedBM.name
            : b.unassignedTitle || 'Belum Ditugaskan';
          const bmSub = isAssigned
            ? `${assignedBM.id} · ${assignedBM.tenure}`
            : b.unassignedSub || 'Lowongan Terbuka';

          return `
            <tr>
              <td>
                <div class="gm01-cell-title">${escapeHtml(b.seq)} · ${escapeHtml(b.name)}</div>
                <div class="gm01-cell-sub">${escapeHtml(b.code)} · ${escapeHtml(b.dateNote)}</div>
              </td>
              <td>
                <div class="gm01-status-wrap">
                  <span class="gm01-op-label">${escapeHtml(b.status)}</span>
                  <span class="gm01-alloc-label ${isAssigned ? 'assigned' : 'unassigned'}">
                    ${isAssigned ? 'Assigned' : 'Unassigned'}
                  </span>
                </div>
              </td>
              <td>
                <div class="gm01-cell-title" style="font-weight: 600;">${escapeHtml(bmTitle)}</div>
                <div class="gm01-cell-sub">${escapeHtml(bmSub)}</div>
              </td>
              <td>
                <div class="gm01-cell-title" style="font-weight: 500;">${escapeHtml(b.address)}</div>
                <div class="gm01-cell-sub">${escapeHtml(b.phone)}</div>
              </td>
              <td class="center">
                <button type="button" class="btn btn-outline btn-sm" data-gm01-edit="${b.id}">Edit</button>
              </td>
            </tr>`;
        })
        .join('');

      tbody.querySelectorAll('[data-gm01-edit]').forEach((btn) => {
        btn.addEventListener('click', () => {
          openGM01BranchModal(btn.getAttribute('data-gm01-edit'));
        });
      });
    }

    // Pagination controls
    const pageBtnsEl = $('gm01-pagination-btns');
    if (isFiltered) {
      pageBtnsEl.innerHTML = `<button type="button" class="page-btn" id="btn-gm01-clear-filter">Reset Filter</button>`;
      $('btn-gm01-clear-filter').addEventListener('click', () => {
        state.gm01Search = '';
        state.gm01StatusFilter = 'all';
        $('gm01-search-input').value = '';
        state.gm01Page = 1;
        renderGM01View();
      });
    } else {
      const realTotalPages = Math.max(1, Math.ceil(filtered.length / state.gm01PageSize));
      let html = '';
      if (!state.gm01ShowAll && realTotalPages > 1) {
        html += `<button type="button" class="page-btn" data-gm01-page="${state.gm01Page - 1}" ${state.gm01Page <= 1 ? 'disabled' : ''}>Prev</button>`;
        for (let p = 1; p <= realTotalPages; p++) {
          html += `<button type="button" class="page-btn ${p === state.gm01Page ? 'active' : ''}" data-gm01-page="${p}">${p}</button>`;
        }
        html += `<button type="button" class="page-btn" data-gm01-page="${state.gm01Page + 1}" ${state.gm01Page >= realTotalPages ? 'disabled' : ''}>Next</button>`;
      }
      if (filtered.length > state.gm01PageSize) {
        html += `<button type="button" class="page-btn ${state.gm01ShowAll ? 'active' : ''}" id="btn-gm01-toggle-all">${state.gm01ShowAll ? 'Per Halaman (4)' : `Semua (${totalCount})`}</button>`;
      }
      pageBtnsEl.innerHTML = html;

      pageBtnsEl.querySelectorAll('[data-gm01-page]').forEach((btn) => {
        btn.addEventListener('click', () => {
          const targetP = Number(btn.getAttribute('data-gm01-page'));
          if (targetP >= 1 && targetP <= realTotalPages) {
            state.gm01Page = targetP;
            renderGM01View();
          }
        });
      });

      const toggleAllBtn = $('btn-gm01-toggle-all');
      if (toggleAllBtn) {
        toggleAllBtn.addEventListener('click', () => {
          state.gm01ShowAll = !state.gm01ShowAll;
          state.gm01Page = 1;
          renderGM01View();
        });
      }
    }
  }

  function isGM01BranchNameConflict(rawName, excludeBranchId) {
    const norm = rawName.trim().toLowerCase();
    if (!norm) return false;
    const strippedInput = norm.replace(/^gladius\s+/i, '').trim();
    return state.gmBranches.some((b) => {
      if (excludeBranchId && b.id === excludeBranchId) return false;
      const bNorm = b.name.trim().toLowerCase();
      const bStripped = bNorm.replace(/^gladius\s+/i, '').trim();
      return bNorm === norm || (strippedInput.length >= 4 && bStripped === strippedInput);
    });
  }

  function clearGM01FormErrors() {
    $('gm01-conflict-409').classList.add('hidden');
    ['nama', 'kota', 'tanggal', 'alamat', 'kontak'].forEach((f) => {
      $(`gm01-input-${f}`).classList.remove('input-error');
      const errEl = $(`err-gm01-${f}`);
      if (errEl) errEl.classList.add('hidden');
    });
  }

  function openGM01BranchModal(editBranchId) {
    clearGM01FormErrors();
    if (!editBranchId) {
      state.gm01EditingBranchId = null;
      $('gm01-modal-title').textContent = 'Tambah Cabang Baru';
      $('gm01-modal-sub').textContent = 'Form Registrasi';
      $('gm01-unit-baru-badge').classList.remove('hidden');
      $('gm01-status-wrap').classList.add('hidden');
      $('form-gm01-branch').reset();
      $('gm01-input-status').value = 'Persiapan Buka';
    } else {
      const branch = state.gmBranches.find((b) => b.id === editBranchId);
      if (!branch) return;
      state.gm01EditingBranchId = branch.id;
      $('gm01-modal-title').textContent = 'Edit Cabang';
      $('gm01-modal-sub').textContent = `Perbarui parameter entitas ${branch.code}`;
      $('gm01-unit-baru-badge').classList.add('hidden');
      $('gm01-status-wrap').classList.remove('hidden');

      $('gm01-input-nama').value = branch.name;
      $('gm01-input-kota').value = branch.city;
      $('gm01-input-tanggal').value = branch.targetDate || '2024-12-01';
      $('gm01-input-alamat').value = branch.address;
      $('gm01-input-kontak').value = branch.phone;
      $('gm01-input-loker').value = branch.lockers;
      $('gm01-input-status').value = branch.status;
    }
    $('gm01-branch-modal').classList.remove('hidden');
  }

  function renderGM02View() {
    const roster = state.gmBMRoster;
    const totalBM = roster.length;
    const bertugasCount = roster.filter((m) => m.status === 'Bertugas').length;
    const standbyCount = roster.filter((m) => m.status === 'Standby').length;
    const unassignedBranches = state.gmBranches.filter((b) => !b.bmId);

    // Update 3 KPI Cards
    $('gm02-kpi-total').textContent = `${pad2(totalBM)} personel`;
    $('gm02-kpi-total-sub').textContent = `Roster SDM · ${bertugasCount} bertugas · ${standbyCount} standby`;
    $('gm02-kpi-standby').textContent = `${pad2(standbyCount)} personel`;
    $('gm02-kpi-unassigned').textContent = `${pad2(unassignedBranches.length)} lokasi`;
    $('gm02-kpi-unassigned-sub').textContent = getUnassignedBranchesSummary(false);

    // Roster Header Summary & Toggle
    $('gm02-roster-badge').textContent = `${bertugasCount} Bertugas · ${standbyCount} Standby`;
    const toggleBtn = $('btn-gm02-toggle-roster');
    toggleBtn.textContent = state.gm02ShowAllRoster
      ? 'Tampilkan Utama (4)'
      : `Lihat Semua (${totalBM})`;

    const displayedRoster = state.gm02ShowAllRoster
      ? roster
      : roster.filter((m) => m.featured);

    const gridEl = $('gm02-roster-grid');
    gridEl.innerHTML = displayedRoster
      .map((m) => {
        const isBertugas = m.status === 'Bertugas';
        const assignedBranch = m.branchId
          ? state.gmBranches.find((b) => b.id === m.branchId)
          : null;
        const placeText = isBertugas
          ? `Cabang: ${m.rosterBranchLabel || (assignedBranch ? assignedBranch.name : '-')}`
          : 'Status: Belum Ditugaskan';

        const avatarInner = m.photoUrl
          ? `<img src="${m.photoUrl}" alt="${escapeHtml(m.name)}" />`
          : escapeHtml(m.initials);

        const actionsHtml = isBertugas
          ? `
            <button type="button" class="btn btn-outline btn-sm" data-gm02-profile="${m.id}">Profil</button>
            <button type="button" class="btn btn-outline btn-sm" data-gm02-assign="${m.id}">Mutasi</button>`
          : `
            <button type="button" class="btn btn-primary btn-sm" data-gm02-assign="${m.id}">Tugaskan</button>
            <button type="button" class="btn btn-outline btn-sm" data-gm02-profile="${m.id}">Detail</button>`;

        return `
          <article class="bm-roster-card">
            <div class="bm-roster-top">
              <div class="bm-roster-ident">
                <div class="bm-initials-box">${avatarInner}</div>
                <span class="bm-code-tag">${escapeHtml(m.id)}</span>
              </div>
              <span class="${isBertugas ? 'badge-bertugas' : 'badge-standby'}">${escapeHtml(m.status)}</span>
            </div>

            <div>
              <h3 class="bm-roster-name">${escapeHtml(m.name)}</h3>
              <div class="bm-roster-place">${escapeHtml(placeText)}</div>
            </div>

            <div class="bm-roster-actions">
              ${actionsHtml}
            </div>
          </article>`;
      })
      .join('');

    gridEl.querySelectorAll('[data-gm02-profile]').forEach((btn) => {
      btn.addEventListener('click', () => {
        openGM02ProfileModal(btn.getAttribute('data-gm02-profile'));
      });
    });

    gridEl.querySelectorAll('[data-gm02-assign]').forEach((btn) => {
      btn.addEventListener('click', () => {
        openGM02AssignModal(btn.getAttribute('data-gm02-assign'));
      });
    });

    // Audit Trail Table
    const totalLogs = state.gmBMAuditLogs.length;
    const shownLogs = state.gmBMAuditLogs.slice(0, Math.max(4, totalLogs - 1));
    $('gm02-audit-summary').textContent = `Menampilkan ${shownLogs.length} dari total ${totalLogs} riwayat penugasan resmi`;

    $('gm02-audit-body').innerHTML = shownLogs
      .map(
        (log) => `
        <tr>
          <td>
            <div class="gm01-cell-title" style="font-weight: 500;">${escapeHtml(log.date)}</div>
            <div class="gm01-cell-sub">${escapeHtml(log.time)}</div>
          </td>
          <td>
            <div class="gm01-cell-title" style="font-weight: 600;">${escapeHtml(log.bmName)}</div>
            <div class="gm01-cell-sub">(${escapeHtml(log.bmId)})</div>
          </td>
          <td style="font-weight: 500;">${escapeHtml(log.mutation)}</td>
          <td>${escapeHtml(log.skStatus)}</td>
          <td style="color: var(--text-secondary); font-weight: 500;">${escapeHtml(log.auth)}</td>
        </tr>`
      )
      .join('');
  }

  function openGM02ProfileModal(bmId) {
    const bm = state.gmBMRoster.find((m) => m.id === bmId);
    if (!bm) return;
    state.gm02ProfileBMId = bm.id;

    const isBertugas = bm.status === 'Bertugas';
    const assignedBranch = bm.branchId
      ? state.gmBranches.find((b) => b.id === bm.branchId)
      : null;
    const placementLabel = isBertugas && assignedBranch
      ? `${assignedBranch.name} (${assignedBranch.code})`
      : 'Standby · Belum Ditugaskan';

    const avatarHtml = bm.photoUrl
      ? `<img src="${bm.photoUrl}" alt="${escapeHtml(bm.name)}" />`
      : escapeHtml(bm.initials);

    $('gm02-profile-body').innerHTML = `
      <div class="bm-modal-profile-top">
        <div class="bm-modal-avatar">${avatarHtml}</div>
        <div style="flex: 1;">
          <div style="display: flex; align-items: center; justify-content: space-between; gap: 8px;">
            <span class="bm-code-tag">${escapeHtml(bm.id)} · ${escapeHtml(bm.tenure)}</span>
            <span class="${isBertugas ? 'badge-bertugas' : 'badge-standby'}">${escapeHtml(bm.status)}</span>
          </div>
          <h3 style="font-size: 1.15rem; font-weight: 800; margin-top: 4px;">${escapeHtml(bm.tableDisplayName || bm.name)}</h3>
          <div style="font-size: 0.82rem; color: var(--text-secondary); margin-top: 2px;">${escapeHtml(placementLabel)}</div>
        </div>
      </div>

      <div class="confirm-summary-card">
        <div class="confirm-row">
          <span class="confirm-row-label">ID Personel</span>
          <span class="confirm-row-val">${escapeHtml(bm.id)}</span>
        </div>
        <div class="confirm-row">
          <span class="confirm-row-label">NIK</span>
          <span class="confirm-row-val">${escapeHtml(bm.nik)}</span>
        </div>
        <div class="confirm-row">
          <span class="confirm-row-label">No. Telepon</span>
          <span class="confirm-row-val">${escapeHtml(bm.phone)}</span>
        </div>
        <div class="confirm-row">
          <span class="confirm-row-label">Alamat</span>
          <span class="confirm-row-val">${escapeHtml(bm.address)}</span>
        </div>
        <div class="confirm-row">
          <span class="confirm-row-label">Status Penempatan</span>
          <span class="confirm-row-val" style="color: ${isBertugas ? 'var(--primary)' : 'var(--status-pos-text)'};">${escapeHtml(placementLabel)}</span>
        </div>
      </div>`;

    $('btn-action-from-profile').textContent = isBertugas ? 'Mutasi Cabang' : 'Tugaskan BM';
    $('gm02-profile-modal').classList.remove('hidden');
  }

  function openGM02AssignModal(bmId) {
    const bm = state.gmBMRoster.find((m) => m.id === bmId);
    if (!bm) return;
    state.gm02AssignBMId = bm.id;

    $('gm02-profile-modal').classList.add('hidden');
    $('err-gm02-assign-branch').classList.add('hidden');
    $('gm02-assign-branch-select').classList.remove('input-error');

    const isMutasi = bm.status === 'Bertugas' && bm.branchId;
    const oldBranch = isMutasi ? state.gmBranches.find((b) => b.id === bm.branchId) : null;

    $('gm02-assign-title').textContent = isMutasi ? 'Penugasan & Mutasi BM' : 'Penugasan BM';
    $('gm02-assign-bm-name').value = bm.name;

    const noteEl = $('gm02-assign-mutasi-note');
    if (isMutasi && oldBranch) {
      noteEl.textContent = `Saat ini memimpin ${oldBranch.name} (${oldBranch.code}). Sesuai aturan 1 BM = 1 Cabang, cabang asal akan otomatis menjadi Unassigned setelah mutasi disimpan.`;
      noteEl.classList.remove('hidden');
    } else {
      noteEl.classList.add('hidden');
    }

    // Populate dropdown ONLY with Unassigned branches (1 Cabang = 1 BM)
    const unassignedBranches = state.gmBranches.filter((b) => !b.bmId);
    const selectEl = $('gm02-assign-branch-select');
    const submitBtn = $('btn-submit-gm02-assign');

    if (unassignedBranches.length === 0) {
      selectEl.innerHTML = `<option value="">-- Tidak ada cabang kosong (Unassigned) --</option>`;
      selectEl.disabled = true;
      submitBtn.disabled = true;
      submitBtn.style.opacity = '0.55';
    } else {
      selectEl.disabled = false;
      submitBtn.disabled = false;
      submitBtn.style.opacity = '';
      selectEl.innerHTML =
        `<option value="">Pilih cabang tujuan (Unassigned)...</option>` +
        unassignedBranches
          .map(
            (b) =>
              `<option value="${b.id}">${escapeHtml(b.seq)} · ${escapeHtml(b.name)} (${escapeHtml(b.code)} · ${escapeHtml(b.status)})</option>`
          )
          .join('');
    }

    $('gm02-assign-modal').classList.remove('hidden');
  }

  /* ------------------------------------------------------------------------
     7B. RENDER: GENERAL MANAGER — LAPORAN & PERMINTAAN (GM05 & GM06)
     ------------------------------------------------------------------------ */
  function getGM05StatusBadgeClass(status) {
    if (status === 'Disetujui') return 'badge badge-pos';
    if (status === 'Ditolak') return 'badge badge-neg';
    return 'badge badge-warn';
  }

  function getGM05UrgencyBadgeClass(urgency) {
    if (urgency === 'Urgensi Tinggi') return 'badge badge-neg';
    if (urgency === 'Urgensi Sedang') return 'badge badge-primary';
    return 'badge badge-pos';
  }

  function getGM06StatusBadgeClass(status) {
    if (status === 'Diterima') return 'badge badge-pos';
    if (status === 'Ditolak') return 'badge badge-neg';
    if (status === 'Ditanggapi') return 'badge badge-tint';
    return 'badge badge-warn';
  }

  function renderGMLaporanView() {
    const isKerusakan = state.gmLaporanTab === 'kerusakan';

    // Shared Sub-tab Dynamic Badge Counters
    const pendingDamageCount = state.damageReports.filter(
      (r) => r.status === 'Pending Review'
    ).length;
    const unrepliedIdeaCount = state.branchIdeas.filter(
      (i) => i.status === 'Belum Dibalas'
    ).length;

    $('gm05-tab-pending-count').textContent = String(pendingDamageCount);
    $('gm06-tab-unreplied-count').textContent = String(unrepliedIdeaCount);

    // Sub-tab active highlight & section visibility
    $('btn-subtab-kerusakan').classList.toggle('active', isKerusakan);
    $('btn-subtab-ide').classList.toggle('active', !isKerusakan);

    $('gm06-page-header').classList.toggle('hidden', isKerusakan);
    $('gm05-kpi-grid').classList.toggle('hidden', !isKerusakan);
    $('gm06-kpi-grid').classList.toggle('hidden', isKerusakan);
    $('gm05-panel-kerusakan').classList.toggle('hidden', !isKerusakan);
    $('gm06-panel-ide').classList.toggle('hidden', isKerusakan);

    // Keep both tabs' KPI numbers fresh
    renderGM05KPIs();
    renderGM06KPIs();

    if (isKerusakan) {
      renderGM05Tab();
    } else {
      renderGM06Tab();
    }
  }

  function renderGM05KPIs() {
    const totalReports = state.damageReports.length;
    const pendingCount = state.damageReports.filter(
      (r) => r.status === 'Pending Review'
    ).length;

    $('gm05-kpi-pending').textContent = `${pad2(pendingCount)} unit`;
    $('gm05-kpi-sla').textContent = '18.4 jam';
    $('gm05-kpi-total').textContent = `${pad2(totalReports)} laporan`;
  }

  function syncGM05DecisionChoiceUI() {
    const isApprove = state.gm05DecisionChoice === 'Disetujui';

    $('btn-gm05-choice-approve').classList.toggle('selected', isApprove);
    $('btn-gm05-choice-reject').classList.toggle('selected', !isApprove);

    const approveFields = $('gm05-approve-fields');
    if (isApprove) {
      approveFields.classList.remove('hidden');
      approveFields.style.display = 'flex';
      $('gm05-note-label').innerHTML = 'Catatan / Arahan GM';
      $('gm05-note-req-tag').textContent = 'Opsional';
      $('gm05-note-req-tag').style.color = '';
      $('gm05-note-req-tag').style.fontWeight = '';
      $('gm05-input-catatan').placeholder =
        'Tuliskan catatan anggaran atau arahan teknis (opsional)...';
      $('gm05-input-catatan').classList.remove('input-error');
      $('err-gm05-catatan').classList.add('hidden');
    } else {
      approveFields.classList.add('hidden');
      approveFields.style.display = 'none';
      $('gm05-note-label').innerHTML =
        'Catatan / Arahan GM <span class="req-star">*</span>';
      $('gm05-note-req-tag').textContent = 'Wajib diisi (Arahan untuk BM)';
      $('gm05-note-req-tag').style.color = 'var(--status-neg-text)';
      $('gm05-note-req-tag').style.fontWeight = '700';
      $('gm05-input-catatan').placeholder =
        'Wajib diisi: tuliskan alasan penolakan & petunjuk tindak lanjut untuk Branch Manager...';
      $('gm05-input-estimasi').classList.remove('input-error');
      $('err-gm05-estimasi').classList.add('hidden');
      $('gm05-input-target-date').classList.remove('input-error');
      $('err-gm05-target-date').classList.add('hidden');
    }
  }

  function clearGM05ValidationErrors() {
    ['estimasi', 'target-date', 'catatan'].forEach((field) => {
      $(`gm05-input-${field}`).classList.remove('input-error');
      $(`err-gm05-${field}`).classList.add('hidden');
    });
  }

  function loadGM05DecisionForm(ticket) {
    if (!ticket) return;
    state.gm05FormLoadedForId = ticket.id;
    state.gm05DecisionChoice = ticket.decision || 'Disetujui';
    $('gm05-input-estimasi').value =
      ticket.estimatedArrival !== undefined
        ? ticket.estimatedArrival
        : ticket.defaultEstimate || '';
    $('gm05-input-target-date').value =
      ticket.targetDate !== undefined
        ? ticket.targetDate
        : ticket.defaultTargetDate || '';
    $('gm05-input-catatan').value =
      ticket.gmNote !== undefined ? ticket.gmNote : ticket.defaultNote || '';

    $('gm05-vendor-sla-note').innerHTML =
      `Vendor terpilih: ${escapeHtml(ticket.vendorName || 'Vendor Resmi Gladius')}<br />` +
      `SLA standar: ${escapeHtml(ticket.slaNote || '7×24 jam kerja.')}`;

    clearGM05ValidationErrors();
    syncGM05DecisionChoiceUI();
  }

  function renderGM05Tab() {
    const all = state.damageReports;
    const q = state.gm05Search.trim().toLowerCase();

    const filtered = all.filter((r) => {
      if (!q) return true;
      return (
        r.id.toLowerCase().includes(q) ||
        r.branchShort.toLowerCase().includes(q) ||
        r.branchFull.toLowerCase().includes(q) ||
        r.cardTitle.toLowerCase().includes(q) ||
        r.reporterName.toLowerCase().includes(q)
      );
    });

    // Ensure selected ticket stays valid
    if (
      filtered.length > 0 &&
      !filtered.some((r) => r.id === state.gm05SelectedId)
    ) {
      state.gm05SelectedId = filtered[0].id;
    }
    const selectedTicket =
      all.find((r) => r.id === state.gm05SelectedId) || all[0];

    $('gm05-shown-badge').textContent = `${filtered.length} ditampilkan`;
    $('gm05-shown-summary').textContent =
      `Menampilkan ${filtered.length} dari total ${all.length} riwayat laporan bulan ini.`;

    // Render Left Master Ticket Cards
    const listEl = $('gm05-ticket-list');
    if (filtered.length === 0) {
      listEl.innerHTML = `
        <div class="section-card" style="padding: 20px; text-align: center; color: var(--text-secondary); font-size: 0.85rem;">
          Tidak ada tiket laporan kerusakan yang cocok dengan kata kunci pencarian.
        </div>`;
    } else {
      listEl.innerHTML = filtered
        .map((r) => {
          const isSelected = selectedTicket && r.id === selectedTicket.id;
          return `
            <button type="button" class="ticket-card ${isSelected ? 'selected' : ''}" data-gm05-ticket="${escapeHtml(r.id)}">
              <div class="ticket-card-top">
                <span class="ticket-id">${escapeHtml(r.id)}</span>
                <span class="${getGM05StatusBadgeClass(r.status)}">${escapeHtml(r.status)}</span>
              </div>
              <div class="ticket-card-meta">
                <span>${escapeHtml(r.branchShort)}</span>
                <span>${escapeHtml(r.dateShort)}</span>
              </div>
              <div class="ticket-title">${escapeHtml(r.cardTitle)}</div>
              <div class="ticket-excerpt">${escapeHtml(r.excerpt)}</div>
              <div class="ticket-card-foot" style="margin-top: 2px;">
                <span class="ticket-bm">BM: ${escapeHtml(r.reporterName)}</span>
                <span class="${getGM05UrgencyBadgeClass(r.urgency)}">${escapeHtml(r.urgency)}</span>
              </div>
            </button>`;
        })
        .join('');

      listEl.querySelectorAll('[data-gm05-ticket]').forEach((btn) => {
        btn.addEventListener('click', () => {
          const tId = btn.getAttribute('data-gm05-ticket');
          state.gm05SelectedId = tId;
          const nextTicket = state.damageReports.find((x) => x.id === tId);
          loadGM05DecisionForm(nextTicket);
          renderGM05Tab();
        });
      });
    }

    if (!selectedTicket) return;

    // Render Bottom-Left Timeline Audit & Status Disposisi
    $('gm05-timeline-list').innerHTML = selectedTicket.timeline
      .map(
        (item) => `
          <div class="timeline-row">
            <span class="timeline-tag ${escapeHtml(item.tone || '')}">${escapeHtml(item.tag)}</span>
            <div>
              <div class="timeline-text">${escapeHtml(item.text)}</div>
              <div class="timeline-time">${escapeHtml(item.time)}</div>
            </div>
          </div>`
      )
      .join('');

    // Render Top-Right Ticket Detail Card
    const detailStatusText =
      selectedTicket.status === 'Pending Review'
        ? 'Pending GM Review'
        : selectedTicket.status;

    $('gm05-ticket-detail-card').innerHTML = `
      <div class="detail-top-bar">
        <span class="detail-ticket-code">Disposisi tiket &middot; ${escapeHtml(selectedTicket.id)}</span>
        <span class="${getGM05StatusBadgeClass(selectedTicket.status)}">${escapeHtml(detailStatusText)}</span>
      </div>

      <div class="detail-equip-row">
        <h3 class="detail-equip-name">${escapeHtml(selectedTicket.equipmentName)}</h3>
        <span class="detail-serial">Serial number: ${escapeHtml(selectedTicket.serialNumber)}</span>
      </div>

      <div class="detail-meta-2col">
        <div>
          <div class="detail-meta-kicker">CABANG</div>
          <div class="detail-meta-val">${escapeHtml(selectedTicket.branchFull)}</div>
        </div>
        <div>
          <div class="detail-meta-kicker">BM PELAPOR</div>
          <div class="detail-meta-val">${escapeHtml(selectedTicket.reporterFull)}</div>
        </div>
      </div>

      <div class="detail-urgency-row">
        <span class="${getGM05UrgencyBadgeClass(selectedTicket.urgency)}">${escapeHtml(selectedTicket.urgency)}</span>
        <span>Tgl. masuk: ${escapeHtml(selectedTicket.submittedAt)}</span>
      </div>

      <div class="attachment-strip">
        <div>
          <div class="attachment-title">Bukti Kerusakan</div>
          <div class="attachment-meta">${escapeHtml(selectedTicket.attachmentName)} &middot; ${escapeHtml(selectedTicket.attachmentSize)}</div>
        </div>
        <button type="button" class="btn-outline-orange" id="btn-gm05-view-attachment">Lihat Lampiran</button>
      </div>

      <div class="chronology-block">
        <div class="chronology-title">Kronologi &amp; Indikasi Lapangan</div>
        <p class="chronology-text">${escapeHtml(selectedTicket.chronology)}</p>
      </div>

      <div class="zone-impact-bar">${escapeHtml(selectedTicket.zoneImpact)}</div>`;

    const viewAttBtn = $('btn-gm05-view-attachment');
    if (viewAttBtn) {
      viewAttBtn.addEventListener('click', () => {
        openGM05AttachmentModal(selectedTicket.id);
      });
    }

    // Load form fields if switching to this ticket for the first time
    if (state.gm05FormLoadedForId !== selectedTicket.id) {
      loadGM05DecisionForm(selectedTicket);
    }
  }

  function openGM05AttachmentModal(ticketId) {
    const ticket = state.damageReports.find((r) => r.id === ticketId);
    if (!ticket) return;

    $('gm05-att-modal-title').textContent = `Bukti Kerusakan · ${ticket.id}`;
    $('gm05-att-modal-sub').textContent = `${ticket.attachmentName} · ${ticket.attachmentSize} · Terverifikasi Sistem`;

    $('gm05-att-modal-body').innerHTML = `
      <div class="evidence-visual-frame">
        <div style="width: 54px; height: 54px; border-radius: 12px; background: rgba(252, 76, 2, 0.2); border: 1px solid rgba(252, 76, 2, 0.45); display: flex; align-items: center; justify-content: center; color: #FC4C02;">
          <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
            <rect x="3" y="3" width="18" height="18" rx="2" ry="2"></rect>
            <circle cx="8.5" cy="8.5" r="1.5"></circle>
            <polyline points="21 15 16 10 5 21"></polyline>
          </svg>
        </div>
        <div style="font-size: 0.98rem; font-weight: 800;">${escapeHtml(ticket.attachmentName)}</div>
        <div style="font-size: 0.81rem; color: #D4D4DF; max-width: 440px; line-height: 1.5;">
          ${escapeHtml(ticket.attachmentCaption || ticket.excerpt)}
        </div>
        <span class="badge badge-tint" style="margin-top: 4px;">Resolusi Asli 1920&times;1080 &middot; EXIF Timestamp Valid</span>
      </div>

      <div class="confirm-summary-card">
        <div class="confirm-row">
          <span class="confirm-row-label">Unit &amp; Nomor Seri</span>
          <span class="confirm-row-val">${escapeHtml(ticket.equipmentName)} (${escapeHtml(ticket.serialNumber)})</span>
        </div>
        <div class="confirm-row">
          <span class="confirm-row-label">Cabang &amp; Pelapor</span>
          <span class="confirm-row-val">${escapeHtml(ticket.branchFull)} &middot; ${escapeHtml(ticket.reporterFull)}</span>
        </div>
        <div class="confirm-row">
          <span class="confirm-row-label">Waktu Unggah</span>
          <span class="confirm-row-val">${escapeHtml(ticket.submittedAt)}</span>
        </div>
      </div>`;

    $('gm05-attachment-modal').classList.remove('hidden');
  }

  function renderGM06KPIs() {
    const all = state.branchIdeas;
    const total = all.length;
    const unreplied = all.filter((i) => i.status === 'Belum Dibalas').length;
    const responded = total - unreplied;
    const diterima = all.filter((i) => i.status === 'Diterima').length;
    const ditolak = all.filter((i) => i.status === 'Ditolak').length;
    const ditanggapi = all.filter((i) => i.status === 'Ditanggapi').length;

    $('gm06-kpi-total').textContent = `${pad2(total)} ide`;
    $('gm06-kpi-unreplied').textContent = `${pad2(unreplied)} ide`;
    $('gm06-kpi-responded').textContent = `${pad2(responded)} ide`;

    const subParts = [`${diterima} diterima`, `${ditolak} ditolak`];
    if (ditanggapi > 0) {
      subParts.push(`${ditanggapi} ditanggapi`);
    }
    $('gm06-kpi-responded-sub').textContent = subParts.join(' / ');
  }

  function syncGM06ReplyStatusPills() {
    document.querySelectorAll('[data-gm06-reply-status]').forEach((btn) => {
      const val = btn.getAttribute('data-gm06-reply-status');
      btn.classList.toggle('selected', val === state.gm06ReplyStatusChoice);
    });
  }

  function loadGM06ReplyForm(idea) {
    if (!idea) return;
    state.gm06FormLoadedForId = idea.id;
    state.gm06ReplyStatusChoice =
      idea.selectedReplyStatus ||
      (idea.status !== 'Belum Dibalas' ? idea.status : 'Ditanggapi');
    $('gm06-input-reply').value =
      idea.draftReplyText || idea.gmReplyText || '';
    $('gm06-input-reply').classList.remove('input-error');
    $('err-gm06-reply').classList.add('hidden');
    syncGM06ReplyStatusPills();
  }

  function renderGM06Tab() {
    const all = state.branchIdeas;

    // Highlight active category pill
    document.querySelectorAll('[data-gm06-cat]').forEach((btn) => {
      btn.classList.toggle(
        'active',
        btn.getAttribute('data-gm06-cat') === state.gm06Category
      );
    });

    $('gm06-status-filter').value = state.gm06StatusFilter;

    const q = state.gm06Search.trim().toLowerCase();
    const filtered = all.filter((item) => {
      const matchCat =
        state.gm06Category === 'Semua' || item.category === state.gm06Category;
      const matchStatus =
        state.gm06StatusFilter === 'Semua' ||
        item.status === state.gm06StatusFilter;
      const matchQuery =
        !q ||
        item.id.toLowerCase().includes(q) ||
        item.cardTitle.toLowerCase().includes(q) ||
        item.detailTitle.toLowerCase().includes(q) ||
        item.branchShort.toLowerCase().includes(q) ||
        item.branchName.toLowerCase().includes(q) ||
        item.reporterName.toLowerCase().includes(q);
      return matchCat && matchStatus && matchQuery;
    });

    if (
      filtered.length > 0 &&
      !filtered.some((i) => i.id === state.gm06SelectedId)
    ) {
      state.gm06SelectedId = filtered[0].id;
    }

    const selectedIdea =
      all.find((i) => i.id === state.gm06SelectedId) || all[0];

    // Render Left Master Idea List
    const listEl = $('gm06-idea-list');
    if (filtered.length === 0) {
      listEl.innerHTML = `
        <div class="section-card" style="padding: 20px; text-align: center; color: var(--text-secondary); font-size: 0.85rem;">
          Tidak ada ide cabang yang sesuai dengan filter kategori atau status.
        </div>`;
    } else {
      listEl.innerHTML = filtered
        .map((item) => {
          const isSelected = selectedIdea && item.id === selectedIdea.id;
          return `
            <button type="button" class="ticket-card ${isSelected ? 'selected' : ''}" data-gm06-idea="${escapeHtml(item.id)}">
              <div class="ticket-card-top">
                <span style="font-size: 0.78rem; font-weight: 600; color: var(--text-secondary);">
                  ${escapeHtml(item.id)} / ${escapeHtml(item.branchShort)}
                </span>
                <span class="${getGM06StatusBadgeClass(item.status)}">${escapeHtml(item.status)}</span>
              </div>
              <div class="ticket-title uppercase">${escapeHtml(item.cardTitle)}</div>
              <div class="ticket-excerpt">${escapeHtml(item.excerpt)}</div>
              <div class="ticket-bm">BM: ${escapeHtml(item.reporterName)}</div>
              <div style="font-size: 0.77rem; color: var(--text-secondary);">
                ${escapeHtml(item.category)} &middot; ${escapeHtml(item.dateShort)}
              </div>
            </button>`;
        })
        .join('');

      listEl.querySelectorAll('[data-gm06-idea]').forEach((btn) => {
        btn.addEventListener('click', () => {
          const ideaId = btn.getAttribute('data-gm06-idea');
          state.gm06SelectedId = ideaId;
          const nextIdea = state.branchIdeas.find((x) => x.id === ideaId);
          loadGM06ReplyForm(nextIdea);
          renderGM06Tab();
        });
      });
    }

    // Bottom-Left Summary Box
    const unreplied = all.filter((i) => i.status === 'Belum Dibalas').length;
    const diterima = all.filter((i) => i.status === 'Diterima').length;
    const ditolak = all.filter((i) => i.status === 'Ditolak').length;
    const ditanggapi = all.filter((i) => i.status === 'Ditanggapi').length;
    const breakdownParts = [
      `${unreplied} belum dibalas`,
      `${diterima} diterima`,
      `${ditolak} ditolak`
    ];
    if (ditanggapi > 0) {
      breakdownParts.push(`${ditanggapi} ditanggapi`);
    }

    $('gm06-summary-box').innerHTML = `
      <strong>Menampilkan ${filtered.length} dari ${all.length} ide cabang</strong>
      <span>${escapeHtml(breakdownParts.join(' / '))}</span>
      <span>Urutan: tanggal pengiriman terbaru</span>`;

    if (!selectedIdea) return;

    // Right Top Detail Card
    const paragraphsHtml = selectedIdea.descriptionParagraphs
      .map(
        (p, idx) =>
          `<p class="chronology-text" style="${idx > 0 ? 'margin-top: 10px;' : ''}">${escapeHtml(p)}</p>`
      )
      .join('');

    $('gm06-detail-card').innerHTML = `
      <div class="detail-top-bar">
        <span class="detail-ticket-code">Detail Masukan / ${escapeHtml(selectedIdea.id)}</span>
        <span class="${getGM06StatusBadgeClass(selectedIdea.status)}">${escapeHtml(selectedIdea.status)}</span>
      </div>

      <h3 class="detail-equip-name" style="margin-top: 14px;">${escapeHtml(selectedIdea.detailTitle)}</h3>

      <div class="detail-meta-2col" style="margin-top: 10px; gap: 8px 18px; font-size: 0.84rem; color: var(--text-secondary);">
        <div>Cabang: <strong style="color: var(--text-primary);">${escapeHtml(selectedIdea.branchName)}</strong></div>
        <div>Pelapor: <strong style="color: var(--text-primary);">${escapeHtml(selectedIdea.reporterFull)}</strong></div>
        <div>Pengiriman: <span>${escapeHtml(selectedIdea.submittedAt)}</span></div>
        <div>Kategori Ide: <strong style="color: var(--text-primary);">${escapeHtml(selectedIdea.category)}</strong></div>
      </div>

      <div class="gm06-desc-box">
        <div class="chronology-title" style="margin-bottom: 8px;">Deskripsi Ide / Saran Operasional Cabang</div>
        ${paragraphsHtml}
      </div>`;

    // Right Bottom History & Timestamp Card
    const historyHtml = selectedIdea.history
      .map(
        (h) => `
          <div class="gm06-history-line">
            <span class="gm06-history-ts">${escapeHtml(h.ts)}</span>
            <span>${escapeHtml(h.text)}</span>
          </div>`
      )
      .join('');

    const tsFooter = selectedIdea.respondedAt
      ? `Timestamp Respons GM: ${escapeHtml(selectedIdea.respondedAt)} (${escapeHtml(selectedIdea.status)})`
      : 'Timestamp Respons GM: — / Belum Ada Balasan';

    $('gm06-history-card').innerHTML = `
      <div style="display: flex; align-items: center; justify-content: space-between; gap: 12px;">
        <div style="font-size: 0.98rem; font-weight: 800; color: var(--text-primary);">
          Riwayat Status &amp; Respons
        </div>
        <div style="font-size: 0.78rem; color: var(--text-secondary);">
          Asia/Jakarta (UTC+7)
        </div>
      </div>
      <div class="gm06-history-lines">${historyHtml}</div>
      <div class="gm06-timestamp-bar">${tsFooter}</div>`;

    if (state.gm06FormLoadedForId !== selectedIdea.id) {
      loadGM06ReplyForm(selectedIdea);
    }
  }

  /* ------------------------------------------------------------------------
     7C. RENDER: BRANCH MANAGER — LAPORAN CABANG (BM05 & BM06)
     ------------------------------------------------------------------------ */
  function getActiveBMBreadcrumb() {
    const profile = getActiveBMBranchProfile();
    const codeMap = {
      bandung: 'BDG-02',
      sudirman: 'JKT-01',
      surabaya: 'SBY-01'
    };
    return `${profile.name} · ${codeMap[profile.id] || `${profile.codePrefix}-01`}`;
  }

  function getUrgencyShortLevel(report) {
    if (report.urgencyLevel) return report.urgencyLevel;
    const raw = String(report.urgency || '');
    if (raw.includes('Tinggi')) return 'Tinggi';
    if (raw.includes('Sedang')) return 'Sedang';
    return 'Rendah';
  }

  function formatBM05EstimateCellHtml(r) {
    if (r.status === 'Pending Review') {
      return `
        <div class="bm05-est-cell">
          <div>TBD</div>
          <div>[WAITING APPROVAL]</div>
        </div>`;
    }
    if (r.status === 'Ditolak') {
      return `<div class="bm05-est-cell">&mdash;</div>`;
    }
    const topDate = r.targetDate || r.reportDateISO || '—';
    const subLine = r.bmEstimateSub
      ? r.bmEstimateSub
      : r.estimatedArrival
        ? `(${r.estimatedArrival})`
        : '';
    return `
      <div class="bm05-est-cell">
        <div style="color: var(--text-primary); font-weight: 500;">${escapeHtml(topDate)}</div>
        ${subLine ? `<div>${escapeHtml(subLine)}</div>` : ''}
      </div>`;
  }

  function formatBM05NoteCellHtml(r) {
    if (r.status === 'Pending Review') {
      const waitingMsg =
        r.bmPendingNote ||
        'Menunggu telaah GM. Laporan kerusakan & kronologi lapangan telah diteruskan ke General Manager.';
      return `<div class="bm05-note-cell">${escapeHtml(waitingMsg)}</div>`;
    }
    const mainNote =
      r.gmNote && r.gmNote.trim()
        ? r.gmNote
        : r.status === 'Disetujui'
          ? 'Disetujui oleh General Manager untuk penanganan perbaikan.'
          : 'Pengajuan perbaikan ditolak oleh General Manager.';
    return `
      <div class="bm05-note-cell">
        <div>${escapeHtml(mainNote)}</div>
        ${r.gmDecidedBy ? `<div class="bm05-note-by">${escapeHtml(r.gmDecidedBy)}</div>` : ''}
      </div>`;
  }

  function renderBMLaporanView() {
    const isKerusakan = state.bmLaporanTab === 'kerusakan';
    const totalIdeas = state.branchIdeas.length;

    // Header Breadcrumb, Title, Subtitle & Action Button
    $('bm-laporan-breadcrumb').textContent = getActiveBMBreadcrumb();
    $('bm-laporan-title').textContent = isKerusakan
      ? 'Laporan Kerusakan Alat'
      : 'Ide & Masukan Cabang';
    $('bm-laporan-subtitle').textContent = isKerusakan
      ? 'Pencatatan insiden sarana operasional dan pemantauan keputusan General Manager.'
      : 'Sampaikan inisiatif perbaikan cabang dan masukan kepada General Manager.';

    $('btn-bm05-open-modal').classList.toggle('hidden', !isKerusakan);
    $('btn-bm06-open-history-top').classList.toggle('hidden', isKerusakan);
    $('btn-bm06-open-history-top').textContent = `Riwayat Pengajuan (${pad2(totalIdeas)})`;

    // Sub-tab Active Highlight & Panels
    $('btn-bm-subtab-kerusakan').classList.toggle('active', isKerusakan);
    $('btn-bm-subtab-ide').classList.toggle('active', !isKerusakan);

    $('bm05-kpi-grid').classList.toggle('hidden', !isKerusakan);
    $('bm06-kpi-grid').classList.toggle('hidden', isKerusakan);
    $('bm05-panel-kerusakan').classList.toggle('hidden', !isKerusakan);
    $('bm06-panel-ide').classList.toggle('hidden', isKerusakan);

    if (isKerusakan) {
      renderBM05Tab();
    } else {
      renderBM06Tab();
    }
  }

  function renderBM05Tab() {
    // Sort unified state.damageReports by bmOrder so new BM reports appear at row #1,
    // followed by #DMG-042..038 and synced #REP-2024-089..087
    const orderedAll = state.damageReports
      .slice()
      .sort((a, b) => (a.bmOrder || 99) - (b.bmOrder || 99));

    const totalIncidents = orderedAll.length;
    const highUrgencyCount = orderedAll.filter(
      (r) => getUrgencyShortLevel(r) === 'Tinggi'
    ).length;

    // 2 Dynamic KPI Cards
    $('bm05-kpi-total').textContent = `${pad2(totalIncidents)} unit`;
    $('bm05-kpi-high').textContent = `${pad2(highUrgencyCount)} unit`;

    // Highlight active urgency filter pill
    document.querySelectorAll('[data-bm05-urgency]').forEach((btn) => {
      btn.classList.toggle(
        'active',
        btn.getAttribute('data-bm05-urgency') === state.bm05UrgencyFilter
      );
    });

    // Filter by urgency & search query
    const q = state.bm05Search.trim().toLowerCase();
    const filtered = orderedAll.filter((r) => {
      const urgShort = getUrgencyShortLevel(r);
      const matchUrg =
        state.bm05UrgencyFilter === 'Semua' ||
        urgShort === state.bm05UrgencyFilter;
      const matchQuery =
        !q ||
        r.id.toLowerCase().includes(q) ||
        r.equipmentName.toLowerCase().includes(q) ||
        r.cardTitle.toLowerCase().includes(q) ||
        r.serialNumber.toLowerCase().includes(q);
      return matchUrg && matchQuery;
    });

    const totalPages = Math.max(
      1,
      Math.ceil(filtered.length / state.bm05PageSize)
    );
    if (state.bm05Page > totalPages) state.bm05Page = totalPages;

    const startIdx = (state.bm05Page - 1) * state.bm05PageSize;
    const pageRows = filtered.slice(startIdx, startIdx + state.bm05PageSize);

    $('bm05-foot-summary').textContent =
      `Menampilkan ${pageRows.length} dari ${filtered.length} rekor kerusakan alat (BM05)`;

    const tbody = $('bm05-table-body');
    if (pageRows.length === 0) {
      tbody.innerHTML = `
        <tr>
          <td colspan="7" class="center" style="padding: 28px 16px; color: var(--text-secondary);">
            Tidak ada laporan kerusakan alat yang sesuai dengan filter urgensi atau pencarian.
          </td>
        </tr>`;
    } else {
      tbody.innerHTML = pageRows
        .map((r) => {
          const urgShort = getUrgencyShortLevel(r);
          const dateCol = r.reportDateISO || '2024-10-24';
          return `
            <tr>
              <td style="font-weight: 800; color: var(--text-primary); font-variant-numeric: tabular-nums;">
                ${escapeHtml(r.id)}
              </td>
              <td style="color: var(--text-secondary); font-variant-numeric: tabular-nums;">
                ${escapeHtml(dateCol)}
              </td>
              <td>
                <div class="bm05-equip-name">${escapeHtml(r.equipmentName)}</div>
                <div class="bm05-equip-ser">SER: ${escapeHtml(r.serialNumber)}</div>
              </td>
              <td>
                <span class="${getGM05UrgencyBadgeClass(`Urgensi ${urgShort}`)}">${escapeHtml(urgShort)}</span>
              </td>
              <td>
                <span class="${getGM05StatusBadgeClass(r.status)}">${escapeHtml(r.status)}</span>
              </td>
              <td>${formatBM05EstimateCellHtml(r)}</td>
              <td>${formatBM05NoteCellHtml(r)}</td>
            </tr>`;
        })
        .join('');
    }

    // Pagination Controls (Prev / Page Numbers / Next)
    const pagEl = $('bm05-pagination-btns');
    let pagHtml = `<button type="button" class="page-btn" data-bm05-page="${state.bm05Page - 1}" ${state.bm05Page <= 1 ? 'disabled' : ''}>Prev</button>`;
    for (let p = 1; p <= totalPages; p++) {
      pagHtml += `<button type="button" class="page-btn ${p === state.bm05Page ? 'active' : ''}" data-bm05-page="${p}">${p}</button>`;
    }
    pagHtml += `<button type="button" class="page-btn ${state.bm05Page < totalPages ? 'btn-primary' : ''}" style="${state.bm05Page < totalPages ? 'background: var(--primary); color: #fff; border-color: var(--primary);' : ''}" data-bm05-page="${state.bm05Page + 1}" ${state.bm05Page >= totalPages ? 'disabled' : ''}>Next</button>`;
    pagEl.innerHTML = pagHtml;

    pagEl.querySelectorAll('[data-bm05-page]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const nextP = Number(btn.getAttribute('data-bm05-page'));
        if (nextP >= 1 && nextP <= totalPages) {
          state.bm05Page = nextP;
          renderBM05Tab();
        }
      });
    });
  }

  function resetBM05ModalFields() {
    const nextCode = `#DMG-${String(state.nextDamageSeq).padStart(3, '0')}`;
    $('bm05-input-id').value = nextCode;
    $('bm05-input-tanggal').value = toISODate(new Date());
    $('bm05-input-alat').value = '';
    $('bm05-input-urgensi').value = 'Tinggi';
    $('bm05-input-kronologi').value = '';
    $('bm05-input-foto').value = '';
    state.bm05PendingFile = null;
    $('bm05-file-label').textContent = 'Opsional · JPG / PNG maks. 5 MB';

    ['tanggal', 'alat', 'kronologi'].forEach((f) => {
      $(`bm05-input-${f}`).classList.remove('input-error');
      $(`err-bm05-${f}`).classList.add('hidden');
    });
  }

  function openBM05CreateModal() {
    resetBM05ModalFields();
    $('bm05-report-modal').classList.remove('hidden');
  }

  function parseEquipmentAndSerial(rawInput, codePrefix, seqNum) {
    const trimmed = rawInput.trim();
    const serMatch = trimmed.match(/^(.*?)(?:[\s·\-–(|]+)?SER:\s*([A-Za-z0-9\-_]+)\)?$/i);
    if (serMatch && serMatch[1].trim()) {
      return {
        equipmentName: serMatch[1].trim(),
        serialNumber: serMatch[2].trim().toUpperCase()
      };
    }
    const sepMatch = trimmed.match(/^(.*?)\s*[·|]\s*([A-Za-z0-9\-_]{4,})$/);
    if (sepMatch && sepMatch[1].trim()) {
      return {
        equipmentName: sepMatch[1].trim(),
        serialNumber: sepMatch[2].trim().toUpperCase()
      };
    }
    return {
      equipmentName: trimmed,
      serialNumber: `EQP-${codePrefix}-${String(seqNum).padStart(3, '0')}`
    };
  }

  function renderBM06Tab() {
    const totalIdeas = state.branchIdeas.length;
    const activeBranch = getActiveBMBranchProfile();

    // Update KPI, Top Header Button & Right Q4 Summary Card
    $('bm06-kpi-total').textContent = `${pad2(totalIdeas)} ide`;
    $('btn-bm06-open-history-top').textContent = `Riwayat Pengajuan (${pad2(totalIdeas)})`;
    $('bm06-q4-summary-title').textContent = `${pad2(totalIdeas)} ide diajukan pada Q4`;

    // Auto-fill Cabang Pengusul with active BM branch
    $('bm06-input-cabang').value = activeBranch.name;
  }

  function resetBM06FormFields() {
    $('bm06-input-kategori').value = '';
    $('bm06-input-cabang').value = getActiveBMBranchProfile().name;
    $('bm06-input-judul').value = '';
    $('bm06-input-latar').value = '';
    $('bm06-input-uraian').value = '';
    $('bm06-input-file').value = '';
    state.bm06PendingFile = null;
    $('bm06-file-label').textContent = 'Opsional · gambar atau dokumen pendukung';

    ['kategori', 'judul', 'latar', 'uraian'].forEach((f) => {
      $(`bm06-input-${f}`).classList.remove('input-error');
      $(`err-bm06-${f}`).classList.add('hidden');
    });
  }

  function openBM06HistoryModal() {
    renderBM06HistoryList();
    $('bm06-history-modal').classList.remove('hidden');
  }

  function renderBM06HistoryList() {
    const all = state.branchIdeas;
    const unreplied = all.filter((i) => i.status === 'Belum Dibalas').length;
    const responded = all.length - unreplied;

    $('bm06-history-modal-sub').textContent =
      `Total ${all.length} usulan tercatat · ${responded} sudah direspons GM · ${unreplied} menunggu review`;

    document.querySelectorAll('[data-bm06-hist-filter]').forEach((btn) => {
      btn.classList.toggle(
        'active',
        btn.getAttribute('data-bm06-hist-filter') === state.bm06HistoryFilter
      );
    });

    const filtered = all.filter(
      (i) =>
        state.bm06HistoryFilter === 'Semua' ||
        i.status === state.bm06HistoryFilter
    );

    const listEl = $('bm06-history-list');
    if (filtered.length === 0) {
      listEl.innerHTML = `
        <div class="section-card" style="padding: 24px; text-align: center; color: var(--text-secondary); font-size: 0.85rem;">
          Belum ada riwayat pengajuan ide dengan status "${escapeHtml(state.bm06HistoryFilter)}".
        </div>`;
      return;
    }

    listEl.innerHTML = filtered
      .map((item) => {
        const hasGMReply = Boolean(item.gmReplyText && item.gmReplyText.trim());
        const descHtml = item.descriptionParagraphs
          .map(
            (p, idx) =>
              `<p style="font-size: 0.82rem; color: var(--text-secondary); line-height: 1.5; ${idx > 0 ? 'margin-top: 6px;' : ''}">${escapeHtml(p)}</p>`
          )
          .join('');

        const attachBadge = item.attachmentName
          ? `<span class="badge badge-neutral" style="margin-top: 4px; align-self: flex-start;">Lampiran: ${escapeHtml(item.attachmentName)}</span>`
          : '';

        const replyBoxHtml = hasGMReply
          ? `
            <div class="bm06-gm-reply-box">
              <div style="font-size: 0.76rem; font-weight: 800; color: var(--primary); margin-bottom: 3px;">
                Tanggapan / Arahan General Manager (D. Hermanto)${item.respondedAt ? ` &middot; ${escapeHtml(item.respondedAt)}` : ''}
              </div>
              <div>${escapeHtml(item.gmReplyText)}</div>
            </div>`
          : `
            <div class="bm06-gm-reply-box unreplied">
              Menunggu telaah dan tanggapan dari General Manager.
            </div>`;

        return `
          <article class="bm06-history-item">
            <div style="display: flex; align-items: center; justify-content: space-between; gap: 10px; flex-wrap: wrap;">
              <div style="font-size: 0.8rem; font-weight: 700; color: var(--text-secondary);">
                <strong style="color: var(--text-primary);">${escapeHtml(item.id)}</strong>
                &middot; ${escapeHtml(item.branchShort)}
                &middot; Kategori: <strong style="color: var(--text-primary);">${escapeHtml(item.category)}</strong>
              </div>
              <span class="${getGM06StatusBadgeClass(item.status)}">${escapeHtml(item.status)}</span>
            </div>

            <div style="font-size: 0.98rem; font-weight: 800; color: var(--text-primary);">
              ${escapeHtml(item.detailTitle)}
            </div>

            <div style="font-size: 0.77rem; color: var(--text-secondary);">
              Pengusul: ${escapeHtml(item.reporterFull)} &middot; Dikirim: ${escapeHtml(item.submittedAt)}
            </div>

            <div>${descHtml}</div>
            ${attachBadge}
            ${replyBoxHtml}
          </article>`;
      })
      .join('');
  }

  /* ------------------------------------------------------------------------
     8. CSV EXPORT GENERATOR
     ------------------------------------------------------------------------ */
  function exportCurrentCSV(scope) {
    let filename = 'gladius-monitoring.csv';
    let rows = [];

    if (scope === 'GM') {
      if (state.gmTab === 'perbandingan') {
        filename = 'gladius-perbandingan-antar-cabang.csv';
        rows.push(['Nama Cabang', 'Total Member', 'Member Aktif', 'Member Tidak Aktif', 'Rasio Keaktifan (%)', 'Selisih vs Regional (%)']);
        BRANCHES.filter((b) => state.ac2Branches.includes(b.id)).forEach((b) => {
          rows.push([b.name, b.total, b.active, b.inactive, b.ratio.toFixed(1), b.diff.toFixed(1)]);
        });
      } else {
        filename = `gladius-gm03-${state.gmTab}-${state.gmRange}.csv`;
        rows.push(['Periode', 'Rasio Keaktifan (%)', 'Keterangan Member']);
        GM_KEAKTIFAN_DATA[state.gmRange].trend.forEach((t) => {
          rows.push([t.period, t.pct.toFixed(1), t.members]);
        });
      }
    } else {
      filename = 'gladius-daftar-member-bandung.csv';
      rows.push(['ID Member', 'Nama Lengkap', 'NIK', 'No. Telepon', 'Status', 'Frekuensi/Minggu', 'Alamat']);
      state.members.forEach((m) => {
        rows.push([m.id, m.name, m.nikMasked, m.phone, m.status, `${m.freq}x/minggu`, `"${m.address.replace(/"/g, '""')}"`]);
      });
    }

    const csvContent = rows.map((r) => r.join(',')).join('\n');
    const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = filename;
    document.body.appendChild(a);
    a.click();
    a.remove();
    URL.revokeObjectURL(url);

    showToast(`Berkas ${filename} berhasil diunduh.`, 'success');
  }

  /* ------------------------------------------------------------------------
     9. EVENT LISTENERS & INTERACTIVE BINDINGS
     ------------------------------------------------------------------------ */
  function bindEvents() {
    // Global click-outside handler for popovers
    document.addEventListener('click', (e) => {
      if (!e.target.closest('#topbar-branch-wrap')) {
        $('topbar-branch-menu').classList.add('hidden');
      }
      if (!e.target.closest('#notif-wrap')) {
        $('notif-popover').classList.add('hidden');
      }
      if (!e.target.closest('#ac2-branch-popover-wrap')) {
        $('ac2-branch-popover').classList.add('hidden');
        $('btn-ac2-add-branch').classList.remove('open');
      }
      if (!e.target.closest('#pola-branch-popover-wrap')) {
        $('pola-branch-popover').classList.add('hidden');
        $('btn-pola-add-branch').classList.remove('open');
      }
      if (!e.target.closest('#pola-periode-wrap')) {
        $('pola-periode-menu').classList.add('hidden');
        $('pola-datepicker-popover').classList.add('hidden');
        $('btn-pola-periode').classList.remove('open');
      }
    });

    // Global Escape key handler
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') {
        closeAllPopovers();
        $('preset-modal').classList.add('hidden');
        $('confirm-reg-modal').classList.add('hidden');
        $('gm01-branch-modal').classList.add('hidden');
        $('gm02-reg-bm-modal').classList.add('hidden');
        $('gm02-profile-modal').classList.add('hidden');
        $('gm02-assign-modal').classList.add('hidden');
        $('gm05-attachment-modal').classList.add('hidden');
        $('bm05-report-modal').classList.add('hidden');
        $('bm06-history-modal').classList.add('hidden');
        $('gm-green-success-modal').classList.add('hidden');
      }
    });

    // Role Switcher Buttons & Profile Card
    $('btn-role-gm').addEventListener('click', () => switchRole('GM'));
    $('btn-role-bm').addEventListener('click', () => switchRole('BM'));
    $('btn-user-profile').addEventListener('click', () => {
      switchRole(state.role === 'GM' ? 'BM' : 'GM');
    });

    function switchRole(newRole) {
      closeAllPopovers();
      state.role = newRole;
      state.activeMenu = 'monitoring';
      if (newRole === 'BM') {
        state.bmView = 'monitoring';
      }
      renderShell();
      showToast(
        newRole === 'GM'
          ? 'Beralih ke tampilan General Manager (GM · Pusat)'
          : `Beralih ke tampilan Branch Manager (BM · ${getActiveBMBranchProfile().name})`
      );
    }

    // Secondary view return button
    $('btn-return-monitoring').addEventListener('click', () => {
      state.activeMenu = 'monitoring';
      renderShell();
    });

    // Topbar Branch Quick Menu
    $('btn-topbar-branch').addEventListener('click', (e) => {
      e.stopPropagation();
      $('topbar-branch-menu').classList.toggle('hidden');
      $('notif-popover').classList.add('hidden');
    });

    document.querySelectorAll('[data-bm-branch]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const bId = btn.getAttribute('data-bm-branch');
        closeAllPopovers();
        const stayOnLaporanCabang =
          state.role === 'BM' && state.activeMenu === 'laporan-cabang';
        state.role = 'BM';
        state.bmBranchId = bId;
        if (!stayOnLaporanCabang) {
          state.activeMenu = 'monitoring';
          if (state.bmView === 'pendaftaran') {
            state.bmView = 'monitoring';
          }
        }
        renderShell();
        showToast(
          stayOnLaporanCabang
            ? `Cabang aktif diubah ke ${getActiveBMBranchProfile().name}.`
            : `Menampilkan Monitoring Member ${getActiveBMBranchProfile().name}.`
        );
      });
    });

    document.querySelectorAll('[data-quick-nav]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const target = btn.getAttribute('data-quick-nav');
        closeAllPopovers();
        state.activeMenu = 'monitoring';
        if (target.startsWith('gm-')) {
          state.role = 'GM';
          state.gmTab = target.replace('gm-', '');
        } else {
          state.role = 'BM';
          if (target === 'bm-pendaftaran') {
            state.bmView = 'pendaftaran';
          } else {
            state.bmView = 'monitoring';
            state.bmTab = target.replace('bm-', '');
          }
        }
        renderShell();
      });
    });

    // Notifications Popover
    $('btn-notif').addEventListener('click', (e) => {
      e.stopPropagation();
      $('notif-popover').classList.toggle('hidden');
      $('topbar-branch-menu').classList.add('hidden');
      $('notif-dot').classList.add('hidden');
    });

    // CSV Exports
    $('btn-gm-export').addEventListener('click', () => exportCurrentCSV('GM'));
    $('btn-bm-export').addEventListener('click', () => exportCurrentCSV('BM'));

    // GM Sub-module Tabs
    document.querySelectorAll('[data-gm-tab]').forEach((btn) => {
      btn.addEventListener('click', () => {
        closeAllPopovers();
        state.gmTab = btn.getAttribute('data-gm-tab');
        renderShell();
      });
    });

    // GM Time Range Segmented Controls
    document.querySelectorAll('[data-gm-range]').forEach((btn) => {
      btn.addEventListener('click', () => {
        state.gmRange = btn.getAttribute('data-gm-range');
        state.gmPeriodIdxA = 0;
        state.gmPeriodIdxB = 0;
        renderGMKeaktifan();
      });
    });

    // GM Inline Custom Date Range Terapkan
    $('btn-gm-apply-custom').addEventListener('click', () => {
      const s = $('gm-custom-start').value;
      const e = $('gm-custom-end').value;
      if (!s || !e || s > e) {
        showToast('Pastikan Tanggal Mulai lebih awal atau sama dengan Tanggal Akhir.', 'error');
        return;
      }
      state.gmCustomOverride = buildCustomOverrideData(s, e, false);
      state.gmPeriodIdxA = 0;
      state.gmPeriodIdxB = 0;
      renderGMKeaktifan();
      showToast(`Rentang kustom ${formatShortDateID(s, true)} – ${formatShortDateID(e, true)} diterapkan.`, 'success');
    });

    // GM Tab 2 (AC2) Branch Popover
    $('btn-ac2-add-branch').addEventListener('click', (e) => {
      e.stopPropagation();
      const pop = $('ac2-branch-popover');
      const willOpen = pop.classList.contains('hidden');
      closeAllPopovers();
      if (willOpen) {
        state.ac2TempBranches = state.ac2Branches.slice();
        state.ac2Search = '';
        $('ac2-branch-search').value = '';
        renderAC2Checklist();
        pop.classList.remove('hidden');
        $('btn-ac2-add-branch').classList.add('open');
      }
    });

    function renderAC2Checklist() {
      renderBranchChecklist(
        'ac2-branch-checklist',
        'btn-ac2-apply',
        state.ac2TempBranches,
        state.ac2Search,
        (branchId) => {
          if (state.ac2TempBranches.includes(branchId)) {
            state.ac2TempBranches = state.ac2TempBranches.filter((x) => x !== branchId);
          } else {
            state.ac2TempBranches.push(branchId);
          }
          renderAC2Checklist();
        }
      );
    }

    $('ac2-branch-search').addEventListener('input', (e) => {
      state.ac2Search = e.target.value;
      renderAC2Checklist();
    });

    $('btn-ac2-cancel').addEventListener('click', () => closeAllPopovers());

    $('btn-ac2-apply').addEventListener('click', () => {
      if (state.ac2TempBranches.length < 2) {
        showToast('Pilih minimal 2 cabang untuk dibandingkan.', 'error');
        return;
      }
      state.ac2Branches = state.ac2TempBranches.slice();
      closeAllPopovers();
      renderGMPerbandingan();
      showToast(`Perbandingan diperbarui (${state.ac2Branches.length} cabang).`, 'success');
    });

    // GM Tab 3 (Pola Kunjungan) Branch Popover
    $('btn-pola-add-branch').addEventListener('click', (e) => {
      e.stopPropagation();
      const pop = $('pola-branch-popover');
      const willOpen = pop.classList.contains('hidden');
      closeAllPopovers();
      if (willOpen) {
        state.polaTempBranches = state.polaBranches.slice();
        state.polaSearch = '';
        $('pola-branch-search').value = '';
        renderPolaChecklist();
        pop.classList.remove('hidden');
        $('btn-pola-add-branch').classList.add('open');
      }
    });

    function renderPolaChecklist() {
      renderBranchChecklist(
        'pola-branch-checklist',
        'btn-pola-branch-apply',
        state.polaTempBranches,
        state.polaSearch,
        (branchId) => {
          if (state.polaTempBranches.includes(branchId)) {
            state.polaTempBranches = state.polaTempBranches.filter((x) => x !== branchId);
          } else {
            state.polaTempBranches.push(branchId);
          }
          renderPolaChecklist();
        }
      );
    }

    $('pola-branch-search').addEventListener('input', (e) => {
      state.polaSearch = e.target.value;
      renderPolaChecklist();
    });

    $('btn-pola-branch-cancel').addEventListener('click', () => closeAllPopovers());

    $('btn-pola-branch-apply').addEventListener('click', () => {
      if (state.polaTempBranches.length < 1) {
        showToast('Pilih minimal 1 cabang.', 'error');
        return;
      }
      state.polaBranches = state.polaTempBranches.slice();
      closeAllPopovers();
      renderGMPola();
      showToast(`Kartu pola kunjungan diperbarui (${state.polaBranches.length} cabang).`, 'success');
    });

    // GM Tab 3 Periode Dropdown & Date Picker
    $('btn-pola-periode').addEventListener('click', (e) => {
      e.stopPropagation();
      const menu = $('pola-periode-menu');
      const dp = $('pola-datepicker-popover');
      const isAnyOpen = !menu.classList.contains('hidden') || !dp.classList.contains('hidden');
      closeAllPopovers();
      if (!isAnyOpen) {
        menu.classList.remove('hidden');
        $('btn-pola-periode').classList.add('open');
      }
    });

    const PERIODE_LABELS = {
      minggu_ini: 'Minggu Ini, Senin–Minggu',
      minggu_lalu: 'Minggu Lalu (12 - 18 Okt 2026)',
      bulan_ini: 'Bulan ini (Okt 2026)',
      bulan_lalu: 'Bulan Lalu (Sep 2026)',
      tahun_ini: 'Tahun ini (2026)'
    };

    document.querySelectorAll('[data-pola-period]').forEach((btn) => {
      btn.addEventListener('click', (e) => {
        e.stopPropagation();
        const key = btn.getAttribute('data-pola-period');
        if (key === 'kustom') {
          $('pola-periode-menu').classList.add('hidden');
          $('pola-periode-label').textContent = 'Kustom Rentang Waktu';
          state.dpPickingStep = 0;
          renderDatePicker();
          $('pola-datepicker-popover').classList.remove('hidden');
          $('btn-pola-periode').classList.add('open');
          return;
        }
        state.polaPeriod = key;
        state.polaPeriodLabel = PERIODE_LABELS[key];
        closeAllPopovers();
        renderGMPola();
        showToast(`Periode diubah ke ${state.polaPeriodLabel}.`);
      });
    });

    // Calendar Month Navigation & Quick Presets
    $('btn-dp-prev-month').addEventListener('click', (e) => {
      e.stopPropagation();
      state.dpMonth -= 1;
      if (state.dpMonth < 0) {
        state.dpMonth = 11;
        state.dpYear -= 1;
      }
      renderDatePicker();
    });

    $('btn-dp-next-month').addEventListener('click', (e) => {
      e.stopPropagation();
      state.dpMonth += 1;
      if (state.dpMonth > 11) {
        state.dpMonth = 0;
        state.dpYear += 1;
      }
      renderDatePicker();
    });

    document.querySelectorAll('[data-dp-quick]').forEach((btn) => {
      btn.addEventListener('click', (e) => {
        e.stopPropagation();
        const q = btn.getAttribute('data-dp-quick');
        document.querySelectorAll('[data-dp-quick]').forEach((b) => b.classList.remove('active'));
        btn.classList.add('active');

        state.dpYear = 2026;
        state.dpMonth = 9; // Oktober 2026
        if (q === '7') {
          state.dpStart = '2026-10-18';
          state.dpEnd = '2026-10-24';
        } else if (q === '14') {
          state.dpStart = '2026-10-11';
          state.dpEnd = '2026-10-24';
        } else if (q === '30') {
          state.dpStart = '2026-09-25';
          state.dpEnd = '2026-10-24';
        } else if (q === 'bulan') {
          state.dpStart = '2026-10-01';
          state.dpEnd = '2026-10-31';
        } else {
          state.dpStart = '2026-10-12';
          state.dpEnd = '2026-10-20';
        }
        state.dpPickingStep = 0;
        renderDatePicker();
      });
    });

    $('btn-dp-cancel').addEventListener('click', () => {
      closeAllPopovers();
      renderGMPola();
    });

    $('btn-dp-apply').addEventListener('click', () => {
      state.dpAppliedStart = state.dpStart;
      state.dpAppliedEnd = state.dpEnd;
      const dur = daysBetweenInclusive(state.dpAppliedStart, state.dpAppliedEnd);
      const sDt = parseISODate(state.dpAppliedStart);
      const eDt = parseISODate(state.dpAppliedEnd);
      const sameMonth =
        sDt.getMonth() === eDt.getMonth() && sDt.getFullYear() === eDt.getFullYear();

      state.polaPeriod = 'kustom_applied';
      state.polaPeriodLabel = sameMonth
        ? `${sDt.getDate()} - ${eDt.getDate()} ${MONTHS_SHORT_ID[eDt.getMonth()]} ${eDt.getFullYear()} (${dur} hari)`
        : `${formatShortDateID(state.dpAppliedStart, false)} - ${formatShortDateID(state.dpAppliedEnd, true)} (${dur} hari)`;

      closeAllPopovers();
      renderGMPola();
      showToast(`Rentang waktu ${state.polaPeriodLabel} berhasil diterapkan.`, 'success');
    });

    // Preset Parameter Modal
    $('btn-open-preset').addEventListener('click', () => {
      renderPresetModal();
      $('preset-modal').classList.remove('hidden');
    });

    $('btn-close-preset').addEventListener('click', () => $('preset-modal').classList.add('hidden'));
    $('btn-cancel-preset').addEventListener('click', () => $('preset-modal').classList.add('hidden'));
    $('preset-modal').addEventListener('click', (e) => {
      if (e.target === $('preset-modal')) $('preset-modal').classList.add('hidden');
    });

    $('btn-save-new-preset').addEventListener('click', () => {
      const input = $('input-new-preset');
      const name = input.value.trim();
      if (!name) {
        showToast('Masukkan nama preset baru terlebih dahulu.', 'error');
        input.focus();
        return;
      }
      const rangeText = state.gmRange.charAt(0).toUpperCase() + state.gmRange.slice(1);
      const activeBranchIds =
        state.gmTab === 'pola' ? state.polaBranches : state.ac2Branches;
      const branchNames = BRANCHES.filter((b) => activeBranchIds.includes(b.id))
        .map((b) => b.name.replace('Cabang ', ''))
        .join(', ');

      const newId = `preset-${Date.now()}`;
      state.presets.unshift({
        id: newId,
        name,
        meta: `Filter Aktif · ${branchNames} · Rentang Waktu: ${rangeText}`,
        gmTab: state.gmTab,
        gmRange: state.gmRange,
        branches: activeBranchIds.slice()
      });
      state.selectedPresetId = newId;
      input.value = '';
      renderPresetModal();
      showToast(`Preset "${name}" berhasil disimpan.`, 'success');
    });

    $('btn-apply-preset').addEventListener('click', () => {
      const chosen = state.presets.find((p) => p.id === state.selectedPresetId);
      if (chosen) {
        state.gmTab = chosen.gmTab || 'keaktifan';
        state.gmRange = chosen.gmRange || 'minggu';
        if (chosen.branches && chosen.branches.length >= 2) {
          state.ac2Branches = chosen.branches.slice();
          state.polaBranches = chosen.branches.slice(0, 2);
        }
        $('preset-modal').classList.add('hidden');
        renderShell();
        showToast(`Preset "${chosen.name}" diterapkan.`, 'success');
      }
    });

    // BM Sub-tabs & Time Range
    document.querySelectorAll('[data-bm-tab]').forEach((btn) => {
      btn.addEventListener('click', () => {
        state.bmTab = btn.getAttribute('data-bm-tab');
        renderBMView();
      });
    });

    document.querySelectorAll('[data-bm-range]').forEach((btn) => {
      btn.addEventListener('click', () => {
        state.bmRange = btn.getAttribute('data-bm-range');
        state.bmPeriodIdxA = 0;
        state.bmPeriodIdxB = 0;
        renderBMView();
      });
    });

    $('btn-bm-apply-custom').addEventListener('click', () => {
      const s = $('bm-custom-start').value;
      const e = $('bm-custom-end').value;
      if (!s || !e || s > e) {
        showToast('Pastikan Tanggal Mulai lebih awal atau sama dengan Tanggal Akhir.', 'error');
        return;
      }
      state.bmCustomDates = { start: s, end: e };
      state.bmCustomOverride = buildCustomOverrideData(s, e, true);
      state.bmPeriodIdxA = 0;
      state.bmPeriodIdxB = 0;
      renderBMView();
      showToast(`Filter kustom ${getActiveBMBranchProfile().name} berhasil diterapkan.`, 'success');
    });

    // BM03 AC7 Member Search & Filters
    $('bm-member-search').addEventListener('input', (e) => {
      state.memberSearch = e.target.value;
      state.memberPage = 1;
      renderBMDaftarMember();
    });

    document.querySelectorAll('[data-member-filter]').forEach((btn) => {
      btn.addEventListener('click', () => {
        state.memberFilter = btn.getAttribute('data-member-filter');
        state.memberPage = 1;
        renderBMDaftarMember();
      });
    });

    $('btn-close-bm-banner').addEventListener('click', () => {
      $('bm-success-banner').classList.add('hidden');
    });

    // BM01 Navigation To & From Pendaftaran Member
    $('btn-bm-add-member').addEventListener('click', () => {
      state.bmView = 'pendaftaran';
      renderShell();
    });

    const backToDaftar = () => {
      state.bmView = 'monitoring';
      state.bmTab = 'daftar';
      renderShell();
    };
    $('btn-back-to-daftar').addEventListener('click', backToDaftar);
    $('btn-breadcrumb-daftar').addEventListener('click', backToDaftar);
    $('btn-reg-cancel').addEventListener('click', backToDaftar);

    // Photo Upload Preview & Drag-and-Drop
    const fotoInput = $('reg-foto-input');
    const dropzone = $('photo-dropzone');

    function handlePhotoFile(file) {
      if (!file) return;
      if (!file.type.match(/^image\/(jpeg|png)$/)) {
        showToast('Format foto harus JPG atau PNG.', 'error');
        return;
      }
      if (file.size > 2 * 1024 * 1024) {
        showToast('Ukuran foto melebihi batas maksimal 2 MB.', 'error');
        return;
      }
      const reader = new FileReader();
      reader.onload = (ev) => {
        state.uploadedPhotoDataUrl = ev.target.result;
        const img = $('photo-preview-img');
        img.src = state.uploadedPhotoDataUrl;
        img.classList.remove('hidden');
        $('photo-placeholder-icon').classList.add('hidden');
        $('photo-dropzone-title').textContent = file.name;
        $('photo-dropzone-sub').textContent = 'Foto siap digunakan';
        $('reg-foto-btn-label').textContent = 'Ganti foto';
      };
      reader.readAsDataURL(file);
    }

    fotoInput.addEventListener('change', (e) => {
      if (e.target.files && e.target.files[0]) {
        handlePhotoFile(e.target.files[0]);
      }
    });

    dropzone.addEventListener('dragover', (e) => {
      e.preventDefault();
      dropzone.style.borderColor = 'var(--primary)';
    });
    dropzone.addEventListener('dragleave', () => {
      dropzone.style.borderColor = '';
    });
    dropzone.addEventListener('drop', (e) => {
      e.preventDefault();
      dropzone.style.borderColor = '';
      if (e.dataTransfer.files && e.dataTransfer.files[0]) {
        handlePhotoFile(e.dataTransfer.files[0]);
      }
    });

    // BM01 Form Validation & Confirmation Pop-up
    $('reg-nik').addEventListener('input', (e) => {
      e.target.value = e.target.value.replace(/\D/g, '').slice(0, 16);
    });

    $('form-pendaftaran-member').addEventListener('submit', (e) => {
      e.preventDefault();

      const nama = $('reg-nama').value.trim();
      const nik = $('reg-nik').value.trim();
      const telp = $('reg-telp').value.trim();
      const alamat = $('reg-alamat').value.trim();

      let valid = true;

      const toggleErr = (inputId, errId, isInvalid) => {
        $(inputId).classList.toggle('input-error', isInvalid);
        $(errId).classList.toggle('hidden', !isInvalid);
        if (isInvalid) valid = false;
      };

      toggleErr('reg-nama', 'err-reg-nama', nama.length < 2);
      toggleErr('reg-nik', 'err-reg-nik', !/^\d{16}$/.test(nik));
      toggleErr('reg-telp', 'err-reg-telp', telp.length < 8);
      toggleErr('reg-alamat', 'err-reg-alamat', alamat.length < 5);

      if (!valid) {
        showToast('Mohon lengkapi seluruh kolom wajib dengan benar.', 'error');
        return;
      }

      const activeBranch = getActiveBMBranchProfile();
      const generatedId = `MBR-${activeBranch.codePrefix}-0${state.nextMemberSeq}`;
      state.pendingRegistration = {
        id: generatedId,
        branchId: activeBranch.id,
        branchName: activeBranch.name,
        name: nama,
        nikRaw: nik,
        nikMasked: `${nik.slice(0, 4)}xxxxxxxxxxxx`,
        phone: telp,
        address: alamat,
        photoUrl: state.uploadedPhotoDataUrl
      };

      $('confirm-summary-body').innerHTML = `
        <div class="confirm-row">
          <span class="confirm-row-label">ID Member Baru</span>
          <span class="confirm-row-val" style="color: var(--primary);">${escapeHtml(generatedId)}</span>
        </div>
        <div class="confirm-row">
          <span class="confirm-row-label">Cabang Terdaftar</span>
          <span class="confirm-row-val">${escapeHtml(activeBranch.name)}</span>
        </div>
        <div class="confirm-row">
          <span class="confirm-row-label">Nama Lengkap</span>
          <span class="confirm-row-val">${escapeHtml(nama)}</span>
        </div>
        <div class="confirm-row">
          <span class="confirm-row-label">NIK (16 Digit)</span>
          <span class="confirm-row-val">${escapeHtml(nik)}</span>
        </div>
        <div class="confirm-row">
          <span class="confirm-row-label">No. Telepon</span>
          <span class="confirm-row-val">${escapeHtml(telp)}</span>
        </div>
        <div class="confirm-row">
          <span class="confirm-row-label">Alamat</span>
          <span class="confirm-row-val">${escapeHtml(alamat)}</span>
        </div>`;

      $('confirm-reg-modal').classList.remove('hidden');
    });

    const closeConfirmModal = () => $('confirm-reg-modal').classList.add('hidden');
    $('btn-close-confirm-reg').addEventListener('click', closeConfirmModal);
    $('btn-cancel-confirm-reg').addEventListener('click', closeConfirmModal);
    $('confirm-reg-modal').addEventListener('click', (e) => {
      if (e.target === $('confirm-reg-modal')) closeConfirmModal();
    });

    $('btn-submit-confirm-reg').addEventListener('click', () => {
      const draft = state.pendingRegistration;
      if (!draft) return;

      const newMember = {
        id: draft.id,
        name: draft.name,
        nikMasked: draft.nikMasked,
        phone: draft.phone,
        branch: draft.branchName,
        address: draft.address,
        status: 'Aktif',
        freq: 3,
        photoUrl: draft.photoUrl,
        historyNote: 'Member baru terdaftar · Aktivasi kartu member 24 Okt 2026',
        history: [
          { date: '24 Okt 2026', time: '09:41 WIB', type: 'Gym (Aktivasi Member Baru)', method: 'Tap Kartu' }
        ]
      };

      state.members.unshift(newMember);
      state.nextMemberSeq += 1;
      state.bmAddedByBranch[draft.branchId] = (state.bmAddedByBranch[draft.branchId] || 0) + 1;

      // Reset registration form
      $('form-pendaftaran-member').reset();
      state.uploadedPhotoDataUrl = null;
      state.pendingRegistration = null;
      $('photo-preview-img').classList.add('hidden');
      $('photo-placeholder-icon').classList.remove('hidden');
      $('photo-dropzone-title').textContent = 'Belum ada foto';
      $('photo-dropzone-sub').textContent = 'Unggah foto member di sini';
      $('reg-foto-btn-label').textContent = 'Pilih foto';

      closeConfirmModal();

      // Navigate to Daftar & Profil Member, select newly added member, show success banner
      state.bmView = 'monitoring';
      state.bmTab = 'daftar';
      state.memberFilter = 'all';
      state.memberSearch = '';
      $('bm-member-search').value = '';
      state.memberPage = 1;
      state.selectedMemberId = newMember.id;

      $('bm-success-text').textContent = `✓ Member baru "${newMember.name}" (${newMember.id}) berhasil didaftarkan ke Daftar Member ${draft.branchName}.`;
      $('bm-success-banner').classList.remove('hidden');

      renderShell();
      showToast(`Pendaftaran ${newMember.name} berhasil disimpan!`, 'success');
    });

    /* ======================================================================
       GM01 (MANAJEMEN CABANG) & GM02 (MANAJEMEN SDM & BM) BINDINGS
       ====================================================================== */

    // Quick Tabs Switcher (GM01 <-> GM02)
    document.querySelectorAll('[data-gm-module-jump]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const targetMenu = btn.getAttribute('data-gm-module-jump');
        state.role = 'GM';
        state.activeMenu = targetMenu;
        renderShell();
      });
    });

    // GM01 Search & Status Filters
    $('gm01-search-input').addEventListener('input', (e) => {
      state.gm01Search = e.target.value;
      state.gm01Page = 1;
      renderGM01View();
    });

    $('btn-gm01-filter-trigger').addEventListener('click', () => {
      state.gm01Page = 1;
      renderGM01View();
      showToast(
        state.gm01StatusFilter === 'all'
          ? 'Menampilkan seluruh status cabang.'
          : `Filter aktif: ${state.gm01StatusFilter}`
      );
    });

    document.querySelectorAll('[data-gm01-status]').forEach((btn) => {
      btn.addEventListener('click', () => {
        state.gm01StatusFilter = btn.getAttribute('data-gm01-status');
        state.gm01Page = 1;
        renderGM01View();
      });
    });

    // GM01 Open Add Branch Modal
    $('btn-gm01-add-branch').addEventListener('click', () => {
      openGM01BranchModal(null);
    });

    const closeGM01Modal = () => $('gm01-branch-modal').classList.add('hidden');
    $('btn-close-gm01-modal').addEventListener('click', closeGM01Modal);
    $('btn-cancel-gm01-modal').addEventListener('click', closeGM01Modal);
    $('gm01-branch-modal').addEventListener('click', (e) => {
      if (e.target === $('gm01-branch-modal')) closeGM01Modal();
    });

    // Real-time 409 Conflict Detection ONLY when input matches an existing branch name
    $('gm01-input-nama').addEventListener('input', (e) => {
      const val = e.target.value;
      const conflict = isGM01BranchNameConflict(val, state.gm01EditingBranchId);
      $('gm01-conflict-409').classList.toggle('hidden', !conflict);
      if (val.trim().length > 0) {
        $('err-gm01-nama').classList.add('hidden');
      }
      $('gm01-input-nama').classList.toggle('input-error', conflict);
    });

    // GM01 Submit Add / Edit Branch
    $('form-gm01-branch').addEventListener('submit', (e) => {
      e.preventDefault();
      const nama = $('gm01-input-nama').value.trim();
      const kota = $('gm01-input-kota').value.trim();
      const tanggal = $('gm01-input-tanggal').value;
      const alamat = $('gm01-input-alamat').value.trim();
      const kontak = $('gm01-input-kontak').value.trim();
      const lokerRaw = $('gm01-input-loker').value.trim();
      const loker = lokerRaw === '' ? 200 : Math.max(0, Number(lokerRaw) || 0);
      const statusVal = $('gm01-input-status').value || 'Persiapan Buka';

      let valid = true;
      const setFieldErr = (field, isBad) => {
        $(`gm01-input-${field}`).classList.toggle('input-error', isBad);
        const errEl = $(`err-gm01-${field}`);
        if (errEl) errEl.classList.toggle('hidden', !isBad);
        if (isBad) valid = false;
      };

      setFieldErr('nama', nama.length < 3);
      setFieldErr('kota', kota.length < 2);
      setFieldErr('tanggal', !tanggal);
      setFieldErr('alamat', alamat.length < 4);
      setFieldErr('kontak', kontak.length < 6);

      // Check 409 Conflict
      if (nama.length >= 3 && isGM01BranchNameConflict(nama, state.gm01EditingBranchId)) {
        $('gm01-conflict-409').classList.remove('hidden');
        $('gm01-input-nama').classList.add('input-error');
        showToast('Gagal menyimpan: Nama cabang bentrok dengan data aktif (Kode 409).', 'error');
        return;
      }

      if (!valid) {
        showToast('Mohon lengkapi seluruh field wajib bertanda (*).', 'error');
        return;
      }

      if (!state.gm01EditingBranchId) {
        // Create New Branch
        const seqNum = state.nextBranchSeq;
        state.nextBranchSeq += 1;
        const seqStr = pad2(seqNum);
        const cityGroup = kota.split(/[\s,]+/)[0];
        const formattedName = /^gladius\s+/i.test(nama) ? nama : `Gladius ${nama}`;

        // Double-check formatted name conflict as well
        if (isGM01BranchNameConflict(formattedName, null)) {
          $('gm01-conflict-409').classList.remove('hidden');
          $('gm01-input-nama').classList.add('input-error');
          state.nextBranchSeq -= 1;
          showToast('Gagal menyimpan: Nama cabang bentrok dengan data aktif (Kode 409).', 'error');
          return;
        }

        const sameCityCount =
          state.gmBranches.filter(
            (b) => (b.cityGroup || '').toLowerCase() === cityGroup.toLowerCase()
          ).length + 1;

        const newBranch = {
          id: `cb-${Date.now()}`,
          seq: seqStr,
          code: generateBranchCodeFromCity(kota, sameCityCount),
          name: formattedName,
          city: kota,
          cityGroup,
          shortLocTag: `${cityGroup} ${pad2(sameCityCount)}`,
          targetDate: tanggal,
          dateNote: `Target Buka ${formatShortDateID(tanggal, true)}`,
          status: 'Persiapan Buka',
          bmId: null,
          unassignedTitle: 'Belum Ditugaskan',
          unassignedSub: 'Lowongan Terbuka',
          address: alamat,
          phone: kontak,
          lockers: loker
        };

        state.gmBranches.unshift(newBranch);
        state.gm01Page = 1;
        closeGM01Modal();
        renderGM01View();
        showGreenSuccessModal(
          'Berhasil membuat cabang baru',
          'Kembali ke Daftar Cabang',
          'manajemen-cabang'
        );
      } else {
        // Update Existing Branch
        const branch = state.gmBranches.find((b) => b.id === state.gm01EditingBranchId);
        if (!branch) return;

        branch.name = nama;
        branch.city = kota;
        branch.cityGroup = kota.split(/[\s,]+/)[0];
        branch.targetDate = tanggal;
        branch.address = alamat;
        branch.phone = kontak;
        branch.lockers = loker;
        branch.status = statusVal;
        branch.dateNote =
          statusVal === 'Persiapan Buka'
            ? `Target Buka ${formatShortDateID(tanggal, true)}`
            : statusVal.startsWith('Renovasi')
              ? 'Renovasi Fasilitas'
              : `Diresmikan ${formatShortDateID(tanggal, true)}`;

        // Keep BM roster branch label in sync if branch name changed
        if (branch.bmId) {
          const assignedBM = state.gmBMRoster.find((m) => m.id === branch.bmId);
          if (assignedBM) {
            assignedBM.rosterBranchLabel = branch.name;
          }
        }

        closeGM01Modal();
        renderGM01View();
        showGreenSuccessModal(
          'Berhasil memperbarui data cabang',
          'Kembali ke Daftar Cabang',
          'manajemen-cabang'
        );
      }
    });

    // GM02 Roster Toggle (4 Featured vs All)
    $('btn-gm02-toggle-roster').addEventListener('click', () => {
      state.gm02ShowAllRoster = !state.gm02ShowAllRoster;
      renderGM02View();
    });

    // GM02 Download Audit Log PDF Simulation
    $('btn-gm02-download-pdf').addEventListener('click', () => {
      showToast('Mengunduh berkas Audit_Trail_Penugasan_BM_Gladius.pdf...', 'success');
    });

    // GM02 Profile Modal Controls
    const closeGM02Profile = () => $('gm02-profile-modal').classList.add('hidden');
    $('btn-close-gm02-profile').addEventListener('click', closeGM02Profile);
    $('btn-ok-gm02-profile').addEventListener('click', closeGM02Profile);
    $('gm02-profile-modal').addEventListener('click', (e) => {
      if (e.target === $('gm02-profile-modal')) closeGM02Profile();
    });
    $('btn-action-from-profile').addEventListener('click', () => {
      if (state.gm02ProfileBMId) {
        openGM02AssignModal(state.gm02ProfileBMId);
      }
    });

    // GM02 Register New BM Modal (+ Registrasi BM)
    const closeGM02Reg = () => $('gm02-reg-bm-modal').classList.add('hidden');
    $('btn-gm02-open-reg').addEventListener('click', () => {
      $('form-gm02-reg-bm').reset();
      state.gm02UploadedPhotoUrl = null;
      $('gm02-reg-avatar-preview').innerHTML = 'BM';
      $('gm02-reg-foto-name').textContent = 'Belum ada foto diunggah';
      ['nama', 'nik', 'telp', 'alamat'].forEach((f) => {
        $(`gm02-reg-${f}`).classList.remove('input-error');
        $(`err-gm02-reg-${f}`).classList.add('hidden');
      });
      $('gm02-reg-bm-modal').classList.remove('hidden');
    });

    $('btn-close-gm02-reg').addEventListener('click', closeGM02Reg);
    $('btn-cancel-gm02-reg').addEventListener('click', closeGM02Reg);
    $('gm02-reg-bm-modal').addEventListener('click', (e) => {
      if (e.target === $('gm02-reg-bm-modal')) closeGM02Reg();
    });

    $('gm02-reg-nik').addEventListener('input', (e) => {
      e.target.value = e.target.value.replace(/\D/g, '').slice(0, 16);
    });

    $('gm02-reg-nama').addEventListener('input', (e) => {
      if (!state.gm02UploadedPhotoUrl) {
        $('gm02-reg-avatar-preview').textContent = getInitialsFromName(e.target.value);
      }
    });

    $('gm02-reg-foto').addEventListener('change', (e) => {
      const file = e.target.files && e.target.files[0];
      if (!file) return;
      if (!file.type.match(/^image\/(jpeg|png)$/)) {
        showToast('Format foto personel harus JPG atau PNG.', 'error');
        return;
      }
      if (file.size > 2 * 1024 * 1024) {
        showToast('Ukuran foto maksimal 2 MB.', 'error');
        return;
      }
      const reader = new FileReader();
      reader.onload = (ev) => {
        state.gm02UploadedPhotoUrl = ev.target.result;
        $('gm02-reg-avatar-preview').innerHTML = `<img src="${state.gm02UploadedPhotoUrl}" alt="Foto BM" />`;
        $('gm02-reg-foto-name').textContent = file.name;
      };
      reader.readAsDataURL(file);
    });

    $('form-gm02-reg-bm').addEventListener('submit', (e) => {
      e.preventDefault();
      const nama = $('gm02-reg-nama').value.trim();
      const nik = $('gm02-reg-nik').value.trim();
      const telp = $('gm02-reg-telp').value.trim();
      const alamat = $('gm02-reg-alamat').value.trim();

      let valid = true;
      const setErr = (f, bad) => {
        $(`gm02-reg-${f}`).classList.toggle('input-error', bad);
        $(`err-gm02-reg-${f}`).classList.toggle('hidden', !bad);
        if (bad) valid = false;
      };

      setErr('nama', nama.length < 2);
      setErr('nik', !/^\d{16}$/.test(nik));
      setErr('telp', telp.length < 7);
      setErr('alamat', alamat.length < 5);

      if (!valid) {
        showToast('Mohon lengkapi data registrasi Branch Manager dengan benar.', 'error');
        return;
      }

      const newBMId = `BM-${String(state.nextBMSeq).padStart(3, '0')}`;
      state.nextBMSeq += 1;

      const newBM = {
        id: newBMId,
        initials: getInitialsFromName(nama),
        name: nama,
        tableDisplayName: nama,
        tenure: 'Tenur Baru',
        status: 'Standby',
        branchId: null,
        rosterBranchLabel: null,
        nik,
        phone: telp,
        address: alamat,
        photoUrl: state.gm02UploadedPhotoUrl,
        featured: true
      };

      state.gmBMRoster.unshift(newBM);
      state.gmBMAuditLogs.unshift({
        date: '24 Okt 2024',
        time: '09:41',
        bmName: nama.split(',')[0].trim(),
        bmId: newBMId,
        mutation: 'Rekrutmen → Standby',
        skStatus: 'Lulus Seleksi',
        auth: 'GM.Hermanto'
      });

      closeGM02Reg();
      renderGM02View();
      showGreenSuccessModal(
        'Berhasil mendaftarkan Branch Manager baru',
        'Kembali ke Manajemen SDM & BM',
        'manajemen-sdm'
      );
    });

    // GM02 Assign / Mutasi BM Modal (1 Cabang = 1 BM, 1 BM = 1 Cabang)
    const closeGM02Assign = () => $('gm02-assign-modal').classList.add('hidden');
    $('btn-close-gm02-assign').addEventListener('click', closeGM02Assign);
    $('btn-cancel-gm02-assign').addEventListener('click', closeGM02Assign);
    $('gm02-assign-modal').addEventListener('click', (e) => {
      if (e.target === $('gm02-assign-modal')) closeGM02Assign();
    });

    $('form-gm02-assign').addEventListener('submit', (e) => {
      e.preventDefault();
      const bm = state.gmBMRoster.find((m) => m.id === state.gm02AssignBMId);
      if (!bm) return;

      const targetBranchId = $('gm02-assign-branch-select').value;
      const targetBranch = state.gmBranches.find((b) => b.id === targetBranchId && !b.bmId);

      if (!targetBranch) {
        $('gm02-assign-branch-select').classList.add('input-error');
        $('err-gm02-assign-branch').classList.remove('hidden');
        return;
      }

      // Enforce 1 BM = 1 Cabang: release previous branch if mutating an active BM
      let originCode = 'Standby';
      const wasMutasi = Boolean(bm.branchId);
      if (bm.branchId) {
        const prevBranch = state.gmBranches.find((b) => b.id === bm.branchId);
        if (prevBranch) {
          originCode = prevBranch.code;
          prevBranch.bmId = null;
          prevBranch.unassignedTitle = 'Relokasi Internal BM';
          prevBranch.unassignedSub = `Prev: ${bm.id}`;
        }
      }

      // Enforce 1 Cabang = 1 BM: bind target branch & BM together
      targetBranch.bmId = bm.id;
      bm.status = 'Bertugas';
      bm.branchId = targetBranch.id;
      bm.rosterBranchLabel = targetBranch.name;

      // Record in Audit Trail
      state.gmBMAuditLogs.unshift({
        date: '24 Okt 2024',
        time: '09:42',
        bmName: bm.name.split(',')[0].trim(),
        bmId: bm.id,
        mutation: `${originCode} → ${targetBranch.code}`,
        skStatus: wasMutasi ? 'SK Mutasi Aktif' : 'SK Aktif',
        auth: 'GM.Hermanto'
      });

      closeGM02Assign();
      renderGM02View();

      // Exact required confirmation copy for BM assignment
      showGreenSuccessModal(
        'Berhasil menugaskan Branch Manager',
        'Kembali ke Manajemen SDM & BM',
        'manajemen-sdm'
      );
    });

    // Green Success Confirmation Modal OK Button
    $('btn-gm-green-success-ok').addEventListener('click', () => {
      $('gm-green-success-modal').classList.add('hidden');
      if (state.greenSuccessTargetMenu) {
        state.role = state.greenSuccessTargetRole || state.role;
        state.activeMenu = state.greenSuccessTargetMenu;
        renderShell();
      }
    });

    /* ======================================================================
       GM05 (LAPORAN KERUSAKAN ALAT) & GM06 (IDE & MASUKAN CABANG) BINDINGS
       ====================================================================== */

    // Sub-tab Switching inside Laporan & Permintaan
    document.querySelectorAll('[data-gm-laporan-tab]').forEach((btn) => {
      btn.addEventListener('click', () => {
        state.gmLaporanTab = btn.getAttribute('data-gm-laporan-tab');
        renderGMLaporanView();
      });
    });

    // GM05 Ticket Search
    $('gm05-search-input').addEventListener('input', (e) => {
      state.gm05Search = e.target.value;
      renderGM05Tab();
    });

    // GM05 Radio Decision Cards (Disetujui vs Ditolak)
    document.querySelectorAll('[data-gm05-decision]').forEach((btn) => {
      btn.addEventListener('click', () => {
        state.gm05DecisionChoice = btn.getAttribute('data-gm05-decision');
        syncGM05DecisionChoiceUI();
      });
    });

    // GM05 Live Clear Error on Input
    $('gm05-input-estimasi').addEventListener('input', () => {
      $('gm05-input-estimasi').classList.remove('input-error');
      $('err-gm05-estimasi').classList.add('hidden');
    });
    $('gm05-input-target-date').addEventListener('change', () => {
      $('gm05-input-target-date').classList.remove('input-error');
      $('err-gm05-target-date').classList.add('hidden');
    });
    $('gm05-input-catatan').addEventListener('input', () => {
      $('gm05-input-catatan').classList.remove('input-error');
      $('err-gm05-catatan').classList.add('hidden');
    });

    // GM05 Reset Decision Form
    $('btn-gm05-reset').addEventListener('click', () => {
      const selectedTicket = state.damageReports.find(
        (r) => r.id === state.gm05SelectedId
      );
      if (selectedTicket) {
        state.gm05DecisionChoice = selectedTicket.defaultDecision || 'Disetujui';
        $('gm05-input-estimasi').value = selectedTicket.defaultEstimate || '';
        $('gm05-input-target-date').value = selectedTicket.defaultTargetDate || '';
        $('gm05-input-catatan').value = selectedTicket.defaultNote || '';
        clearGM05ValidationErrors();
        syncGM05DecisionChoiceUI();
        showToast(`Formulir keputusan untuk ${selectedTicket.id} direset.`);
      }
    });

    // GM05 Attachment Preview Modal Close
    const closeGM05AttModal = () => $('gm05-attachment-modal').classList.add('hidden');
    $('btn-close-gm05-att').addEventListener('click', closeGM05AttModal);
    $('btn-ok-gm05-att').addEventListener('click', closeGM05AttModal);
    $('gm05-attachment-modal').addEventListener('click', (e) => {
      if (e.target === $('gm05-attachment-modal')) closeGM05AttModal();
    });

    // GM05 Submit Decision Form
    $('form-gm05-decision').addEventListener('submit', (e) => {
      e.preventDefault();
      const ticket = state.damageReports.find(
        (r) => r.id === state.gm05SelectedId
      );
      if (!ticket) return;

      const decision = state.gm05DecisionChoice;
      const estimasi = $('gm05-input-estimasi').value.trim();
      const targetDate = $('gm05-input-target-date').value;
      const catatan = $('gm05-input-catatan').value.trim();

      clearGM05ValidationErrors();

      if (decision === 'Disetujui') {
        let valid = true;
        if (estimasi.length < 2) {
          $('gm05-input-estimasi').classList.add('input-error');
          $('err-gm05-estimasi').classList.remove('hidden');
          valid = false;
        }
        if (!targetDate) {
          $('gm05-input-target-date').classList.add('input-error');
          $('err-gm05-target-date').classList.remove('hidden');
          valid = false;
        }
        if (!valid) {
          showToast(
            'Mohon lengkapi Estimasi Kedatangan dan Tanggal Target Selesai.',
            'error'
          );
          return;
        }

        ticket.status = 'Disetujui';
        ticket.decision = 'Disetujui';
        ticket.estimatedArrival = estimasi;
        ticket.targetDate = targetDate;
        ticket.bmEstimateSub = null;
        ticket.gmNote = catatan;
        ticket.gmDecidedBy = 'By: D. Hermanto (GM) · 24 Okt 09:45';
        ticket.timeline.push({
          tag: 'Approved',
          tone: 'approved',
          text: `Disetujui oleh GM D. Hermanto — Target selesai ${formatShortDateID(targetDate, true)} (${estimasi}).`,
          time: '24 Okt 2024 · 09:45:12'
        });
      } else {
        // Ditolak: Catatan / Arahan GM is strictly required
        if (catatan.length < 4) {
          $('gm05-input-catatan').classList.add('input-error');
          $('err-gm05-catatan').classList.remove('hidden');
          showToast(
            'Catatan / Arahan GM wajib diisi sebagai arahan untuk Branch Manager.',
            'error'
          );
          return;
        }

        ticket.status = 'Ditolak';
        ticket.decision = 'Ditolak';
        ticket.estimatedArrival = '';
        ticket.targetDate = '';
        ticket.bmEstimateSub = null;
        ticket.gmNote = catatan;
        ticket.gmDecidedBy = 'By: D. Hermanto (GM) · 24 Okt 09:45';
        ticket.timeline.push({
          tag: 'Rejected',
          tone: 'rejected',
          text: `Ditolak oleh GM D. Hermanto — Arahan BM: ${catatan}`,
          time: '24 Okt 2024 · 09:45:12'
        });
      }

      state.gm05FormLoadedForId = ticket.id;
      renderGMLaporanView();
      showGreenSuccessModal(
        'Berhasil mengirim keputusan',
        'Kembali ke Daftar Laporan',
        'laporan-permintaan'
      );
    });

    // GM06 Category Filter Pills, Search & Status Filter
    document.querySelectorAll('[data-gm06-cat]').forEach((btn) => {
      btn.addEventListener('click', () => {
        state.gm06Category = btn.getAttribute('data-gm06-cat');
        renderGM06Tab();
      });
    });

    $('gm06-search-input').addEventListener('input', (e) => {
      state.gm06Search = e.target.value;
      renderGM06Tab();
    });

    $('gm06-status-filter').addEventListener('change', (e) => {
      state.gm06StatusFilter = e.target.value;
      renderGM06Tab();
    });

    // GM06 Status Radio Pills (Diterima, Ditolak, Ditanggapi)
    document.querySelectorAll('[data-gm06-reply-status]').forEach((btn) => {
      btn.addEventListener('click', () => {
        state.gm06ReplyStatusChoice = btn.getAttribute('data-gm06-reply-status');
        syncGM06ReplyStatusPills();
      });
    });

    $('gm06-input-reply').addEventListener('input', () => {
      $('gm06-input-reply').classList.remove('input-error');
      $('err-gm06-reply').classList.add('hidden');
    });

    // GM06 Save Draft Button
    $('btn-gm06-save-draft').addEventListener('click', () => {
      const idea = state.branchIdeas.find((i) => i.id === state.gm06SelectedId);
      if (!idea) return;
      idea.selectedReplyStatus = state.gm06ReplyStatusChoice;
      idea.draftReplyText = $('gm06-input-reply').value.trim();
      showToast(
        `Draf tanggapan untuk ${idea.id} berhasil disimpan sementara.`,
        'success'
      );
    });

    // GM06 Submit Reply & Status to BM
    $('form-gm06-reply').addEventListener('submit', (e) => {
      e.preventDefault();
      const idea = state.branchIdeas.find((i) => i.id === state.gm06SelectedId);
      if (!idea) return;

      const replyText = $('gm06-input-reply').value.trim();
      if (replyText.length < 4) {
        $('gm06-input-reply').classList.add('input-error');
        $('err-gm06-reply').classList.remove('hidden');
        showToast(
          'Mohon tuliskan tanggapan atau balasan GM terlebih dahulu.',
          'error'
        );
        return;
      }

      const chosenStatus = state.gm06ReplyStatusChoice;
      idea.status = chosenStatus;
      idea.selectedReplyStatus = chosenStatus;
      idea.gmReplyText = replyText;
      idea.draftReplyText = '';
      idea.respondedAt = '24 Okt 2024 · 09:46 WIB';
      idea.history.push({
        ts: '24 Okt 2024 · 09:46 WIB',
        text: `Status diperbarui GM menjadi ${chosenStatus} — "${replyText}"`
      });

      state.gm06FormLoadedForId = idea.id;
      renderGMLaporanView();
      showGreenSuccessModal(
        'Berhasil mengirim tanggapan',
        'Kembali ke Daftar Ide',
        'laporan-permintaan',
        'GM'
      );
    });

    /* ======================================================================
       BM05 (LAPORAN KERUSAKAN ALAT) & BM06 (IDE & MASUKAN CABANG) BINDINGS
       ====================================================================== */

    // Sub-tab Switching inside BM Laporan Cabang
    document.querySelectorAll('[data-bm-laporan-tab]').forEach((btn) => {
      btn.addEventListener('click', () => {
        state.bmLaporanTab = btn.getAttribute('data-bm-laporan-tab');
        renderBMLaporanView();
      });
    });

    // BM05 Urgency Filter Pills & Search Input
    document.querySelectorAll('[data-bm05-urgency]').forEach((btn) => {
      btn.addEventListener('click', () => {
        state.bm05UrgencyFilter = btn.getAttribute('data-bm05-urgency');
        state.bm05Page = 1;
        renderBM05Tab();
      });
    });

    $('bm05-search-input').addEventListener('input', (e) => {
      state.bm05Search = e.target.value;
      state.bm05Page = 1;
      renderBM05Tab();
    });

    // BM05 Open & Close Create Damage Report Modal
    $('btn-bm05-open-modal').addEventListener('click', openBM05CreateModal);

    const closeBM05Modal = () => $('bm05-report-modal').classList.add('hidden');
    $('btn-close-bm05-modal').addEventListener('click', closeBM05Modal);
    $('bm05-report-modal').addEventListener('click', (e) => {
      if (e.target === $('bm05-report-modal')) closeBM05Modal();
    });

    $('btn-bm05-reset').addEventListener('click', () => {
      resetBM05ModalFields();
      showToast('Formulir laporan kerusakan direset.');
    });

    $('bm05-input-tanggal').addEventListener('change', () => {
      $('bm05-input-tanggal').classList.remove('input-error');
      $('err-bm05-tanggal').classList.add('hidden');
    });
    $('bm05-input-alat').addEventListener('input', () => {
      $('bm05-input-alat').classList.remove('input-error');
      $('err-bm05-alat').classList.add('hidden');
    });
    $('bm05-input-kronologi').addEventListener('input', () => {
      $('bm05-input-kronologi').classList.remove('input-error');
      $('err-bm05-kronologi').classList.add('hidden');
    });

    $('bm05-input-foto').addEventListener('change', (e) => {
      const file = e.target.files && e.target.files[0];
      if (!file) return;
      const sizeStr =
        file.size >= 1024 * 1024
          ? `${(file.size / (1024 * 1024)).toFixed(1)} MB`
          : `${Math.max(1, Math.round(file.size / 1024))} KB`;
      state.bm05PendingFile = { name: file.name, size: sizeStr };
      $('bm05-file-label').textContent = `${file.name} · ${sizeStr}`;
    });

    // BM05 Submit New Damage Report -> Unshift to Unified state.damageReports (Synced to GM05)
    $('form-bm05-damage').addEventListener('submit', (e) => {
      e.preventDefault();

      const reportId = $('bm05-input-id').value.trim();
      const tglISO = $('bm05-input-tanggal').value;
      const rawAlat = $('bm05-input-alat').value.trim();
      const urgShort = $('bm05-input-urgensi').value || 'Tinggi';
      const kronologi = $('bm05-input-kronologi').value.trim();

      let valid = true;
      const toggleFieldErr = (f, isBad) => {
        $(`bm05-input-${f}`).classList.toggle('input-error', isBad);
        $(`err-bm05-${f}`).classList.toggle('hidden', !isBad);
        if (isBad) valid = false;
      };

      toggleFieldErr('tanggal', !tglISO);
      toggleFieldErr('alat', rawAlat.length < 3);
      toggleFieldErr('kronologi', kronologi.length < 6);

      if (!valid) {
        showToast('Mohon lengkapi seluruh field wajib bertanda (*).', 'error');
        return;
      }

      const activeBranch = getActiveBMBranchProfile();
      const seqNum = state.nextDamageSeq;
      state.nextDamageSeq += 1;

      const parsedEquip = parseEquipmentAndSerial(
        rawAlat,
        activeBranch.codePrefix,
        seqNum
      );
      const shortBranchName = activeBranch.name.replace(/^Cabang\s+/i, 'Cab. ');
      const dateShortLabel = formatShortDateID(tglISO, true);
      const attName = state.bm05PendingFile
        ? state.bm05PendingFile.name
        : `Lampiran_${reportId.replace('#', '')}.jpg`;
      const attSize = state.bm05PendingFile
        ? state.bm05PendingFile.size
        : '1.7 MB';

      const newReport = {
        id: reportId,
        bmOrder: -seqNum, // Places newest BM submission at the very top of BM05 table
        status: 'Pending Review',
        branchShort: shortBranchName,
        branchFull: activeBranch.name,
        reportDateISO: tglISO,
        dateShort: dateShortLabel,
        submittedAt: `${dateShortLabel} · 09:48 WIB`,
        equipmentName: parsedEquip.equipmentName,
        cardTitle: `${parsedEquip.equipmentName} – Laporan Cabang`,
        serialNumber: parsedEquip.serialNumber,
        reporterName: 'Mulyono',
        reporterFull: 'Mulyono (BM)',
        urgencyLevel: urgShort,
        urgency: `Urgensi ${urgShort}`,
        excerpt:
          kronologi.length > 115
            ? `${kronologi.slice(0, 112)}...`
            : kronologi,
        attachmentName: attName,
        attachmentSize: attSize,
        attachmentCaption: `Dokumentasi kerusakan ${parsedEquip.equipmentName} (SER: ${parsedEquip.serialNumber}) dari ${activeBranch.name}.`,
        chronology: kronologi,
        zoneImpact: `Zona alat: Area Operasional ${activeBranch.name} · Status: Menunggu Otorisasi GM`,
        vendorName: 'Vendor Teknis Rekanan Gladius',
        slaNote: 'Sesuai evaluasi tingkat urgensi cabang.',
        decision: 'Disetujui',
        estimatedArrival: '5 Hari Kerja (Vendor Resmi)',
        targetDate: tglISO,
        bmEstimateSub: null,
        gmNote: '',
        bmPendingNote:
          'Menunggu telaah GM. Laporan kerusakan baru dari cabang telah masuk ke antrean otorisasi General Manager.',
        gmDecidedBy: null,
        defaultDecision: 'Disetujui',
        defaultEstimate: '5 Hari Kerja (Vendor Resmi)',
        defaultTargetDate: tglISO,
        defaultNote: '',
        timeline: [
          {
            tag: 'Incoming',
            tone: '',
            text: `Laporan dibuat oleh BM Mulyono (${reportId})`,
            time: `${dateShortLabel} · 09:48:00`
          },
          {
            tag: 'Verified',
            tone: 'verified',
            text: `Data unit ${parsedEquip.serialNumber} & lampiran tercatat oleh sistem.`,
            time: `${dateShortLabel} · 09:48:05`
          },
          {
            tag: 'Routed',
            tone: '',
            text: 'Tiket masuk ke antrean GM Otorisasi (D. Hermanto).',
            time: `${dateShortLabel} · 09:48:10`
          }
        ]
      };

      // Unshift into shared state.damageReports so it appears at top of BOTH BM05 and GM05!
      state.damageReports.unshift(newReport);
      state.bm05UrgencyFilter = 'Semua';
      state.bm05Search = '';
      $('bm05-search-input').value = '';
      state.bm05Page = 1;

      // Auto-focus new ticket in GM05 queue for seamless demo testing
      state.gm05SelectedId = newReport.id;
      state.gm05FormLoadedForId = null;

      closeBM05Modal();
      renderBMLaporanView();
      showGreenSuccessModal(
        'Berhasil mengirim laporan kerusakan',
        'Kembali ke Laporan Kerusakan',
        'laporan-cabang',
        'BM'
      );
    });

    // BM06 Form Live Validation & File Upload
    ['kategori', 'judul', 'latar', 'uraian'].forEach((f) => {
      const evtName = f === 'kategori' ? 'change' : 'input';
      $(`bm06-input-${f}`).addEventListener(evtName, () => {
        $(`bm06-input-${f}`).classList.remove('input-error');
        $(`err-bm06-${f}`).classList.add('hidden');
      });
    });

    $('bm06-input-file').addEventListener('change', (e) => {
      const file = e.target.files && e.target.files[0];
      if (!file) return;
      const sizeStr =
        file.size >= 1024 * 1024
          ? `${(file.size / (1024 * 1024)).toFixed(1)} MB`
          : `${Math.max(1, Math.round(file.size / 1024))} KB`;
      state.bm06PendingFile = { name: file.name, size: sizeStr };
      $('bm06-file-label').textContent = `Terpilih: ${file.name} (${sizeStr})`;
    });

    $('btn-bm06-reset').addEventListener('click', () => {
      resetBM06FormFields();
      showToast('Formulir pengajuan ide & masukan direset.');
    });

    // BM06 Submit New Idea -> Unshift to Unified state.branchIdeas (Synced to GM06)
    $('form-bm06-idea').addEventListener('submit', (e) => {
      e.preventDefault();

      const kategori = $('bm06-input-kategori').value;
      const judul = $('bm06-input-judul').value.trim();
      const latar = $('bm06-input-latar').value.trim();
      const uraian = $('bm06-input-uraian').value.trim();

      let valid = true;
      const setIdeaErr = (f, isBad) => {
        $(`bm06-input-${f}`).classList.toggle('input-error', isBad);
        $(`err-bm06-${f}`).classList.toggle('hidden', !isBad);
        if (isBad) valid = false;
      };

      setIdeaErr('kategori', !kategori);
      setIdeaErr('judul', judul.length < 4);
      setIdeaErr('latar', latar.length < 6);
      setIdeaErr('uraian', uraian.length < 6);

      if (!valid) {
        showToast(
          'Mohon lengkapi seluruh kolom wajib bertanda (*) sebelum dikirim.',
          'error'
        );
        return;
      }

      const activeBranch = getActiveBMBranchProfile();
      const ideaId = `IDE-2024-${String(state.nextIdeaSeq).padStart(3, '0')}`;
      state.nextIdeaSeq += 1;

      const shortBranch = activeBranch.name.replace(/^Cabang\s+/i, 'Cab. ');
      const cleanBranchName = activeBranch.name.replace(/^Cabang\s+/i, '');

      const newIdea = {
        id: ideaId,
        branchShort: shortBranch,
        branchName: cleanBranchName,
        status: 'Belum Dibalas',
        cardTitle: judul.toUpperCase(),
        detailTitle: judul,
        excerpt:
          latar.length > 115 ? `${latar.slice(0, 112)}...` : latar,
        reporterName: 'Mulyono',
        reporterFull: 'Mulyono (BM)',
        category: kategori,
        dateShort: '24 Okt 2024',
        submittedAt: '24 Okt 2024, 09:50 WIB',
        attachmentName: state.bm06PendingFile
          ? state.bm06PendingFile.name
          : null,
        descriptionParagraphs: [
          `Latar Belakang: ${latar}`,
          `Usulan & Manfaat: ${uraian}`
        ],
        selectedReplyStatus: 'Ditanggapi',
        gmReplyText: '',
        draftReplyText: '',
        respondedAt: null,
        history: [
          {
            ts: '24 Okt 2024 · 09:50 WIB',
            text: `Ide dikirim oleh BM Mulyono (${activeBranch.name}).`
          },
          {
            ts: '24 Okt 2024 · 09:50 WIB',
            text: 'Status: Belum dibalas. Menunggu respons GM.'
          }
        ]
      };

      state.branchIdeas.unshift(newIdea);

      // Select newly submitted idea in GM06 for instant review when switching to GM
      state.gm06SelectedId = newIdea.id;
      state.gm06FormLoadedForId = null;

      resetBM06FormFields();
      renderBMLaporanView();
      showGreenSuccessModal(
        'Berhasil mengirim ide & masukan',
        'Kembali ke Ide & Masukan',
        'laporan-cabang',
        'BM'
      );
    });

    // BM06 Open & Close Riwayat Pengajuan Modal (Both Header Button & Q4 Card Button)
    $('btn-bm06-open-history-top').addEventListener('click', openBM06HistoryModal);
    $('btn-bm06-open-history-card').addEventListener('click', openBM06HistoryModal);

    const closeBM06History = () => $('bm06-history-modal').classList.add('hidden');
    $('btn-close-bm06-history').addEventListener('click', closeBM06History);
    $('btn-ok-bm06-history').addEventListener('click', closeBM06History);
    $('bm06-history-modal').addEventListener('click', (e) => {
      if (e.target === $('bm06-history-modal')) closeBM06History();
    });

    document.querySelectorAll('[data-bm06-hist-filter]').forEach((btn) => {
      btn.addEventListener('click', () => {
        state.bm06HistoryFilter = btn.getAttribute('data-bm06-hist-filter');
        renderBM06HistoryList();
      });
    });
  }

  /* ------------------------------------------------------------------------
     10. INITIALIZE APP
     ------------------------------------------------------------------------ */
  document.addEventListener('DOMContentLoaded', () => {
    bindEvents();
    renderShell();
  });
})();
