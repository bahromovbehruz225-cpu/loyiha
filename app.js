(function () {
  'use strict';

  function isoToFlag(cc) {
    if (cc === 'EU') return '🇪🇺';
    if (!cc || cc.length !== 2) return '🏳️';
    const base = 0x1f1e6;
    return String.fromCodePoint(
      cc.charCodeAt(0) - 65 + base,
      cc.charCodeAt(1) - 65 + base
    );
  }

  const RAW_CURRENCIES = [
    ['USD', 'AQSH dollari', 'Amerika Qo‘shma Shtatlari', 'US', '$', 'americas', true],
    ['UZS', 'O‘zbekiston so‘mi', 'O‘zbekiston', 'UZ', 'so‘m', 'central_asia', true],
    ['EUR', 'Yevro', 'Yevropa Ittifoqi', 'EU', '€', 'europe', true],
    ['RUB', 'Rossiya rubli', 'Rossiya', 'RU', '₽', 'europe', true],
    ['GBP', 'Britaniya funti', 'Buyuk Britaniya', 'GB', '£', 'europe', true],
    ['TRY', 'Turkiya lirasi', 'Turkiya', 'TR', '₺', 'middle_east', true],
    ['KZT', 'Qozog‘iston tengesi', 'Qozog‘iston', 'KZ', '₸', 'central_asia', true],
    ['AED', 'BAA dirhami', 'Birlashgan Arab Amirliklari', 'AE', 'د.إ', 'middle_east', true],
    ['CNY', 'Xitoy yuani', 'Xitoy', 'CN', '¥', 'asia', true],
    ['JPY', 'Yaponiya iyenasi', 'Yaponiya', 'JP', '¥', 'asia', true],
    ['KRW', 'Janubiy Koreya voni', 'Janubiy Koreya', 'KR', '₩', 'asia', true],
    ['CHF', 'Shveytsariya franki', 'Shveytsariya', 'CH', 'CHF', 'europe', true],
    ['KGS', 'Qirg‘iziston somi', 'Qirg‘iziston', 'KG', 'с', 'central_asia', true],
    ['TJS', 'Tojikiston somonisi', 'Tojikiston', 'TJ', 'SM', 'central_asia', true],
    ['TMT', 'Turkmaniston manati', 'Turkmaniston', 'TM', 'm', 'central_asia'],
    ['AZN', 'Ozarbayjon manati', 'Ozarbayjon', 'AZ', '₼', 'asia'],
    ['GEL', 'Gruziya larisi', 'Gruziya', 'GE', '₾', 'europe'],
    ['AMD', 'Armaniston drami', 'Armaniston', 'AM', '֏', 'asia'],
    ['BYN', 'Belarus rubli', 'Belarus', 'BY', 'Br', 'europe'],
    ['UAH', 'Ukraina grivnasi', 'Ukraina', 'UA', '₴', 'europe'],
    ['PLN', 'Polsha zlotiysi', 'Polsha', 'PL', 'zł', 'europe'],
    ['CZK', 'Chexiya kronasi', 'Chexiya', 'CZ', 'Kč', 'europe'],
    ['HUF', 'Vengriya forinti', 'Vengriya', 'HU', 'Ft', 'europe'],
    ['RON', 'Ruminiya leyi', 'Ruminiya', 'RO', 'lei', 'europe'],
    ['BGN', 'Bolgariya levi', 'Bolgariya', 'BG', 'лв', 'europe'],
    ['SEK', 'Shvetsiya kronasi', 'Shvetsiya', 'SE', 'kr', 'europe'],
    ['NOK', 'Norvegiya kronasi', 'Norvegiya', 'NO', 'kr', 'europe'],
    ['DKK', 'Daniya kronasi', 'Daniya', 'DK', 'kr', 'europe'],
    ['ISK', 'Islandiya kronasi', 'Islandiya', 'IS', 'kr', 'europe'],
    ['RSD', 'Serbiya dinori', 'Serbiya', 'RS', 'din', 'europe'],
    ['ALL', 'Albaniya leki', 'Albaniya', 'AL', 'L', 'europe'],
    ['BAM', 'Bosniya markasi', 'Bosniya va Gersegovina', 'BA', 'KM', 'europe'],
    ['MKD', 'Makedoniya dinori', 'Shimoliy Makedoniya', 'MK', 'ден', 'europe'],
    ['MDL', 'Moldova leyi', 'Moldova', 'MD', 'L', 'europe'],
    ['CAD', 'Kanada dollari', 'Kanada', 'CA', 'C$', 'americas', true],
    ['AUD', 'Avstraliya dollari', 'Avstraliya', 'AU', 'A$', 'oceania', true],
    ['NZD', 'Yangi Zelandiya dollari', 'Yangi Zelandiya', 'NZ', 'NZ$', 'oceania'],
    ['INR', 'Hindiston rupiyasi', 'Hindiston', 'IN', '₹', 'asia', true],
    ['PKR', 'Pokiston rupiyasi', 'Pokiston', 'PK', '₨', 'asia'],
    ['BDT', 'Bangladesh takasi', 'Bangladesh', 'BD', '৳', 'asia'],
    ['LKR', 'Shri-Lanka rupiyasi', 'Shri-Lanka', 'LK', 'Rs', 'asia'],
    ['NPR', 'Nepal rupiyasi', 'Nepal', 'NP', 'Rs', 'asia'],
    ['AFN', 'Afg‘oniston afg‘onisi', 'Afg‘oniston', 'AF', '؋', 'central_asia'],
    ['IRR', 'Eron riali', 'Eron', 'IR', '﷼', 'middle_east'],
    ['IQD', 'Iroq dinori', 'Iroq', 'IQ', 'ع.د', 'middle_east'],
    ['SAR', 'Saudiya riali', 'Saudiya Arabistoni', 'SA', '﷼', 'middle_east', true],
    ['QAR', 'Qatar riali', 'Qatar', 'QA', '﷼', 'middle_east'],
    ['KWD', 'Quvayt dinori', 'Quvayt', 'KW', 'د.ك', 'middle_east'],
    ['BHD', 'Bahrayn dinori', 'Bahrayn', 'BH', '.د.ب', 'middle_east'],
    ['OMR', 'Ummon riali', 'Ummon', 'OM', '﷼', 'middle_east'],
    ['JOD', 'Iordaniya dinori', 'Iordaniya', 'JO', 'د.ا', 'middle_east'],
    ['ILS', 'Isroil shekeli', 'Isroil', 'IL', '₪', 'middle_east'],
    ['LBP', 'Livan funti', 'Livan', 'LB', 'ل.ل', 'middle_east'],
    ['SYP', 'Suriya funti', 'Suriya', 'SY', '£', 'middle_east'],
    ['YER', 'Yaman riali', 'Yaman', 'YE', '﷼', 'middle_east'],
    ['EGP', 'Misr funti', 'Misr', 'EG', 'E£', 'africa'],
    ['SGD', 'Singapur dollari', 'Singapur', 'SG', 'S$', 'asia', true],
    ['HKD', 'Gonkong dollari', 'Gonkong', 'HK', 'HK$', 'asia'],
    ['TWD', 'Tayvan dollari', 'Tayvan', 'TW', 'NT$', 'asia'],
    ['MYR', 'Malayziya ringgiti', 'Malayziya', 'MY', 'RM', 'asia'],
    ['IDR', 'Indoneziya rupiyasi', 'Indoneziya', 'ID', 'Rp', 'asia'],
    ['THB', 'Tailand bati', 'Tailand', 'TH', '฿', 'asia'],
    ['VND', 'Vyetnam dongi', 'Vyetnam', 'VN', '₫', 'asia'],
    ['PHP', 'Filippin pesosi', 'Filippin', 'PH', '₱', 'asia'],
    ['MMK', 'Myanma kyati', 'Myanma', 'MM', 'K', 'asia'],
    ['KHR', 'Kambodja rieli', 'Kambodja', 'KH', '៛', 'asia'],
    ['LAK', 'Laos kipi', 'Laos', 'LA', '₭', 'asia'],
    ['BND', 'Bruney dollari', 'Bruney', 'BN', 'B$', 'asia'],
    ['MNT', 'Mo‘g‘uliston tugriki', 'Mo‘g‘uliston', 'MN', '₮', 'asia'],
    ['MOP', 'Makao patakasi', 'Makao', 'MO', 'MOP$', 'asia'],
    ['MVR', 'Maldiv rufiyasi', 'Maldiv orollari', 'MV', 'Rf', 'asia'],
    ['BTN', 'Butan ngultrumi', 'Butan', 'BT', 'Nu.', 'asia'],
    ['MXN', 'Meksika pesosi', 'Meksika', 'MX', 'Mex$', 'americas'],
    ['BRL', 'Braziliya reali', 'Braziliya', 'BR', 'R$', 'americas', true],
    ['ARS', 'Argentina pesosi', 'Argentina', 'AR', '$', 'americas'],
    ['CLP', 'Chili pesosi', 'Chili', 'CL', 'CLP$', 'americas'],
    ['COP', 'Kolumbiya pesosi', 'Kolumbiya', 'CO', 'COL$', 'americas'],
    ['PEN', 'Peru soli', 'Peru', 'PE', 'S/', 'americas'],
    ['UYU', 'Urugvay pesosi', 'Urugvay', 'UY', '$U', 'americas'],
    ['PYG', 'Paragvay guaranisi', 'Paragvay', 'PY', '₲', 'americas'],
    ['BOB', 'Boliviya bolivianosi', 'Boliviya', 'BO', 'Bs.', 'americas'],
    ['VES', 'Venesuela bolivari', 'Venesuela', 'VE', 'Bs.', 'americas'],
    ['CRC', 'Kosta-Rika koloni', 'Kosta-Rika', 'CR', '₡', 'americas'],
    ['GTQ', 'Gvatemala ketsali', 'Gvatemala', 'GT', 'Q', 'americas'],
    ['HNL', 'Gonduras lempirasi', 'Gonduras', 'HN', 'L', 'americas'],
    ['NIO', 'Nikaragua kordobasi', 'Nikaragua', 'NI', 'C$', 'americas'],
    ['PAB', 'Panama balboasi', 'Panama', 'PA', 'B/.', 'americas'],
    ['DOP', 'Dominikan pesosi', 'Dominikan Respublikasi', 'DO', 'RD$', 'americas'],
    ['CUP', 'Kuba pesosi', 'Kuba', 'CU', '$', 'americas'],
    ['JMD', 'Yamayka dollari', 'Yamayka', 'JM', 'J$', 'americas'],
    ['TTD', 'Trinidad dollari', 'Trinidad va Tobago', 'TT', 'TT$', 'americas'],
    ['BSD', 'Bagama dollari', 'Bagama orollari', 'BS', 'B$', 'americas'],
    ['BBD', 'Barbados dollari', 'Barbados', 'BB', 'Bds$', 'americas'],
    ['BZD', 'Beliz dollari', 'Beliz', 'BZ', 'BZ$', 'americas'],
    ['HTG', 'Gaiti gurdi', 'Gaiti', 'HT', 'G', 'americas'],
    ['GYD', 'Gayana dollari', 'Gayana', 'GY', 'G$', 'americas'],
    ['SRD', 'Surinam dollari', 'Surinam', 'SR', '$', 'americas'],
    ['AWG', 'Aruba florini', 'Aruba', 'AW', 'ƒ', 'americas'],
    ['ANG', 'Antil guldeni', 'Kyurasao', 'CW', 'ƒ', 'americas'],
    ['XCD', 'Sharqiy Karib dollari', 'Karib davlatlari', 'AG', 'EC$', 'americas'],
    ['KYD', 'Kayman dollari', 'Kayman orollari', 'KY', 'CI$', 'americas'],
    ['BMD', 'Bermuda dollari', 'Bermuda', 'BM', 'BD$', 'americas'],
    ['FKP', 'Folklend funti', 'Folklend orollari', 'FK', '£', 'americas'],
    ['ZAR', 'Janubiy Afrika randi', 'Janubiy Afrika', 'ZA', 'R', 'africa'],
    ['NGN', 'Nigeriya nayrasi', 'Nigeriya', 'NG', '₦', 'africa'],
    ['KES', 'Keniya shillingi', 'Keniya', 'KE', 'KSh', 'africa'],
    ['TZS', 'Tanzaniya shillingi', 'Tanzaniya', 'TZ', 'TSh', 'africa'],
    ['UGX', 'Uganda shillingi', 'Uganda', 'UG', 'USh', 'africa'],
    ['ETB', 'Efiopiya biri', 'Efiopiya', 'ET', 'Br', 'africa'],
    ['GHS', 'Gana sedisi', 'Gana', 'GH', '₵', 'africa'],
    ['MAD', 'Marokash dirhami', 'Marokash', 'MA', 'MAD', 'africa'],
    ['DZD', 'Jazoir dinori', 'Jazoir', 'DZ', 'دج', 'africa'],
    ['TND', 'Tunis dinori', 'Tunis', 'TN', 'د.ت', 'africa'],
    ['LYD', 'Liviya dinori', 'Liviya', 'LY', 'ل.د', 'africa'],
    ['SDG', 'Sudan funti', 'Sudan', 'SD', 'ج.س.', 'africa'],
    ['SSP', 'Janubiy Sudan funti', 'Janubiy Sudan', 'SS', '£', 'africa'],
    ['AOA', 'Angola kvanzasi', 'Angola', 'AO', 'Kz', 'africa'],
    ['MZN', 'Mozambik metikali', 'Mozambik', 'MZ', 'MT', 'africa'],
    ['ZMW', 'Zambiya kvachasi', 'Zambiya', 'ZM', 'ZK', 'africa'],
    ['BWP', 'Botsvana pulasi', 'Botsvana', 'BW', 'P', 'africa'],
    ['NAD', 'Namibiya dollari', 'Namibiya', 'NA', 'N$', 'africa'],
    ['MUR', 'Mavrikiy rupiyasi', 'Mavrikiy', 'MU', '₨', 'africa'],
    ['SCR', 'Seyshel rupiyasi', 'Seyshel orollari', 'SC', '₨', 'africa'],
    ['RWF', 'Ruanda franki', 'Ruanda', 'RW', 'FRw', 'africa'],
    ['BIF', 'Burundi franki', 'Burundi', 'BI', 'FBu', 'africa'],
    ['CDF', 'Kongo franki', 'Kongo DR', 'CD', 'FC', 'africa'],
    ['XAF', 'Markaziy Afrika franki', 'Markaziy Afrika', 'CM', 'FCFA', 'africa'],
    ['XOF', 'G‘arbiy Afrika franki', 'G‘arbiy Afrika', 'SN', 'CFA', 'africa'],
    ['MGA', 'Madagaskar ariarisi', 'Madagaskar', 'MG', 'Ar', 'africa'],
    ['MWK', 'Malavi kvachasi', 'Malavi', 'MW', 'MK', 'africa'],
    ['SOS', 'Somali shillingi', 'Somali', 'SO', 'Sh', 'africa'],
    ['DJF', 'Jibuti franki', 'Jibuti', 'DJ', 'Fdj', 'africa'],
    ['ERN', 'Eritreya nakfasi', 'Eritreya', 'ER', 'Nfk', 'africa'],
    ['GMD', 'Gambiya dalasisi', 'Gambiya', 'GM', 'D', 'africa'],
    ['GNF', 'Gvineya franki', 'Gvineya', 'GN', 'FG', 'africa'],
    ['LRD', 'Liberiya dollari', 'Liberiya', 'LR', 'L$', 'africa'],
    ['SLE', 'Syerra-Leone leonesi', 'Syerra-Leone', 'SL', 'Le', 'africa'],
    ['MRU', 'Mavritaniya ugiyasi', 'Mavritaniya', 'MR', 'UM', 'africa'],
    ['CVE', 'Kabo-Verde eskudosi', 'Kabo-Verde', 'CV', '$', 'africa'],
    ['STN', 'San-Tome dobrasi', 'San-Tome va Prinsipi', 'ST', 'Db', 'africa'],
    ['KMF', 'Komor franki', 'Komor orollari', 'KM', 'CF', 'africa'],
    ['LSL', 'Lesoto lotisi', 'Lesoto', 'LS', 'L', 'africa'],
    ['SZL', 'Esvatini lilangenisi', 'Esvatini', 'SZ', 'E', 'africa'],
    ['ZWL', 'Zimbabve dollari', 'Zimbabve', 'ZW', 'Z$', 'africa'],
    ['FJD', 'Fiji dollari', 'Fiji', 'FJ', 'FJ$', 'oceania'],
    ['PGK', 'Papua Yangi Gvineya kinasi', 'Papua Yangi Gvineya', 'PG', 'K', 'oceania'],
    ['SBD', 'Solomon orollari dollari', 'Solomon orollari', 'SB', 'SI$', 'oceania'],
    ['VUV', 'Vanuatu vatusi', 'Vanuatu', 'VU', 'VT', 'oceania'],
    ['WST', 'Samoa talasi', 'Samoa', 'WS', 'WS$', 'oceania'],
    ['TOP', 'Tonga paangasi', 'Tonga', 'TO', 'T$', 'oceania'],
    ['XPF', 'Tinch okean franki', 'Fransuz Polineziyasi', 'PF', '₣', 'oceania'],
    ['KID', 'Kiribati dollari', 'Kiribati', 'KI', '$', 'oceania'],
    ['TVD', 'Tuvalu dollari', 'Tuvalu', 'TV', '$', 'oceania'],
    ['FOK', 'Farer kronasi', 'Farer orollari', 'FO', 'kr', 'europe'],
    ['GIP', 'Gibraltar funti', 'Gibraltar', 'GI', '£', 'europe'],
    ['GGP', 'Gernsi funti', 'Gernsi', 'GG', '£', 'europe'],
    ['JEP', 'Jersi funti', 'Jersi', 'JE', '£', 'europe'],
    ['IMP', 'Men oroli funti', 'Men oroli', 'IM', '£', 'europe'],
    ['SHP', 'Muqaddas Yelena funti', 'Muqaddas Yelena', 'SH', '£', 'africa'],
  ];

  const CURRENCIES = RAW_CURRENCIES.map(
    ([code, nameUz, countryUz, countryCode, symbol, region, popular]) => ({
      code,
      nameUz,
      countryUz,
      countryCode,
      flag: isoToFlag(countryCode),
      symbol,
      region,
      popular: Boolean(popular),
    })
  );

  const CURRENCY_MAP = Object.fromEntries(CURRENCIES.map((c) => [c.code, c]));

  const REGION_LABELS = {
    all: 'Barchasi',
    favorites: 'Sevimlilar',
    central_asia: 'Markaziy Osiyo',
    europe: 'Yevropa',
    asia: 'Osiyo',
    americas: 'Amerika',
    middle_east: 'Yaqin Sharq',
    africa: 'Afrika',
    oceania: 'Okeaniya',
  };

  const POPULAR_PAIRS = [
    ['USD', 'UZS'],
    ['EUR', 'UZS'],
    ['RUB', 'UZS'],
    ['TRY', 'UZS'],
    ['KZT', 'UZS'],
    ['GBP', 'UZS'],
    ['AED', 'UZS'],
  ];

  const CACHE_TTL_MS = 5 * 60 * 1000;
  const rateCache = new Map();

  const state = {
    fromCode: 'USD',
    toCode: 'UZS',
    amountText: '100',
    ratesData: null,
    loading: false,
    error: null,
    swapAngle: 0,
    pickerMode: null,
    modalTab: 'all',
    modalQuery: '',
    tableRegion: 'all',
    tableQuery: '',
    favorites: loadStorage('cpro_favs', ['USD', 'UZS', 'EUR', 'RUB', 'TRY', 'KZT', 'GBP', 'AED']),
    history: loadStorage('cpro_history', []),
    darkMode: loadTheme(),
  };

  function loadStorage(key, fallback) {
    try {
      const raw = localStorage.getItem(key);
      return raw ? JSON.parse(raw) : fallback;
    } catch {
      return fallback;
    }
  }

  function saveStorage(key, value) {
    try {
      localStorage.setItem(key, JSON.stringify(value));
    } catch {
      // ignore
    }
  }

  function loadTheme() {
    try {
      const saved = localStorage.getItem('cpro_theme');
      if (saved) return saved === 'dark';
      return window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches;
    } catch {
      return false;
    }
  }

  function applyTheme() {
    document.documentElement.classList.toggle('dark', state.darkMode);
    document.getElementById('theme-toggle').textContent = state.darkMode ? '☀️' : '🌙';
    try {
      localStorage.setItem('cpro_theme', state.darkMode ? 'dark' : 'light');
    } catch {
      // ignore
    }
  }

  function escapeHtml(str) {
    return String(str).replace(/[&<>"']/g, (ch) => {
      const map = { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' };
      return map[ch];
    });
  }

  function formatMoney(value) {
    if (!Number.isFinite(value)) return '0';
    const abs = Math.abs(value);
    const maxDigits = abs >= 1000 ? 2 : abs >= 1 ? 4 : 6;
    return new Intl.NumberFormat('en-US', {
      minimumFractionDigits: abs >= 1 ? 2 : 0,
      maximumFractionDigits: maxDigits,
    }).format(value);
  }

  function formatRate(value) {
    if (!Number.isFinite(value)) return '—';
    const abs = Math.abs(value);
    const digits = abs >= 100 ? 2 : abs >= 1 ? 4 : 6;
    return new Intl.NumberFormat('en-US', {
      minimumFractionDigits: 2,
      maximumFractionDigits: digits,
    }).format(value);
  }

  function formatTimestamp(ts) {
    const d = new Date(ts);
    if (Number.isNaN(d.getTime())) return '—';
    const p = (n) => String(n).padStart(2, '0');
    return `${p(d.getDate())}.${p(d.getMonth() + 1)}.${d.getFullYear()} · ${p(d.getHours())}:${p(d.getMinutes())}`;
  }

  async function fetchWithTimeout(url, ms = 8000) {
    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), ms);
    try {
      return await fetch(url, { signal: controller.signal });
    } finally {
      clearTimeout(timer);
    }
  }

  async function getLiveRates(base, forceRefresh = false) {
    const code = base.toUpperCase();
    if (!forceRefresh) {
      const cached = rateCache.get(code);
      if (cached && Date.now() - cached.fetchedAt < CACHE_TTL_MS) {
        return cached;
      }
    }

    try {
      const res = await fetchWithTimeout(`https://open.er-api.com/v6/latest/${encodeURIComponent(code)}`);
      if (!res.ok) throw new Error('HTTP ' + res.status);
      const data = await res.json();
      if (data.result !== 'success' || !data.rates) throw new Error('Noto‘g‘ri javob');
      const result = {
        base: code,
        rates: data.rates,
        updatedAt: data.time_last_update_unix ? data.time_last_update_unix * 1000 : Date.now(),
        fetchedAt: Date.now(),
        provider: 'ExchangeRate Open API',
      };
      rateCache.set(code, result);
      return result;
    } catch {
      const lower = code.toLowerCase();
      const res = await fetchWithTimeout(
        `https://cdn.jsdelivr.net/npm/@fawazahmed0/currency-api@latest/v1/currencies/${encodeURIComponent(lower)}.json`
      );
      if (!res.ok) throw new Error('Zaxira API xatosi');
      const data = await res.json();
      const rawMap = data[lower];
      if (!rawMap || typeof rawMap !== 'object') throw new Error('Ma’lumot topilmadi');
      const rates = {};
      for (const [k, v] of Object.entries(rawMap)) {
        if (typeof v === 'number' && Number.isFinite(v)) rates[k.toUpperCase()] = v;
      }
      rates[code] = 1;
      const parsedDate = data.date ? Date.parse(data.date) : NaN;
      const result = {
        base: code,
        rates,
        updatedAt: Number.isFinite(parsedDate) ? parsedDate : Date.now(),
        fetchedAt: Date.now(),
        provider: 'Open Currency CDN',
      };
      rateCache.set(code, result);
      return result;
    }
  }

  async function loadRates(forceRefresh = false) {
    state.loading = true;
    state.error = null;
    renderAll();

    try {
      state.ratesData = await getLiveRates(state.fromCode, forceRefresh);
    } catch {
      state.error =
        'Valyuta kurslarini yuklab bo‘lmadi. Internet aloqasini tekshiring va qayta urinib ko‘ring.';
    } finally {
      state.loading = false;
      renderAll();
    }
  }

  function getNumericAmount() {
    const val = Number(state.amountText);
    return Number.isFinite(val) && val >= 0 ? val : 0;
  }

  function getUnitRate() {
    if (state.fromCode === state.toCode) return 1;
    if (!state.ratesData || state.ratesData.base !== state.fromCode) return null;
    const rate = state.ratesData.rates[state.toCode];
    return typeof rate === 'number' && Number.isFinite(rate) ? rate : null;
  }

  function renderConverter() {
    const fromMeta = CURRENCY_MAP[state.fromCode];
    const toMeta = CURRENCY_MAP[state.toCode];
    const unitRate = getUnitRate();
    const amount = getNumericAmount();
    const converted = unitRate !== null ? amount * unitRate : null;

    document.getElementById('refresh-btn').disabled = state.loading;
    document.getElementById('refresh-icon').className = state.loading ? 'spinning' : '';

    const errorBox = document.getElementById('api-error');
    if (state.error) {
      errorBox.classList.remove('hidden');
      document.getElementById('api-error-msg').textContent = state.error;
    } else {
      errorBox.classList.add('hidden');
    }

    document.getElementById('from-flag').textContent = fromMeta.flag;
    document.getElementById('from-code').textContent = fromMeta.code;
    document.getElementById('from-country').textContent = fromMeta.countryUz;
    document.getElementById('from-name').textContent = fromMeta.nameUz;

    document.getElementById('to-flag').textContent = toMeta.flag;
    document.getElementById('to-code').textContent = toMeta.code;
    document.getElementById('to-country').textContent = toMeta.countryUz;
    document.getElementById('to-name').textContent = toMeta.nameUz;

    const resultEl = document.getElementById('result-display');
    if (state.loading && unitRate === null) {
      resultEl.textContent = 'Yuklanmoqda...';
    } else if (converted !== null) {
      resultEl.textContent = formatMoney(converted);
    } else {
      resultEl.textContent = '—';
    }

    const unitRow = document.getElementById('unit-rate-row');
    if (unitRate !== null && unitRate > 0) {
      unitRow.textContent = `1 ${fromMeta.code} = ${formatRate(unitRate)} ${toMeta.code} · 1 ${toMeta.code} = ${formatRate(1 / unitRate)} ${fromMeta.code}`;
    } else {
      unitRow.textContent = state.loading ? 'Jonli kurs yuklanmoqda...' : 'Kurs ma’lumoti mavjud emas';
    }

    const updatedRow = document.getElementById('updated-row');
    const heroMeta = document.getElementById('hero-meta');
    if (state.ratesData) {
      const ts = formatTimestamp(state.ratesData.updatedAt);
      updatedRow.textContent = `Yangilangan: ${ts} · Manba: ${state.ratesData.provider}`;
      heroMeta.textContent = `${CURRENCIES.length} ta valyuta · Yangilangan: ${ts} · ${state.ratesData.provider}`;
      heroMeta.classList.remove('hidden');
    } else {
      updatedRow.textContent = '';
      heroMeta.classList.add('hidden');
    }

    document.getElementById('copy-btn').disabled = converted === null;
    document.getElementById('save-history-btn').disabled = converted === null;

    document.querySelectorAll('.preset-btn').forEach((btn) => {
      btn.classList.toggle('active', btn.dataset.amount === state.amountText);
    });

    const pairsList = document.getElementById('popular-pairs-list');
    pairsList.innerHTML = POPULAR_PAIRS.map(([f, t]) => {
      const fm = CURRENCY_MAP[f];
      const active = state.fromCode === f && state.toCode === t ? 'active' : '';
      return `<button type="button" class="pair-chip ${active}" data-from="${f}" data-to="${t}">${fm.flag} <span class="mono">${f} → ${t}</span></button>`;
    }).join('');
  }

  function renderTable() {
    const baseMeta = CURRENCY_MAP[state.fromCode];
    const amount = getNumericAmount() || 1;
    const rates = state.ratesData && state.ratesData.base === state.fromCode ? state.ratesData.rates : null;

    document.getElementById('table-subtitle').textContent =
      `Asosiy valyuta: ${formatMoney(amount)} ${baseMeta.code} (${baseMeta.nameUz}) · Jami ${CURRENCIES.length} ta valyuta`;
    document.getElementById('th-unit').textContent = `1 ${baseMeta.code} kursi`;
    document.getElementById('th-total').textContent = `${formatMoney(amount)} ${baseMeta.code}`;

    const tabsEl = document.getElementById('region-tabs');
    tabsEl.innerHTML = Object.entries(REGION_LABELS)
      .map(([key, label]) => {
        const text = key === 'favorites' ? `${label} (${state.favorites.length})` : label;
        const active = state.tableRegion === key ? 'active' : '';
        return `<button type="button" class="tab-btn ${active}" data-region="${key}">${text}</button>`;
      })
      .join('');

    const q = state.tableQuery.trim().toLowerCase();
    const list = CURRENCIES.filter((c) => {
      if (state.tableRegion === 'favorites' && !state.favorites.includes(c.code)) return false;
      if (state.tableRegion !== 'all' && state.tableRegion !== 'favorites' && c.region !== state.tableRegion) {
        return false;
      }
      if (!q) return true;
      return (
        c.code.toLowerCase().includes(q) ||
        c.nameUz.toLowerCase().includes(q) ||
        c.countryUz.toLowerCase().includes(q)
      );
    });

    const tbody = document.getElementById('rates-tbody');
    if (list.length === 0) {
      tbody.innerHTML = `<tr><td colspan="6" style="text-align:center;padding:36px;">Mos valyuta topilmadi</td></tr>`;
      return;
    }

    tbody.innerHTML = list
      .map((c) => {
        const isFav = state.favorites.includes(c.code);
        const isSel = c.code === state.toCode;
        const rate = c.code === baseMeta.code ? 1 : rates?.[c.code];
        const hasRate = typeof rate === 'number' && Number.isFinite(rate);
        const total = hasRate ? amount * rate : null;

        return `
          <tr data-code="${c.code}" class="${isSel ? 'selected-row' : ''}">
            <td class="col-fav">
              <button type="button" class="fav-star ${isFav ? 'active' : ''}" data-fav="${c.code}" aria-label="Sevimli">
                ${isFav ? '★' : '☆'}
              </button>
            </td>
            <td>
              <div class="cell-currency">
                <span class="flag-box">${c.flag}</span>
                <div>
                  <div><strong class="code-text">${c.code}</strong> <span style="color:var(--text-muted);font-size:12px;">${escapeHtml(c.symbol)}</span></div>
                  <div style="font-size:12px;color:var(--text-muted);">${escapeHtml(c.nameUz)}</div>
                </div>
              </div>
            </td>
            <td>${escapeHtml(c.countryUz)}</td>
            <td class="text-right mono">${hasRate ? formatRate(rate) : '—'}</td>
            <td class="text-right mono"><strong>${total !== null ? formatMoney(total) : '—'}</strong></td>
            <td class="text-right"><span class="select-pill">${isSel ? 'Tanlangan' : 'Hisoblash ↗'}</span></td>
          </tr>
        `;
      })
      .join('');
  }

  function renderHistory() {
    const clearBtn = document.getElementById('clear-history-btn');
    const container = document.getElementById('history-container');

    if (state.history.length === 0) {
      clearBtn.classList.add('hidden');
      container.innerHTML = `<div class="history-empty">Hozircha saqlangan hisob-kitoblar yo‘q. Yuqoridagi konvertorda «Tarixga saqlash» tugmasini bosing.</div>`;
      return;
    }

    clearBtn.classList.remove('hidden');
    container.innerHTML = `<div class="history-grid">${state.history
      .map((item) => {
        const fm = CURRENCY_MAP[item.fromCode];
        const tm = CURRENCY_MAP[item.toCode];
        if (!fm || !tm) return '';
        return `
          <div class="history-card">
            <div>
              <div class="mono" style="font-size:13px;font-weight:700;">
                ${fm.flag} ${formatMoney(item.amount)} ${item.fromCode} → ${tm.flag} <span style="color:var(--accent);">${formatMoney(item.result)} ${item.toCode}</span>
              </div>
              <div class="mono" style="margin-top:6px;font-size:11px;color:var(--text-muted);">
                1 ${item.fromCode} = ${formatRate(item.rate)} ${item.toCode} · ${formatTimestamp(item.savedAt)}
              </div>
            </div>
            <div style="display:flex;gap:6px;">
              <button type="button" class="btn btn-outline" data-apply="${item.id}" style="padding:6px 10px;font-size:12px;">Qo‘llash</button>
              <button type="button" class="btn-icon" data-del="${item.id}" aria-label="O‘chirish">🗑</button>
            </div>
          </div>
        `;
      })
      .join('')}</div>`;
  }

  function renderModal() {
    const modal = document.getElementById('picker-modal');
    if (!state.pickerMode) {
      modal.classList.add('hidden');
      return;
    }

    modal.classList.remove('hidden');
    document.getElementById('modal-title').textContent =
      state.pickerMode === 'from' ? 'Asosiy valyutani tanlang' : 'Maqsad valyutasini tanlang';
    document.getElementById('modal-fav-tab').textContent = `Sevimlilar (${state.favorites.length})`;

    const selected = state.pickerMode === 'from' ? state.fromCode : state.toCode;
    const rates = state.ratesData && state.ratesData.base === state.fromCode ? state.ratesData.rates : null;
    const q = state.modalQuery.trim().toLowerCase();

    const filtered = CURRENCIES.filter((c) => {
      if (state.modalTab === 'popular' && !c.popular) return false;
      if (state.modalTab === 'favorites' && !state.favorites.includes(c.code)) return false;
      if (!q) return true;
      return (
        c.code.toLowerCase().includes(q) ||
        c.nameUz.toLowerCase().includes(q) ||
        c.countryUz.toLowerCase().includes(q)
      );
    });

    const listEl = document.getElementById('modal-list');
    if (filtered.length === 0) {
      listEl.innerHTML = `<div style="text-align:center;padding:40px 16px;color:var(--text-muted);font-size:13px;">Mos valyuta topilmadi</div>`;
      return;
    }

    listEl.innerHTML = filtered
      .map((c) => {
        const isSel = c.code === selected;
        const isFav = state.favorites.includes(c.code);
        const rate = rates?.[c.code];
        return `
          <div class="modal-item ${isSel ? 'selected' : ''}" data-pick="${c.code}">
            <div class="cell-currency" style="flex:1;min-width:0;">
              <span class="flag-box">${c.flag}</span>
              <div style="min-width:0;">
                <div><strong class="code-text">${c.code}</strong> <span style="color:var(--text-muted);font-size:12px;">${escapeHtml(c.symbol)}</span> ${isSel ? '✓' : ''}</div>
                <div style="font-size:12px;color:var(--text-muted);white-space:nowrap;overflow:hidden;text-overflow:ellipsis;">
                  ${escapeHtml(c.nameUz)} · ${escapeHtml(c.countryUz)}
                </div>
              </div>
            </div>
            ${typeof rate === 'number' ? `<span class="mono" style="font-size:12px;color:var(--text-muted);">${formatRate(rate)}</span>` : ''}
            <button type="button" class="fav-star ${isFav ? 'active' : ''}" data-mfav="${c.code}">${isFav ? '★' : '☆'}</button>
          </div>
        `;
      })
      .join('');
  }

  function renderAll() {
    renderConverter();
    renderTable();
    renderHistory();
    renderModal();
  }

  function selectCurrency(mode, code) {
    if (mode === 'from') {
      if (code === state.toCode) state.toCode = state.fromCode;
      if (code !== state.fromCode) {
        state.fromCode = code;
        loadRates(false);
      }
    } else {
      if (code === state.fromCode) {
        state.fromCode = state.toCode;
        state.toCode = code;
        loadRates(false);
      } else {
        state.toCode = code;
      }
    }
    state.pickerMode = null;
    renderAll();
  }

  function toggleFavorite(code) {
    if (state.favorites.includes(code)) {
      state.favorites = state.favorites.filter((c) => c !== code);
    } else {
      state.favorites = [...state.favorites, code];
    }
    saveStorage('cpro_favs', state.favorites);
    renderAll();
  }

  // Event Listeners
  document.getElementById('theme-toggle').addEventListener('click', () => {
    state.darkMode = !state.darkMode;
    applyTheme();
  });

  document.getElementById('refresh-btn').addEventListener('click', () => loadRates(true));
  document.getElementById('retry-btn').addEventListener('click', () => loadRates(true));

  document.getElementById('amount-input').addEventListener('input', (e) => {
    const cleaned = e.target.value.replace(',', '.').replace(/[^0-9.]/g, '');
    if (cleaned.split('.').length <= 2) {
      state.amountText = cleaned;
    }
    e.target.value = state.amountText;
    renderConverter();
    renderTable();
  });

  document.getElementById('presets-group').addEventListener('click', (e) => {
    const btn = e.target.closest('.preset-btn');
    if (!btn) return;
    state.amountText = btn.dataset.amount;
    document.getElementById('amount-input').value = state.amountText;
    renderConverter();
    renderTable();
  });

  document.getElementById('swap-btn').addEventListener('click', (e) => {
    state.swapAngle += 180;
    e.currentTarget.style.transform = `rotate(${state.swapAngle}deg)`;
    const prevFrom = state.fromCode;
    state.fromCode = state.toCode;
    state.toCode = prevFrom;
    loadRates(false);
  });

  document.getElementById('copy-btn').addEventListener('click', async (e) => {
    const unitRate = getUnitRate();
    if (unitRate === null) return;
    const text = `${formatMoney(getNumericAmount() * unitRate)} ${state.toCode}`;
    try {
      await navigator.clipboard.writeText(text);
      const btn = e.currentTarget;
      btn.textContent = '✓ Nusxalandi';
      setTimeout(() => {
        btn.textContent = 'Natijani nusxalash';
      }, 1600);
    } catch {
      // ignore
    }
  });

  document.getElementById('save-history-btn').addEventListener('click', (e) => {
    const unitRate = getUnitRate();
    if (unitRate === null) return;
    const amount = getNumericAmount();
    state.history = [
      {
        id: `${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
        amount,
        fromCode: state.fromCode,
        toCode: state.toCode,
        result: amount * unitRate,
        rate: unitRate,
        savedAt: Date.now(),
      },
      ...state.history,
    ].slice(0, 20);
    saveStorage('cpro_history', state.history);
    renderHistory();
    const btn = e.currentTarget;
    btn.textContent = '✓ Saqlandi';
    setTimeout(() => {
      btn.textContent = 'Tarixga saqlash';
    }, 1500);
  });

  document.getElementById('popular-pairs-list').addEventListener('click', (e) => {
    const btn = e.target.closest('.pair-chip');
    if (!btn) return;
    const changedBase = btn.dataset.from !== state.fromCode;
    state.fromCode = btn.dataset.from;
    state.toCode = btn.dataset.to;
    if (changedBase) loadRates(false);
    else renderAll();
  });

  // Table search & region tabs
  document.getElementById('table-search').addEventListener('input', (e) => {
    state.tableQuery = e.target.value;
    document.getElementById('table-search-clear').classList.toggle('hidden', !state.tableQuery);
    renderTable();
  });

  document.getElementById('table-search-clear').addEventListener('click', () => {
    state.tableQuery = '';
    document.getElementById('table-search').value = '';
    document.getElementById('table-search-clear').classList.add('hidden');
    renderTable();
  });

  document.getElementById('region-tabs').addEventListener('click', (e) => {
    const btn = e.target.closest('.tab-btn');
    if (!btn) return;
    state.tableRegion = btn.dataset.region;
    renderTable();
  });

  document.getElementById('rates-tbody').addEventListener('click', (e) => {
    const favBtn = e.target.closest('[data-fav]');
    if (favBtn) {
      e.stopPropagation();
      toggleFavorite(favBtn.dataset.fav);
      return;
    }
    const row = e.target.closest('tr[data-code]');
    if (!row) return;
    selectCurrency('to', row.dataset.code);
    document.getElementById('converter').scrollIntoView({ behavior: 'smooth' });
  });

  // History actions
  document.getElementById('clear-history-btn').addEventListener('click', () => {
    state.history = [];
    saveStorage('cpro_history', []);
    renderHistory();
  });

  document.getElementById('history-container').addEventListener('click', (e) => {
    const applyBtn = e.target.closest('[data-apply]');
    if (applyBtn) {
      const entry = state.history.find((h) => h.id === applyBtn.dataset.apply);
      if (!entry) return;
      const baseChanged = entry.fromCode !== state.fromCode;
      state.fromCode = entry.fromCode;
      state.toCode = entry.toCode;
      state.amountText = String(entry.amount);
      document.getElementById('amount-input').value = state.amountText;
      if (baseChanged) loadRates(false);
      else renderAll();
      document.getElementById('converter').scrollIntoView({ behavior: 'smooth' });
      return;
    }
    const delBtn = e.target.closest('[data-del]');
    if (delBtn) {
      state.history = state.history.filter((h) => h.id !== delBtn.dataset.del);
      saveStorage('cpro_history', state.history);
      renderHistory();
    }
  });

  // Modal open/close/events
  document.getElementById('from-picker-btn').addEventListener('click', () => {
    state.pickerMode = 'from';
    state.modalQuery = '';
    document.getElementById('modal-search').value = '';
    document.getElementById('modal-search-clear').classList.add('hidden');
    renderModal();
    setTimeout(() => document.getElementById('modal-search').focus(), 40);
  });

  document.getElementById('to-picker-btn').addEventListener('click', () => {
    state.pickerMode = 'to';
    state.modalQuery = '';
    document.getElementById('modal-search').value = '';
    document.getElementById('modal-search-clear').classList.add('hidden');
    renderModal();
    setTimeout(() => document.getElementById('modal-search').focus(), 40);
  });

  document.getElementById('modal-close').addEventListener('click', () => {
    state.pickerMode = null;
    renderModal();
  });

  document.getElementById('picker-modal').addEventListener('click', (e) => {
    if (e.target.id === 'picker-modal') {
      state.pickerMode = null;
      renderModal();
    }
  });

  window.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && state.pickerMode) {
      state.pickerMode = null;
      renderModal();
    }
  });

  document.getElementById('modal-search').addEventListener('input', (e) => {
    state.modalQuery = e.target.value;
    document.getElementById('modal-search-clear').classList.toggle('hidden', !state.modalQuery);
    renderModal();
  });

  document.getElementById('modal-search-clear').addEventListener('click', () => {
    state.modalQuery = '';
    document.getElementById('modal-search').value = '';
    document.getElementById('modal-search-clear').classList.add('hidden');
    renderModal();
  });

  document.querySelector('.segmented-tabs').addEventListener('click', (e) => {
    const tab = e.target.closest('.seg-tab');
    if (!tab) return;
    state.modalTab = tab.dataset.tab;
    document.querySelectorAll('.seg-tab').forEach((t) => t.classList.toggle('active', t === tab));
    renderModal();
  });

  document.getElementById('modal-list').addEventListener('click', (e) => {
    const favBtn = e.target.closest('[data-mfav]');
    if (favBtn) {
      e.stopPropagation();
      toggleFavorite(favBtn.dataset.mfav);
      return;
    }
    const item = e.target.closest('[data-pick]');
    if (!item || !state.pickerMode) return;
    selectCurrency(state.pickerMode, item.dataset.pick);
  });

  // Init
  applyTheme();
  renderAll();
  loadRates(false);
})();