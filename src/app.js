const API_BASE = '/.netlify/functions';
const GOOGLE_MAPS_SCRIPT_ID = 'google-maps-sdk';
const UPLOAD_IDLE_TEXT = 'Opsional, tapi sangat membantu reviewer';
const LANGUAGE_STORAGE_KEY = 'colokkan_language';
const TRANSLATIONS = {
    id: {
        title: 'co.lok.kan | Temukan Workspace Terbaik di Jakarta',
        description: 'co.lok.kan — temukan coworking space, kafe, dan workspace terbaik di Jakarta. Cek WiFi speed, ketersediaan colokan, dan noise level sebelum datang.',
        searchPlaceholder: 'Cari area atau nama kafe...',
        filter: 'Filter',
        breakerLabel: 'colokan di {spots} spot',
        breakerNote: 'Perkiraan dari catatan colokan tiap spot yang lolos filter · {verified} punya laporan yang disetujui. Bukan sensor langsung.',
        breakerNoteSeed: 'Perkiraan dari catatan awal tiap spot yang lolos filter. Belum ada laporan komunitas yang disetujui. Bukan sensor langsung.',
        resetFilters: 'Hapus filter dan pencarian',
        breakerEmpty: 'Tidak ada spot yang lolos filter.',
        breakerScale: '1 kotak = {n} colokan · {lit} dari {boxes} kotak terang, lolos filter',
        breakerScaleRounded: '1 kotak = {n} colokan · {boxes} kotak, dibulatkan ke atas · {lit} terang, lolos filter',
        filterWifi: 'WiFi >50 Mbps',
        filterPlugs: 'Colokan melimpah',
        filterNoise: 'Zona tenang',
        mapTab: 'Kawasan',
        listTab: 'Daftar',
        modeLabel: 'Mode kerja',
        modeFocus: 'Fokus',
        modeMeeting: 'Meeting',
        modeVibe: 'Ngopi santai',
        modeAll: 'Semua',
        bestMatchLabel: 'Pilihan terbaik sekarang',
        goNowLabel: 'Berangkat sekarang',
        goNowTitle: 'Mencari spot terbaik buat sekarang...',
        goNowMeta: 'Ramalan jam ramai, tingkat yakin, dan mode kerja dipadukan di sini.',
        goNowCopy: 'Nyalakan lokasi supaya ranking ini bisa mempertimbangkan jarak tempuh juga.',
        goNowScore: 'Skor berangkat',
        goNowOpen: 'Lihat spot',
        goNowUseLocation: 'Pakai lokasi',
        goNowNeedLocation: 'Lokasi belum aktif',
        goNowNoResult: 'Belum ada spot yang layak buat sekarang',
        goNowNoResultMeta: 'Coba ganti mode atau longgarkan filter.',
        goNowDistanceKm: '{distance} km',
        goNowEta: '{minutes} menit jalan',
        goNowTravelUnknown: 'jarak belum dihitung',
        goNowUseLocationBusy: 'Mengambil lokasi...',
        goNowUseLocationDenied: 'Lokasi ditolak. Urutan kembali memakai mode kerja dan ramalan saja.',
        goNowUseLocationReady: 'Lokasi aktif. Pilihan berangkat sekarang ikut menghitung jarak.',
        openRecommendation: 'Buka rekomendasi',
        matchScore: 'Skor kecocokan',
        mapEyebrow: 'Mode peta',
        mapTitle: 'Radar perkiraan, bukan peta jalan.',
        mapEnabled: 'Titik spot tetap dari catatan komunitas.',
        bestMatchEmptyTitle: 'Belum ada spot yang cocok',
        bestMatchEmptyMeta: 'Longgarkan filter atau ganti mode kerja.',
        bestMatchEmptyReason: 'Sistem belum nemu kandidat yang layak buat mode ini.',
        bestMatchReason: '{mode}: {bits}.',
        detailBack: '← Kembali ke radar',
        detailVitals: 'Kondisi kerja',
        detailInfo: 'Info',
        detailHours: 'Cek jam operasional terbaru di Maps',
        detailOpenMaps: 'Buka di Maps',
        detailVibe: 'Vibe interior',
        detailVerification: 'Verifikasi komunitas',
        detailForecast: 'Ramalan kerja',
        forecastBestLabel: 'Jam terbaik',
        forecastAvoidLabel: 'Jam rawan',
        forecastNowLabel: 'Sekarang',
        forecastNeedsData: 'Belum cukup data',
        forecastSeedOnly: 'Baru data awal',
        forecastGood: 'Aman buat kerja',
        forecastMixed: 'Masih oke, tapi naik turun',
        forecastRisky: 'Rawan ganggu fokus',
        forecastCopy: 'Ramalan makin tajam setelah laporan yang disetujui tersebar di jam yang berbeda.',
        forecastReportsTail: '{count} laporan disetujui.',
        freshness: 'Kesegaran data',
        confidence: 'Tingkat yakin',
        confidencePending: 'Belum ada',
        forecastBits: 'ramalan {score}/100',
        approvedReports: 'Laporan disetujui',
        noApprovedReports: '• Belum ada laporan yang lolos review.',
        contributeTitle: 'Tambah laporan',
        contributeCafe: 'Pilih spot',
        contributeReporter: 'Nama pelapor',
        contributeWifi: 'Hasil speedtest (Mbps)',
        contributeObservedAt: 'Waktu kondisi ini kamu lihat',
        contributeScreenshot: 'Upload screenshot speedtest',
        contributePlugs: 'Ketersediaan colokan',
        contributeNoise: 'Tingkat kebisingan',
        listHeadNoise: 'Bising 1-5',
        listHeadNoiseHint: '1 tenang, 5 ramai',
        listNoteSeed: 'Belum ada spot yang diverifikasi langsung.',
        listNoteScale: 'Bising: 1 tenang, 5 ramai.',
        listNote: '{verified} dari {spots} spot sudah diverifikasi langsung.',
        plugsUnit: 'colokan',
        detailFit: 'Skor kerja {score}/100 untuk mode {mode}',
        detailNoiseLabel: 'Kebisingan',
        contributeNotes: 'Catatan reviewer',
        contributeSubmit: 'Kirim laporan',
        profileBack: '← Kembali',
        profileTitle: 'Profil kamu',
        profileAchievements: 'Pencapaian',
        profileActivity: 'Aktivitas terbaru',
        adminModeTitle: 'Mode reviewer',
        adminModeCopy: 'Masuk pakai admin token untuk approve atau reject laporan.',
        adminOpen: 'Buka review',
        emptyList: 'Tidak ada spot yang cocok. Coba longgarkan filter atau ganti mode kerja.',
        emptyRadar: 'Belum ada titik yang lolos filter untuk dirender di radar.',
        emptyArea: 'Belum ada kawasan yang lolos filter sekarang.',
        noLiveVerification: 'Belum diverifikasi langsung',
        verifiedToday: 'Diverifikasi hari ini',
        verifiedYesterday: 'Diverifikasi kemarin',
        verifiedDaysAgo: 'Diverifikasi {days} hari lalu',
        staleDaysAgo: 'Agak lama, {days} hari lalu',
        recheckDaysAgo: 'Perlu dicek ulang, {days} hari lalu',
        noFitSpot: 'Belum ada spot yang cocok',
        fitMeta: '{neighborhood} · {reports} laporan disetujui',
        fitMetaSeed: '{neighborhood}',
        confidenceBits: 'tingkat yakin {score}/100',
        reportsApproved: '{count} laporan disetujui',
        avgConfidence: 'tingkat yakin rata-rata {score}/100',
        topScore: 'Teratas {score}',
        lookTopSpot: 'Lihat spot terbaik',
        bestMatchLegend: 'pilihan terbaik',
        otherSpotsLegend: 'spot lain',
        markerSizeLegend: 'ukuran titik = tingkat yakin',
        west: 'BARAT',
        east: 'TIMUR',
        north: 'UTARA',
        northArrow: '↑ UTARA',
        south: 'SELATAN',
        slot_weekday_morning: 'hari kerja pagi',
        slot_weekday_lunch: 'hari kerja siang',
        slot_weekday_afternoon: 'hari kerja sore',
        slot_weekday_evening: 'hari kerja malam',
        slot_weekend_morning: 'akhir pekan pagi',
        slot_weekend_lunch: 'akhir pekan siang',
        slot_weekend_afternoon: 'akhir pekan sore',
        slot_weekend_evening: 'akhir pekan malam',
        listAria: 'Daftar spot kerja',
        areaAria: 'Ringkasan kawasan',
        chooseCafeFirst: 'Pilih spot dulu. Kalau enggak, reviewer bingung mau nilai yang mana.',
        backendNeededSubmit: 'Submit live butuh `netlify dev` atau deploy Netlify. Preview Python ini pakai seed fallback dulu.',
        submitting: 'Mengirim laporan ke antrean review...',
        submitSuccess: 'Laporan masuk antrean review. Begitu lolos, skor spot akan ikut update.',
        uploadReady: 'Screenshot siap: {name}',
        uploadFailed: 'Upload gagal dibaca. Coba pilih file lain.',
        noBackendActivity: '• Belum ada aktivitas live yang ditarik dari backend.',
        topSpotActivity: '• Spot paling meyakinkan sekarang: {name} ({score}/100).',
        topSpotActivitySeed: '• Pilihan teratas sekarang: {name}. Belum ada laporan yang disetujui untuk spot ini.',
        adminNeedLogin: 'Reviewer belum login. Buka review lalu masukkan admin token.',
        adminEmptyQueue: 'Antrean bersih. Belum ada laporan pending sekarang.',
        adminNeedBackend: 'Reviewer mode butuh `netlify dev` atau deploy Netlify aktif.',
        reviewNeedBackend: 'Review hanya jalan kalau backend Netlify Functions aktif.',
        loadingQueue: 'Mengambil antrean review...',
        queueReady: 'Antrean siap. {count} laporan pending.',
        adminPrompt: 'Masukkan admin review token',
        rejectPrompt: 'Alasan reject singkat',
        approving: 'Approve laporan...',
        rejecting: 'Reject laporan...',
        approvedDone: 'Laporan berhasil di-approve.',
        rejectedDone: 'Laporan berhasil di-reject.',
        seedMessage1: '• {count} laporan disetujui, terakhir {freshness}.',
        seedMessage2: '• Tingkat yakin {score}/100. Kalau datanya mulai lama, spot ini otomatis turun peringkat.',
        needFirstReport: '• Masih pakai data awal. Spot ini butuh laporan pertama supaya peringkatnya makin bisa dipercaya.'
    },
    en: {
        title: 'co.lok.kan | Find The Best Workspace In Jakarta',
        description: 'co.lok.kan helps you find the best coworking spaces and cafes in Jakarta. Check WiFi speed, power outlets, and noise level before you go.',
        searchPlaceholder: 'Search by area or cafe name...',
        filter: 'Filter',
        breakerLabel: 'outlets across {spots} spots',
        breakerNote: 'Estimated from the outlet notes of each spot passing the filters · {verified} have approved reports. Not a live sensor.',
        breakerNoteSeed: 'Estimated from the starting notes of each spot passing the filters. No community reports approved yet. Not a live sensor.',
        resetFilters: 'Clear filters and search',
        breakerEmpty: 'No spot passes the filters.',
        breakerScale: '1 block = {n} outlets · {lit} of {boxes} blocks lit, passing filters',
        breakerScaleRounded: '1 block = {n} outlets · {boxes} blocks, rounded up · {lit} lit, passing filters',
        filterWifi: 'WiFi >50 Mbps',
        filterPlugs: 'Plenty of outlets',
        filterNoise: 'Quiet zone',
        mapTab: 'Map',
        listTab: 'List',
        modeLabel: 'Work mode',
        modeFocus: 'Focus',
        modeMeeting: 'Meeting',
        modeVibe: 'Coffee vibe',
        modeAll: 'All',
        bestMatchLabel: 'Best match right now',
        goNowLabel: 'Go now',
        goNowTitle: 'Finding the best spot for right now...',
        goNowMeta: 'Forecast, confidence, and work mode will be combined here.',
        goNowCopy: 'Turn on location so this ranking can factor in travel time too.',
        goNowScore: 'Departure score',
        goNowOpen: 'View spot',
        goNowUseLocation: 'Use location',
        goNowNeedLocation: 'Location is off',
        goNowNoResult: 'No strong spot for right now',
        goNowNoResultMeta: 'Try another mode or loosen the filters.',
        goNowDistanceKm: '{distance} km',
        goNowEta: '{minutes} min away',
        goNowTravelUnknown: 'distance not calculated yet',
        goNowUseLocationBusy: 'Getting location...',
        goNowUseLocationDenied: 'Location denied. Ranking is back to mode + forecast only.',
        goNowUseLocationReady: 'Location active. Go Now is now factoring travel distance.',
        openRecommendation: 'Open recommendation',
        matchScore: 'Match score',
        mapEyebrow: 'Map mode',
        mapTitle: 'Rough radar, not a street map.',
        mapEnabled: 'Spot pins still come from community notes.',
        bestMatchEmptyTitle: 'No matching spot yet',
        bestMatchEmptyMeta: 'Loosen the filters or switch work mode.',
        bestMatchEmptyReason: 'The system has not found a strong candidate for this mode.',
        bestMatchReason: '{mode}: {bits}.',
        detailBack: '← Back to radar',
        detailVitals: 'Work conditions',
        detailInfo: 'Info',
        detailHours: 'Check the latest opening hours in Maps',
        detailOpenMaps: 'Open in Maps',
        detailVibe: 'Interior vibe',
        detailVerification: 'Community verification',
        detailForecast: 'Work forecast',
        forecastBestLabel: 'Best time',
        forecastAvoidLabel: 'Risky time',
        forecastNowLabel: 'Right now',
        forecastNeedsData: 'Not enough data yet',
        forecastSeedOnly: 'Seed only',
        forecastGood: 'Safe for work',
        forecastMixed: 'Usable but mixed',
        forecastRisky: 'Risky for focus',
        forecastCopy: 'This forecast gets sharper once approved reports spread across different time windows.',
        forecastReportsTail: '{count} approved reports.',
        freshness: 'Freshness',
        confidence: 'Confidence',
        confidencePending: 'Not yet',
        forecastBits: 'forecast {score}/100',
        approvedReports: 'Approved reports',
        noApprovedReports: '• No approved reports yet.',
        contributeTitle: 'Submit a report',
        contributeCafe: 'Pick a spot',
        contributeReporter: 'Reporter name',
        contributeWifi: 'Speedtest result (Mbps)',
        contributeObservedAt: 'When did you observe this?',
        contributeScreenshot: 'Upload speedtest screenshot',
        contributePlugs: 'Outlet availability',
        contributeNoise: 'Noise level',
        listHeadNoise: 'Noise 1-5',
        listHeadNoiseHint: '1 quiet, 5 loud',
        listNoteSeed: 'No spot has been verified in person yet.',
        listNoteScale: 'Noise: 1 quiet, 5 loud.',
        listNote: '{verified} of {spots} spots verified in person.',
        plugsUnit: 'outlets',
        detailFit: 'Work score {score}/100 for {mode} mode',
        detailNoiseLabel: 'Noise',
        contributeNotes: 'Reviewer notes',
        contributeSubmit: 'Submit report',
        profileBack: '← Back',
        profileTitle: 'Your profile',
        profileAchievements: 'Achievements',
        profileActivity: 'Recent activity',
        adminModeTitle: 'Reviewer mode',
        adminModeCopy: 'Sign in with the admin token to approve or reject reports.',
        adminOpen: 'Open review',
        emptyList: 'No spots match the current filters. Loosen the filters or switch mode.',
        emptyRadar: 'No points match the current filters on the radar.',
        emptyArea: 'No area currently passes the filters.',
        noLiveVerification: 'No live verification yet',
        verifiedToday: 'Verified today',
        verifiedYesterday: 'Verified yesterday',
        verifiedDaysAgo: 'Verified {days} days ago',
        staleDaysAgo: 'Slightly stale, {days} days ago',
        recheckDaysAgo: 'Needs recheck, {days} days ago',
        noFitSpot: 'No matching spot yet',
        fitMeta: '{neighborhood} · {reports} approved reports',
        fitMetaSeed: '{neighborhood}',
        confidenceBits: 'confidence {score}/100',
        reportsApproved: '{count} approved reports',
        avgConfidence: 'avg confidence {score}/100',
        topScore: 'Top {score}',
        lookTopSpot: 'View top spot',
        bestMatchLegend: 'best match',
        otherSpotsLegend: 'other spots',
        markerSizeLegend: 'dot size = confidence',
        west: 'WEST',
        east: 'EAST',
        north: 'NORTH',
        northArrow: '↑ NORTH',
        south: 'SOUTH',
        slot_weekday_morning: 'weekday morning',
        slot_weekday_lunch: 'weekday lunch',
        slot_weekday_afternoon: 'weekday afternoon',
        slot_weekday_evening: 'weekday evening',
        slot_weekend_morning: 'weekend morning',
        slot_weekend_lunch: 'weekend lunch',
        slot_weekend_afternoon: 'weekend afternoon',
        slot_weekend_evening: 'weekend evening',
        listAria: 'List of work spots',
        areaAria: 'Area summary',
        chooseCafeFirst: 'Pick a spot first, otherwise the reviewer has no idea what you are reporting.',
        backendNeededSubmit: 'Live submission needs `netlify dev` or a deployed Netlify site. This Python preview stays on the seed fallback.',
        submitting: 'Sending report to the review queue...',
        submitSuccess: 'The report is now in the review queue. Once approved, the cafe score will update.',
        uploadReady: 'Screenshot ready: {name}',
        uploadFailed: 'The upload could not be read. Try another file.',
        noBackendActivity: '• No live backend activity loaded yet.',
        topSpotActivitySeed: '• Top pick right now: {name}. No approved reports for this spot yet.',
        topSpotActivity: '• Most trustworthy spot right now: {name} ({score}/100).',
        adminNeedLogin: 'Reviewer is not signed in yet. Open review and enter the admin token.',
        adminEmptyQueue: 'Queue is clean. No pending reports right now.',
        adminNeedBackend: 'Reviewer mode needs `netlify dev` or a deployed Netlify environment.',
        reviewNeedBackend: 'Review actions only work when Netlify Functions are active.',
        loadingQueue: 'Loading review queue...',
        queueReady: 'Queue ready. {count} pending reports.',
        adminPrompt: 'Enter admin review token',
        rejectPrompt: 'Short reject reason',
        approving: 'Approving report...',
        rejecting: 'Rejecting report...',
        approvedDone: 'Report approved.',
        rejectedDone: 'Report rejected.',
        seedMessage1: '• {count} approved reports, latest {freshness}.',
        seedMessage2: '• Confidence {score}/100. If the data gets stale, this spot automatically drops in rank.',
        needFirstReport: '• Still on the seed baseline. This spot needs its first live report to become trustworthy.'
    }
};
const WORK_MODES = {
    focus: {
        description: 'Cari spot yang paling aman buat deep work.',
        weights: { wifi: 0.45, plugs: 0.35, noise: 0.2 }
    },
    meeting: {
        description: 'Butuh internet stabil dan noise yang masih ketahan.',
        weights: { wifi: 0.4, plugs: 0.25, noise: 0.35 }
    },
    vibe: {
        description: 'Sedikit kompromi demi ambience yang enak.',
        weights: { wifi: 0.25, plugs: 0.15, noise: 0.6 }
    },
    all: {
        description: 'Mix paling seimbang.',
        weights: { wifi: 0.34, plugs: 0.33, noise: 0.33 }
    }
};

