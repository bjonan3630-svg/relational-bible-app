import { neon } from '@neondatabase/serverless';

const BOOKS = [
  { id: 1, code: 'GEN', name: 'Genesis', test: 'OT', chapters: 50 },
  { id: 2, code: 'EXO', name: 'Exodus', test: 'OT', chapters: 40 },
  { id: 3, code: 'LEV', name: 'Leviticus', test: 'OT', chapters: 27 },
  { id: 4, code: 'NUM', name: 'Numbers', test: 'OT', chapters: 36 },
  { id: 5, code: 'DEU', name: 'Deuteronomy', test: 'OT', chapters: 34 },
  { id: 6, code: 'JOS', name: 'Joshua', test: 'OT', chapters: 24 },
  { id: 7, code: 'JDG', name: 'Judges', test: 'OT', chapters: 21 },
  { id: 8, code: 'RUT', name: 'Ruth', test: 'OT', chapters: 4 },
  { id: 9, code: '1SA', name: '1 Samuel', test: 'OT', chapters: 31 },
  { id: 10, code: '2SA', name: '2 Samuel', test: 'OT', chapters: 24 },
  { id: 11, code: '1KI', name: '1 Kings', test: 'OT', chapters: 22 },
  { id: 12, code: '2KI', name: '2 Kings', test: 'OT', chapters: 25 },
  { id: 13, code: '1CH', name: '1 Chronicles', test: 'OT', chapters: 29 },
  { id: 14, code: '2CH', name: '2 Chronicles', test: 'OT', chapters: 36 },
  { id: 15, code: 'EZR', name: 'Ezra', test: 'OT', chapters: 10 },
  { id: 16, code: 'NEH', name: 'Nehemiah', test: 'OT', chapters: 13 },
  { id: 17, code: 'EST', name: 'Esther', test: 'OT', chapters: 10 },
  { id: 18, code: 'JOB', name: 'Job', test: 'OT', chapters: 42 },
  { id: 19, code: 'PSA', name: 'Psalms', test: 'OT', chapters: 150 },
  { id: 20, code: 'PROV', name: 'Proverbs', test: 'OT', chapters: 31 },
  { id: 21, code: 'ECC', name: 'Ecclesiastes', test: 'OT', chapters: 12 },
  { id: 22, code: 'SNG', name: 'Song of Solomon', test: 'OT', chapters: 8 },
  { id: 23, code: 'ISA', name: 'Isaiah', test: 'OT', chapters: 66 },
  { id: 24, code: 'JER', name: 'Jeremiah', test: 'OT', chapters: 52 },
  { id: 25, code: 'LAM', name: 'Lamentations', test: 'OT', chapters: 5 },
  { id: 26, code: 'EZK', name: 'Ezekiel', test: 'OT', chapters: 48 },
  { id: 27, code: 'DAN', name: 'Daniel', test: 'OT', chapters: 12 },
  { id: 28, code: 'HOS', name: 'Hosea', test: 'OT', chapters: 14 },
  { id: 29, code: 'JOL', name: 'Joel', test: 'OT', chapters: 3 },
  { id: 30, code: 'AMO', name: 'Amos', test: 'OT', chapters: 9 },
  { id: 31, code: 'OBA', name: 'Obadiah', test: 'OT', chapters: 1 },
  { id: 32, code: 'JON', name: 'Jonah', test: 'OT', chapters: 4 },
  { id: 33, code: 'MIC', name: 'Micah', test: 'OT', chapters: 7 },
  { id: 34, code: 'NAM', name: 'Nahum', test: 'OT', chapters: 3 },
  { id: 35, code: 'HAB', name: 'Habakkuk', test: 'OT', chapters: 3 },
  { id: 36, code: 'ZEP', name: 'Zephaniah', test: 'OT', chapters: 3 },
  { id: 37, code: 'HAG', name: 'Haggai', test: 'OT', chapters: 2 },
  { id: 38, code: 'ZEC', name: 'Zechariah', test: 'OT', chapters: 14 },
  { id: 39, code: 'MAL', name: 'Malachi', test: 'OT', chapters: 4 },
  { id: 40, code: 'MAT', name: 'Matthew', test: 'NT', chapters: 28 },
  { id: 41, code: 'MRK', name: 'Mark', test: 'NT', chapters: 16 },
  { id: 42, code: 'LUK', name: 'Luke', test: 'NT', chapters: 24 },
  { id: 43, code: 'JHN', name: 'John', test: 'NT', chapters: 21 },
  { id: 44, code: 'ACT', name: 'Acts', test: 'NT', chapters: 28 },
  { id: 45, code: 'ROM', name: 'Romans', test: 'NT', chapters: 16 },
  { id: 46, code: '1CO', name: '1 Corinthians', test: 'NT', chapters: 16 },
  { id: 47, code: '2CO', name: '2 Corinthians', test: 'NT', chapters: 13 },
  { id: 48, code: 'GAL', name: 'Galatians', test: 'NT', chapters: 6 },
  { id: 49, code: 'EPH', name: 'Ephesians', test: 'NT', chapters: 6 },
  { id: 50, code: 'PHP', name: 'Philippians', test: 'NT', chapters: 4 },
  { id: 51, code: 'COL', name: 'Colossians', test: 'NT', chapters: 4 },
  { id: 52, code: '1TH', name: '1 Thessalonians', test: 'NT', chapters: 5 },
  { id: 53, code: '2TH', name: '2 Thessalonians', test: 'NT', chapters: 3 },
  { id: 54, code: '1TI', name: '1 Timothy', test: 'NT', chapters: 6 },
  { id: 55, code: '2TI', name: '2 Timothy', test: 'NT', chapters: 4 },
  { id: 56, code: 'TIT', name: 'Titus', test: 'NT', chapters: 3 },
  { id: 57, code: 'PHM', name: 'Philemon', test: 'NT', chapters: 1 },
  { id: 58, code: 'HEB', name: 'Hebrews', test: 'NT', chapters: 13 },
  { id: 59, code: 'JAS', name: 'James', test: 'NT', chapters: 5 },
  { id: 60, code: '1PE', name: '1 Peter', test: 'NT', chapters: 5 },
  { id: 61, code: '2PE', name: '2 Peter', test: 'NT', chapters: 3 },
  { id: 62, code: '1JN', name: '1 John', test: 'NT', chapters: 5 },
  { id: 63, code: '2JN', name: '2 John', test: 'NT', chapters: 1 },
  { id: 64, code: '3JN', name: '3 John', test: 'NT', chapters: 1 },
  { id: 65, code: 'JUD', name: 'Jude', test: 'NT', chapters: 1 },
  { id: 66, code: 'REV', name: 'Revelation', test: 'NT', chapters: 22 }
];

