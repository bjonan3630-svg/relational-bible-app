import { neon } from '@neondatabase/serverless';

const BOOKS = [
  { id: 1, code: 'GEN', name: 'Genesis', test: 'OT' },
  { id: 2, code: 'EXO', name: 'Exodus', test: 'OT' },
  { id: 3, code: 'LEV', name: 'Leviticus', test: 'OT' },
  { id: 4, code: 'NUM', name: 'Numbers', test: 'OT' },
  { id: 5, code: 'DEU', name: 'Deuteronomy', test: 'OT' },
  { id: 6, code: 'JOS', name: 'Joshua', test: 'OT' },
  { id: 7, code: 'JDG', name: 'Judges', test: 'OT' },
  { id: 8, code: 'RUT', name: 'Ruth', test: 'OT' },
  { id: 9, code: '1SA', name: '1 Samuel', test: 'OT' },
  { id: 10, code: '2SA', name: '2 Samuel', test: 'OT' },
  { id: 11, code: '1KI', name: '1 Kings', test: 'OT' },
  { id: 12, code: '2KI', name: '2 Kings', test: 'OT' },
  { id: 13, code: '1CH', name: '1 Chronicles', test: 'OT' },
  { id: 14, code: '2CH', name: '2 Chronicles', test: 'OT' },
  { id: 15, code: 'EZR', name: 'Ezra', test: 'OT' },
  { id: 16, code: 'NEH', name: 'Nehemiah', test: 'OT' },
  { id: 17, code: 'EST', name: 'Esther', test: 'OT' },
  { id: 18, code: 'JOB', name: 'Job', test: 'OT' },
  { id: 19, code: 'PSA', name: 'Psalms', test: 'OT' },
  { id: 20, code: 'PROV', name: 'Proverbs', test: 'OT' },
  { id: 21, code: 'ECC', name: 'Ecclesiastes', test: 'OT' },
  { id: 22, code: 'SNG', name: 'Song of Solomon', test: 'OT' },
  { id: 23, code: 'ISA', name: 'Isaiah', test: 'OT' },
  { id: 24, code: 'JER', name: 'Jeremiah', test: 'OT' },
  { id: 25, code: 'LAM', name: 'Lamentations', test: 'OT' },
  { id: 26, code: 'EZK', name: 'Ezekiel', test: 'OT' },
  { id: 27, code: 'DAN', name: 'Daniel', test: 'OT' },
  { id: 28, code: 'HOS', name: 'Hosea', test: 'OT' },
  { id: 29, code: 'JOL', name: 'Joel', test: 'OT' },
  { id: 30, code: 'AMO', name: 'Amos', test: 'OT' },
  { id: 31, code: 'OBA', name: 'Obadiah', test: 'OT' },
  { id: 32, code: 'JON', name: 'Jonah', test: 'OT' },
  { id: 33, code: 'MIC', name: 'Micah', test: 'OT' },
  { id: 34, code: 'NAM', name: 'Nahum', test: 'OT' },
  { id: 35, code: 'HAB', name: 'Habakkuk', test: 'OT' },
  { id: 36, code: 'ZEP', name: 'Zephaniah', test: 'OT' },
  { id: 37, code: 'HAG', name: 'Haggai', test: 'OT' },
  { id: 38, code: 'ZEC', name: 'Zechariah', test: 'OT' },
  { id: 39, code: 'MAL', name: 'Malachi', test: 'OT' },
  { id: 40, code: 'MAT', name: 'Matthew', test: 'NT' },
  { id: 41, code: 'MRK', name: 'Mark', test: 'NT' },
  { id: 42, code: 'LUK', name: 'Luke', test: 'NT' },
  { id: 43, code: 'JHN', name: 'John', test: 'NT' },
  { id: 44, code: 'ACT', name: 'Acts', test: 'NT' },
  { id: 45, code: 'ROM', name: 'Romans', test: 'NT' },
  { id: 46, code: '1CO', name: '1 Corinthians', test: 'NT' },
  { id: 47, code: '2CO', name: '2 Corinthians', test: 'NT' },
  { id: 48, code: 'GAL', name: 'Galatians', test: 'NT' },
  { id: 49, code: 'EPH', name: 'Ephesians', test: 'NT' },
  { id: 50, code: 'PHP', name: 'Philippians', test: 'NT' },
  { id: 51, code: 'COL', name: 'Colossians', test: 'NT' },
  { id: 52, code: '1TH', name: '1 Thessalonians', test: 'NT' },
  { id: 53, code: '2TH', name: '2 Thessalonians', test: 'NT' },
  { id: 54, code: '1TI', name: '1 Timothy', test: 'NT' },
  { id: 55, code: '2TI', name: '2 Timothy', test: 'NT' },
  { id: 56, code: 'TIT', name: 'Titus', test: 'NT' },
  { id: 57, code: 'PHM', name: 'Philemon', test: 'NT' },
  { id: 58, code: 'HEB', name: 'Hebrews', test: 'NT' },
  { id: 59, code: 'JAS', name: 'James', test: 'NT' },
  { id: 60, code: '1PE', name: '1 Peter', test: 'NT' },
  { id: 61, code: '2PE', name: '2 Peter', test: 'NT' },
  { id: 62, code: '1JN', name: '1 John', test: 'NT' },
  { id: 63, code: '2JN', name: '2 John', test: 'NT' },
  { id: 64, code: '3JN', name: '3 John', test: 'NT' },
  { id: 65, code: 'JUD', name: 'Jude', test: 'NT' },
  { id: 66, code: 'REV', name: 'Revelation', test: 'NT' }
];