const seedCafes = (window.SEED_CAFES || []).map((cafe) => ({
    id: cafe.id,
    externalSeedId: cafe.id,
    name: cafe.name,
    lat: cafe.lat,
    lng: cafe.lng,
    neighborhood: cafe.neighborhood,
    wifi: cafe.wifi,
    plugs: cafe.plugs,
    noise: cafe.noise,
    rating: cafe.rating,
    address: cafe.address,
    confidenceScore: 18,
    reportCount: 0,
    forecastSummary: {},
    lastVerifiedAt: null,
    source: 'seed'
}));

let Cafes = [...seedCafes];
let currentTab = 'list';
let currentMode = 'focus';
const PLUGS_ID = {
    'very reliable': 'Sangat bisa diandalkan',
    'spaced out': 'Berjauhan',
    'plentiful': 'Melimpah',
    'reliable at benches': 'Andal di bangku panjang',
    'good at communal table': 'Banyak di meja bersama',
    'available indoors': 'Ada di dalam ruangan',
    'co-working standard': 'Standar co-working',
    'excellent': 'Sangat banyak',
    'good at long table': 'Banyak di meja panjang',
    'limited near walls': 'Terbatas, dekat dinding',
    'mixed availability': 'Kadang ada, kadang tidak',
    'plenty at most tables': 'Ada di hampir tiap meja'
};
const NOISE_ID = {
    'bustling': 'Ramai sekali',
    'chic/paced': 'Rapi, tempo pelan',
    'chill': 'Santai',
    'lively but large': 'Hidup tapi luas',
    'lively': 'Hidup',
    'mall buzz': 'Riuh mal',
    'moderate buzz': 'Agak riuh',
    'peaceful': 'Damai',
    'productive buzz': 'Riuh produktif',
    'quiet': 'Tenang',
    'quiet/chill': 'Tenang, santai',
    'vibrant': 'Meriah'
};

