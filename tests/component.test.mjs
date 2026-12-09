import test from 'node:test';
import assert from 'node:assert/strict';

test('AnalogClock component exposes documented methods, attributes, CSS validation, and dial caching', async () => {
  class MockNode {
    constructor(tag, ns = null) {
      this.tagName = tag;
      this.namespaceURI = ns;
      this.children = [];
      this.attrs = {};
      this.textContent = '';
      this._innerHTML = '';
      this.innerHTMLSets = 0;
    }
    setAttribute(k, v) { this.attrs[k] = String(v); }
    getAttribute(k) { return Object.prototype.hasOwnProperty.call(this.attrs, k) ? this.attrs[k] : null; }
    hasAttribute(k) { return Object.prototype.hasOwnProperty.call(this.attrs, k); }
    removeAttribute(k) { delete this.attrs[k]; }
    append(...nodes) { this.children.push(...nodes); }
    appendChild(n) { this.children.push(n); return n; }
    set innerHTML(v) { this._innerHTML = v; this.innerHTMLSets++; }
    get innerHTML() { return this._innerHTML; }
  }

  let definedTag = null;
  globalThis.document = {
    visibilityState: 'visible',
    createElement: (t) => new MockNode(t),
    createElementNS: (ns, t) => new MockNode(t, ns),
    addEventListener: () => {},
    removeEventListener: () => {}
  };
  globalThis.requestAnimationFrame = () => 1;
  globalThis.cancelAnimationFrame = () => {};
  globalThis.window = { setInterval: () => 1 };
  globalThis.HTMLElement = class {
    constructor() {
      this._attrs = {};
      this.isConnected = false;
    }
    attachShadow() { return new MockNode('#shadow'); }
    setAttribute(k, v) {
      const old = this._attrs[k] ?? null;
      this._attrs[k] = String(v);
      if (this.attributeChangedCallback) this.attributeChangedCallback(k, old, String(v));
    }
    getAttribute(k) { return Object.prototype.hasOwnProperty.call(this._attrs, k) ? this._attrs[k] : null; }
    hasAttribute(k) { return Object.prototype.hasOwnProperty.call(this._attrs, k); }
    removeAttribute(k) {
      const old = this._attrs[k] ?? null;
      delete this._attrs[k];
      if (this.attributeChangedCallback) this.attributeChangedCallback(k, old, null);
    }
  };
  globalThis.customElements = {
    get: () => undefined,
    define: (tag) => { definedTag = tag; }
  };

  const { AnalogClock } = await import('../dist/index.js');
  assert.equal(definedTag, 'analog-clock');

  for (const attr of ['show-numbers', 'label', 'show-date', 'blink']) {
    assert.equal(AnalogClock.observedAttributes.includes(attr), true);
  }

  const clock = new AnalogClock();
  clock.setAttribute('size', '100px; background: url(https://evil.example)');
  clock.setAttribute('theme', 'earth_planet');
  clock.setAttribute('show-numbers', 'roman');
  clock.setAttribute('label', 'CUSTOM');
  assert.equal(clock.dialLayer.innerHTMLSets, 0);

  clock.isConnected = true;
  clock.connectedCallback();
  assert.equal(clock.styleTag.textContent.includes('width: 100%;'), true);
  assert.equal(clock.styleTag.textContent.includes('evil.example'), false);
  assert.equal(clock.dialLayer.innerHTMLSets, 1);

  clock.render();
  assert.equal(clock.dialLayer.innerHTMLSets, 1);

  assert.equal(typeof clock.getTime().hourAngle, 'number');
  clock.setTheme('cyberpunk');
  assert.equal(clock.getAttribute('theme'), 'cyberpunk');
  assert.equal(clock.styleTag.textContent.includes('drop-shadow'), true);
  clock.setTimezone('Asia/Tokyo');
  assert.equal(clock.getAttribute('timezone'), 'Asia/Tokyo');
  clock.disconnectedCallback();
});
