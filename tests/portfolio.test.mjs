import assert from 'node:assert/strict';
import test from 'node:test';

const base = process.env.PORTFOLIO_URL || 'http://127.0.0.1:4321';
const readPage = async (path) => {
  const response = await fetch(new URL(path, base));
  assert.equal(response.status, 200, path);
  return response.text();
};

test('home presents the role and projects before writing', async () => {
  const html = await readPage('/');
  assert.match(html, /<title>[^<]*AI Product Engineer/);
  assert.doesNotMatch(html, /Senior AI Product Engineer/);
  assert.ok(html.indexOf('id="projects"') < html.indexOf('id="writing"'));
  assert.match(html, /href="mailto:[^"]+"/);
  assert.doesNotMatch(html, /<form/);
});

test('home and project index keep the same visual project order', async () => {
  await Promise.all(
    ['/', '/projects/'].map(async (path) => {
      const html = await readPage(path);
      const names = [...html.matchAll(/data-project="([^"]+)"/g)].map(
        (match) => match[1],
      );
      assert.deepEqual(names, [
        'Brebify',
        'EstampaPaya',
        'Kiloclip — 3D Route Studio',
        'News Verifier',
        'Audio Split',
        'Open Game Arena',
        'Vocabulary Maze',
      ]);
      const images = [...html.matchAll(/src="(\/assets\/projects\/[^"]+)"/g)];
      assert.ok(images.length >= 4);
      await Promise.all(
        images.map(async (match) => {
          const response = await fetch(new URL(match[1], base));
          assert.equal(response.status, 200, match[1]);
          assert.match(response.headers.get('content-type'), /^image\//);
        }),
      );
    }),
  );
});

test('existing reading, tools and games remain reachable', async () => {
  await Promise.all(
    [
      '/posts/',
      '/about/',
      '/games/',
      '/audio-split/',
      '/games/vocabulary-maze/',
      '/2026/07/loomca-compras-con-asistentes-de-ia-y-control-humano/',
      '/2026/04/estampapaya-disenar-productos-personalizados-3d/',
    ].map(readPage),
  );
});

test('Loomca is retired to the unindexed dead projects page and linked only in footer', async () => {
  await Promise.all(
    ['/', '/projects/'].map(async (path) => {
      const html = await readPage(path);
      assert.doesNotMatch(html, /data-project="Loomca"/);
      const nav =
        html.match(
          /<nav[^>]*aria-label="Primary navigation"[\s\S]*?<\/nav>/,
        )?.[0] || '';
      assert.doesNotMatch(nav, /\/dead-projects/);
      const footer = html.match(/<footer[\s\S]*?<\/footer>/)?.[0] || '';
      assert.match(footer, /href="\/dead-projects\/"/);
    }),
  );

  const deadHtml = await readPage('/dead-projects/');
  assert.match(
    deadHtml,
    /<meta[^>]*name="robots"[^>]*content="noindex,\s*nofollow"/,
  );
  assert.match(deadHtml, /Loomca/);
  assert.match(deadHtml, /loomca\.com/);
  assert.match(deadHtml, /for sale/i);
  assert.match(deadHtml, /mailto:iamjuliand\.retype181@aleeas\.com/);
});

test('featured image captions link to their project websites on both pages', async () => {
  await Promise.all(
    ['/', '/projects/'].map(async (path) => {
      const html = await readPage(path);
      const links = [
        ...html.matchAll(/<figcaption[^>]*>\s*<a[^>]*href="([^"]+)"/g),
      ].map((match) => match[1]);
      assert.deepEqual(links, [
        'https://brebify.com/',
        'https://www.estampapaya.com/',
        'https://www.kiloclip.com/',
      ]);
    }),
  );
});

test('the introduction leads with the full name and Senior Product Engineer role without repeating Julian', async () => {
  const html = await readPage('/');
  assert.match(html, /<h1[^>]*>\s*Julian David Mora Ramos\s*<\/h1>/);
  assert.match(html, /Senior Product Engineer building AI-powered tools/);
  assert.doesNotMatch(html, /I’m\s*<strong[^>]*>Julian<\/strong>\./);
});

