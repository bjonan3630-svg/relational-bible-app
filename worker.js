import { neon } from '@neondatabase/serverless';

export default {
  async fetch(request, env) {
    const url = new URL(request.url);

    if (url.pathname.startsWith('/api/verse/')) {
      const verseId = decodeURIComponent(url.pathname.replace('/api/verse/', ''));
      if (!env.DATABASE_URL) {
        return new Response(JSON.stringify({ error: 'DATABASE_URL secret is not set on Worker' }), {
          status: 500,
          headers: { 'Content-Type': 'application/json' }
        });
      }
      try {
        const sql = neon(env.DATABASE_URL);
        const verses = await sql`SELECT * FROM verses WHERE verse_id = ${verseId}`;
        if (!verses.length) {
          return new Response(JSON.stringify({ error: `Verse ${verseId} not found` }), {
            status: 404,
            headers: { 'Content-Type': 'application/json' }
          });
        }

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

        return new Response(JSON.stringify({ verse: verses[0], tokens: enrichedTokens }), {
          headers: { 'Content-Type': 'application/json' }
        });
      } catch (err) {
        return new Response(JSON.stringify({ error: err.message }), {
          status: 500,
          headers: { 'Content-Type': 'application/json' }
        });
      }
    }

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
