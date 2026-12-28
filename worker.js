import { neon } from '@neondatabase/serverless';

const BOOK_MAP = {
  genesis: 'GEN', gen: 'GEN', exodus: 'EXO', exo: 'EXO', leviticus: 'LEV', lev: 'LEV',
  numbers: 'NUM', num: 'NUM', deuteronomy: 'DEU', deut: 'DEU', joshua: 'JOS', judges: 'JDG',
  ruth: 'RUT', '1 samuel': '1SA', '2 samuel': '2SA', '1 kings': '1KI', '2 kings': '2KI',
  psalms: 'PSA', psalm: 'PSA', psa: 'PSA', proverbs: 'PROV', prov: 'PROV', pro: 'PROV',
  ecclesiastes: 'ECC', isaiah: 'ISA', isa: 'ISA', jeremiah: 'JER', jer: 'JER',
  matthew: 'MAT', matt: 'MAT', mat: 'MAT', mark: 'MRK', luke: 'LUK', john: 'JHN', joh: 'JHN',
  acts: 'ACT', romans: 'ROM', rom: 'ROM', '1 corinthians': '1CO', '2 corinthians': '2CO',
  galatians: 'GAL', gal: 'GAL', ephesians: 'EPH', eph: 'EPH', philippians: 'PHP', phil: 'PHP',
  colossians: 'COL', col: 'COL', '1 thessalonians': '1TH', '2 thessalonians': '2TH',
  '1 timothy': '1TI', '2 timothy': '2TI', titus: 'TIT', hebrews: 'HEB', heb: 'HEB',
  james: 'JAS', '1 peter': '1PE', '2 peter': '2PE', '1 john': '1JN', revelation: 'REV', rev: 'REV'
};

function parseReference(input) {
  const clean = decodeURIComponent(input || '').trim();
  if (/^[A-Z0-9]+-\d+-\d+$/i.test(clean)) return clean.toUpperCase();
  const match = clean.match(/^([1-3]?\s*[a-zA-Z]+)\s+(\d+)[:.\s]+(\d+)$/);
  if (!match) return null;
  const bookKey = match[1].toLowerCase().replace(/\s+/g, ' ').trim();
  const code = BOOK_MAP[bookKey] || bookKey.slice(0, 3).toUpperCase();
  return `${code}-${match[2]}-${match[3]}`;
}