function displayPlugs(cafe) {
    const raw = cafe.plugs || '';
    if (currentLanguage !== 'id') return raw;
    return PLUGS_ID[raw.trim().toLowerCase()] || raw;
}

function displayNoise(cafe) {
    const raw = cafe.noise || '';
    if (currentLanguage !== 'id') return raw;
    return NOISE_ID[raw.trim().toLowerCase()] || raw;
}

function hasConfidence(cafe) {
    return (Number(cafe?.reportCount) || 0) > 0;
}

function hasForecast(cafe) {
    const slots = cafe?.forecastSummary?.slots;
    return Array.isArray(slots) && slots.length > 0;
}

let bestMatchCafe = null;
let searchQuery = '';
let selectedScreenshotDataUrl = '';
let publicConfig = null;
let publicConfigPromise = null;
let googleMap = null;
let googleMarkers = [];
let googleMapsLoadPromise = null;
let googleMapsAuthFailed = false;
let googleAdvancedMarkerClass = null;
let activeFilters = {
    wifi: false,
    plugs: false,
    noise: false
};
let adminToken = localStorage.getItem('colokkan_admin_token') || '';
let adminQueue = [];
let currentLanguage = localStorage.getItem(LANGUAGE_STORAGE_KEY) || 'id';
let userLocation = null;
let goNowCafe = null;

function t(key, vars = {}) {
    const table = TRANSLATIONS[currentLanguage] || TRANSLATIONS.id;
    const template = table[key] || TRANSLATIONS.id[key] || key;
    return template.replace(/\{(\w+)\}/g, (_, name) => vars[name] ?? '');
}

function setMetaContent(selector, value) {
    const node = document.querySelector(selector);
    if (node) node.setAttribute('content', value);
}

function applyLanguageToShell() {
    document.documentElement.lang = currentLanguage;
    document.title = t('title');
    setMetaContent('meta[name="description"]', t('description'));
    setMetaContent('meta[property="og:title"]', t('title'));
    setMetaContent('meta[property="og:description"]', t('description'));
    setMetaContent('meta[name="twitter:title"]', t('title'));
    setMetaContent('meta[name="twitter:description"]', t('description'));

    const searchInputNode = document.getElementById('search-input');
    if (searchInputNode) {
        searchInputNode.placeholder = t('searchPlaceholder');
        searchInputNode.setAttribute('aria-label', t('searchPlaceholder'));
    }

    const updates = [
        ['filter-trigger', t('filter')],
        ['filter-wifi-text', t('filterWifi')],
        ['filter-plugs-text', t('filterPlugs')],
        ['filter-noise-text', t('filterNoise')],
        ['map-tab-btn', t('mapTab')],
        ['list-tab-btn', t('listTab')],
        ['mode-label', t('modeLabel')],
        ['mode-focus-btn', t('modeFocus')],
        ['mode-meeting-btn', t('modeMeeting')],
        ['mode-vibe-btn', t('modeVibe')],
        ['mode-all-btn', t('modeAll')],
        ['best-match-label', t('bestMatchLabel')],
        ['go-now-label', t('goNowLabel')],
        ['best-match-action', t('openRecommendation')],
        ['go-now-action', t('goNowOpen')],
        ['go-now-location-btn', t('goNowUseLocation')],
        ['best-match-score-label', t('matchScore')],
        ['go-now-score-label', t('goNowScore')],
        ['map-shell-eyebrow', t('mapEyebrow')],
        ['map-shell-title', t('mapTitle')],
        ['detail-back-btn', t('detailBack')],
        ['detail-vitals-label', t('detailVitals')],
        ['detail-info-label', t('detailInfo')],
        ['detail-map-link', t('detailOpenMaps')],
        ['detail-vibe-label', t('detailVibe')],
        ['detail-verification-label', t('detailVerification')],
        ['detail-forecast-label', t('detailForecast')],
        ['forecast-best-label', t('forecastBestLabel')],
        ['forecast-avoid-label', t('forecastAvoidLabel')],
        ['forecast-now-label', t('forecastNowLabel')],
        ['detail-freshness-label', t('freshness')],
        ['detail-noise-label', t('detailNoiseLabel')],
        ['list-head-noise', t('listHeadNoise')],
        ['detail-confidence-label', t('confidence')],
        ['detail-reports-label', t('approvedReports')],
        ['contribute-title', t('contributeTitle')],
        ['contribute-cafe-label', t('contributeCafe')],
        ['contribute-reporter-label', t('contributeReporter')],
        ['contribute-wifi-label', t('contributeWifi')],
        ['contribute-observed-at-label', t('contributeObservedAt')],
        ['contribute-screenshot-label', t('contributeScreenshot')],
        ['contribute-plugs-label', t('contributePlugs')],
        ['contribute-noise-label', t('contributeNoise')],
        ['contribute-notes-label', t('contributeNotes')],
        ['contribute-submit-btn', t('contributeSubmit')],
        ['profile-back-btn', t('profileBack')],
        ['profile-title', t('profileTitle')],
        ['profile-achievements-label', t('profileAchievements')],
        ['profile-activity-label', t('profileActivity')],
        ['admin-mode-title', t('adminModeTitle')],
        ['admin-open-btn', t('adminOpen')]
    ];

    updates.forEach(([id, value]) => {
        const node = document.getElementById(id);
        if (node) node.textContent = value;
    });

    const adminCopyNode = document.querySelector('#admin-mode-title + p');
    if (adminCopyNode) adminCopyNode.textContent = t('adminModeCopy');
    const forecastCopyNode = document.getElementById('detail-forecast-copy');
    if (forecastCopyNode) forecastCopyNode.textContent = t('forecastCopy');

    document.getElementById('lang-id-btn')?.classList.toggle('active', currentLanguage === 'id');
    document.getElementById('lang-en-btn')?.classList.toggle('active', currentLanguage === 'en');
}

function setLanguage(language) {
    currentLanguage = language === 'en' ? 'en' : 'id';
    localStorage.setItem(LANGUAGE_STORAGE_KEY, currentLanguage);
    applyLanguageToShell();
    renderList();
    if (document.getElementById('detail-view').style.display !== 'none' && bestMatchCafe) {
        showDetail(bestMatchCafe.id);
    }
    renderProfileSummary();
    renderAdminQueue();
    renderGoNowCard();
}

function normalizeText(value) {
    return String(value || '').toLowerCase();
}

// Cafe names, notes and report fields come back from the API and are rendered
// with innerHTML. Escape them so a crafted report cannot inject markup.
function escapeHtml(value) {
    return String(value === null || value === undefined ? '' : value)
        .replace(/&/g, '&amp;')
        .replace(/</g, '&lt;')
        .replace(/>/g, '&gt;')
        .replace(/"/g, '&quot;')
        .replace(/'/g, '&#39;');
}

function getModeLabel(modeKey) {
    if (modeKey === 'focus') return t('modeFocus');
    if (modeKey === 'meeting') return t('modeMeeting');
    if (modeKey === 'vibe') return t('modeVibe');
    return t('modeAll');
}

function getSlotLabel(slotKey) {
    if (!slotKey) return t('forecastNeedsData');
    return t(`slot_${slotKey}`);
}

function haversineKm(from, to) {
    const toRad = (value) => (value * Math.PI) / 180;
    const earthRadiusKm = 6371;
    const dLat = toRad(to.lat - from.lat);
    const dLng = toRad(to.lng - from.lng);
    const lat1 = toRad(from.lat);
    const lat2 = toRad(to.lat);

    const a = Math.sin(dLat / 2) ** 2
        + Math.cos(lat1) * Math.cos(lat2) * Math.sin(dLng / 2) ** 2;
    return earthRadiusKm * (2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a)));
}

function getCurrentForecastSlotKey(date = new Date()) {
    const weekdayType = date.getDay() === 0 || date.getDay() === 6 ? 'weekend' : 'weekday';
    const hour = date.getHours();
    if (hour < 10) return `${weekdayType}_morning`;
    if (hour < 14) return `${weekdayType}_lunch`;
    if (hour < 17) return `${weekdayType}_afternoon`;
    return `${weekdayType}_evening`;
}

function getForecastBoost(cafe) {
    const summary = cafe.forecastSummary || {};
    const slots = Array.isArray(summary.slots) ? summary.slots : [];
    if (!slots.length) return 60;

    const slotKey = getCurrentForecastSlotKey();
    const slot = slots.find((entry) => entry.key === slotKey);
    return slot ? slot.score : 60;
}

function getGoNowCandidates() {
    return getFilteredCafes().map((cafe) => {
        const distanceKm = userLocation
            ? haversineKm(userLocation, { lat: Number(cafe.lat), lng: Number(cafe.lng) })
            : null;
        const travelPenalty = distanceKm === null ? 0 : Math.min(24, distanceKm * 4.5);
        const goNowScore = Math.round(cafe.score - travelPenalty);
        return {
            ...cafe,
            distanceKm,
            goNowScore
        };
    }).sort((a, b) => b.goNowScore - a.goNowScore);
}