function resolveReference(raw) {
  const clean = decodeURIComponent(raw || '').trim();
  const match = clean.match(/^([1-3]?\s*[a-zA-Z]+)\s+(\d+)[:.\s]+(\d+)$/);
  if (!match) return null;
  const queryBook = match[1].toLowerCase().replace(/\s+/g, '');
  const book = BOOKS.find(b =>
    b.name.toLowerCase().replace(/\s+/g, '').startsWith(queryBook) ||
    b.code.toLowerCase() === queryBook
  );
  if (!book) return null;
  const chapter = parseInt(match[2], 10);
  const verse = parseInt(match[3], 10);
  return {
    book,
    chapter,
    verse,
    verseId: `${book.code}-${chapter}-${verse}`
  };
}

function stripHtml(text) {
  return (text || '').replace(/<[^>]*>/g, '').replace(/\s+/g, ' ').trim();
}

async function fetchBollsVerse(translation, bookId, chapter, verseNum) {
  try {
    const u = new URL('https://bolls.life');
    u.pathname = '/get-text/' + translation + '/' + bookId + '/' + chapter + '/';
    const res = await fetch(u.toString());
    if (!res.ok) return '';
    const arr = await res.json();
    const found = Array.isArray(arr) ? arr.find(v => Number(v.verse) === Number(verseNum)) : null;
    return found ? stripHtml(found.text) : '';
  } catch {
    return '';
  }
}