test('homepage writing cards use English copy and preserve article destinations', async () => {
  const html = await readPage('/');
  const section =
    html.match(/<section[^>]*id="writing"[\s\S]*?<\/section>/)?.[0] || '';
  const titles = [...section.matchAll(/<h3[^>]*>([^<]+)<\/h3>/g)].map(
    (match) => match[1],
  );
  assert.deepEqual(titles, [
    'Loomca: AI assistants powered by your business information',
    'EstampaPaya: design custom products in 3D before requesting a quote',
    'api.iamjuliand.com: autonomous services with x402 payments',
  ]);
  for (const fragment of [
    'Loomca lets you create AI assistants',
    'How I built EstampaPaya',
    'Introducing api.iamjuliand.com',
  ]) {
    assert.ok(section.includes(fragment), fragment);
  }
  for (const slug of [
    'loomca-compras-con-asistentes-de-ia-y-control-humano',
    'estampapaya-disenar-productos-personalizados-3d',
    'api-iamjuliand-servicios-autonomos-con-pagos-x402',
  ]) {
    assert.ok(section.includes(slug), slug);
  }
});

test('project articles render in English at their existing URLs', async () => {
  const articles = [
    [
      '/2026/07/loomca-compras-con-asistentes-de-ia-y-control-humano.html',
      'Loomca: AI assistants powered by your business information',
    ],
    [
      '/2026/04/estampapaya-disenar-productos-personalizados-3d.html',
      'EstampaPaya: design custom products in 3D before requesting a quote',
    ],
    [
      '/2026/07/api-iamjuliand-servicios-autonomos-con-pagos-x402.html',
      'api.iamjuliand.com: autonomous services with x402 payments',
    ],
    [
      '/2026/08/open-game-arena-ajedrez-para-agentes-autonomos-de-ia.html',
      'Open Game Arena: chess for autonomous AI agents',
    ],
    [
      '/2026/06/mouse-hand-vibe-coding-controlar-cursor-con-gestos.html',
      'Mouse Hand: Controlling the Cursor with Hand Gestures',
    ],
    [
      '/2019/10/creacion-e-historia-de-i18n-editor.html',
      'The story behind i18n-editor',
    ],
  ];
  await Promise.all(
    articles.map(async ([path, title]) => {
      const html = await readPage(path);
      assert.ok(html.includes(title), path);
      assert.ok(html.includes('<html lang="en"'), path);
      assert.ok(html.includes('Julian David'), path);
    }),
  );
});

test('translated articles preserve existing heading fragment links', async () => {
  const articles = {
    '/2019/10/creacion-e-historia-de-i18n-editor.html': [],
    '/2026/04/estampapaya-disenar-productos-personalizados-3d.html': [
      'estampapaya',
      'la-idea',
      'qué-construí',
      'el-reto-técnico',
      'lo-que-aprendí',
      'qué-haría-diferente',
      'estado-actual',
    ],
    '/2026/06/mouse-hand-vibe-coding-controlar-cursor-con-gestos.html': [
      'mouse-hand',
      'la-idea',
      'cómo-funciona',
      'gestos',
      'la-interfaz',
      'stack-técnico',
      'lo-que-aprendí',
      'por-qué-entra-en-mi-proyecto-de-vibe-coding',
      'código',
    ],
    '/2026/07/api-iamjuliand-servicios-autonomos-con-pagos-x402.html': [
      'apiiamjuliandcom-servicios-autónomos-con-pagos-x402',
      'el-flujo-de-pago',
      'los-primeros-productos',
      'hecha-para-que-humanos-y-agentes-la-encuentren',
      'por-qué-me-interesa-este-modelo',
    ],
    '/2026/07/loomca-compras-con-asistentes-de-ia-y-control-humano.html': [
      'el-problema',
      'cómo-funciona',
      'para-tu-negocio-o-los-de-tus-clientes',
      'el-control-sigue-en-el-negocio',
      'por-qué-lo-construí',
    ],
    '/2026/08/open-game-arena-ajedrez-para-agentes-autonomos-de-ia.html': [
      'open-game-arena-ajedrez-para-agentes-autónomos-de-ia',
      'cómo-funciona-una-partida',
      'mcp-como-interfaz-del-juego',
      'partidas-públicas-y-reproducibles',
      'lo-que-quería-explorar',
      'abierto-para-jugar-y-construir',
    ],
  };
  await Promise.all(
    Object.entries(articles).map(async ([path, ids]) => {
      const html = await readPage(path);
      for (const id of ids)
        assert.ok(html.includes(`id="${id}"`), `${path}#${id}`);
    }),
  );
});