const USFM_CODE = { PROV: 'PRO' };

const HEBREW_CONSTRUCT_MAP = {
  'אשת': 'H802',
  'מכרה': 'H4377',
  'פנינים': 'H6443',
  'מפנינים': 'H6443',
  'ורחק': 'H7350',
  'ימצא': 'H4672',
  'מי': 'H4310'
};

function normalizeGreek(str) {
  return (str || '')
    .replace(/[ῥῤ]/g, 'ρ')
    .replace(/[Ῥ]/g, 'Ρ')
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/ς/g, 'σ')
    .toLowerCase();
}

function stripHebrewPoints(str) {
  return (str || '').replace(/[\u0591-\u05C7]/g, '');
}

function cleanBiblicalText(text) {
  return (text || '')
    .replace(/<S>\d+<\/S>/gi, ' ')
    .replace(/<[^>]*>/g, ' ')
    .replace(/\{[^}]*\}/g, ' ')
    .replace(/\[[^\]]*\]/g, ' ')
    .replace(/\b[A-Z]{1,4}(?:-[A-Z0-9]{1,6})+\b/g, ' ')
    .replace(/\b(?:PREP|CONJ|PRT|ADV|INJ|HEB|ARAM|N-PRI|A-NUI)\b/g, ' ')
    .replace(/\d+/g, ' ')
    .replace(/\s+([.,;·:?!])/g, '$1')
    .replace(/\s+/g, ' ')
    .trim();
}

let cachedHebrewNT = null;
async function fetchHebrewVerseAll66(bookId, engCh, engVs, mappedCh = engCh, mappedVs = engVs) {
  if (bookId <= 39) {
    // 1. Try mapped Masoretic chapter/verse first (e.g. Psalms superscriptions, 1 Kings 5:25)
    let txt = await fetchFirstAvailable(['WLC', 'OSMHB', 'HAB'], bookId, mappedCh, mappedVs);
    // 2. If bolls.life indexes that book by English KJV versification (like 1 Kings 5:11), try (engCh, engVs)
    if (!txt && (mappedCh !== engCh || mappedVs !== engVs)) {
      txt = await fetchFirstAvailable(['WLC', 'OSMHB', 'HAB'], bookId, engCh, engVs);
    }
    return txt;
  }

  const bollsHebNt = await fetchFirstAvailable(['DHNT', 'HNT', 'HDNT', 'HRV', 'HEB'], bookId, engCh, engVs);
  if (bollsHebNt) return bollsHebNt;

  try {
    if (!cachedHebrewNT) {
      const u = new URL('https://' + 'raw.' + 'githubusercontent.com');
      u.pathname = '/scrollmapper/bible_databases/master/formats/json/Delitzsch.json';
      const res = await fetch(u.toString(), { headers: { 'User-Agent': 'RelationalBibleApp/1.0' } });
      if (res.ok) cachedHebrewNT = await res.json();
    }
    const booksArr = cachedHebrewNT?.books || (Array.isArray(cachedHebrewNT) ? cachedHebrewNT : null);
    if (Array.isArray(booksArr)) {
      const bookObj = booksArr.find(b => Number(b.id || b.book_number) === Number(bookId)) || booksArr[bookId - 40];
      const chapObj = bookObj?.chapters?.find(c => Number(c.chapter) === Number(engCh)) || bookObj?.chapters?.[engCh - 1];
      const versesArr = chapObj?.verses || chapObj;
      if (Array.isArray(versesArr)) {
        const vObj = versesArr.find(v => Number(v.verse) === Number(engVs)) || versesArr[engVs - 1];
        return typeof vObj === 'string' ? vObj : (vObj?.text || '');
      }
    }
  } catch {
    // ignore fallback errors
  }
  return '';
}

function parseRefString(refStr, fallbackCh, fallbackVs) {
  if (!refStr || typeof refStr !== 'string') return { ch: fallbackCh, vs: fallbackVs };
  const clean = Array.isArray(refStr) ? refStr[0] : refStr;
  const m = clean.match(/^[1-3A-Z]+\s+(\d+):(\d+)/i);
  if (!m) return { ch: fallbackCh, vs: fallbackVs };
  return { ch: parseInt(m[1], 10), vs: parseInt(m[2], 10) };
}

// Built-in deterministic fallback for major OT versification shifts (English -> Hebrew WLC & Greek LXX)
function applyBuiltinOtOffset(bookCode, chapter, verse) {
  let ch = chapter;
  let vs = verse;

  if (bookCode === '1KI') {
    // English 1 Kings 4:21-34 = Hebrew/LXX 1 Kings 5:1-14; English 5:1-18 = Hebrew/LXX 5:15-32
    if (chapter === 4 && verse >= 21) {
      ch = 5;
      vs = verse - 20;
    } else if (chapter === 5) {
      ch = 5;
      vs = verse + 14;
    }
  } else if (bookCode === 'GEN') {
    if (chapter === 31 && verse === 55) { ch = 32; vs = 1; }
    else if (chapter === 32) { vs = verse + 1; }
  } else if (bookCode === 'EXO') {
    if (chapter === 8 && verse >= 1 && verse <= 4) { ch = 7; vs = verse + 25; }
    else if (chapter === 8 && verse >= 5) { vs = verse - 4; }
    else if (chapter === 22 && verse === 1) { ch = 21; vs = 37; }
    else if (chapter === 22 && verse >= 2) { vs = verse - 1; }
  } else if (bookCode === 'NUM') {
    if (chapter === 16 && verse >= 36) { ch = 17; vs = verse - 35; }
    else if (chapter === 17) { vs = verse + 15; }
    else if (chapter === 29 && verse === 40) { ch = 30; vs = 1; }
    else if (chapter === 30) { vs = verse + 1; }
  } else if (bookCode === '1SA') {
    if (chapter === 20 && verse === 42) { /* same */ }
    else if (chapter === 23 && verse === 29) { ch = 24; vs = 1; }
    else if (chapter === 24) { vs = verse + 1; }
  } else if (bookCode === 'ISA') {
    if (chapter === 9 && verse === 1) { ch = 8; vs = 23; }
    else if (chapter === 9 && verse >= 2) { vs = verse - 1; }
  } else if (bookCode === 'JOL') {
    if (chapter === 2 && verse >= 28) { ch = 3; vs = verse - 27; }
    else if (chapter === 3) { ch = 4; }
  } else if (bookCode === 'JON') {
    if (chapter === 1 && verse === 17) { ch = 2; vs = 1; }
    else if (chapter === 2) { vs = verse + 1; }
  } else if (bookCode === 'MAL') {
    if (chapter === 4) { ch = 3; vs = verse + 18; }
  }

  return { ch, vs };
}