export default {
  async fetch(request, env) {
    const url = new URL(request.url);

    // 1. Universal Verse Lookup (/api/lookup?ref=John+3:16 or ROM-3-22)
    if (url.pathname === '/api/lookup') {
      const rawRef = url.searchParams.get('ref') || 'Romans 3:22';
      const verseId = parseReference(rawRef);

      try {
        // A. Try Neon PostgreSQL first for curated 3-language alignment
        if (env.DATABASE_URL && verseId) {
          const sql = neon(env.DATABASE_URL);
          const verses = await sql`SELECT * FROM verses WHERE verse_id = ${verseId}`;
          if (verses.length > 0) {
            const tokens = await sql`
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
            `;

            const strongsIds = [...new Set(tokens.map(t => t.strongs_id).filter(Boolean))];
            let glosses = [];
            if (strongsIds.length > 0) {
              glosses = await sql`
                SELECT * FROM gloss_fanout
                WHERE strongs_id = ANY(${strongsIds})
                ORDER BY occurrence_count DESC
              `;
            }

            const enrichedTokens = tokens.map(token => ({
              ...token,
              gloss_fanout: glosses.filter(g => g.strongs_id === token.strongs_id)
            }));

            return new Response(JSON.stringify({
              source: 'Neon Relational Lexicon',
              verse: verses[0],
              tokens: enrichedTokens
            }), { headers: { 'Content-Type': 'application/json' } });
          }
        }

        // B. Fallback to open Bible API for any other verse in the 66 books
        const apiUrl = new URL('https://bible-api.com');
        apiUrl.pathname = '/' + encodeURIComponent(rawRef);
        apiUrl.searchParams.set('translation', 'web');
        const apiRes = await fetch(apiUrl.toString());
        if (!apiRes.ok) {
          return new Response(JSON.stringify({ error: `Could not find scripture "${rawRef}". Try e.g. "John 3:16" or "Proverbs 3:5".` }), {
            status: 404,
            headers: { 'Content-Type': 'application/json' }
          });
        }
        const bibleJson = await apiRes.json();
        const vInfo = bibleJson.verses?.[0] || {};
        const englishText = (bibleJson.text || '').trim();

        // Tokenize words and match against any known Neon lexicon roots by English gloss
        const rawWords = englishText.split(/\s+/);
        let dbRoots = [];
        let dbGlosses = [];
        if (env.DATABASE_URL) {
          const sql = neon(env.DATABASE_URL);
          dbRoots = await sql`
            SELECT lr.*, bridge.lemma AS bridge_lemma, bridge.transliteration AS bridge_transliteration, bridge.core_meaning AS bridge_meaning
            FROM lexicon_roots lr
            LEFT JOIN lexicon_roots bridge ON lr.lxx_bridge_id = bridge.strongs_id
          `;
          dbGlosses = await sql`SELECT * FROM gloss_fanout ORDER BY occurrence_count DESC`;
        }

        const tokens = rawWords.map((word, idx) => {
          const cleanWord = word.replace(/[^a-zA-Z]/g, '').toLowerCase();
          const matchedGloss = cleanWord.length >= 3
            ? dbGlosses.find(g => g.english_gloss.toLowerCase().includes(cleanWord) || cleanWord.includes(g.english_gloss.toLowerCase()))
            : null;
          const matchedRoot = matchedGloss
            ? dbRoots.find(r => r.strongs_id === matchedGloss.strongs_id)
            : null;

          return {
            id: idx + 1,
            position: idx + 1,
            english_word: word,
            original_word: matchedRoot ? matchedRoot.lemma : word,
            strongs_id: matchedRoot ? matchedRoot.strongs_id : 'WEB',
            language: matchedRoot ? matchedRoot.language : 'English / Auto-Linked',
            lemma: matchedRoot ? matchedRoot.lemma : word.replace(/[^a-zA-Z]/g, ''),
            transliteration: matchedRoot ? matchedRoot.transliteration : 'Tap a key theological word or import Greek/Hebrew text into Neon',
            core_meaning: matchedRoot ? matchedRoot.core_meaning : `Word token in ${bibleJson.reference}`,
            extended_definition: matchedRoot
              ? matchedRoot.extended_definition
              : 'This verse was fetched dynamically. Highlight any core concept word (like faith, believe, rest, fear, into, beginning) or import full morphological tokens into Neon for complete word-by-word original language data.',
            relational_direction: matchedRoot ? matchedRoot.relational_direction : 'Contextual',
            grammar_label: matchedRoot ? 'Lexicon Match' : 'Surface Form',
            plain_grammar_note: matchedRoot
              ? `Matched via English gloss "${matchedGloss.english_gloss}" to ${matchedRoot.strongs_id}.`
              : 'Import MorphGNT / OSHB tokens for full morphological parsing of this verse.',
            lxx_bridge_id: matchedRoot?.lxx_bridge_id || null,
            bridge_lemma: matchedRoot?.bridge_lemma || null,
            bridge_transliteration: matchedRoot?.bridge_transliteration || null,
            bridge_meaning: matchedRoot?.bridge_meaning || null,
            gloss_fanout: matchedRoot ? dbGlosses.filter(g => g.strongs_id === matchedRoot.strongs_id) : []
          };
        });

        return new Response(JSON.stringify({
          source: 'Universal Scripture Lookup + Neon Gloss Matcher',
          verse: {
            verse_id: verseId || rawRef,
            book: vInfo.book_name || rawRef,
            chapter: vInfo.chapter || '',
            verse: vInfo.verse || '',
            english_text: englishText,
            original_text: 'Original Greek / Hebrew line appears automatically for Neon-seeded chapters (e.g., Romans 3:22, Proverbs 1:7, Genesis 2:2, Matthew 11:28).'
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

    // 2. Lexicon & Relational Graph Search (/api/search)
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
        let glosses = [];
        if (strongsIds.length > 0) {
          glosses = await sql`SELECT * FROM gloss_fanout WHERE strongs_id = ANY(${strongsIds}) ORDER BY occurrence_count DESC`;
        }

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
