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

    // 1. Parallel 3-Column Verse Reader (Matches every Greek & Hebrew word against all 14,298 Neon roots)
    if (url.pathname === '/api/parallel') {
      const bookCode = (url.searchParams.get('book') || 'EPH').toUpperCase();
      const chapter = parseInt(url.searchParams.get('chapter') || '2', 10);
      const verse = parseInt(url.searchParams.get('verse') || '8', 10);
      const book = BOOKS.find(b => b.code === bookCode) || BOOKS[0];
      const verseId = `${book.code}-${chapter}-${verse}`;

      try {
        const sql = env.DATABASE_URL ? neon(env.DATABASE_URL) : null;

        const [rawWeb, rawGreekTagged, rawGreekClean, rawHebrew] = await Promise.all([
          fetchBollsRaw('WEB', book.id, chapter, verse),
          book.test === 'OT'
            ? fetchBollsRaw('LXX', book.id, chapter, verse)
            : fetchBollsRaw('TR', book.id, chapter, verse),
          book.test === 'OT'
            ? fetchBollsRaw('LXX', book.id, chapter, verse)
            : fetchBollsRaw('TISCH', book.id, chapter, verse),
          book.test === 'OT'
            ? fetchBollsRaw('WLC', book.id, chapter, verse)
            : fetchBollsRaw('DHNT', book.id, chapter, verse)
        ]);

        let englishText = stripHtml(rawWeb).replace(/\d+/g, '').replace(/\s+/g, ' ').trim();
        if (!englishText) {
          englishText = await fetchEnglishFallback(book.name, chapter, verse);
        }

        const greekText = stripHtml(rawGreekClean || rawGreekTagged).replace(/\d+/g, '').replace(/\s+/g, ' ').trim();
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
        const greekByNormLemma = new Map();
        const hebrewByNormLemma = new Map();

        for (const r of dbRoots) {
          rootsById.set(r.strongs_id, r);
          if (r.language === 'Greek') {
            const norm = normalizeGreek(r.lemma).replace(/[^α-ω]/g, '');
            if (norm && !greekByNormLemma.has(norm)) greekByNormLemma.set(norm, r);
          } else if (r.language === 'Hebrew') {
            const norm = stripHebrewPoints(r.lemma).replace(/[^\u05D0-\u05EA]/g, '');
            if (norm && !hebrewByNormLemma.has(norm)) hebrewByNormLemma.set(norm, r);
          }
        }

        const findRootForToken = (tok, lang) => {
        if (tok.strongsId && rootsById.has(tok.strongsId)) {
          return rootsById.get(tok.strongsId);
        }
        if (lang === 'Greek') {
          const cleanNorm = normalizeGreek(tok.cleanWord).replace(/[^α-ω]/g, '');
          if (!cleanNorm) return null;

          // 1. Exact accent-stripped match (e.g., πετρος -> G4074, αποστολος -> G652)
          if (greekByNormLemma.has(cleanNorm)) return greekByNormLemma.get(cleanNorm);

          // 2. Strip common Greek noun/adjective/verb inflected endings to find exact lexical form
          const endings = ['ουσ', 'ων', 'οισ', 'αισ', 'ασ', 'εσ', 'ωσ', 'ου', 'ω', 'ον', 'αν', 'ην', 'ιν', 'οσ', 'ησ', 'ισ', 'α', 'η', 'ι', 'ο', 'υ'];
          for (const end of endings) {
            if (cleanNorm.length > end.length + 3 && cleanNorm.endsWith(end)) {
              const base = cleanNorm.slice(0, -end.length);
              for (const candidateSuffix of ['οσ', 'η', 'α', 'ον', 'ισ', 'ω', 'μι', 'μα', '']) {
                const candidate = base + candidateSuffix;
                if (greekByNormLemma.has(candidate)) return greekByNormLemma.get(candidate);
              }
            }
          }

          // 3. High-confidence stem match (requires at least 6 matching characters so short prefixes never collide)
          if (cleanNorm.length >= 6) {
            const stem6 = cleanNorm.slice(0, 6);
            for (const [normLemma, rootObj] of greekByNormLemma.entries()) {
              if (normLemma.startsWith(stem6)) return rootObj;
            }
          }
        } else {
          const cleanHeb = stripHebrewPoints(tok.cleanWord).replace(/[^\u05D0-\u05EA]/g, '');
          if (!cleanHeb) return null;
          if (hebrewByNormLemma.has(cleanHeb)) return hebrewByNormLemma.get(cleanHeb);

          const withoutPrefix = cleanHeb.length >= 4 ? cleanHeb.slice(1) : cleanHeb;
          if (hebrewByNormLemma.has(withoutPrefix)) return hebrewByNormLemma.get(withoutPrefix);

          for (const [normHeb, rootObj] of hebrewByNormLemma.entries()) {
            if (normHeb.length >= 3 && (withoutPrefix === normHeb || (withoutPrefix.length >= 4 && normHeb.startsWith(withoutPrefix.slice(0, 4))))) {
              return rootObj;
            }
          }
        }
        return null;
      };

        const greekTokensRaw = parseTaggedTokens(rawGreekTagged || rawGreekClean || '', 'G');
        const hebrewTokensRaw = parseTaggedTokens(rawHebrew || '', 'H');

        const enrichToken = (tok, idx, lang) => {
          const root = findRootForToken(tok, lang);
          const resolvedId = root?.strongs_id || tok.strongsId || (lang === 'Hebrew' ? 'HEB' : 'GRK');
          let glosses = root ? dbGlosses.filter(g => g.strongs_id === root.strongs_id) : [];

          if (glosses.length === 0 && root?.core_meaning) {
            glosses = root.core_meaning
              .split(/[,;]/)
              .map(s => s.trim())
              .filter(Boolean)
              .map(g => ({
                english_gloss: g,
                occurrence_count: 1,
                usage_note: `Translation nuance of ${root.lemma}`
              }));
          }

          return {
            id: `${lang}-${idx}`,
            word: tok.word,
            cleanWord: tok.cleanWord,
            language: lang,
            strongs_id: resolvedId,
            lemma: root?.lemma || tok.cleanWord,
            transliteration: root?.transliteration || tok.cleanWord,
            core_meaning: root?.core_meaning || `${lang} word "${tok.cleanWord}"`,
            extended_definition: root?.extended_definition || `Appears in ${book.name} ${chapter}:${verse}.`,
            relational_direction: root?.relational_direction || 'Contextual',
            bridge_id: root?.lxx_bridge_id || null,
            bridge_lemma: root?.bridge_lemma || null,
            bridge_transliteration: root?.bridge_transliteration || null,
            bridge_meaning: root?.bridge_meaning || null,
            gloss_fanout: glosses
          };
        };

        const greekTokens = greekTokensRaw.map((t, i) => enrichToken(t, i, 'Greek'));
        const hebrewTokens = hebrewTokensRaw.map((t, i) => enrichToken(t, i, 'Hebrew'));

        const englishWords = englishText.split(/\s+/).filter(Boolean);
        const englishTokens = englishWords.map((eWord, i) => {
          const cleanE = eWord.replace(/[^a-zA-Z]/g, '').toLowerCase();
          const matched =
            cleanE.length >= 2
              ? [...greekTokens, ...hebrewTokens].find(
                  t =>
                    t.gloss_fanout?.some(
                      g =>
                        g.english_gloss.toLowerCase() === cleanE ||
                        (cleanE.length >= 4 && g.english_gloss.toLowerCase().startsWith(cleanE.slice(0, 4)))
                    ) || t.core_meaning.toLowerCase().split(/[,;]/).some(m => m.trim() === cleanE)
                )
              : null;
          return {
            id: `ENG-${i}`,
            word: eWord,
            linkedToken: matched || null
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

    // 3. Bulk-Load Strong's Greek (G1-G5624) & Hebrew (H1-H8674) into Neon
    if (url.pathname === '/api/bulk-seed' && request.method === 'POST') {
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
        const u = new URL('https://' + 'raw.' + 'githubusercontent.com');
        u.pathname =
          lang === 'Greek'
            ? '/openscriptures/strongs/master/greek/strongs-greek-dictionary.js'
            : '/openscriptures/strongs/master/hebrew/strongs-hebrew-dictionary.js';

        const res = await fetch(u.toString());
        if (!res.ok) throw new Error(`Failed to fetch ${lang} lexicon dataset (${res.status})`);
        const rawText = await res.text();

        const jsonStart = rawText.indexOf('{');
        const jsonEnd = rawText.lastIndexOf('}');
        const dictObj = JSON.parse(rawText.slice(jsonStart, jsonEnd + 1));

        const allKeys = Object.keys(dictObj);
        const batchKeys = allKeys.slice(offset, offset + limit);

        const rootRows = [];
        const glossRows = [];

        for (const key of batchKeys) {
          const item = dictObj[key];
          if (!item) continue;

          const lemma = item.lemma || key;
          const translit = item.translit || item.xlit || key;
          const kjvDef = (item.kjv_def || item.strongs_def || '').replace(/\s+/g, ' ').trim();
          const strongsDef = (item.strongs_def || kjvDef || '').replace(/\s+/g, ' ').trim();

          const cleanedKjv = kjvDef
          .replace(/^[X:\-\s]+/, '')
          .replace(/\([^()]*\([^()]*\)[^()]*\)/g, '')
          .replace(/\([^()]*\)/g, '');
          const glossList = cleanedKjv
          .split(/[,;:]/)
          .map(g => g.replace(/^[-–—\s()]+|[-–—\s().]+$/g, '').trim())
          .filter(g => g.length >= 2 && g.length <= 32 && !g.startsWith('-'))
          .slice(0, 6);

          const coreMeaning = glossList.join(', ') || strongsDef.slice(0, 90) || lemma;
          const extendedDef = strongsDef.slice(0, 420) || coreMeaning;

          let direction = 'Contextual';
          const lower = `${coreMeaning} ${extendedDef}`.toLowerCase();
          if (/\b(grace|mercy|forgive|redeem|save|deliver|bless|comfort|call|choose)\b/.test(lower)) {
            direction = 'God-to-Us';
          } else if (/\b(pray|worship|obey|repent|seek|fear|reverence|praise|trust)\b/.test(lower)) {
            direction = 'Us-to-God';
          } else if (/\b(faith|faithful|love|covenant|know|abide|peace|rest)\b/.test(lower)) {
            direction = 'Mutual';
          }

          rootRows.push({
            strongs_id: key,
            language: lang,
            lemma,
            transliteration: translit,
            core_meaning: coreMeaning,
            extended_definition: extendedDef,
            relational_direction: direction
          });

          for (const gText of glossList) {
            glossRows.push({
              strongs_id: key,
              english_gloss: gText,
              occurrence_count: 1,
              usage_note: `KJV/WEB translation range for ${lemma} (${translit})`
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
              lemma = EXCLUDED.lemma,
              transliteration = EXCLUDED.transliteration,
              core_meaning = CASE WHEN lexicon_roots.relational_direction = 'Contextual' THEN EXCLUDED.core_meaning ELSE lexicon_roots.core_meaning END,
              extended_definition = CASE WHEN lexicon_roots.relational_direction = 'Contextual' THEN EXCLUDED.extended_definition ELSE lexicon_roots.extended_definition END
          `;
        }

        if (glossRows.length > 0) {
          const glossesJson = JSON.stringify(glossRows);
          await sql`
            INSERT INTO gloss_fanout (strongs_id, english_gloss, occurrence_count, usage_note)
            SELECT x.strongs_id, x.english_gloss, x.occurrence_count, x.usage_note
            FROM json_to_recordset(${glossesJson}::json) AS x(
              strongs_id VARCHAR(12),
              english_gloss VARCHAR(60),
              occurrence_count INT,
              usage_note TEXT
            )
            WHERE NOT EXISTS (
              SELECT 1 FROM gloss_fanout gf WHERE gf.strongs_id = x.strongs_id
            )
          `;
        }

        return new Response(
          JSON.stringify({
            lang,
            inserted: rootRows.length,
            nextOffset: offset + batchKeys.length,
            totalAvailable: allKeys.length,
            done: offset + batchKeys.length >= allKeys.length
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