function renderGoNowCard() {
    const nameNode = document.getElementById('go-now-name');
    const metaNode = document.getElementById('go-now-meta');
    const copyNode = document.getElementById('go-now-copy');
    const scoreNode = document.getElementById('go-now-score');
    const actionNode = document.getElementById('go-now-action');
    const locationNode = document.getElementById('go-now-location-btn');
    if (!nameNode || !metaNode || !copyNode || !scoreNode || !actionNode || !locationNode) return;

    const candidates = getGoNowCandidates();
    goNowCafe = candidates.find((cafe) => !bestMatchCafe || cafe.id !== bestMatchCafe.id) || null;
    const panelNode = nameNode.closest('.panel');
    if (panelNode) panelNode.hidden = !goNowCafe && candidates.length > 0;

    locationNode.textContent = t('goNowUseLocation');
    const located = Boolean(userLocation);
    const scoreBlock = scoreNode.closest('.best-match-score');
    if (scoreBlock) scoreBlock.hidden = !located;
    locationNode.hidden = located;
    actionNode.classList.toggle('btn-primary', located);
    locationNode.classList.toggle('btn-primary', !located);

    metaNode.hidden = !located;
    actionNode.hidden = !located;
    if (!located) {
        nameNode.textContent = t('goNowNeedLocation');
        copyNode.textContent = t('goNowCopy');
        actionNode.disabled = true;
        return;
    }

    if (!goNowCafe) {
        nameNode.textContent = t('goNowNoResult');
        metaNode.textContent = t('goNowNoResultMeta');
        copyNode.textContent = t('goNowCopy');
        scoreNode.textContent = '--';
        actionNode.disabled = true;
        return;
    }

    const travelText = goNowCafe.distanceKm === null
        ? t('goNowTravelUnknown')
        : `${t('goNowDistanceKm', { distance: goNowCafe.distanceKm.toLocaleString(currentLanguage === 'id' ? 'id-ID' : 'en-US', { maximumFractionDigits: 1, minimumFractionDigits: 1 }) })} · ${t('goNowEta', { minutes: Math.max(4, Math.round(goNowCafe.distanceKm * 6)) })}`;

    nameNode.textContent = goNowCafe.name;
    metaNode.textContent = `${getModeLabel(currentMode)} · ${travelText}`;
    const copyBits = [];
    if (getFreshnessDays(goNowCafe) !== null) copyBits.push(goNowCafe.freshnessLabel);
    if (hasConfidence(goNowCafe)) copyBits.push(t('confidenceBits', { score: goNowCafe.confidenceScore || 0 }));
    if (hasForecast(goNowCafe)) copyBits.push(t('forecastBits', { score: getForecastBoost(goNowCafe) }));
    if (!located) copyNode.textContent = t('goNowCopy');
    else copyNode.textContent = copyBits.length ? `${copyBits.join(' · ')}.` : t('goNowUseLocationReady');
    scoreNode.textContent = String(goNowCafe.goNowScore);
    actionNode.disabled = false;
}

function getLocalDateTimeValue(date = new Date()) {
    const offsetDate = new Date(date.getTime() - (date.getTimezoneOffset() * 60000));
    return offsetDate.toISOString().slice(0, 16);
}

function scorePlugs(cafe) {
    const plugsText = normalizeText(cafe.plugs);
    if (plugsText.includes('excellent') || plugsText.includes('plentiful') || plugsText.includes('melimpah') || plugsText.includes('co-working') || plugsText.includes('reliable')) {
        return 100;
    }
    if (plugsText.includes('good') || plugsText.includes('ada') || plugsText.includes('available')) {
        return 78;
    }
    if (plugsText.includes('limited') || plugsText.includes('terbatas') || plugsText.includes('spaced')) {
        return 46;
    }
    if (plugsText.includes('no visible') || plugsText.includes('nyaris')) {
        return 18;
    }
    return 60;
}

function scoreNoise(cafe) {
    const noiseText = normalizeText(cafe.noise);
    if (noiseText.includes('quiet') || noiseText.includes('tenang') || noiseText.includes('peaceful')) {
        return 100;
    }
    if (noiseText.includes('chill') || noiseText.includes('moderate')) {
        return 78;
    }
    if (noiseText.includes('buzz') || noiseText.includes('ramai')) {
        return 52;
    }
    if (noiseText.includes('bustling') || noiseText.includes('hectic') || noiseText.includes('vibrant')) {
        return 28;
    }
    return 60;
}

function getFreshnessDays(cafe) {
    if (!cafe.lastVerifiedAt) return null;
    return Math.max(0, Math.floor((Date.now() - new Date(cafe.lastVerifiedAt).getTime()) / 86400000));
}

function getFreshnessScore(cafe) {
    const days = getFreshnessDays(cafe);
    if (days === null) return 12;
    if (days <= 3) return 100;
    if (days <= 7) return 90;
    if (days <= 14) return 76;
    if (days <= 30) return 58;
    if (days <= 60) return 38;
    return 18;
}

function getFreshnessLabel(cafe) {
    const days = getFreshnessDays(cafe);
    if (days === null) return t('noLiveVerification');
    if (days === 0) return t('verifiedToday');
    if (days === 1) return t('verifiedYesterday');
    if (days <= 7) return t('verifiedDaysAgo', { days });
    if (days <= 30) return t('staleDaysAgo', { days });
    return t('recheckDaysAgo', { days });
}

function getFitScore(cafe, modeKey = currentMode) {
    const mode = WORK_MODES[modeKey] || WORK_MODES.focus;
    const wifiScore = Math.max(0, Math.min(100, Number(cafe.wifi) || 0));
    const plugsScore = scorePlugs(cafe);
    const noiseScore = scoreNoise(cafe);
    return Math.round(
        (wifiScore * mode.weights.wifi) +
        (plugsScore * mode.weights.plugs) +
        (noiseScore * mode.weights.noise)
    );
}

function getCompositeScore(cafe) {
    const fitScore = getFitScore(cafe);
    const confidenceScore = Math.max(0, Math.min(100, Number(cafe.confidenceScore) || 0));
    const freshnessScore = getFreshnessScore(cafe);
    const forecastScore = getForecastBoost(cafe);
    return Math.round((fitScore * 0.62) + (confidenceScore * 0.18) + (freshnessScore * 0.1) + (forecastScore * 0.1));
}

function matchesSpotFilters(cafe) {
    const matchesSearch = normalizeText(cafe.name).includes(searchQuery) || normalizeText(cafe.neighborhood).includes(searchQuery);
    const matchesWifi = !activeFilters.wifi || Number(cafe.wifi) >= 50;
    const matchesPlugs = !activeFilters.plugs || scorePlugs(cafe) >= 78;
    const matchesNoise = !activeFilters.noise || scoreNoise(cafe) >= 78;
    return matchesSearch && matchesWifi && matchesPlugs && matchesNoise;
}

function getFilteredCafes() {
    return Cafes
        .filter(matchesSpotFilters)
        .map((cafe) => ({
            ...cafe,
            fitScore: getFitScore(cafe),
            score: getCompositeScore(cafe),
            freshnessLabel: getFreshnessLabel(cafe)
        }))
        .sort((a, b) => b.score - a.score);
}

function buildMapsSearchUrl(cafe) {
    const query = encodeURIComponent(`${cafe.name} ${cafe.address || cafe.neighborhood || 'Jakarta'}`);
    return `https://www.google.com/maps/search/?api=1&query=${query}`;
}

function getMapShellCopyNode() {
    return document.getElementById('map-shell-copy');
}

function setMapShellCopy(message) {
    const node = getMapShellCopyNode();
    if (!node) return;
    node.textContent = message;
    node.hidden = !message;
}

async function getPublicConfig() {
    if (publicConfig) return publicConfig;
    if (publicConfigPromise) return publicConfigPromise;

    if (!shouldUseBackend()) {
        publicConfig = { googleMaps: { enabled: false, browserKey: '' } };
        return publicConfig;
    }

    publicConfigPromise = apiFetch('public-config')
        .then((result) => {
            publicConfig = result;
            return result;
        })
        .catch(() => {
            publicConfig = { googleMaps: { enabled: false, browserKey: '' } };
            return publicConfig;
        });

    return publicConfigPromise;
}

function clearGoogleMarkers() {
    googleMarkers.forEach((marker) => {
        marker.map = null;
    });
    googleMarkers = [];
}

function renderGoogleMarkers(cafes) {
    if (!googleMap || !window.google?.maps || !googleAdvancedMarkerClass) return;

    clearGoogleMarkers();
    if (!cafes.length) return;

    const bounds = new window.google.maps.LatLngBounds();
    cafes.forEach((cafe) => {
        const pin = document.createElement('div');
        pin.style.width = cafe.id === bestMatchCafe?.id ? '18px' : '14px';
        pin.style.height = cafe.id === bestMatchCafe?.id ? '18px' : '14px';
        pin.style.borderRadius = '0';
        pin.style.background = cafe.id === bestMatchCafe?.id ? '#FAD80D' : '#FFFFFF';
        pin.style.border = '1.5px solid #111111';
        pin.style.boxShadow = 'none';
        pin.title = cafe.name;

        const marker = new googleAdvancedMarkerClass({
            position: { lat: Number(cafe.lat), lng: Number(cafe.lng) },
            map: googleMap,
            title: cafe.name,
            content: pin
        });

        marker.addEventListener('gmp-click', () => showDetail(cafe.id));
        googleMarkers.push(marker);
        bounds.extend(marker.position);
    });

    googleMap.fitBounds(bounds, 48);
}

function ensureGoogleMapInstance() {
    const mapNode = document.getElementById('google-map');
    if (!mapNode || !window.google?.maps) return null;

    if (!googleMap) {
        const mapId = (publicConfig && publicConfig.googleMaps && publicConfig.googleMaps.mapId) || 'DEMO_MAP_ID';
        googleMap = new window.google.maps.Map(mapNode, {
            center: { lat: -6.2088, lng: 106.8456 },
            zoom: 12,
            mapId,
            mapTypeControl: false,
            streetViewControl: false,
            fullscreenControl: false,
            clickableIcons: false,
            gestureHandling: 'cooperative'
        });
    }

    return googleMap;
}