export default {
  async fetch(request, env) {
    const url = new URL(request.url);

    // 1. Universal 3-Language Verse Lookup & Auto-Neon Seeder
    if (url.pathname === '/api/lookup') {
      const rawRef = url.searchParams.get('ref') || 'Romans 3:22';
      const parsed = resolveReference(rawRef);

      if (!parsed) {
        return new Response(JSON.stringify({ error: `Could not parse reference "${rawRef}". Try e.g. "Ephesians 2:8", "Proverbs 1:7", or "Genesis 2:2".` }), {
          status: 400,
          headers: { 'Content-Type': 'application/json' }
        });
      }

      const { book, chapter, verse, verseId } = parsed;

      try {
        const sql = env.DATABASE_URL ? neon(env.DATABASE_URL) : null;

        // A. Check if Neon already has rich curated tokens for this verse
        if (sql) {
          const existingVerses = await sql`SELECT * FROM verses WHERE verse_id = ${verseId}`;
          const existingTokens = existingVerses.length > 0
            ? await sql`
                SELECT
                  wt.*,
                  lr.language,
                  lr.lemma,
                  lr.transliteration,
                  lr.core_meaning,
                  lr.extended_definition,
                  lr.relational_direction,
                  lr.lxx_bridge_id,
                  bridge.lemma AS bridge_lemma,
                  bridge.transliteration AS bridge_transliteration,
                  bridge.core_meaning AS bridge_meaning
                FROM word_tokens wt
                LEFT JOIN lexicon_roots lr ON wt.strongs_id = lr.strongs_id
                LEFT JOIN lexicon_roots bridge ON lr.lxx_bridge_id = bridge.strongs_id
                WHERE wt.verse_id = ${verseId}
                ORDER BY wt.position ASC
              `
            : [];

          // Only serve directly from Neon if it has at least 4 aligned words (or real Greek/Hebrew tokens)
          if (existingVerses.length > 0 && existingTokens.length >= 4 && !existingVerses[0].original_text.includes('appears automatically')) {
            const strongsIds = [...new Set(existingTokens.map(t => t.strongs_id).filter(Boolean))];
            const glosses = strongsIds.length > 0
              ? await sql`SELECT * FROM gloss_fanout WHERE strongs_id = ANY(${strongsIds}) ORDER BY occurrence_count DESC`
              : [];

            const enriched = existingTokens.map(t => ({
              ...t,
              gloss_fanout: glosses.filter(g => g.strongs_id === t.strongs_id)
            }));

            return new Response(JSON.stringify({
              source: 'Live Neon PostgreSQL (Cached)',
              verse: existingVerses[0],
              tokens: enriched
            }), { headers: { 'Content-Type': 'application/json' } });
          }
        }

        // B. Fetch Real English + Original Hebrew/Greek + Greek Septuagint (LXX) in parallel
        const [englishText, originalText, lxxGreekText] = await Promise.all([
          fetchBollsVerse('WEB', book.id, chapter, verse),
          fetchBollsVerse(book.test === 'OT' ? 'WLC' : 'TISCH', book.id, chapter, verse),
          book.test === 'OT' ? fetchBollsVerse('LXX', book.id, chapter, verse) : Promise.resolve('')
        ]);

        if (!englishText && !originalText) {
          return new Response(JSON.stringify({ error: `Verse ${book.name} ${chapter}:${verse} not found.` }), {
            status: 404,
            headers: { 'Content-Type': 'application/json' }
          });
        }

        // Greek text source for Pane 3 (Always Greek: NT Koine Greek for NT, Septuagint LXX Greek for OT)
        const greekBridgeLine = book.test === 'OT' ? (lxxGreekText || originalText) : originalText;
        const greekWords = greekBridgeLine.split(/\s+/).filter(Boolean);
        const englishWords = englishText.split(/\s+/).filter(Boolean);

        // Load Neon lexicon roots & glosses to match Greek/Hebrew words automatically
        let dbRoots = [];
        let dbGlosses = [];
        if (sql) {
          dbRoots = await sql`
            SELECT lr.*, bridge.lemma AS bridge_lemma, bridge.transliteration AS bridge_transliteration, bridge.core_meaning AS bridge_meaning
            FROM lexicon_roots lr
            LEFT JOIN lexicon_roots bridge ON lr.lxx_bridge_id = bridge.strongs_id
          `;
          dbGlosses = await sql`SELECT * FROM gloss_fanout ORDER BY occurrence_count DESC`;
        }

        // Build aligned Greek tokens for Pane 3 and interactive highlighter
        const maxLen = Math.max(greekWords.length, englishWords.length);
        const tokens = [];

        for (let i = 0; i < maxLen; i++) {
          const gWord = greekWords[i] || '';
          const eWord = englishWords[i] || '';
          const cleanEng = eWord.replace(/[^a-zA-Z]/g, '').toLowerCase();
          const cleanGrk = gWord.replace(/[.,;·:?!()«»"]/g, '');

          // Match by Greek lemma/stem first, then by English gloss in Neon
          let matchedRoot = cleanGrk.length >= 3
            ? dbRoots.find(r => r.language === 'Greek' && (cleanGrk.startsWith(r.lemma.slice(0, 4)) || r.lemma.startsWith(cleanGrk.slice(0, 4))))
            : null;

          let matchedGloss = null;
          if (!matchedRoot && cleanEng.length >= 3) {
            matchedGloss = dbGlosses.find(g =>
              g.english_gloss.toLowerCase() === cleanEng ||
              (cleanEng.length >= 4 && g.english_gloss.toLowerCase().startsWith(cleanEng.slice(0, 4)))
            );
            if (matchedGloss) {
              matchedRoot = dbRoots.find(r => r.strongs_id === matchedGloss.strongs_id) || null;
            }
          }

          const tokenObj = {
            id: i + 1,
            position: i + 1,
            english_word: eWord || gWord,
            original_word: gWord || eWord,
            strongs_id: matchedRoot ? matchedRoot.strongs_id : (book.test === 'OT' ? 'LXX-GRK' : 'NT-GRK'),
            language: 'Greek',
            lemma: matchedRoot ? matchedRoot.lemma : (cleanGrk || eWord),
            transliteration: matchedRoot ? matchedRoot.transliteration : (book.test === 'OT' ? 'Septuagint (LXX) Greek' : 'Koine Greek'),
            core_meaning: matchedRoot
              ? matchedRoot.core_meaning
              : (eWord ? `Aligned Greek form for "${eWord}"` : `Greek Septuagint / NT token`),
            extended_definition: matchedRoot
              ? matchedRoot.extended_definition
              : `Greek word "${gWord}" in ${book.name} ${chapter}:${verse}. ${book.test === 'OT' ? 'From the Greek Septuagint (LXX) bridging the Hebrew Old Testament into New Testament Greek vocabulary.' : 'From the Koine Greek New Testament text.'}`,
            relational_direction: matchedRoot ? matchedRoot.relational_direction : 'Contextual',
            grammar_label: matchedRoot ? 'Lexicon Root Match' : (book.test === 'OT' ? 'LXX Greek Bridge' : 'Koine Greek Form'),
            plain_grammar_note: matchedRoot
              ? `Linked to ${matchedRoot.strongs_id} (${matchedRoot.transliteration}) — ${matchedRoot.core_meaning}`
              : `Greek form "${gWord}" aligned with "${eWord || 'context'}" in ${book.name} ${chapter}:${verse}.`,
            lxx_bridge_id: matchedRoot?.lxx_bridge_id || null,
            bridge_lemma: matchedRoot?.bridge_lemma || null,
            bridge_transliteration: matchedRoot?.bridge_transliteration || null,
            bridge_meaning: matchedRoot?.bridge_meaning || null,
            gloss_fanout: matchedRoot ? dbGlosses.filter(g => g.strongs_id === matchedRoot.strongs_id) : []
          };

          tokens.push(tokenObj);
        }

        // C. Auto-seed this verse and its Greek tokens into Neon PostgreSQL so it persists permanently
        if (sql) {
          await sql`
            INSERT INTO verses (verse_id, book, chapter, verse, english_text, original_text)
            VALUES (${verseId}, ${book.name}, ${chapter}, ${verse}, ${englishText}, ${originalText || greekBridgeLine})
            ON CONFLICT (verse_id) DO UPDATE SET
              english_text = EXCLUDED.english_text,
              original_text = EXCLUDED.original_text
          `;

          await sql`DELETE FROM word_tokens WHERE verse_id = ${verseId}`;
          for (const t of tokens) {
            const validStrongs = dbRoots.some(r => r.strongs_id === t.strongs_id) ? t.strongs_id : null;
            await sql`
              INSERT INTO word_tokens (verse_id, position, english_word, original_word, grammar_label, plain_grammar_note, strongs_id)
              VALUES (${verseId}, ${t.position}, ${t.english_word}, ${t.original_word}, ${t.grammar_label}, ${t.plain_grammar_note}, ${validStrongs})
            `;
          }
        }

        return new Response(JSON.stringify({
          source: 'Auto-Seeded to Neon PostgreSQL (WLC + LXX + Koine)',
          verse: {
            verse_id: verseId,
            book: book.name,
            chapter,
            verse,
            english_text: englishText,
            original_text: originalText || greekBridgeLine
          },
          tokens
        }), { headers: { 'Content-Type': 'application/json' } });
      } catch (err) {
        return new Response(JSON.stringify({ error: err.message }), {
          status: 500,
          headers: { 'Content-Type': 'application/json' }
        });
      }
    }

    // 2. Lexicon Search Endpoint
    if (url.pathname === '/api/search') {
      const q = (url.searchParams.get('q') || '').trim();
      const direction = (url.searchParams.get('direction') || 'ALL').trim();
      try {
        const sql = neon(env.DATABASE_URL);
        const pattern = `%${q}%`;
        const roots = direction === 'ALL'
          ? await sql`
              SELECT lr.*, bridge.lemma AS bridge_lemma, bridge.transliteration AS bridge_transliteration, bridge.core_meaning AS bridge_meaning
              FROM lexicon_roots lr
              LEFT JOIN lexicon_roots bridge ON lr.lxx_bridge_id = bridge.strongs_id
              WHERE lr.strongs_id ILIKE ${pattern} OR lr.transliteration ILIKE ${pattern} OR lr.core_meaning ILIKE ${pattern} OR lr.lemma ILIKE ${pattern}
              ORDER BY lr.strongs_id ASC
            `
          : await sql`
              SELECT lr.*, bridge.lemma AS bridge_lemma, bridge.transliteration AS bridge_transliteration, bridge.core_meaning AS bridge_meaning
              FROM lexicon_roots lr
              LEFT JOIN lexicon_roots bridge ON lr.lxx_bridge_id = bridge.strongs_id
              WHERE lr.relational_direction = ${direction}
                AND (lr.strongs_id ILIKE ${pattern} OR lr.transliteration ILIKE ${pattern} OR lr.core_meaning ILIKE ${pattern} OR lr.lemma ILIKE ${pattern})
              ORDER BY lr.strongs_id ASC
            `;

        const strongsIds = roots.map(r => r.strongs_id);
        const glosses = strongsIds.length > 0
          ? await sql`SELECT * FROM gloss_fanout WHERE strongs_id = ANY(${strongsIds}) ORDER BY occurrence_count DESC`
          : [];

        const results = roots.map(root => ({
          ...root,
          gloss_fanout: glosses.filter(g => g.strongs_id === root.strongs_id)
        }));

        return new Response(JSON.stringify({ results }), {
          headers: { 'Content-Type': 'application/json' }
        });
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
