import assert from 'node:assert/strict';
import test from 'node:test';

import { setupLoomcaPreview } from '../src/components/loomca-preview.ts';

class Element extends EventTarget {
  hidden = false;

  textContent = '';

  clientWidth = 640;

  dataset = {};

  children = [];

  attributes = {};

  style = {
    setProperty: (key, value) => {
      this.attributes[key] = value;
    },
  };

  setAttribute(key, value) {
    this.attributes[key] = value;
    if (key === 'data-state') this.dataset.state = value;
  }

  append(child) {
    this.children.push(child);
  }

  replaceChildren() {
    this.children = [];
  }
}

const fixture = (t) => {
  t.mock.timers.enable({ apis: ['setTimeout'] });
  const elements = Object.fromEntries(
    ['viewport', 'frame', 'status'].map((name) => [name, new Element()]),
  );
  const root = new Element();
  const document = { createElement: () => new Element() };
  root.ownerDocument = document;
  root.querySelector = (selector) =>
    elements[selector.match(/data-preview-(\w+)/)[1]];
  let resize;
  let disconnected = false;
  const originalObserver = globalThis.ResizeObserver;
  t.after(() => {
    globalThis.ResizeObserver = originalObserver;
  });
  globalThis.ResizeObserver = class {
    constructor(callback) {
      resize = callback;
    }
    observe() {}
    disconnect() {
      disconnected = true;
    }
  };
  const cleanup = setupLoomcaPreview(root);
  return {
    root,
    elements,
    cleanup,
    resize: () => resize(),
    disconnected: () => disconnected,
  };
};

// Node has no DOM; only the observer and small event targets are simulated.
globalThis.ResizeObserver = class {};

test('a desktop iframe starts automatically while the image remains visible', (t) => {
  const { root, elements, cleanup } = fixture(t);
  assert.equal(root.dataset.state, 'loading');
  assert.equal(elements.frame.hidden, true);
  const iframe = elements.frame.children[0];
  assert.equal(iframe.src, 'https://loomca.com/');
  assert.equal(iframe.width, '1280');
  assert.equal(iframe.height, '720');
  assert.equal(iframe.attributes.sandbox, 'allow-scripts allow-same-origin');
  assert.equal(iframe.referrerPolicy, 'no-referrer');
  assert.equal(root.dataset.state, 'loading');
  iframe.dispatchEvent(new Event('load'));
  assert.equal(root.dataset.state, 'live');
  assert.equal(elements.frame.hidden, false);
  t.mock.timers.tick(5000);
  assert.equal(root.dataset.state, 'live');
  cleanup();
});

test('a stalled frame falls back at exactly five seconds and ignores a late load', (t) => {
  const { root, elements, cleanup } = fixture(t);
  const iframe = elements.frame.children[0];
  t.mock.timers.tick(4999);
  assert.equal(root.dataset.state, 'loading');
  t.mock.timers.tick(1);
  assert.equal(root.dataset.state, 'image');
  assert.equal(elements.frame.children.length, 0);
  assert.match(elements.status.textContent, /5 seconds/);
  iframe.dispatchEvent(new Event('load'));
  assert.equal(root.dataset.state, 'image');
  cleanup();
});

test('cleanup cancels a pending automatic frame and ignores late events', (t) => {
  const { root, elements, cleanup, disconnected } = fixture(t);
  const iframe = elements.frame.children[0];
  cleanup();
  assert.equal(disconnected(), true);
  assert.equal(elements.frame.children.length, 0);
  iframe.dispatchEvent(new Event('load'));
  t.mock.timers.tick(5000);
  assert.equal(root.dataset.state, 'image');
  assert.equal(elements.frame.children.length, 0);
});

test('an error event falls back, scaling follows width, and cleanup cancels work', (t) => {
  const { root, elements, cleanup, resize, disconnected } = fixture(t);
  assert.equal(elements.viewport.attributes['--desktop-scale'], '0.5');
  elements.viewport.clientWidth = 256;
  resize();
  assert.equal(elements.viewport.attributes['--desktop-scale'], '0.2');
  const iframe = elements.frame.children[0];
  iframe.dispatchEvent(new Event('error'));
  assert.equal(root.dataset.state, 'image');
  cleanup();
  assert.equal(disconnected(), true);
  t.mock.timers.tick(5000);
  assert.equal(elements.frame.children.length, 0);
});