async function ensureGoogleMapsReady() {
    const config = await getPublicConfig();
    if (!config.googleMaps?.enabled || !config.googleMaps.browserKey) {
        return false;
    }

    if (googleMapsAuthFailed) {
        return false;
    }

    if (window.google?.maps) {
        googleAdvancedMarkerClass = window.google.maps.marker?.AdvancedMarkerElement || googleAdvancedMarkerClass;
        ensureGoogleMapInstance();
        return true;
    }

    if (googleMapsLoadPromise) {
        await googleMapsLoadPromise;
        ensureGoogleMapInstance();
        return true;
    }

    googleMapsLoadPromise = new Promise((resolve, reject) => {
        window.__colokkanGoogleMapsReady = () => resolve();
        window.gm_authFailure = () => {
            googleMapsAuthFailed = true;
            const googleMapNode = document.getElementById('google-map');
            const radarNode = document.getElementById('map-radar');
            if (googleMapNode) googleMapNode.hidden = true;
            if (radarNode) radarNode.hidden = false;
            setMapShellCopy('');
            reject(new Error('Google Maps auth failed'));
        };

        const existingScript = document.getElementById(GOOGLE_MAPS_SCRIPT_ID);
        if (existingScript) {
            existingScript.addEventListener('load', resolve, { once: true });
            existingScript.addEventListener('error', reject, { once: true });
            return;
        }

        const script = document.createElement('script');
        script.id = GOOGLE_MAPS_SCRIPT_ID;
        script.src = `https://maps.googleapis.com/maps/api/js?key=${encodeURIComponent(config.googleMaps.browserKey)}&v=weekly&loading=async&callback=__colokkanGoogleMapsReady`;
        script.async = true;
        script.defer = true;
        script.onerror = reject;
        document.head.appendChild(script);
    });

    try {
        await googleMapsLoadPromise;
        if (googleMapsAuthFailed) {
            return false;
        }
        const markerLib = await window.google.maps.importLibrary('marker');
        googleAdvancedMarkerClass = markerLib.AdvancedMarkerElement;
        ensureGoogleMapInstance();
        return true;
    } catch (error) {
        googleMapsLoadPromise = null;
        return false;
    }
}

async function updateMapExperience() {
    const radarNode = document.getElementById('map-radar');
    const googleMapNode = document.getElementById('google-map');
    const cafes = getFilteredCafes();
    const mapsReady = await ensureGoogleMapsReady();

    if (mapsReady) {
        googleMapNode.hidden = false;
        radarNode.hidden = true;
        setMapShellCopy(t('mapEnabled'));
        renderGoogleMarkers(cafes);
        return;
    }

    googleMapNode.hidden = true;
    radarNode.hidden = false;
    clearGoogleMarkers();
    setMapShellCopy('');
    renderMapRadar();
}

async function apiFetch(path, options = {}) {
    const response = await fetch(`${API_BASE}/${path}`, {
        headers: {
            'Content-Type': 'application/json',
            ...(options.headers || {})
        },
        ...options
    });

    const body = await response.json().catch(() => ({}));
    if (!response.ok) {
        throw new Error(body.error || body.details || 'Request gagal');
    }
    return body;
}

function shouldUseBackend() {
    const { hostname, port } = window.location;
    if (['127.0.0.1', 'localhost'].includes(hostname)) return port === '8888';
    return hostname.endsWith('.netlify.app');
}

async function loadCafes() {
    if (!shouldUseBackend()) {
        Cafes = [...seedCafes];
        populateContributeOptions();
        renderAreaGrid();
        renderList();
        renderProfileSummary();
        updateMapExperience();
        return;
    }

    try {
        const result = await apiFetch('get-cafes');
        Cafes = result.cafes.length ? result.cafes : [...seedCafes];
    } catch (error) {
        Cafes = [...seedCafes];
    }

    populateContributeOptions();
    renderAreaGrid();
    renderList();
    renderProfileSummary();
    updateMapExperience();
}

function updateModeButtons() {
    document.querySelectorAll('.mode-chip').forEach((button) => {
        const on = button.dataset.mode === currentMode;
        button.setAttribute('aria-checked', on ? 'true' : 'false');
        button.tabIndex = on ? 0 : -1;
    });
}

function updateBestMatchCard(cafes = getFilteredCafes()) {
    bestMatchCafe = cafes[0] || null;

    const nameNode = document.getElementById('best-match-name');
    const metaNode = document.getElementById('best-match-meta');
    const reasonNode = document.getElementById('best-match-reason');
    const scoreNode = document.getElementById('best-match-score');
    const actionNode = document.getElementById('best-match-action');

    if (!bestMatchCafe) {
        nameNode.textContent = t('bestMatchEmptyTitle');
        metaNode.textContent = t('bestMatchEmptyMeta');
        reasonNode.textContent = t('bestMatchEmptyReason');
        scoreNode.textContent = '--';
        actionNode.disabled = true;
        return;
    }

    const modeLabel = getModeLabel(currentMode);
    const reasonBits = [`${bestMatchCafe.wifi || '--'} Mbps`];
    if (hasConfidence(bestMatchCafe)) reasonBits.push(t('confidenceBits', { score: bestMatchCafe.confidenceScore || 0 }));
    if (getFreshnessDays(bestMatchCafe) !== null) reasonBits.push(bestMatchCafe.freshnessLabel);

    nameNode.textContent = bestMatchCafe.name;
    metaNode.textContent = t(hasConfidence(bestMatchCafe) ? 'fitMeta' : 'fitMetaSeed', {
        neighborhood: bestMatchCafe.neighborhood,
        score: bestMatchCafe.fitScore,
        reports: bestMatchCafe.reportCount || 0
    });
    reasonNode.textContent = t('bestMatchReason', { mode: modeLabel, bits: reasonBits.join(' · ') });
    scoreNode.textContent = String(bestMatchCafe.score);
    actionNode.disabled = false;
}

function socketCount(cafe) {
    const score = scorePlugs(cafe);
    if (score >= 100) return 5;
    if (score >= 78) return 4;
    if (score >= 60) return 3;
    if (score >= 46) return 2;
    return 0;
}

function wifiRungs(cafe) {
    const mbps = Number(cafe.wifi) || 0;
    if (mbps >= 80) return 4;
    if (mbps >= 50) return 3;
    if (mbps >= 25) return 2;
    return mbps > 0 ? 1 : 0;
}

function noiseSteps(cafe) {
    const score = scoreNoise(cafe);
    if (score >= 100) return 1;
    if (score >= 78) return 2;
    if (score >= 60) return 3;
    if (score >= 52) return 4;
    return 5;
}

function socketsHtml(filled, total, k = 0) {
    let html = '';
    for (let index = 0; index < total; index += 1) {
        html += `<i class="sock${index < filled ? ' on' : ''}" style="--i:${index};--k:${k}"></i>`;
    }
    return `<span class="socks">${html}</span>`;
}

function barsHtml(kind, filled, total) {
    let html = '';
    for (let index = 0; index < total; index += 1) {
        html += `<i class="${index < filled ? 'on' : ''}" style="--i:${index}"></i>`;
    }
    return `<span class="${kind}">${html}</span>`;
}

function renderBreaker(cafes) {
    const countNode = document.getElementById('breaker-count');
    const labelNode = document.getElementById('breaker-label');
    const noteNode = document.getElementById('breaker-note');
    const busNode = document.getElementById('breaker-bus');
    if (!countNode || !labelNode || !noteNode || !busNode) return;

    const total = Cafes.reduce((sum, cafe) => sum + socketCount(cafe), 0);
    const lit = cafes.reduce((sum, cafe) => sum + socketCount(cafe), 0);
    const verified = cafes.filter((cafe) => (Number(cafe.reportCount) || 0) > 0).length;
    const slots = window.matchMedia('(max-width: 900px)').matches ? 12 : 24;
    const perSlot = Math.max(1, Math.ceil(total / slots));
    const boxes = Math.ceil(total / perSlot);
    const filled = lit >= total ? boxes : Math.min(boxes - 1, Math.round(lit / perSlot));
    const scaleNode = document.getElementById('breaker-scale');
    if (scaleNode) scaleNode.textContent = t(total % perSlot ? 'breakerScaleRounded' : 'breakerScale', { n: perSlot, lit: filled, boxes });

    countNode.textContent = String(lit);
    labelNode.textContent = t('breakerLabel', { spots: cafes.length });
    if (!cafes.length) {
        noteNode.textContent = t('breakerEmpty');
    } else {
        noteNode.textContent = verified ? t('breakerNote', { verified }) : t('breakerNoteSeed');
    }
    busNode.innerHTML = socketsHtml(filled, boxes);
}

function relight() {
    const targets = [document.getElementById('radar-view')];
    targets.forEach((node) => {
        if (!node) return;
        node.classList.remove('relit');
        void node.offsetWidth;
        node.classList.add('relit');
    });
}

function renderEmptyState(container, message) {
    container.innerHTML = `<div class="empty-state">${message}</div>`;
}