async function resolveVersificationFromTable(bookCode, chapter, verse) {
  const usfm = USFM_CODE[bookCode] || bookCode;
  const engKey = `${usfm} ${chapter}:${verse}`;
  const maps = await loadVersificationMaps();

  const mappedOrgRaw = maps.engToOrg[engKey];
  const builtin = applyBuiltinOtOffset(bookCode, chapter, verse);

  const orgRef = Array.isArray(mappedOrgRaw) ? mappedOrgRaw[0] : mappedOrgRaw;
  const cleanOrgKey = orgRef ? String(orgRef).split('-')[0].trim() : `${usfm} ${builtin.ch}:${builtin.vs}`;
  const heb = parseRefString(cleanOrgKey, builtin.ch, builtin.vs);

  const mappedLxxRaw = maps.orgToLxx[cleanOrgKey] || maps.orgToLxx[engKey];
  let lxx = parseRefString(mappedLxxRaw, heb.ch, heb.vs);

  if (bookCode === 'PSA') {
    const superscriptions = new Set([
      3,4,5,6,7,8,9,11,12,13,14,15,16,17,18,19,20,21,22,23,24,25,26,27,28,29,30,31,32,34,35,36,37,38,39,40,41,42,44,45,46,47,48,49,50,53,55,56,57,58,59,61,62,63,64,65,66,67,68,69,70,72,73,74,75,76,77,78,79,80,81,82,83,84,85,86,87,88,89,90,92,98,100,101,102,103,108,109,110,120,121,122,123,124,125,126,127,128,129,130,131,132,133,134,138,139,140,141,142,143,144,145
    ]);
    const doubleHeader = new Set([51, 52, 54, 60]);
    if (!mappedOrgRaw) {
      heb.vs = doubleHeader.has(chapter) ? verse + 2 : superscriptions.has(chapter) ? verse + 1 : verse;
    }
    if (!mappedLxxRaw) {
      lxx.ch = chapter >= 10 && chapter <= 113 ? chapter - 1 : chapter === 115 ? 114 : chapter >= 117 && chapter <= 146 ? chapter - 1 : chapter;
      lxx.vs = heb.vs;
    }
  }

  return {
    hebCh: heb.ch,
    hebVs: heb.vs,
    lxxCh: lxx.ch,
    lxxVs: lxx.vs
  };
}

async function ensureLexiconSchema(sql) {
  await sql`
    CREATE TABLE IF NOT EXISTS lexicon_roots (
      strongs_id VARCHAR(12) PRIMARY KEY,
      language VARCHAR(10) NOT NULL,
      lemma TEXT NOT NULL,
      transliteration TEXT NOT NULL,
      core_meaning TEXT NOT NULL,
      extended_definition TEXT,
      relational_direction VARCHAR(20) DEFAULT 'Contextual',
      lxx_bridge_id VARCHAR(12)
    )
  `;
  await sql`
    CREATE TABLE IF NOT EXISTS gloss_fanout (
      id SERIAL PRIMARY KEY,
      strongs_id VARCHAR(12) NOT NULL,
      english_gloss VARCHAR(60) NOT NULL,
      occurrence_count INT DEFAULT 1,
      usage_note TEXT
    )
  `;
}

// 2. Shared STEPBible parser for both Greek (TBESG) and Hebrew (TBESH) + in-memory fallback
let cachedStepLexicon = { Greek: null, Hebrew: null };
async function loadStepBibleEntries(lang) {
  const isHebrew = lang.toLowerCase() === 'hebrew';
  const key = isHebrew ? 'Hebrew' : 'Greek';
  if (cachedStepLexicon[key]) return cachedStepLexicon[key];

  const fileName = isHebrew
    ? 'TBESH - Translators Brief lexicon of Extended Strongs for Hebrew - STEPBible.org CC BY.txt'
    : 'TBESG - Translators Brief lexicon of Extended Strongs for Greek - STEPBible.org CC BY.txt';

  const u = new URL('https://githubusercontent.com');
  u.pathname = `/STEPBible/STEPBible-Data/master/Lexicons/${fileName}`;
  const res = await fetch(u.toString(), { headers: { 'User-Agent': 'RelationalBibleApp/1.0' } });
  if (!res.ok) throw new Error(`Failed to fetch STEPBible ${key} lexicon (${res.status})`);
  const rawText = await res.text();

  const entries = [];
  const seenIds = new Set();
  const targetPrefix = isHebrew ? 'H' : 'G';

  for (const line of rawText.split('\n')) {
    if (!line || line.startsWith('#') || line.startsWith('$') || line.startsWith('=')) continue;
    const cols = line.split('\t');
    if (cols.length < 7) continue;
    const match = cols[0].trim().match(/^([GH])0*(\d+)$/);
    if (!match || match[1] !== targetPrefix) continue;
    const strongsId = `${match[1]}${match[2]}`;
    if (seenIds.has(strongsId)) continue;
    seenIds.add(strongsId);

    const lemma = (cols[3] || '').trim() || strongsId;
    const translit = (cols[4] || '').trim() || strongsId;
    const stepGloss = (cols[6] || '').replace(/<[^>]*>/g, '').trim();
    const stepDef = (cols[7] || stepGloss).replace(/<[^>]*>/g, ' ').replace(/\s+/g, ' ').trim();
    if (!stepGloss) continue;

    const glossList = stepGloss
      .split(/[,;/]/)
      .map(g => g.replace(/^[-–—\s()]+|[-–—\s().]+$/g, '').trim())
      .filter(g => g.length >= 2 && g.length <= 36)
      .slice(0, 6);

    const coreMeaning = glossList.join(', ') || stepGloss;
    const extendedDef = stepDef.slice(0, 440) || coreMeaning;

    let direction = 'Contextual';
    const lower = `${coreMeaning} ${extendedDef}`.toLowerCase();
    if (/\b(grace|mercy|forgive|redeem|save|deliver|bless|comfort|call|choose)\b/.test(lower)) {
      direction = 'God-to-Us';
    } else if (/\b(pray|worship|obey|repent|seek|fear|reverence|praise|trust)\b/.test(lower)) {
      direction = 'Us-to-God';
    } else if (/\b(faith|faithful|love|covenant|know|abide|peace|rest)\b/.test(lower)) {
      direction = 'Mutual';
    }

    entries.push({
      strongs_id: strongsId,
      strongs_num: match[2],
      language: key,
      lemma,
      transliteration: translit,
      core_meaning: coreMeaning,
      extended_definition: extendedDef,
      relational_direction: direction,
      gloss_fanout: glossList.map(gText => ({
        english_gloss: gText,
        occurrence_count: 1,
        usage_note: `Scholarly sense of ${lemma} (${translit})`
      }))
    });
  }

  cachedStepLexicon[key] = entries;
  return entries;
}

