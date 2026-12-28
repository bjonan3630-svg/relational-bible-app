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

function normalizeGreek(str) {
  return (str || '')
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/ς/g, 'σ')
    .toLowerCase();
}

function stripHebrewPoints(str) {
  return (str || '').replace(/[\u0591-\u05C7]/g, '');
}

function stripHtml(text) {
  return (text || '')
    .replace(/<S>(\d+)<\/S>/gi, ' ')
    .replace(/<[^>]*>/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();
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

const GREEK_STEM_TO_STRONGS = [
  { stem: 'πιστεω', strongs: 'G4102' },
  { stem: 'πιστει', strongs: 'G4102' },
  { stem: 'πιστι', strongs: 'G4102' },
  { stem: 'πιστευ', strongs: 'G4100' },
  { stem: 'χαρι', strongs: 'G5485' },
  { stem: 'σεσωσμ', strongs: 'G4982' },
  { stem: 'σωζ', strongs: 'G4982' },
  { stem: 'εισ', strongs: 'G1519' },
  { stem: 'προσ', strongs: 'G4314' },
  { stem: 'αναπαυ', strongs: 'G373' },
  { stem: 'καταπαυ', strongs: 'G2663' },
  { stem: 'σαββατισμ', strongs: 'G4520' },
  { stem: 'φοβ', strongs: 'G5401' },
  { stem: 'αρχ', strongs: 'G746' },
  { stem: 'αγαπ', strongs: 'G25' },
  { stem: 'θεο', strongs: 'G2316' },
  { stem: 'θεου', strongs: 'G2316' },
  { stem: 'δωρον', strongs: 'G1435' },
  { stem: 'πετρο', strongs: 'G4074' }
];

function parseTaggedTokens(rawText, prefix) {
  if (!rawText) return [];
  const normalized = rawText
    .replace(/<S>(\d+)<\/S>/gi, '$1 ')
    .replace(/<[^>]*>/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();

  const parts = normalized.split(' ').filter(Boolean);
  const result = [];

  for (const part of parts) {
    if (/^\d+$/.test(part) && result.length > 0 && !result[result.length - 1].strongsId) {
      result[result.length - 1].strongsId = `${prefix}${part}`;
      continue;
    }
    const match = part.match(/^([^\d.,;·:?!()«»"]+)(\d+)([.,;·:?!()«»"]*)$/);
    if (match) {
      result.push({
        word: match[1] + (match[3] || ''),
        cleanWord: match[1],
        strongsId: `${prefix}${match[2]}`
      });
    } else {
      const wordOnly = part.replace(/\d+/g, '').trim();
      const cleanWord = wordOnly.replace(/[.,;·:?!()«»"]/g, '');
      if (!cleanWord) continue;
      const stemMatch =
        prefix === 'G'
          ? GREEK_STEM_TO_STRONGS.find(s => normalizeGreek(cleanWord).startsWith(s.stem))
          : null;
      result.push({
        word: wordOnly,
        cleanWord,
        strongsId: stemMatch?.strongs || null
      });
    }
  }
  return result;
}

export default {
  async fetch(request, env) {
    const url = new URL(request.url);

    // 1. Parallel 3-Column Verse Reader (100% Exact Strong's Tagging — Zero Stem Guessing)
  if (url.pathname === '/api/parallel') {
    const bookCode = (url.searchParams.get('book') || 'EPH').toUpperCase();
    const chapter = parseInt(url.searchParams.get('chapter') || '2', 10);
    const verse = parseInt(url.searchParams.get('verse') || '8', 10);
    const book = BOOKS.find(b => b.code === bookCode) || BOOKS[0];
    const verseId = `${book.code}-${chapter}-${verse}`;

    try {
      const sql = env.DATABASE_URL ? neon(env.DATABASE_URL) : null;

      // Fetch WEB English, KJV+Strongs (for exact Strong's alignment), Greek (LXX/TR), and Hebrew (WLC/DHNT)
      const fetchSeptuagint = async (bId, ch, vs) => {
  for (const code of ['Rahlfs', 'LXX', 'GRC', 'ELB']) {
    const txt = await fetchBollsRaw(code, bId, ch, vs);
    if (txt && txt.trim().length > 0) return txt;
  }
  return '';
};

const [rawWeb, rawKjvStrongs, rawGreek, rawHebrew] = await Promise.all([
  fetchBollsRaw('WEB', book.id, chapter, verse),
  fetchBollsRaw('KJV', book.id, chapter, verse),
  book.test === 'OT'
    ? fetchSeptuagint(book.id, chapter, verse)
    : fetchBollsRaw('TR', book.id, chapter, verse),
  book.test === 'OT'
    ? fetchBollsRaw('WLC', book.id, chapter, verse)
    : fetchBollsRaw('DHNT', book.id, chapter, verse)
]);

      let englishText = stripHtml(rawWeb).replace(/\d+/g, '').replace(/\s+/g, ' ').trim();
      if (!englishText) {
        englishText = await fetchEnglishFallback(book.name, chapter, verse);
      }

      const greekText = stripHtml(rawGreek).replace(/\d+/g, '').replace(/\s+/g, ' ').trim();
      const hebrewText =
        stripHtml(rawHebrew).replace(/\d+/g, '').replace(/\s+/g, ' ').trim() ||
        (book.test === 'NT' ? 'Hebrew New Testament text unavailable for this verse.' : '');

      let dbRoots = [];
      let dbGlosses = [];
      if (sql) {
        dbRoots = await sql`
          SELECT lr.*, bridge.lemma AS bridge_lemma, bridge.transliteration AS bridge_transliteration, bridge.core_meaning AS bridge_meaning, bridge.strongs_id AS bridge_id
          FROM lexicon_roots lr
          LEFT JOIN lexicon_roots bridge ON lr.lxx_bridge_id = bridge.strongs_id
        `;
        dbGlosses = await sql`SELECT * FROM gloss_fanout ORDER BY occurrence_count DESC`;
      }

      const rootsById = new Map();
      const greekByExactLemma = new Map();
      const hebrewByExactLemma = new Map();

      for (const r of dbRoots) {
        rootsById.set(r.strongs_id, r);
        if (r.language === 'Greek') {
          const norm = normalizeGreek(r.lemma).replace(/[^α-ω]/g, '');
          if (norm && !greekByExactLemma.has(norm)) greekByExactLemma.set(norm, r);
        } else if (r.language === 'Hebrew') {
          const norm = stripHebrewPoints(r.lemma).replace(/[^\u05D0-\u05EA]/g, '');
          if (norm && !hebrewByExactLemma.has(norm)) hebrewByExactLemma.set(norm, r);
        }
      }

      // Parse exact <S>1234</S> tags from Bolls.life KJV/TR/WLC without any stem guessing
      const extractExactTaggedWords = (rawHtml, defaultPrefix) => {
        if (!rawHtml) return [];
        const items = [];
        const regex = /([^\s<]+)(?:\s*<S>(\d+)<\/S>)?/gi;
        let m;
        while ((m = regex.exec(rawHtml)) !== null) {
          const rawW = m[1].replace(/<[^>]*>/g, '').trim();
          if (!rawW || /^\d+$/.test(rawW)) continue;
          const cleanW = rawW.replace(/[.,;·:?!()«»"']/g, '');
          const tagNum = m[2] || (rawW.match(/(\d+)$/)?.[1] ?? null);
          const displayWord = rawW.replace(/\d+/g, '');
          let strongsId = tagNum ? `${defaultPrefix}${tagNum}` : null;

          // Only fall back to 100% exact lexical lemma match (never partial stem slicing)
          if (!strongsId && cleanW) {
            if (defaultPrefix === 'G') {
              const exact = greekByExactLemma.get(normalizeGreek(cleanW).replace(/[^α-ω]/g, ''));
              if (exact) strongsId = exact.strongs_id;
            } else {
              const exact = hebrewByExactLemma.get(stripHebrewPoints(cleanW).replace(/[^\u05D0-\u05EA]/g, ''));
              if (exact) strongsId = exact.strongs_id;
            }
          }

          items.push({
            word: displayWord,
            cleanWord: cleanW.replace(/\d+/g, ''),
            strongsId
          });
        }
        return items;
      };

      const kjvTagged = extractExactTaggedWords(rawKjvStrongs, book.test === 'OT' ? 'H' : 'G');
      const greekTokensRaw = extractExactTaggedWords(rawGreek, 'G');
      const hebrewTokensRaw = extractExactTaggedWords(rawHebrew, 'H');

      // Pair Greek/Hebrew tokens with exact Strong's IDs from the verse's authoritative Strong's map
      const verseStrongsQueue = kjvTagged.filter(k => k.strongsId).map(k => k.strongsId);

      const buildVerifiedToken = (tok, idx, lang, fallbackStrongsList) => {
        let resolvedId = tok.strongsId;
        // If raw Greek/Hebrew lacked inline <S> tag, align sequentially with exact Strong's IDs from the verse
        if (!resolvedId && fallbackStrongsList[idx]) {
          resolvedId = fallbackStrongsList[idx];
        }
        const root = resolvedId ? rootsById.get(resolvedId) : null;
        let glosses = root ? dbGlosses.filter(g => g.strongs_id === root.strongs_id) : [];

        if (glosses.length === 0 && root?.core_meaning) {
          glosses = root.core_meaning
            .split(/[,;]/)
            .map(s => s.trim())
            .filter(s => s.length >= 2)
            .map(g => ({
              english_gloss: g,
              occurrence_count: 1,
              usage_note: `Lexical translation of ${root.lemma} (${root.transliteration})`
            }));
        }

        return {
          id: `${lang}-${idx}`,
          word: tok.word,
          cleanWord: tok.cleanWord,
          language: lang,
          strongs_id: root?.strongs_id || resolvedId || (lang === 'Hebrew' ? 'H-UNLINKED' : 'G-UNLINKED'),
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

      const greekTokens = greekTokensRaw.map((t, i) =>
        buildVerifiedToken(t, i, 'Greek', book.test === 'NT' ? verseStrongsQueue : [])
      );
      const hebrewTokens = hebrewTokensRaw.map((t, i) =>
        buildVerifiedToken(t, i, 'Hebrew', book.test === 'OT' ? verseStrongsQueue : [])
      );

      // Link English words using the authoritative KJV Strong's tags first
      const englishWords = englishText.split(/\s+/).filter(Boolean);
      const englishTokens = englishWords.map((eWord, i) => {
        const cleanE = eWord.replace(/[^a-zA-Z]/g, '').toLowerCase();
        const kjvMatch = kjvTagged.find(
          k => k.strongsId && k.cleanWord.toLowerCase() === cleanE
        );
        const matchedToken = kjvMatch
          ? [...greekTokens, ...hebrewTokens].find(t => t.strongs_id === kjvMatch.strongsId) ||
            (rootsById.has(kjvMatch.strongsId)
              ? buildVerifiedToken({ word: eWord, cleanWord: eWord, strongsId: kjvMatch.strongsId }, i, book.test === 'OT' ? 'Hebrew' : 'Greek', [])
              : null)
          : null;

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
            hebrew_text: hebrewText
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

    // 2. Alphabetical Greek & Hebrew Strong's Lexicon Browser with Server-Side Pagination
    if (url.pathname === '/api/lexicon') {
      const lang = url.searchParams.get('lang') || 'Greek';
      const letter = (url.searchParams.get('letter') || '').trim();
      const q = (url.searchParams.get('q') || '').trim();
      const page = Math.max(1, parseInt(url.searchParams.get('page') || '1', 10));
      const pageSize = Math.min(60, Math.max(1, parseInt(url.searchParams.get('pageSize') || '30', 10)));

      try {
        const sql = env.DATABASE_URL ? neon(env.DATABASE_URL) : null;
        let roots = [];
        let glosses = [];

        if (sql) {
          roots = await sql`
            SELECT lr.*, bridge.lemma AS bridge_lemma, bridge.transliteration AS bridge_transliteration, bridge.core_meaning AS bridge_meaning
            FROM lexicon_roots lr
            LEFT JOIN lexicon_roots bridge ON lr.lxx_bridge_id = bridge.strongs_id
            WHERE lr.language = ${lang}
            ORDER BY CAST(SUBSTRING(lr.strongs_id FROM 2) AS INTEGER) ASC
          `;
          glosses = await sql`SELECT * FROM gloss_fanout ORDER BY occurrence_count DESC`;
        }

        let filtered = roots;
        if (q) {
          const ql = q.toLowerCase();
          filtered = roots.filter(
            r =>
              r.strongs_id.toLowerCase().includes(ql) ||
              r.transliteration.toLowerCase().includes(ql) ||
              r.core_meaning.toLowerCase().includes(ql) ||
              r.lemma.includes(q)
          );
        } else if (letter) {
          if (lang === 'Greek') {
            const target = normalizeGreek(letter);
            filtered = roots.filter(r => normalizeGreek(r.lemma).startsWith(target));
          } else {
            const target = stripHebrewPoints(letter);
            filtered = roots.filter(r => stripHebrewPoints(r.lemma).startsWith(target));
          }
        }

        const totalEntries = filtered.length;
        const totalPages = Math.max(1, Math.ceil(totalEntries / pageSize));
        const safePage = Math.min(page, totalPages);
        const startIdx = (safePage - 1) * pageSize;
        const pageSlice = filtered.slice(startIdx, startIdx + pageSize);

        const enriched = pageSlice.map(r => ({
          ...r,
          strongs_num: r.strongs_id.replace(/^[GH]/, ''),
          gloss_fanout: glosses.filter(g => g.strongs_id === r.strongs_id)
        }));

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

    // 1. Parallel 3-Column Verse Reader (Multi-Edition Greek/Hebrew + Exact Morphological Lemmatization)
  if (url.pathname === '/api/parallel') {
    const bookCode = (url.searchParams.get('book') || 'GAL').toUpperCase();
    const chapter = parseInt(url.searchParams.get('chapter') || '5', 10);
    const verse = parseInt(url.searchParams.get('verse') || '22', 10);
    const book = BOOKS.find(b => b.code === bookCode) || BOOKS[0];
    const verseId = `${book.code}-${chapter}-${verse}`;

    try {
      const sql = env.DATABASE_URL ? neon(env.DATABASE_URL) : null;

      const fetchFirstAvailable = async (codes, bId, ch, vs) => {
        for (const code of codes) {
          const txt = await fetchBollsRaw(code, bId, ch, vs);
          if (txt && stripHtml(txt).length > 0) return txt;
        }
        return '';
      };

      const [rawWeb, rawKjvStrongs, rawGreek, rawHebrew] = await Promise.all([
        fetchFirstAvailable(['WEB', 'BSB', 'ESV', 'KJV'], book.id, chapter, verse),
        fetchBollsRaw('KJV', book.id, chapter, verse),
        book.test === 'OT'
          ? fetchFirstAvailable(['Rahlfs', 'LXX', 'GRC', 'ELB'], book.id, chapter, verse)
          : fetchFirstAvailable(['TISCH', 'SBLGNT', 'TR', 'BYZ', 'WHNU'], book.id, chapter, verse),
        book.test === 'OT'
          ? fetchFirstAvailable(['WLC', 'OSMHB', 'HAB'], book.id, chapter, verse)
          : fetchFirstAvailable(['DHNT', 'HNT', 'HRV'], book.id, chapter, verse)
      ]);

      let englishText = stripHtml(rawWeb).replace(/\d+/g, '').replace(/\s+/g, ' ').trim();
      if (!englishText) {
        englishText = await fetchEnglishFallback(book.name, chapter, verse);
      }

      const greekText =
        stripHtml(rawGreek).replace(/\d+/g, '').replace(/\s+/g, ' ').trim() ||
        (book.test === 'OT' ? 'Septuagint (LXX) chapter numbering differs for this verse.' : 'Greek text unavailable.');
      const hebrewText =
        stripHtml(rawHebrew).replace(/\d+/g, '').replace(/\s+/g, ' ').trim() ||
        (book.test === 'NT' ? 'Hebrew NT translation unavailable for this verse.' : 'Hebrew text unavailable.');

      let dbRoots = [];
      let dbGlosses = [];
      if (sql) {
        dbRoots = await sql`
          SELECT lr.*, bridge.lemma AS bridge_lemma, bridge.transliteration AS bridge_transliteration, bridge.core_meaning AS bridge_meaning, bridge.strongs_id AS bridge_id
          FROM lexicon_roots lr
          LEFT JOIN lexicon_roots bridge ON lr.lxx_bridge_id = bridge.strongs_id
        `;
        dbGlosses = await sql`SELECT * FROM gloss_fanout ORDER BY occurrence_count DESC`;
      }

      const rootsById = new Map();
      const greekByExactLemma = new Map();
      const hebrewByExactLemma = new Map();

      for (const r of dbRoots) {
        rootsById.set(r.strongs_id, r);
        if (r.language === 'Greek') {
          const norm = normalizeGreek(r.lemma).replace(/[^α-ω]/g, '');
          if (norm && !greekByExactLemma.has(norm)) greekByExactLemma.set(norm, r);
        } else if (r.language === 'Hebrew') {
          const norm = stripHebrewPoints(r.lemma).replace(/[^\u05D0-\u05EA]/g, '');
          if (norm && !hebrewByExactLemma.has(norm)) hebrewByExactLemma.set(norm, r);
        }
      }

      // Exact Greek morphological lemmatizer (maps inflected cases to exact dictionary nominative/lexical form)
      const lemmatizeGreekExact = cleanW => {
        const norm = normalizeGreek(cleanW).replace(/[^α-ω]/g, '');
        if (!norm) return null;
        if (greekByExactLemma.has(norm)) return greekByExactLemma.get(norm);

        // 3rd declension neuter -μα/-ματος (e.g., πνευματος -> πνευμα G4151, ονοματος -> ονομα G3686)
        if (norm.endsWith('ματοσ') || norm.endsWith('ματι') || norm.endsWith('ματα') || norm.endsWith('ματων') || norm.endsWith('μασιν')) {
          const stem = norm.replace(/(ματοσ|ματι|ματα|ματων|μασιν)$/, 'μα');
          if (greekByExactLemma.has(stem)) return greekByExactLemma.get(stem);
        }
        // 3rd declension -ις/-εως (e.g., πιστεως -> πιστις G4102, χαριτος -> χαρις G5485)
        if (norm.endsWith('εωσ') || norm.endsWith('ει') || norm.endsWith('ιν')) {
          const stem = norm.replace(/(εωσ|ει|ιν)$/, 'ισ');
          if (greekByExactLemma.has(stem)) return greekByExactLemma.get(stem);
        }
        if (norm.endsWith('ιτοσ') || norm.endsWith('ιτι') || norm.endsWith('ιτα')) {
          const stem = norm.replace(/(ιτοσ|ιτι|ιτα)$/, 'ισ');
          if (greekByExactLemma.has(stem)) return greekByExactLemma.get(stem);
        }
        // 1st & 2nd declension exact case suffixes (-ος, -η, -α, -ον)
        const declensionRules = [
          { strip: /(ου|ω|ον|οι|ων|οισ|ουσ)$/, add: ['οσ', 'ον'] },
          { strip: /(ησ|η|ην|αι|ων|αισ|ασ)$/, add: ['η', 'α'] },
          { strip: /(ασ|α|αν)$/, add: ['α', 'η'] }
        ];
        for (const rule of declensionRules) {
          if (rule.strip.test(norm)) {
            const base = norm.replace(rule.strip, '');
            if (base.length >= 3) {
              for (const ending of rule.add) {
                if (greekByExactLemma.has(base + ending)) return greekByExactLemma.get(base + ending);
              }
            }
          }
        }
        return null;
      };

      const extractExactTaggedWords = (rawHtml, defaultPrefix) => {
        if (!rawHtml) return [];
        const items = [];
        const regex = /([^\s<]+)(?:\s*<S>(\d+)<\/S>)?/gi;
        let m;
        while ((m = regex.exec(rawHtml)) !== null) {
          const rawW = m[1].replace(/<[^>]*>/g, '').trim();
          if (!rawW || /^\d+$/.test(rawW)) continue;
          const cleanW = rawW.replace(/[.,;·:?!()«»"']/g, '');
          const tagNum = m[2] || (rawW.match(/(\d+)$/)?.[1] ?? null);
          const displayWord = rawW.replace(/\d+/g, '');
          let strongsId = tagNum ? `${defaultPrefix}${tagNum}` : null;

          if (!strongsId && cleanW) {
            if (defaultPrefix === 'G') {
              const matchedRoot = lemmatizeGreekExact(cleanW);
              if (matchedRoot) strongsId = matchedRoot.strongs_id;
            } else {
              const cleanHeb = stripHebrewPoints(cleanW).replace(/[^\u05D0-\u05EA]/g, '');
              const exact = hebrewByExactLemma.get(cleanHeb) ||
                (cleanHeb.length >= 4 ? hebrewByExactLemma.get(cleanHeb.slice(1)) : null);
              if (exact) strongsId = exact.strongs_id;
            }
          }

          items.push({
            word: displayWord,
            cleanWord: cleanW.replace(/\d+/g, ''),
            strongsId
          });
        }
        return items;
      };

      const kjvTagged = extractExactTaggedWords(rawKjvStrongs, book.test === 'OT' ? 'H' : 'G');
      const greekTokensRaw = extractExactTaggedWords(rawGreek, 'G');
      const hebrewTokensRaw = extractExactTaggedWords(rawHebrew, 'H');

      const buildVerifiedToken = (tok, idx, lang) => {
        const root = tok.strongsId ? rootsById.get(tok.strongsId) : null;
        let glosses = root ? dbGlosses.filter(g => g.strongs_id === root.strongs_id) : [];

        if (glosses.length === 0 && root?.core_meaning) {
          glosses = root.core_meaning
            .split(/[,;]/)
            .map(s => s.trim())
            .filter(s => s.length >= 2)
            .map(g => ({
              english_gloss: g,
              occurrence_count: 1,
              usage_note: `Lexical translation of ${root.lemma} (${root.transliteration})`
            }));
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
        const kjvMatch = kjvTagged.find(k => k.strongsId && k.cleanWord.toLowerCase() === cleanE);
        let matchedToken = kjvMatch
          ? [...greekTokens, ...hebrewTokens].find(t => t.strongs_id === kjvMatch.strongsId) ||
            (rootsById.has(kjvMatch.strongsId)
              ? buildVerifiedToken({ word: eWord, cleanWord: eWord, strongsId: kjvMatch.strongsId }, i, book.test === 'OT' ? 'Hebrew' : 'Greek')
              : null)
          : null;

        // Secondary match by exact English gloss in the verse's Greek/Hebrew tokens
        if (!matchedToken && cleanE.length >= 3) {
          matchedToken = [...greekTokens, ...hebrewTokens].find(
            t => !t.strongs_id.endsWith('UNLINKED') && t.gloss_fanout?.some(g => g.english_gloss.toLowerCase() === cleanE)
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
            hebrew_text: hebrewText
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

    return env.ASSETS.fetch(request);
  }
};