function renderMapRadar() {
    const container = document.getElementById('map-radar');
    if (!container) return;

    const cafes = getFilteredCafes();
    if (!cafes.length) {
        container.innerHTML = `<div class="empty-state">${t('emptyRadar')}</div>`;
        return;
    }

    const width = 760;
    const height = 420;
    const padding = 36;
    const lats = cafes.map((cafe) => Number(cafe.lat));
    const lngs = cafes.map((cafe) => Number(cafe.lng));
    const minLat = Math.min(...lats);
    const maxLat = Math.max(...lats);
    const minLng = Math.min(...lngs);
    const maxLng = Math.max(...lngs);
    const latRange = Math.max(0.0001, maxLat - minLat);
    const lngRange = Math.max(0.0001, maxLng - minLng);
    const topByArea = new Map();
    cafes.forEach((cafe) => {
        const key = cafe.neighborhood || 'Lainnya';
        const current = topByArea.get(key);
        if (!current || cafe.score > current.score) topByArea.set(key, cafe);
    });
    const featuredIds = new Set([...topByArea.values()].map((cafe) => cafe.id));
    if (bestMatchCafe) featuredIds.add(bestMatchCafe.id);
    const lngScale = Math.cos((((minLat + maxLat) / 2) * Math.PI) / 180);
    const unit = Math.min((width - (padding * 2)) / (lngRange * lngScale), (height - (padding * 2)) / latRange);
    const offsetX = (width - (lngRange * lngScale * unit)) / 2;
    const offsetY = (height - (latRange * unit)) / 2;
    const anyConfidence = cafes.some(hasConfidence);

    const shown = container.getBoundingClientRect().width || width;
    const fontSize = Math.max(11, Math.round((8 * width) / shown));
    const points = cafes.map((cafe) => {
        const x = offsetX + ((Number(cafe.lng) - minLng) * lngScale * unit);
        const y = height - offsetY - ((Number(cafe.lat) - minLat) * unit);
        const radius = anyConfidence ? 6 + Math.round((Number(cafe.confidenceScore || 0) / 100) * 8) : 8;
        return { cafe, x, y, radius };
    });
    for (let pass = 0; pass < 12; pass += 1) {
        let moved = false;
        for (let i = 0; i < points.length; i += 1) {
            for (let j = i + 1; j < points.length; j += 1) {
                const a = points[i];
                const b = points[j];
                const need = a.radius + b.radius + 3;
                const dx = b.x - a.x;
                const dy = b.y - a.y;
                if (Math.abs(dx) >= need || Math.abs(dy) >= need) continue;
                const dist = Math.hypot(dx, dy) || 1;
                const push = (need - Math.max(Math.abs(dx), Math.abs(dy))) / 2;
                const ux = dist > 1 ? dx / dist : 1;
                const uy = dist > 1 ? dy / dist : 0;
                a.x -= ux * push;
                a.y -= uy * push;
                b.x += ux * push;
                b.y += uy * push;
                moved = true;
            }
        }
        if (!moved) break;
    }
    const squares = points.map((p) => ({ left: p.x - p.radius - 2, right: p.x + p.radius + 2, top: p.y - p.radius - 2, bottom: p.y + p.radius + 2, id: p.cafe.id }));
    const arrowBox = { left: (width / 2) - 50, right: (width / 2) + 50, top: 0, bottom: 26 };
    const placed = [];
    const overlaps = (a, b) => a.left < b.right && a.right > b.left && a.top < b.bottom && a.bottom > b.top;
    const labelBox = (anchorX, baseline, w, end) => ({
        left: end ? anchorX - w : anchorX,
        right: end ? anchorX : anchorX + w,
        top: baseline - fontSize,
        bottom: baseline + 3
    });
    const labels = [];
    const peeks = [];
    const placeLabel = (cafe, x, y, radius) => {
        const labelWidth = cafe.name.length * fontSize * 0.62;
        const gap = radius + 6;
        const mid = y + (fontSize * 0.35);
        const candidates = [
            { ax: x + gap, by: mid, end: false },
            { ax: x - gap, by: mid, end: true },
            { ax: x - (labelWidth / 2), by: y - radius - 6, end: false },
            { ax: x - (labelWidth / 2), by: y + radius + fontSize + 2, end: false },
            { ax: x + gap, by: y - radius - 4, end: false },
            { ax: x - gap, by: y - radius - 4, end: true },
            { ax: x + gap, by: y + radius + fontSize, end: false },
            { ax: x - gap, by: y + radius + fontSize, end: true }
        ];
        const score = (c) => {
            const box = labelBox(c.ax, c.by, labelWidth, c.end);
            let cost = 0;
            if (box.left < 6 || box.right > width - 6 || box.top < 4 || box.bottom > height - 4) cost += 100;
            if (overlaps(box, arrowBox)) cost += 50;
            cost += squares.filter((sq) => sq.id !== cafe.id && overlaps(box, sq)).length * 10;
            cost += placed.filter((other) => overlaps(box, other)).length * 20;
            return { c, box, cost };
        };
        return candidates.map(score).reduce((a, b) => (b.cost < a.cost ? b : a));
    };
    const labelText = (best, safeName, extra = '') => `<text${extra} x="${best.c.ax}" y="${best.c.by}" text-anchor="${best.c.end ? 'end' : 'start'}" font-size="${fontSize}" font-weight="700" fill="#111111" stroke="#FFFFFF" stroke-width="4" stroke-linejoin="round" paint-order="stroke">${safeName}</text>`;
    points.forEach(({ cafe, x, y, radius }) => {
        if (!featuredIds.has(cafe.id)) return;
        const best = placeLabel(cafe, x, y, radius);
        placed.push(best.box);
        labels.push(labelText(best, escapeHtml(cafe.name)));
    });
    points.forEach(({ cafe, x, y, radius }) => {
        if (featuredIds.has(cafe.id)) return;
        const best = placeLabel(cafe, x, y, radius);
        peeks.push(labelText(best, escapeHtml(cafe.name), ` class="radar-peek" data-for="${escapeHtml(cafe.id)}" display="none"`));
    });
    const dots = points.map(({ cafe, x, y, radius }) => {
        const fill = cafe.id === bestMatchCafe?.id ? '#FAD80D' : '#FFFFFF';
        const safeName = escapeHtml(cafe.name);
        return `
            <g tabindex="0" role="button" data-spot="${escapeHtml(cafe.id)}" aria-label="Buka detail ${safeName}" onclick="showDetail('${escapeHtml(cafe.id)}')">
                <rect x="${x - radius}" y="${y - radius}" width="${radius * 2}" height="${radius * 2}" fill="${fill}" stroke="#111111" stroke-width="1.5"></rect>
                <title>${safeName} | ${escapeHtml(cafe.neighborhood)} | ${escapeHtml(cafe.wifi || '--')} Mbps${hasConfidence(cafe) ? ` | ${t('confidenceBits', { score: cafe.confidenceScore || 0 })}` : ''}</title>
            </g>
        `;
    }).join('');

    container.innerHTML = `
        <svg viewBox="0 0 ${width} ${height}" aria-label="Radar spot kerja Jakarta">
            <rect x="1" y="1" width="${width - 2}" height="${height - 2}" fill="transparent" stroke="#111111" stroke-width="1"></rect>
            <text x="${width / 2}" y="20" text-anchor="middle" font-size="${fontSize + 1}" font-weight="700" fill="#111111">${t('northArrow')}</text>
            <line x1="${padding}" y1="${height / 2}" x2="${width - padding}" y2="${height / 2}" stroke="rgba(17,17,17,0.3)" stroke-dasharray="6 6"></line>
            <line x1="${width / 2}" y1="${padding}" x2="${width / 2}" y2="${height - padding}" stroke="rgba(17,17,17,0.3)" stroke-dasharray="6 6"></line>
            ${dots}
            <g aria-hidden="true" pointer-events="none">${labels.join('')}${peeks.join('')}</g>
        </svg>
        <div class="map-radar__legend">
            <span><i class="is-best"></i> ${t('bestMatchLegend')}</span>
            <span><i></i> ${t('otherSpotsLegend')}</span>
            ${anyConfidence ? `<span>${t('markerSizeLegend')}</span>` : ''}
        </div>
    `;
    const svg = container.querySelector('svg');
    const peek = (event, show) => {
        const spot = event.target.closest?.('g[data-spot]');
        if (!spot) return;
        const label = svg.querySelector(`.radar-peek[data-for="${CSS.escape(spot.dataset.spot)}"]`);
        if (label) label.setAttribute('display', show ? 'inline' : 'none');
    };
    svg.addEventListener('pointerover', (event) => peek(event, true));
    svg.addEventListener('pointerout', (event) => peek(event, false));
    svg.addEventListener('focusin', (event) => peek(event, true));
    svg.addEventListener('focusout', (event) => peek(event, false));
}

function renderAreaGrid() {
    const areaGrid = document.getElementById('area-grid');
    if (!areaGrid) return;

    const grouped = getFilteredCafes().reduce((accumulator, cafe) => {
        const key = cafe.neighborhood || 'Lainnya';
        if (!accumulator[key]) accumulator[key] = [];
        accumulator[key].push(cafe);
        return accumulator;
    }, {});

    const areas = Object.entries(grouped)
        .map(([name, cafes]) => {
            const sorted = cafes.slice().sort((a, b) => b.score - a.score);
            const topCafe = sorted[0];
            const avgConfidence = Math.round(sorted.reduce((sum, item) => sum + (item.confidenceScore || 0), 0) / sorted.length);
            return { name, total: sorted.length, topCafe, avgConfidence, rated: sorted.some(hasConfidence) };
        })
        .sort((a, b) => b.topCafe.score - a.topCafe.score);

    if (!areas.length) {
        renderEmptyState(areaGrid, t('emptyArea'));
        return;
    }

    areaGrid.innerHTML = areas.map((area) => `
        <div class="area-card">
            <div class="area-card__head">
                <div>
                    <h2>${escapeHtml(area.name)}</h2>
                    <p class="area-card__meta">${area.total} spot${area.rated ? ` · ${t('avgConfidence', { score: area.avgConfidence })}` : ''}</p>
                </div>
                <span class="badge">${t('topScore', { score: area.topCafe.score })}</span>
            </div>
            <div class="area-card__top">
                <strong>${escapeHtml(area.topCafe.name)}</strong>
                <p class="area-card__meta">${escapeHtml(area.topCafe.wifi)} Mbps · ${escapeHtml(area.topCafe.freshnessLabel)}</p>
                <button class="btn btn-primary" type="button" onclick="showDetail('${escapeHtml(area.topCafe.id)}')">${t('lookTopSpot')}</button>
            </div>
        </div>
    `).join('');
}