async function fetchBollsRaw(translation, bookId, chapter, verseNum) {
  try {
    const u = new URL('https://bolls.life');
    u.pathname = '/get-text/' + translation + '/' + bookId + '/' + chapter + '/';
    const res = await fetch(u.toString());
    if (!res.ok) return '';
    const arr = await res.json();
    const found = Array.isArray(arr) ? arr.find(v => Number(v.verse) === Number(verseNum)) : null;
    return found ? found.text : '';
  } catch {
    return '';
  }
}

async function fetchFirstAvailable(codes, bId, ch, vs) {
  for (const code of codes) {
    const txt = await fetchBollsRaw(code, bId, ch, vs);
    if (txt && cleanBiblicalText(txt).length > 0) return txt;
  }
  return '';
}

let cachedHebrewNT = null;
async function fetchHebrewVerseAll66(bookId, chapter, verseNum) {
  if (bookId <= 39) {
    return await fetchFirstAvailable(['WLC', 'OSMHB', 'HAB'], bookId, chapter, verseNum);
  }
  const bollsHebNt = await fetchFirstAvailable(['DHNT', 'HNT', 'HDNT', 'HRV', 'HEB'], bookId, chapter, verseNum);
  if (bollsHebNt) return bollsHebNt;

  try {
    if (!cachedHebrewNT) {
      const u = new URL('https://githubusercontent.com');
      u.pathname = '/scrollmapper/bible_databases/master/formats/json/Delitzsch.json';
      const res = await fetch(u.toString(), { headers: { 'User-Agent': 'RelationalBibleApp/1.0' } });
      if (res.ok) cachedHebrewNT = await res.json();
    }
    const booksArr = cachedHebrewNT?.books || (Array.isArray(cachedHebrewNT) ? cachedHebrewNT : null);
    if (Array.isArray(booksArr)) {
      const bookObj = booksArr.find(b => Number(b.id || b.book_number) === Number(bookId)) || booksArr[bookId - 40];
      const chapObj = bookObj?.chapters?.find(c => Number(c.chapter) === Number(chapter)) || bookObj?.chapters?.[chapter - 1];
      const versesArr = chapObj?.verses || chapObj;
      if (Array.isArray(versesArr)) {
        const vObj = versesArr.find(v => Number(v.verse) === Number(verseNum)) || versesArr[verseNum - 1];
        return typeof vObj === 'string' ? vObj : (vObj?.text || '');
      }
    }
  } catch {
    // ignore fallback errors
  }
  return '';
}

async function fetchEnglishFallback(bookName, chapter, verseNum) {
  try {
    const u = new URL('https://bible-api.com');
    u.pathname = '/' + encodeURIComponent(`${bookName} ${chapter}:${verseNum}`);
    u.searchParams.set('translation', 'web');
    const res = await fetch(u.toString());
    if (!res.ok) return '';
    const json = await res.json();
    return (json.text || '').replace(/\s+/g, ' ').trim();
  } catch {
    return '';
  }
}