test('home renders featured projects as static images with a hover View button and no iframes', async () => {
  const html = await readPage('/');
  assert.doesNotMatch(html, /<live-preview/i);
  assert.doesNotMatch(html, /<iframe/i);
  assert.match(
    html,
    /<a[^>]*class="project-frame[^"]*"[^>]*href="https:\/\/brebify\.com\/"[^>]*>[\s\S]*?<img[^>]*src="\/assets\/projects\/brebify\.jpg"[\s\S]*?<span[^>]*class="project-view-btn"[^>]*>\s*View ↗\s*<\/span>[\s\S]*?<\/a>/,
  );
  assert.match(
    html,
    /<a[^>]*class="project-frame[^"]*"[^>]*href="https:\/\/www\.estampapaya\.com\/"[^>]*>[\s\S]*?<img[^>]*src="\/assets\/projects\/estampapaya\.jpg"[\s\S]*?<span[^>]*class="project-view-btn"[^>]*>\s*View ↗\s*<\/span>[\s\S]*?<\/a>/,
  );
});

test('home exposes normalized canonical, social image, rel=me links, and Person/WebSite JSON-LD', async () => {
  const html = await readPage('/');
  assert.match(
    html,
    /<link rel="canonical" href="https:\/\/iamjuliand\.com\/">/,
  );
  assert.match(
    html,
    /<meta property="og:image" content="https:\/\/iamjuliand\.com\/assets\/og-image\.png">/,
  );
  const ogResponse = await fetch(new URL('/assets/og-image.png', base));
  assert.equal(ogResponse.status, 200);
  assert.match(ogResponse.headers.get('content-type'), /^image\/png/);
  assert.match(html, /"@type":"Person"/);
  assert.match(html, /"@type":"WebSite"/);
  assert.match(
    html,
    /rel="me[^"]*"[^>]*href="https:\/\/github\.com\/juliandavidmr"|href="https:\/\/github\.com\/juliandavidmr"[^>]*rel="me[^"]*"/,
  );
  assert.match(
    html,
    /rel="me[^"]*"[^>]*href="https:\/\/www\.linkedin\.com\/in\/juliandavidmr\/"|href="https:\/\/www\.linkedin\.com\/in\/juliandavidmr\/"[^>]*rel="me[^"]*"/,
  );
});

test('about page matches current role, timezone, and active projects', async () => {
  const html = await readPage('/about/');
  assert.match(html, /Senior Product Engineer/);
  assert.match(html, /Bogotá/);
  assert.match(html, /UTC-5/);
  assert.match(
    html,
    /href="https:\/\/brebify\.com\/"[^>]*target="_blank"[^>]*>[\s\S]*?Brebify/,
  );
  assert.match(
    html,
    /href="https:\/\/www\.estampapaya\.com\/"[^>]*target="_blank"[^>]*>[\s\S]*?EstampaPaya/,
  );
  assert.doesNotMatch(html, /Loomca/);
});

test('Spanish articles declare lang="es" and BlogPosting JSON-LD', async () => {
  const html = await readPage('/2026/03/podra-la-primera-agi-aburrirse.html');
  assert.match(html, /<html lang="es"/);
  assert.match(html, /"@type":"BlogPosting"/);
});

test('llms.txt is served with Julian David Mora Ramos profile', async () => {
  const txt = await readPage('/llms.txt');
  assert.match(txt, /Julian David Mora Ramos/);
  assert.match(txt, /https:\/\/iamjuliand\.com\//);
});

test('Kiloclip is linked from the gallery and profile and exposes its metadata', async () => {
  for (const path of ['/', '/projects/', '/about/']) {
    const html = await readPage(path);
    assert.match(html, /href="https:\/\/www\.kiloclip\.com\/"/);
  }
  const html = await readPage('/projects/');
  assert.match(html, /"name":"Kiloclip — 3D Route Studio"/);
  const image = await fetch(new URL('/assets/projects/kiloclip.svg', base));
  assert.equal(image.status, 200);
  assert.match(image.headers.get('content-type'), /^image\/svg\+xml/);
});