function renderList() {
    const container = document.getElementById('cafe-list');
    if (!container) return;

    const filteredCafes = getFilteredCafes();
    updateBestMatchCard(filteredCafes);
    renderBreaker(filteredCafes);
    renderGoNowCard();
    renderAreaGrid();
    if (currentTab === 'map') {
        updateMapExperience();
    }

    const noiseHeadNode = document.getElementById('list-head-noise');
    if (noiseHeadNode) noiseHeadNode.title = t('listHeadNoiseHint');
    const noteNode = document.getElementById('list-note');
    if (noteNode) {
        const verified = filteredCafes.filter((cafe) => getFreshnessDays(cafe) !== null).length;
        noteNode.textContent = verified
            ? t('listNote', { verified, spots: filteredCafes.length })
            : t('listNoteSeed');
        const scaleNode = document.createElement('span');
        scaleNode.className = 'list-note__scale';
        scaleNode.textContent = ` ${t('listNoteScale')}`;
        noteNode.append(scaleNode);
        noteNode.hidden = !filteredCafes.length;
    }

    if (!filteredCafes.length) {
        renderEmptyState(container, `${t('emptyList')}<br><button class="btn" type="button" onclick="resetFilters()">${t('resetFilters')}</button>`);
        return;
    }

    container.innerHTML = filteredCafes.map((cafe, index) => `
        <button class="list-item${bestMatchCafe && cafe.id === bestMatchCafe.id ? ' list-item--featured' : ''}" type="button" role="listitem" data-cafe-id="${escapeHtml(cafe.id)}" aria-label="Buka detail ${escapeHtml(cafe.name)}, skor ${cafe.score}" onclick="showDetail('${escapeHtml(cafe.id)}')">
            <div class="list-item__name">
                <h2>${escapeHtml(cafe.name)}</h2>
                <p class="list-item-location">${escapeHtml(cafe.neighborhood)}</p>
                <p class="list-item-meta">${escapeHtml(displayPlugs(cafe))} · ${escapeHtml(displayNoise(cafe))}</p>
                ${getFreshnessDays(cafe) !== null ? `<span class="trust-badge">${hasConfidence(cafe) ? `${cafe.confidenceScore || 0}/100 · ` : ''}${escapeHtml(cafe.freshnessLabel)}</span>` : ''}
            </div>
            <div class="cell cell--socks">
                ${socketsHtml(socketCount(cafe), 5, Math.min(index, 8))}
                <span class="cell__fig">${socketCount(cafe)}/5</span>
            </div>
            <div class="list-item__viz">
                <div class="cell cell--wifi">
                    ${barsHtml('ladder', wifiRungs(cafe), 4)}
                    <span class="cell__fig">${escapeHtml(cafe.wifi || '--')} Mbps</span>
                </div>
                <div class="cell cell--noise">
                    ${barsHtml('eq', noiseSteps(cafe), 5)}
                    <span class="cell__fig">${noiseSteps(cafe)}/5</span>
                </div>
            </div>
            <div class="cell cell--score">${cafe.score}</div>
        </button>
    `).join('');
}

function populateContributeOptions() {
    const select = document.getElementById('contribute-cafe-select');
    if (!select) return;

    const currentValue = select.value;
    const options = Cafes
        .slice()
        .sort((a, b) => a.name.localeCompare(b.name, 'id'))
        .map((cafe) => `<option value="${escapeHtml(cafe.id)}">${escapeHtml(cafe.name)}</option>`)
        .join('');

    select.innerHTML = `<option value="">Pilih spot</option>${options}`;
    if (currentValue) {
        select.value = currentValue;
    }
}

function switchTab(tab) {
    currentTab = tab;
    document.querySelectorAll('.tab-btn').forEach((button) => {
        const isActive = button.dataset.tab === tab;
        button.classList.toggle('active', isActive);
        button.setAttribute('aria-selected', isActive ? 'true' : 'false');
    });

    document.getElementById('map-tab').style.display = tab === 'map' ? 'block' : 'none';
    document.getElementById('list-tab').style.display = tab === 'list' ? 'block' : 'none';

    if (tab === 'map') {
        updateMapExperience();
    }
}

function hideAllViews() {
    document.getElementById('radar-view').style.display = 'none';
    document.getElementById('detail-view').style.display = 'none';
    document.getElementById('contribute-view').style.display = 'none';
    document.getElementById('profile-view').style.display = 'none';
}

function showRadar() {
    hideAllViews();
    document.getElementById('radar-view').style.display = 'block';
    switchTab(currentTab);
}

function showContribute() {
    hideAllViews();
    document.getElementById('contribute-view').style.display = 'block';
}

function showProfile() {
    hideAllViews();
    document.getElementById('profile-view').style.display = 'block';
    renderProfileSummary();
    renderAdminQueue();
}

function setWorkMode(mode) {
    if (!WORK_MODES[mode]) return;
    currentMode = mode;
    updateModeButtons();
    renderList();
    relight();
}

function openBestMatch() {
    if (bestMatchCafe) {
        showDetail(bestMatchCafe.id);
    }
}

function openGoNowSpot() {
    if (goNowCafe) {
        showDetail(goNowCafe.id);
    }
}

function requestUserLocation() {
    const locationNode = document.getElementById('go-now-location-btn');
    if (!navigator.geolocation) {
        const copyNode = document.getElementById('go-now-copy');
        if (copyNode) copyNode.textContent = t('goNowUseLocationDenied');
        return;
    }

    if (locationNode) locationNode.textContent = t('goNowUseLocationBusy');
    navigator.geolocation.getCurrentPosition((position) => {
        userLocation = {
            lat: position.coords.latitude,
            lng: position.coords.longitude
        };
        const copyNode = document.getElementById('go-now-copy');
        if (copyNode) copyNode.textContent = t('goNowUseLocationReady');
        renderGoNowCard();
    }, () => {
        if (locationNode) locationNode.textContent = t('goNowUseLocation');
        const copyNode = document.getElementById('go-now-copy');
        if (copyNode) copyNode.textContent = t('goNowUseLocationDenied');
        renderGoNowCard();
    }, {
        enableHighAccuracy: true,
        timeout: 8000,
        maximumAge: 120000
    });
}

function buildVerificationItems(cafe) {
    const items = [];
    if (cafe.reportCount > 0) {
        items.push(t('seedMessage1', { count: cafe.reportCount, freshness: getFreshnessLabel(cafe).toLowerCase() }));
        items.push(t('seedMessage2', { score: cafe.confidenceScore || 0 }));
    } else {
        items.push(t('needFirstReport'));
    }
    return items;
}

function renderForecastCard(cafe) {
    const summary = cafe.forecastSummary || {};
    const slots = Array.isArray(summary.slots) ? summary.slots : [];
    const bestNode = document.getElementById('detail-forecast-best');
    const avoidNode = document.getElementById('detail-forecast-avoid');
    const nowNode = document.getElementById('detail-forecast-now');
    const copyNode = document.getElementById('detail-forecast-copy');

    if (!bestNode || !avoidNode || !nowNode || !copyNode) return;

    if (!slots.length) {
        bestNode.textContent = t('forecastNeedsData');
        avoidNode.textContent = t('forecastNeedsData');
        nowNode.textContent = t('forecastSeedOnly');
        copyNode.textContent = t('forecastCopy');
        return;
    }

    const bestSlot = slots.find((slot) => slot.key === summary.bestSlotKey) || slots[0];
    const avoidSlot = slots.find((slot) => slot.key === summary.avoidSlotKey) || slots[slots.length - 1];
    const currentSlotKey = getCurrentForecastSlotKey();
    const currentSlot = slots.find((slot) => slot.key === currentSlotKey);

    bestNode.textContent = `${getSlotLabel(bestSlot.key)} · ${bestSlot.score}/100`;
    avoidNode.textContent = `${getSlotLabel(avoidSlot.key)} · ${avoidSlot.score}/100`;
    if (!currentSlot) {
        nowNode.textContent = `${getSlotLabel(currentSlotKey)} · ${t('forecastNeedsData')}`;
    } else if (currentSlot.score >= 78) {
        nowNode.textContent = `${getSlotLabel(currentSlot.key)} · ${t('forecastGood')}`;
    } else if (currentSlot.score >= 60) {
        nowNode.textContent = `${getSlotLabel(currentSlot.key)} · ${t('forecastMixed')}`;
    } else {
        nowNode.textContent = `${getSlotLabel(currentSlot.key)} · ${t('forecastRisky')}`;
    }

    const totalReports = summary.totalReports || slots.reduce((sum, slot) => sum + (slot.sampleSize || 0), 0);
    copyNode.textContent = `${t('forecastCopy')} ${t('forecastReportsTail', { count: totalReports })}`;
}

function showDetail(cafeId) {
    const cafe = Cafes.find((item) => item.id === cafeId);
    if (!cafe) return;

    hideAllViews();
    document.getElementById('detail-view').style.display = 'block';

    document.getElementById('detail-name').textContent = cafe.name;
    document.getElementById('detail-wifi').textContent = String(cafe.wifi || '--');
    document.getElementById('detail-plugs').textContent = `${socketCount(cafe)}/5`;
    document.getElementById('detail-plugs-unit').textContent = t('plugsUnit');
    document.getElementById('detail-fit').textContent = t('detailFit', {
        score: getFitScore(cafe),
        mode: getModeLabel(currentMode).toLowerCase()
    });
    document.getElementById('detail-noise').textContent = displayNoise(cafe) || '--';
    document.getElementById('detail-address').textContent = cafe.address || cafe.neighborhood || 'Alamat belum tersedia';
    document.getElementById('detail-hours').textContent = t('detailHours');
    document.getElementById('detail-aesthetic').textContent = cafe.rating ? `${Number(cafe.rating).toFixed(1)} / 5` : '--';
    document.getElementById('detail-wifi-viz').innerHTML = barsHtml('ladder', wifiRungs(cafe), 4);
    document.getElementById('detail-plugs-viz').innerHTML = socketsHtml(socketCount(cafe), 5);
    document.getElementById('detail-noise-viz').innerHTML = barsHtml('eq', noiseSteps(cafe), 5);
    document.getElementById('detail-map-link').href = buildMapsSearchUrl(cafe);
    document.getElementById('detail-freshness').textContent = getFreshnessLabel(cafe);
    document.getElementById('detail-confidence').textContent = hasConfidence(cafe) ? `${cafe.confidenceScore || 0}/100` : t('confidencePending');
    document.getElementById('detail-report-count').textContent = String(cafe.reportCount || 0);
    document.getElementById('verification-list').innerHTML = buildVerificationItems(cafe).map((item) => `<li>${item}</li>`).join('');
    renderForecastCard(cafe);
}

