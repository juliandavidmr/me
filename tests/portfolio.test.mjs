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
        'Loomca',
        'EstampaPaya',
        'News Verifier',
        'Audio Split',
        'Open Game Arena',
        'Vocabulary Maze',
      ]);
      const images = [...html.matchAll(/src="(\/assets\/projects\/[^\"]+)"/g)];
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

test('Loomca preview has no manual controls on home or projects', async () => {
  await Promise.all(
    ['/', '/projects/'].map(async (path) => {
      const html = await readPage(path);
      assert.equal([...html.matchAll(/<loomca-preview\b/g)].length, 1);
      assert.doesNotMatch(html, /data-preview-live/);
      assert.doesNotMatch(html, /data-preview-image|Show image/);
      assert.doesNotMatch(html, /<iframe\b/);
    }),
  );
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
        'https://loomca.com/',
        'https://www.estampapaya.com/',
      ]);
    }),
  );
});

test('the introduction emphasizes Julian without changing its copy', async () => {
  const html = await readPage('/');
  assert.ok(
    /I’m\s*<strong[^>]*>Julian<\/strong>\./.test(html),
    'Julian should be emphasized',
  );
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
