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
      { id: 'manajemen-sdm', label: 'Manajemen SDM / BM' },
      { id: 'laporan-permintaan', label: 'Laporan & Permintaan' }
    ],
    BM: [
      { id: 'monitoring', label: 'Monitoring Member' },
      { id: 'manajemen-program', label: 'Manajemen Program' },
      { id: 'popularitas-cabang', label: 'Popularitas Cabang' },
      { id: 'laporan-cabang', label: 'Laporan Cabang' }
    ]
  };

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
      name: 'Dean Dwi',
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
      name: 'Harlan Fadhilah',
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
    uploadedPhotoDataUrl: null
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
    const viewBM = $('view-bm-monitoring');
    const viewBMReg = $('view-bm-pendaftaran');
    const viewSec = $('view-secondary-module');

    viewGM.classList.add('hidden');
    viewBM.classList.add('hidden');
    viewBMReg.classList.add('hidden');
    viewSec.classList.add('hidden');

    if (state.activeMenu !== 'monitoring') {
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
    // Smart shortcut: "Manajemen Cabang" in GM can open AC2 Perbandingan Antar Cabang directly or secondary view
    if (state.role === 'GM' && menuId === 'manajemen-cabang') {
      state.activeMenu = 'monitoring';
      state.gmTab = 'perbandingan';
      renderShell();
      showToast('Membuka Perbandingan & Manajemen Antar Cabang');
      return;
    }
    state.activeMenu = menuId;
    if (menuId === 'monitoring' && state.role === 'BM') {
      state.bmView = 'monitoring';
    }
    renderShell();
  }

  function renderSecondaryModule() {
    const item = SIDEBAR_MENUS[state.role].find((m) => m.id === state.activeMenu);
    const bmName = getActiveBMBranchProfile().name.toUpperCase();
    $('sec-module-role').textContent =
      state.role === 'GM' ? 'GENERAL MANAGER · MODUL SISTEM' : `BRANCH MANAGER · ${bmName}`;
    $('sec-module-title').textContent = item ? item.label : 'Modul Sistem';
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
        state.role = 'BM';
        state.activeMenu = 'monitoring';
        state.bmBranchId = bId;
        if (state.bmView === 'pendaftaran') {
          state.bmView = 'monitoring';
        }
        renderShell();
        showToast(`Menampilkan Monitoring Member ${getActiveBMBranchProfile().name}.`);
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
  }

  /* ------------------------------------------------------------------------
     10. INITIALIZE APP
     ------------------------------------------------------------------------ */
  document.addEventListener('DOMContentLoaded', () => {
    bindEvents();
    renderShell();
  });
})();