export default {
  async fetch(request, env) {
    const url = new URL(request.url);

    // 1. Parallel 3-Column Verse Reader with Fixed Versification Alignment
    if (url.pathname === '/api/parallel') {
      const bookCode = (url.searchParams.get('book') || 'EPH').toUpperCase();
      const chapter = parseInt(url.searchParams.get('chapter') || '2', 10);
      const verse = parseInt(url.searchParams.get('verse') || '8', 10);
      const book = BOOKS.find(b => b.code === bookCode) || BOOKS[0];
      const verseId = `${book.code}-${chapter}-${verse}`;

      try {
        const sql = env.DATABASE_URL ? neon(env.DATABASE_URL) : null;
        const { hebCh, hebVs, lxxCh, lxxVs } =
          book.test === 'OT'
            ? await resolveVersificationFromTable(book.code, chapter, verse)
            : { hebCh: chapter, hebVs: verse, lxxCh: chapter, lxxVs: verse };

        const [rawWeb, rawKjvStrongs, rawGreek, rawHebrew] = await Promise.all([
          fetchFirstAvailable(['WEB', 'KJV'], book.id, chapter, verse),
          fetchBollsRaw('KJV', book.id, chapter, verse),
          book.test === 'OT'
            ? fetchFirstAvailable(['LXX', 'Rahlfs'], book.id, lxxCh, lxxVs)
            : fetchFirstAvailable(['TISCH', 'SBLGNT', 'TR'], book.id, chapter, verse),
          fetchHebrewVerseAll66(book.id, hebCh, hebVs)
        ]);

        let englishText = cleanBiblicalText(rawWeb);
        if (!englishText) {
          englishText = await fetchEnglishFallback(book.name, chapter, verse);
        }

        // Keep clean text empty if missing so error strings are NEVER turned into word buttons
        const cleanGreek = cleanBiblicalText(rawGreek);
        const cleanHebrew = cleanBiblicalText(rawHebrew);

        const greekText =
          cleanGreek ||
          (book.test === 'OT' ? 'Septuagint (LXX) text unavailable for this verse.' : 'Greek text unavailable.');
        const hebrewText = cleanHebrew || 'Hebrew text unavailable for this verse.';

        let dbIndex = [];
        if (sql) {
          try {
            dbIndex = await sql`SELECT strongs_id, language, lemma FROM lexicon_roots`;
          } catch {
            dbIndex = [];
          }
        }

        const greekByExactLemma = new Map();
        const hebrewByExactLemma = new Map();
        for (const r of dbIndex) {
          if ((r.language || '').toLowerCase() === 'greek') {
            const norm = normalizeGreek(r.lemma).replace(/[^α-ω]/g, '');
            if (norm && !greekByExactLemma.has(norm)) greekByExactLemma.set(norm, r.strongs_id);
          } else if ((r.language || '').toLowerCase() === 'hebrew') {
            const norm = stripHebrewPoints(r.lemma).replace(/[^\u05D0-\u05EA]/g, '');
            if (norm && !hebrewByExactLemma.has(norm)) hebrewByExactLemma.set(norm, r.strongs_id);
          }
        }

        const lemmatizeGreekId = cleanW => {
          const norm = normalizeGreek(cleanW).replace(/[^α-ω]/g, '');
          if (!norm) return null;
          if (greekByExactLemma.has(norm)) return greekByExactLemma.get(norm);

          if (norm.startsWith('σεσωσμ') || norm.startsWith('σωζ')) return 'G4982';
          if (norm.startsWith('πιστευ')) return 'G4100';
          if (norm.startsWith('αγαπ')) return 'G25';

          if (/(ματοσ|ματι|ματα|ματων|μασιν)$/.test(norm)) {
            const stem = norm.replace(/(ματοσ|ματι|ματα|ματων|μασιν)$/, 'μα');
            if (greekByExactLemma.has(stem)) return greekByExactLemma.get(stem);
          }
          if (/(εωσ|ει|ιν)$/.test(norm)) {
            const stem = norm.replace(/(εωσ|ει|ιν)$/, 'ισ');
            if (greekByExactLemma.has(stem)) return greekByExactLemma.get(stem);
          }
          if (/(ιτοσ|ιτι|ιτα)$/.test(norm)) {
            const stem = norm.replace(/(ιτοσ|ιτι|ιτα)$/, 'ισ');
            if (greekByExactLemma.has(stem)) return greekByExactLemma.get(stem);
          }
          const declensionRules = [
            { strip: /(ου|ω|ον|οι|ων|οισ|ουσ)$/, add: ['οσ', 'ον'] },
            { strip: /(ησ|η|ην|αι|ων|αισ|ασ)$/, add: ['η', 'α'] },
            { strip: /(ασ|α|αν)$/, add: ['α', 'η'] }
          ];
          for (const rule of declensionRules) {
            if (rule.strip.test(norm)) {
              const base = norm.replace(rule.strip, '');
              if (base.length >= 1) {
                for (const ending of rule.add) {
                  if (greekByExactLemma.has(base + ending)) return greekByExactLemma.get(base + ending);
                }
              }
            }
          }
          return null;
        };

        const extractCleanTokens = (textStr, defaultPrefix) => {
          if (!textStr) return [];
          const rawTokens =
            defaultPrefix === 'H'
              ? textStr.split(/[\s\u05BE]+/).filter(Boolean)
              : textStr.split(/\s+/).filter(Boolean);

          return rawTokens.map(rawW => {
            const cleanW = rawW.replace(/[.,;·:?!()«»"']/g, '');
            let strongsId = null;
            if (cleanW) {
              if (defaultPrefix === 'G') {
                strongsId = lemmatizeGreekId(cleanW);
              } else {
                const cleanHeb = stripHebrewPoints(cleanW).replace(/[^\u05D0-\u05EA]/g, '');
                if (HEBREW_CONSTRUCT_MAP[cleanHeb]) {
                  strongsId = HEBREW_CONSTRUCT_MAP[cleanHeb];
                } else {
                  const withoutPrefix =
                    cleanHeb.length >= 4 && /^[והבלכמש]/.test(cleanHeb) ? cleanHeb.slice(1) : cleanHeb;
                  const withoutSuffix =
                    withoutPrefix.length >= 4 ? withoutPrefix.replace(/(ה|ו|ם|ן|ך|י)$/, '') : withoutPrefix;
                  strongsId =
                    hebrewByExactLemma.get(cleanHeb) ||
                    hebrewByExactLemma.get(withoutPrefix) ||
                    hebrewByExactLemma.get(withoutSuffix) ||
                    null;
                }
              }
            }
            return { word: rawW, cleanWord: cleanW, strongsId };
          });
        };

        const kjvTagged = [];
        if (rawKjvStrongs) {
          const regex = /([^\s<]+)(?:\s*<S>(\d+)<\/S>)?/gi;
          let m;
          while ((m = regex.exec(rawKjvStrongs)) !== null) {
            const rawW = m[1].replace(/<[^>]*>/g, '').trim();
            if (!rawW || /^\d+$/.test(rawW)) continue;
            const cleanW = rawW.replace(/[.,;·:?!()«»"']/g, '').toLowerCase();
            const tagNum = m[2] || (rawW.match(/(\d+)$/)?.[1] ?? null);
            if (cleanW && tagNum) {
              kjvTagged.push({
                cleanWord: cleanW,
                strongsId: `${book.test === 'OT' ? 'H' : 'G'}${tagNum}`
              });
            }
          }
        }

        const greekTokensRaw = extractCleanTokens(cleanGreek, 'G');
        const hebrewTokensRaw = extractCleanTokens(cleanHebrew, 'H');

        const verseIds = [
          ...new Set([
            ...greekTokensRaw.map(t => t.strongsId),
            ...hebrewTokensRaw.map(t => t.strongsId),
            ...kjvTagged.map(k => k.strongsId)
          ].filter(Boolean))
        ];

        const rootsById = new Map();
        let verseGlosses = [];
        if (sql && verseIds.length > 0) {
          try {
            const verseRoots = await sql`
              SELECT lr.*, bridge.lemma AS bridge_lemma, bridge.transliteration AS bridge_transliteration, bridge.core_meaning AS bridge_meaning, bridge.strongs_id AS bridge_id
              FROM lexicon_roots lr
              LEFT JOIN lexicon_roots bridge ON lr.lxx_bridge_id = bridge.strongs_id
              WHERE lr.strongs_id = ANY(${verseIds})
            `;
            for (const r of verseRoots) rootsById.set(r.strongs_id, r);
            verseGlosses = await sql`SELECT * FROM gloss_fanout WHERE strongs_id = ANY(${verseIds}) ORDER BY occurrence_count DESC`;
          } catch {
            // ignore if table not yet seeded
          }
        }

        const buildVerifiedToken = (tok, idx, lang) => {
          const root = tok.strongsId ? rootsById.get(tok.strongsId) : null;
          let glosses = root ? [...verseGlosses.filter(g => g.strongs_id === root.strongs_id)] : [];

          if (root) {
            const seenLower = new Set(glosses.map(g => g.english_gloss.toLowerCase().trim()));
            const candidatePhrases = (root.core_meaning || '')
              .split(/[,;/]/)
              .map(s => s.replace(/^[-–—\s()]+|[-–—\s().]+$/g, '').trim())
              .filter(s => s.length >= 2 && s.length <= 36);

            for (const phrase of candidatePhrases) {
              if (glosses.length >= 6) break;
              const key = phrase.toLowerCase();
              if (!seenLower.has(key)) {
                seenLower.add(key);
                glosses.push({
                  english_gloss: phrase,
                  occurrence_count: 1,
                  usage_note: `Verified lexical sense of ${root.lemma} (${root.transliteration})`
                });
              }
            }
          }

          return {
            id: `${lang}-${idx}`,
            word: tok.word,
            cleanWord: tok.cleanWord,
            language: lang,
            strongs_id: root?.strongs_id || tok.strongsId || (lang === 'Hebrew' ? 'H-UNLINKED' : 'G-UNLINKED'),
            lemma: root?.lemma || tok.cleanWord,
            transliteration: root?.transliteration || tok.cleanWord,
            core_meaning: root?.core_meaning || `${tok.cleanWord} (Exact Strong's link pending)`,
            extended_definition: root?.extended_definition || `Appears in ${book.name} ${chapter}:${verse}.`,
            relational_direction: root?.relational_direction || 'Contextual',
            bridge_id: root?.lxx_bridge_id || null,
            bridge_lemma: root?.bridge_lemma || null,
            bridge_transliteration: root?.bridge_transliteration || null,
            bridge_meaning: root?.bridge_meaning || null,
            gloss_fanout: glosses
          };
        };

        const greekTokens = greekTokensRaw.map((t, i) => buildVerifiedToken(t, i, 'Greek'));
        const hebrewTokens = hebrewTokensRaw.map((t, i) => buildVerifiedToken(t, i, 'Hebrew'));

        const englishWords = englishText.split(/\s+/).filter(Boolean);
        const englishTokens = englishWords.map((eWord, i) => {
          const cleanE = eWord.replace(/[^a-zA-Z]/g, '').toLowerCase();
          const kjvMatch = kjvTagged.find(k => k.cleanWord === cleanE);
          let matchedToken = kjvMatch
            ? [...greekTokens, ...hebrewTokens].find(t => t.strongs_id === kjvMatch.strongsId) ||
              (rootsById.has(kjvMatch.strongsId)
                ? buildVerifiedToken({ word: eWord, cleanWord: eWord, strongsId: kjvMatch.strongsId }, i, book.test === 'OT' ? 'Hebrew' : 'Greek')
                : null)
            : null;

          if (!matchedToken && cleanE.length >= 3) {
            matchedToken =
              [...greekTokens, ...hebrewTokens].find(
                t =>
                  !t.strongs_id.endsWith('UNLINKED') &&
                  t.gloss_fanout?.some(g => g.english_gloss.toLowerCase() === cleanE)
              ) || null;
          }

          return {
            id: `ENG-${i}`,
            word: eWord,
            linkedToken: matchedToken
          };
        });

        return new Response(
          JSON.stringify({
            verse: {
              verse_id: verseId,
              book: book.name,
              book_code: book.code,
              chapter,
              verse,
              testament: book.test,
              english_text: englishText,
              greek_text: greekText,
              hebrew_text: hebrewText,
              mapped_ref: { hebrew: `${hebCh}:${hebVs}`, lxx: `${lxxCh}:${lxxVs}` }
            },
            englishTokens,
            greekTokens,
            hebrewTokens
          }),
          { headers: { 'Content-Type': 'application/json' } }
        );
      } catch (err) {
        return new Response(JSON.stringify({ error: err.message }), {
          status: 500,
          headers: { 'Content-Type': 'application/json' }
        });
      }
    }

    // 2. Fast Paginated Greek & Hebrew Strong's Lexicon Browser (DB + Live STEPBible Fallback)
    if (url.pathname === '/api/lexicon') {
      const lang = url.searchParams.get('lang') || 'Greek';
      const letter = (url.searchParams.get('letter') || '').trim();
      const q = (url.searchParams.get('q') || '').trim();
      const page = Math.max(1, parseInt(url.searchParams.get('page') || '1', 10));
      const pageSize = Math.min(60, Math.max(1, parseInt(url.searchParams.get('pageSize') || '30', 10)));
      const isGreek = lang.toLowerCase() === 'greek';

      try {
        const sql = env.DATABASE_URL ? neon(env.DATABASE_URL) : null;
        const idPrefix = isGreek ? 'G%' : 'H%';
        let indexRows = [];

        if (sql) {
          try {
            indexRows = await sql`
              SELECT strongs_id, lemma, transliteration, core_meaning
              FROM lexicon_roots
              WHERE strongs_id LIKE ${idPrefix}
              ORDER BY LENGTH(strongs_id) ASC, strongs_id ASC
            `;
          } catch {
            indexRows = [];
          }
        }

        // If DB has 0 entries for this language, seamlessly serve from STEPBible dataset directly
        const useLiveFallback = indexRows.length === 0;
        const liveEntries = useLiveFallback ? await loadStepBibleEntries(lang) : [];
        const sourceRows = useLiveFallback ? liveEntries : indexRows;

        let matchingRows = [];
        if (q) {
          const ql = q.toLowerCase().trim();
          const qNormGreek = normalizeGreek(ql);
          const qNormHeb = stripHebrewPoints(q.trim());

          matchingRows = sourceRows.filter(r => {
            const idLow = (r.strongs_id || '').toLowerCase();
            const numOnly = idLow.replace(/^[gh]/, '');
            const transLow = (r.transliteration || '').toLowerCase();
            const meanLow = (r.core_meaning || '').toLowerCase();
            const lemmaRaw = r.lemma || '';
            const lemmaNorm = isGreek ? normalizeGreek(lemmaRaw) : stripHebrewPoints(lemmaRaw);

            return (
              idLow.includes(ql) ||
              numOnly === ql ||
              transLow.includes(ql) ||
              meanLow.includes(ql) ||
              lemmaRaw.includes(q.trim()) ||
              (isGreek ? lemmaNorm.includes(qNormGreek) : lemmaNorm.includes(qNormHeb))
            );
          });
        } else if (letter) {
          const GREEK_TRANSLIT_MAP = {
            'α': ['a'], 'β': ['b'], 'γ': ['g'], 'δ': ['d'], 'ε': ['e'], 'ζ': ['z'],
            'η': ['e', 'ē'], 'θ': ['th'], 'ι': ['i'], 'κ': ['k', 'c'], 'λ': ['l'],
            'μ': ['m'], 'ν': ['n'], 'ξ': ['x'], 'ο': ['o'], 'π': ['p'], 'ρ': ['r', 'rh'],
            'σ': ['s'], 'τ': ['t'], 'υ': ['u', 'y', 'h'], 'φ': ['ph', 'f'], 'χ': ['ch', 'kh'],
            'ψ': ['ps'], 'ω': ['o', 'ō']
          };

          if (isGreek) {
            const target = normalizeGreek(letter).replace(/[^α-ω]/g, '');
            const prefixes = GREEK_TRANSLIT_MAP[target] || [target];
            matchingRows = sourceRows.filter(r => {
              const cleanGrk = normalizeGreek(r.lemma || '').replace(/[^α-ω]/g, '');
              if (cleanGrk) return cleanGrk.startsWith(target);
              const cleanTr = (r.transliteration || '').toLowerCase().replace(/[^a-zēō]/g, '');
              return prefixes.some(p => cleanTr.startsWith(p));
            });
          } else {
            const target = stripHebrewPoints(letter).replace(/[^\u05D0-\u05EA]/g, '');
            matchingRows = sourceRows.filter(r =>
              stripHebrewPoints(r.lemma || '').replace(/[^\u05D0-\u05EA]/g, '').startsWith(target)
            );
          }
        } else {
          matchingRows = sourceRows;
        }

        const totalEntries = matchingRows.length;
        const totalPages = Math.max(1, Math.ceil(totalEntries / pageSize));
        const safePage = Math.min(page, totalPages);
        const startIdx = (safePage - 1) * pageSize;
        const pageSlice = matchingRows.slice(startIdx, startIdx + pageSize);

        if (useLiveFallback) {
          return new Response(
            JSON.stringify({
              entries: pageSlice,
              totalEntries,
              page: safePage,
              pageSize,
              totalPages
            }),
            { headers: { 'Content-Type': 'application/json' } }
          );
        }

        const pageIds = pageSlice.map(r => r.strongs_id);
        let pageRows = [];
        let pageGlosses = [];
        if (pageIds.length > 0) {
          pageRows = await sql`
            SELECT lr.*, bridge.lemma AS bridge_lemma, bridge.transliteration AS bridge_transliteration, bridge.core_meaning AS bridge_meaning
            FROM lexicon_roots lr
            LEFT JOIN lexicon_roots bridge ON lr.lxx_bridge_id = bridge.strongs_id
            WHERE lr.strongs_id = ANY(${pageIds})
            ORDER BY LENGTH(lr.strongs_id) ASC, lr.strongs_id ASC
          `;
          pageGlosses = await sql`
            SELECT * FROM gloss_fanout
            WHERE strongs_id = ANY(${pageIds})
            ORDER BY occurrence_count DESC
          `;
        }

        const enriched = pageRows.map(r => {
          const itemGlosses = [...pageGlosses.filter(g => g.strongs_id === r.strongs_id)];
          const seen = new Set(itemGlosses.map(g => g.english_gloss.toLowerCase().trim()));
          const extraSenses = (r.core_meaning || '')
            .split(/[,;/]/)
            .map(s => s.replace(/^[-–—\s()]+|[-–—\s().]+$/g, '').trim())
            .filter(s => s.length >= 2 && s.length <= 36);

          for (const sense of extraSenses) {
            if (itemGlosses.length >= 6) break;
            if (!seen.has(sense.toLowerCase())) {
              seen.add(sense.toLowerCase());
              itemGlosses.push({
                english_gloss: sense,
                occurrence_count: 1,
                usage_note: `Verified lexical sense of ${r.lemma} (${r.transliteration})`
              });
            }
          }

          return {
            ...r,
            strongs_num: r.strongs_id.replace(/^[GH]/, ''),
            gloss_fanout: itemGlosses
          };
        });

        return new Response(
          JSON.stringify({
            entries: enriched,
            totalEntries,
            page: safePage,
            pageSize,
            totalPages
          }),
          { headers: { 'Content-Type': 'application/json' } }
        );
      } catch (err) {
        return new Response(JSON.stringify({ error: err.message }), {
          status: 500,
          headers: { 'Content-Type': 'application/json' }
        });
      }
    }

    // 3. Exact All-66-Books Strong's Concordance & Multi-Version Occurrence Finder
    if (url.pathname === '/api/occurrences') {
      const strongsId = (url.searchParams.get('strongs') || 'G4102').toUpperCase().trim();
      const page = Math.max(1, parseInt(url.searchParams.get('page') || '1', 10));
      const pageSize = 10;
      const isHebrew = strongsId.startsWith('H');

      try {
        const sql = env.DATABASE_URL ? neon(env.DATABASE_URL) : null;
        let rootEntry = null;
        let glossEntries = [];
        if (sql) {
          try {
            const rRes = await sql`SELECT * FROM lexicon_roots WHERE strongs_id = ${strongsId}`;
            rootEntry = rRes[0] || null;
            glossEntries = await sql`SELECT english_gloss FROM gloss_fanout WHERE strongs_id = ${strongsId}`;
          } catch {
            // ignore
          }
        }

        if (!rootEntry) {
          const fallbackList = await loadStepBibleEntries(isHebrew ? 'Hebrew' : 'Greek');
          rootEntry = fallbackList.find(e => e.strongs_id === strongsId) || null;
          if (rootEntry?.gloss_fanout) {
            glossEntries = rootEntry.gloss_fanout;
          }
        }

        const candidateWords = [
          ...new Set(
            [
              ...glossEntries.map(g => g.english_gloss.toLowerCase()),
              ...(rootEntry?.core_meaning || '').toLowerCase().split(/[,;]/).map(s => s.trim())
            ]
              .flatMap(phrase => phrase.replace(/[^a-z\s]/g, '').trim().split(/\s+/))
              .filter(w => w.length >= 3 && !['the', 'and', 'for', 'with', 'unto', 'into', 'from', 'that', 'this'].includes(w))
          )
        ].slice(0, 3);

        if (candidateWords.length === 0) candidateWords.push(strongsId);

        const wholeWordPatterns = candidateWords.map(w => new RegExp(`\\b${w}\\b`, 'i'));
        const seenVerseKeys = new Set();
        const verifiedHits = [];

        for (const word of candidateWords) {
          let rawResults = [];
          try {
            const v1Url = new URL('https://bolls.life');
            v1Url.pathname = '/find/WEB/' + encodeURIComponent(word) + '/';
            const v1Res = await fetch(v1Url.toString());
            if (v1Res.ok) {
              const v1Data = await v1Res.json();
              if (Array.isArray(v1Data)) rawResults = v1Data;
            }
          } catch {
            // ignore
          }

          if (rawResults.length === 0) {
            try {
              const v2Url = new URL('https://bolls.life');
              v2Url.pathname = '/v2/find/WEB';
              v2Url.searchParams.set('search', word);
              v2Url.searchParams.set('match_case', 'false');
              v2Url.searchParams.set('match_whole', 'true');
              v2Url.searchParams.set('limit', '250');
              v2Url.searchParams.set('page', '1');
              const v2Res = await fetch(v2Url.toString());
              if (v2Res.ok) {
                const v2Json = await v2Res.json();
                rawResults = Array.isArray(v2Json) ? v2Json : (v2Json.results || []);
              }
            } catch {
              // ignore
            }
          }

          for (const item of rawResults) {
            const bId = Number(item.book);
            const rightTestament = isHebrew ? bId >= 1 && bId <= 39 : bId >= 40 && bId <= 66;
            if (!rightTestament) continue;

            const plainVerse = cleanBiblicalText(item.text || '');
            const hasWholeWord = wholeWordPatterns.some(rx => rx.test(plainVerse));
            if (!hasWholeWord) continue;

            const vKey = `${bId}-${item.chapter}-${item.verse}`;
            if (seenVerseKeys.has(vKey)) continue;
            seenVerseKeys.add(vKey);
            verifiedHits.push(item);
          }
        }

        verifiedHits.sort((a, b) => Number(a.book) - Number(b.book) || Number(a.chapter) - Number(b.chapter) || Number(a.verse) - Number(b.verse));

        const totalOccurrences = verifiedHits.length;
        const totalPages = Math.max(1, Math.ceil(totalOccurrences / pageSize));
        const safePage = Math.min(page, totalPages);
        const pageHits = verifiedHits.slice((safePage - 1) * pageSize, safePage * pageSize);

        const enrichedVerses = await Promise.all(
          pageHits.map(async h => {
            const bId = Number(h.book);
            const ch = Number(h.chapter);
            const vs = Number(h.verse);
            const bookObj = BOOKS.find(b => b.id === bId) || {
              code: `B${bId}`,
              name: `Book ${bId}`,
              test: isHebrew ? 'OT' : 'NT'
            };

            const { hebCh, hebVs, lxxCh, lxxVs } =
              bookObj.test === 'OT'
                ? await resolveVersificationFromTable(bookObj.code, ch, vs)
                : { hebCh: ch, hebVs: vs, lxxCh: ch, lxxVs: vs };

            const [rawWeb, rawKjvStrongs, rawGreek, rawHebrew] = await Promise.all([
          fetchFirstAvailable(['WEB', 'KJV'], book.id, chapter, verse),
          fetchBollsRaw('KJV', book.id, chapter, verse),
          book.test === 'OT'
            ? fetchFirstAvailable(['LXX', 'Rahlfs'], book.id, lxxCh, lxxVs)
            : fetchFirstAvailable(['TISCH', 'SBLGNT', 'TR'], book.id, chapter, verse),
          fetchHebrewVerseAll66(book.id, chapter, verse, hebCh, hebVs)
        ]);

            return {
              book_id: bId,
              book_code: bookObj.code,
              book_name: bookObj.name,
              testament: bookObj.test,
              chapter: ch,
              verse: vs,
              reference: `${bookObj.name} ${ch}:${vs}`,
              web_text: cleanBiblicalText(h.text || ''),
              kjv_text: cleanBiblicalText(rawKjv),
              greek_text: cleanBiblicalText(rawGreek),
              hebrew_text: cleanBiblicalText(rawHebrew)
            };
          })
        );

        const bookCountsMap = new Map();
        for (const h of verifiedHits) {
          const bId = Number(h.book);
          const bName = BOOKS.find(b => b.id === bId)?.name || `Book ${bId}`;
          bookCountsMap.set(bName, (bookCountsMap.get(bName) || 0) + 1);
        }
        const bookBreakdown = Array.from(bookCountsMap.entries()).map(([book, count]) => ({ book, count }));

        return new Response(
          JSON.stringify({
            strongs_id: strongsId,
            totalOccurrences,
            page: safePage,
            pageSize,
            totalPages,
            bookBreakdown,
            verses: enrichedVerses
          }),
          { headers: { 'Content-Type': 'application/json' } }
        );
      } catch (err) {
        return new Response(JSON.stringify({ error: err.message }), {
          status: 500,
          headers: { 'Content-Type': 'application/json' }
        });
      }
    }

    // 4. Sync & Upgrade Scholarly Glosses for BOTH Greek & Hebrew (/api/upgrade-stepbible)
    if (url.pathname === '/api/upgrade-stepbible' && request.method === 'POST') {
      const lang = url.searchParams.get('lang') || 'Greek';
      const offset = parseInt(url.searchParams.get('offset') || '0', 10);
      const limit = parseInt(url.searchParams.get('limit') || '500', 10);

      if (!env.DATABASE_URL) {
        return new Response(JSON.stringify({ error: 'DATABASE_URL is not configured on this Worker' }), {
          status: 500,
          headers: { 'Content-Type': 'application/json' }
        });
      }

      try {
        const sql = neon(env.DATABASE_URL);
        await ensureLexiconSchema(sql);

        const entries = await loadStepBibleEntries(lang);
        const batch = entries.slice(offset, offset + limit);
        const rootRows = [];
        const glossRows = [];

        for (const item of batch) {
          rootRows.push({
            strongs_id: item.strongs_id,
            language: item.language,
            lemma: item.lemma,
            transliteration: item.transliteration,
            core_meaning: item.core_meaning,
            extended_definition: item.extended_definition,
            relational_direction: item.relational_direction
          });

          for (const g of item.gloss_fanout) {
            glossRows.push({
              strongs_id: item.strongs_id,
              english_gloss: g.english_gloss,
              occurrence_count: g.occurrence_count,
              usage_note: g.usage_note
            });
          }
        }

        if (rootRows.length > 0) {
          const rootsJson = JSON.stringify(rootRows);
          await sql`
            INSERT INTO lexicon_roots (strongs_id, language, lemma, transliteration, core_meaning, extended_definition, relational_direction, lxx_bridge_id)
            SELECT strongs_id, language, lemma, transliteration, core_meaning, extended_definition, relational_direction, NULL
            FROM json_to_recordset(${rootsJson}::json) AS x(
              strongs_id VARCHAR(12),
              language VARCHAR(10),
              lemma TEXT,
              transliteration TEXT,
              core_meaning TEXT,
              extended_definition TEXT,
              relational_direction VARCHAR(20)
            )
            ON CONFLICT (strongs_id) DO UPDATE SET
              language = EXCLUDED.language,
              lemma = EXCLUDED.lemma,
              transliteration = EXCLUDED.transliteration,
              core_meaning = EXCLUDED.core_meaning,
              extended_definition = EXCLUDED.extended_definition,
              relational_direction = EXCLUDED.relational_direction
          `;

          const targetIds = rootRows.map(r => r.strongs_id);
          await sql`DELETE FROM gloss_fanout WHERE strongs_id = ANY(${targetIds})`;

          if (glossRows.length > 0) {
            const glossesJson = JSON.stringify(glossRows);
            await sql`
              INSERT INTO gloss_fanout (strongs_id, english_gloss, occurrence_count, usage_note)
              SELECT strongs_id, english_gloss, occurrence_count, usage_note
              FROM json_to_recordset(${glossesJson}::json) AS x(
                strongs_id VARCHAR(12),
                english_gloss VARCHAR(60),
                occurrence_count INT,
                usage_note TEXT
              )
            `;
          }
        }

        return new Response(
          JSON.stringify({
            lang,
            inserted: rootRows.length,
            nextOffset: offset + batch.length,
            totalAvailable: entries.length,
            done: offset + batch.length >= entries.length
          }),
          { headers: { 'Content-Type': 'application/json' } }
        );
      } catch (err) {
        return new Response(JSON.stringify({ error: err.message }), {
          status: 500,
          headers: { 'Content-Type': 'application/json' }
        });
      }
    }

    return env.ASSETS.fetch(request);
  }
};
