import { neon } from '@neondatabase/serverless';

export async function onRequestGet({ request, env }) {
  const url = new URL(request.url);
  const q = (url.searchParams.get('q') || '').trim();
  const direction = (url.searchParams.get('direction') || 'ALL').trim();
  const sql = neon(env.DATABASE_URL);

  try {
    const pattern = `%${q}%`;
    const roots = direction === 'ALL'
      ? await sql`
          SELECT
            lr.*,
            bridge.lemma AS bridge_lemma,
            bridge.transliteration AS bridge_transliteration,
            bridge.core_meaning AS bridge_meaning
          FROM lexicon_roots lr
          LEFT JOIN lexicon_roots bridge ON lr.lxx_bridge_id = bridge.strongs_id
          WHERE lr.strongs_id ILIKE ${pattern}
             OR lr.transliteration ILIKE ${pattern}
             OR lr.core_meaning ILIKE ${pattern}
             OR lr.lemma ILIKE ${pattern}
          ORDER BY lr.strongs_id ASC
        `
      : await sql`
          SELECT
            lr.*,
            bridge.lemma AS bridge_lemma,
            bridge.transliteration AS bridge_transliteration,
            bridge.core_meaning AS bridge_meaning
          FROM lexicon_roots lr
          LEFT JOIN lexicon_roots bridge ON lr.lxx_bridge_id = bridge.strongs_id
          WHERE lr.relational_direction = ${direction}
            AND (
              lr.strongs_id ILIKE ${pattern}
              OR lr.transliteration ILIKE ${pattern}
              OR lr.core_meaning ILIKE ${pattern}
              OR lr.lemma ILIKE ${pattern}
            )
          ORDER BY lr.strongs_id ASC
        `;

    const strongsIds = roots.map(r => r.strongs_id);
    let glosses = [];
    if (strongsIds.length > 0) {
      glosses = await sql`
        SELECT * FROM gloss_fanout
        WHERE strongs_id = ANY(${strongsIds})
        ORDER BY occurrence_count DESC
      `;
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