function resetFilters() {
    ['filter-wifi', 'filter-plugs', 'filter-noise'].forEach((id) => {
        document.getElementById(id).checked = false;
    });
    const searchNode = document.getElementById('search-input');
    if (searchNode) searchNode.value = '';
    searchQuery = '';
    applyFilters();
}

function applyFilters() {
    activeFilters.wifi = document.getElementById('filter-wifi').checked;
    activeFilters.plugs = document.getElementById('filter-plugs').checked;
    activeFilters.noise = document.getElementById('filter-noise').checked;
    renderList();
    relight();
}

function fileToDataUrl(file) {
    return new Promise((resolve, reject) => {
        const reader = new FileReader();
        reader.onload = () => resolve(reader.result);
        reader.onerror = reject;
        reader.readAsDataURL(file);
    });
}

async function handleFileUpload(input) {
    const statusNode = document.getElementById('upload-status');
    if (!input.files || !input.files[0]) {
        selectedScreenshotDataUrl = '';
        statusNode.textContent = UPLOAD_IDLE_TEXT;
        return;
    }

    try {
        selectedScreenshotDataUrl = await fileToDataUrl(input.files[0]);
        statusNode.textContent = t('uploadReady', { name: input.files[0].name });
        statusNode.style.color = 'var(--ok)';
    } catch (error) {
        selectedScreenshotDataUrl = '';
        statusNode.textContent = t('uploadFailed');
        statusNode.style.color = 'var(--bad)';
    }
}

function resetContributionForm() {
    const form = document.getElementById('contribute-form');
    form.reset();
    const observedAtInput = document.getElementById('contribute-observed-at');
    if (observedAtInput) observedAtInput.value = getLocalDateTimeValue();
    selectedScreenshotDataUrl = '';
    const uploadStatus = document.getElementById('upload-status');
    uploadStatus.textContent = UPLOAD_IDLE_TEXT;
    uploadStatus.style.color = '';
}

async function handleFormSubmit(event) {
    event.preventDefault();

    const statusNode = document.getElementById('submit-status');
    const payload = {
        cafeId: document.getElementById('contribute-cafe-select').value,
        reporterName: document.getElementById('reporter-name').value.trim(),
        wifiMbps: document.getElementById('contribute-wifi').value,
        observedAt: document.getElementById('contribute-observed-at').value,
        plugs: document.getElementById('contribute-plugs').value,
        noise: document.getElementById('contribute-noise').value,
        notes: document.getElementById('contribute-notes').value.trim(),
        screenshotDataUrl: selectedScreenshotDataUrl
    };

    if (!payload.cafeId) {
        statusNode.textContent = t('chooseCafeFirst');
        statusNode.style.color = 'var(--bad)';
        statusNode.style.display = 'block';
        return;
    }

    if (!shouldUseBackend()) {
        statusNode.textContent = t('backendNeededSubmit');
        statusNode.style.color = 'var(--bad)';
        statusNode.style.display = 'block';
        return;
    }

    try {
        statusNode.textContent = t('submitting');
        statusNode.style.color = 'var(--ink)';
        statusNode.style.display = 'block';
        const result = await apiFetch('submit-report', {
            method: 'POST',
            body: JSON.stringify(payload)
        });
        statusNode.textContent = result.message || t('submitSuccess');
        statusNode.style.color = 'var(--ok)';
        resetContributionForm();
        renderProfileSummary();
    } catch (error) {
        statusNode.textContent = error.message;
        statusNode.style.color = 'var(--bad)';
    }
}

function renderProfileSummary() {
    const approvedCount = Cafes.reduce((sum, cafe) => sum + (Number(cafe.reportCount) || 0), 0);
    document.getElementById('profile-approved-count').textContent = String(approvedCount);
    document.getElementById('profile-queue-count').textContent = String(adminQueue.length);
    document.getElementById('profile-activity').textContent = bestMatchCafe
        ? (hasConfidence(bestMatchCafe)
            ? t('topSpotActivity', { name: bestMatchCafe.name, score: bestMatchCafe.confidenceScore || 0 })
            : t('topSpotActivitySeed', { name: bestMatchCafe.name }))
        : t('noBackendActivity');
}

function setAdminStatus(message, tone) {
    const node = document.getElementById('admin-status');
    node.textContent = message;
    node.style.display = 'block';
    node.style.color = tone === 'error' ? 'var(--bad)' : tone === 'success' ? 'var(--ok)' : 'var(--ink)';
}

function renderAdminQueue() {
    const queueNode = document.getElementById('admin-queue');
    if (!queueNode) return;

    if (!adminToken) {
        queueNode.innerHTML = `<div class="empty-state">${t('adminNeedLogin')}</div>`;
        return;
    }

    if (!adminQueue.length) {
        queueNode.innerHTML = `<div class="empty-state">${t('adminEmptyQueue')}</div>`;
        return;
    }

    queueNode.innerHTML = adminQueue.map((item) => `
        <div class="admin-queue-item">
            <div style="display:flex; justify-content:space-between; gap:12px; align-items:start;">
                <div>
                    <strong>${escapeHtml(item.cafeName)}</strong>
                    <p class="area-card__meta">${escapeHtml(item.neighborhood)} · ${escapeHtml(item.reporterName || 'Anon')} · ${new Date(item.submittedAt).toLocaleString('id-ID')}</p>
                </div>
                <span class="badge badge-muted">${escapeHtml(item.wifiMbps)} Mbps</span>
            </div>
            <p class="area-card__meta" style="margin-top:8px;">${escapeHtml(item.plugs)} · ${escapeHtml(item.noise)}</p>
            ${item.notes ? `<p style="margin-top:8px; font-size:12px;">${escapeHtml(item.notes)}</p>` : ''}
            ${item.screenshotUrl ? `<a class="btn" style="margin-top:12px;" href="${escapeHtml(item.screenshotUrl)}" target="_blank" rel="noopener noreferrer">Lihat screenshot</a>` : ''}
            <div class="admin-queue-actions">
                <button class="btn btn-primary" type="button" onclick="reviewReport('${escapeHtml(item.id)}', 'approve')">Approve</button>
                <button class="btn" type="button" onclick="reviewReport('${escapeHtml(item.id)}', 'reject')">Reject</button>
            </div>
        </div>
    `).join('');
}

async function fetchAdminQueue() {
    if (!adminToken || !shouldUseBackend()) return;
    const result = await apiFetch('get-admin-queue', {
        method: 'GET',
        headers: {
            'x-admin-token': adminToken
        }
    });
    adminQueue = result.queue || [];
    renderAdminQueue();
    renderProfileSummary();
}

async function openAdminMode() {
    if (!shouldUseBackend()) {
        setAdminStatus(t('adminNeedBackend'), 'error');
        return;
    }

    if (!adminToken) {
        const token = window.prompt(t('adminPrompt'));
        if (!token) return;
        adminToken = token.trim();
        localStorage.setItem('colokkan_admin_token', adminToken);
    }

    try {
        setAdminStatus(t('loadingQueue'), 'info');
        await fetchAdminQueue();
        setAdminStatus(t('queueReady', { count: adminQueue.length }), 'success');
    } catch (error) {
        adminToken = '';
        localStorage.removeItem('colokkan_admin_token');
        adminQueue = [];
        renderAdminQueue();
        renderProfileSummary();
        setAdminStatus(error.message, 'error');
    }
}

async function reviewReport(reportId, action) {
    if (!shouldUseBackend()) {
        setAdminStatus(t('reviewNeedBackend'), 'error');
        return;
    }

    let rejectionReason = '';
    if (action === 'reject') {
        rejectionReason = window.prompt(t('rejectPrompt'));
        if (rejectionReason === null) return;
    }

    try {
        setAdminStatus(action === 'approve' ? t('approving') : t('rejecting'), 'info');
        await apiFetch('review-report', {
            method: 'POST',
            headers: {
                'x-admin-token': adminToken
            },
            body: JSON.stringify({
                reportId,
                action,
                rejectionReason
            })
        });
        await Promise.all([fetchAdminQueue(), loadCafes()]);
        setAdminStatus(action === 'approve' ? t('approvedDone') : t('rejectedDone'), 'success');
    } catch (error) {
        setAdminStatus(error.message, 'error');
    }
}

const searchInput = document.getElementById('search-input');
if (searchInput) {
    searchInput.addEventListener('input', (event) => {
        searchQuery = event.target.value.toLowerCase();
        renderList();
    });
}

const observedAtInput = document.getElementById('contribute-observed-at');
if (observedAtInput && !observedAtInput.value) {
    observedAtInput.value = getLocalDateTimeValue();
}

applyLanguageToShell();
switchTab(currentTab);
updateModeButtons();
renderAreaGrid();
renderList();
relight();
loadCafes();

window.applyFilters = applyFilters;
window.resetFilters = resetFilters;
window.handleFileUpload = handleFileUpload;
window.handleFormSubmit = handleFormSubmit;
window.openBestMatch = openBestMatch;
window.openGoNowSpot = openGoNowSpot;
window.openAdminMode = openAdminMode;
window.requestUserLocation = requestUserLocation;
window.reviewReport = reviewReport;
window.setLanguage = setLanguage;
window.setWorkMode = setWorkMode;

document.querySelector('.mode-chips')?.addEventListener('keydown', (event) => {
    const keys = { ArrowRight: 1, ArrowDown: 1, ArrowLeft: -1, ArrowUp: -1 };
    if (!(event.key in keys)) return;
    const chips = Array.from(document.querySelectorAll('.mode-chip'));
    const index = chips.findIndex((chip) => chip.dataset.mode === currentMode);
    const next = chips[(index + keys[event.key] + chips.length) % chips.length];
    event.preventDefault();
    setWorkMode(next.dataset.mode);
    next.focus();
});
window.showContribute = showContribute;
window.showDetail = showDetail;
window.showProfile = showProfile;
window.showRadar = showRadar;
window.switchTab = switchTab;
