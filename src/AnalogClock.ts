import { ClockOptions, TimeData } from './types';
import { getTimeData } from './engine/time';
import { GLOBAL_SVG_DEFS, renderClockLayers } from './engine/renderer';
import { sanitizeCssSize } from './engine/sanitize';

const SVG_NS = 'http://www.w3.org/2000/svg';

// SSR-safe base class so importing clock-factory in Node/Next/Nuxt/SvelteKit does not throw
const BaseHTMLElement = (
  typeof HTMLElement !== 'undefined' ? HTMLElement : class {}
) as typeof HTMLElement;

export class AnalogClock extends BaseHTMLElement {
  private shadow: ShadowRoot;
  private container: HTMLDivElement;
  private styleTag: HTMLStyleElement;
  private svgEl: SVGSVGElement;
  private dialLayer: SVGGElement;
  private handsLayer: SVGGElement;
  private overlayLayer: SVGGElement;
  private animFrameId: number | null = null;
  private timerId: number | null = null;
  private lastRenderedMinute: number = -1;
  private lastDialMarkup: string | null = null;
  private lastHandsMarkup: string | null = null;
  private lastOverlayMarkup: string | null = null;
  private lastThemeStyles: string = '';
  private lastSize: string = '';
  private observer: IntersectionObserver | null = null;
  private visibilityHandler: (() => void) | null = null;
  private isVisible: boolean = true;

  static get observedAttributes(): string[] {
    return [
      'theme',
      'timezone',
      'smooth',
      'size',
      'accent-color',
      'face-color',
      'hand-color',
      'show-seconds',
      'show-numbers',
      'show-ticks',
      'show-date',
      'label',
      'blink'
    ];
  }

  constructor() {
    super();
    this.shadow = this.attachShadow({ mode: 'open' });

    this.styleTag = document.createElement('style');
    this.shadow.appendChild(this.styleTag);

    this.container = document.createElement('div');
    this.container.className = 'analog-clock-container';

    this.svgEl = document.createElementNS(SVG_NS, 'svg');
    this.svgEl.setAttribute('class', 'clock-svg');
    this.svgEl.setAttribute('viewBox', '0 0 300 300');
    this.svgEl.setAttribute('width', '100%');
    this.svgEl.setAttribute('height', '100%');
    this.svgEl.setAttribute('aria-hidden', 'true');

    const defsEl = document.createElementNS(SVG_NS, 'defs');
    defsEl.innerHTML = GLOBAL_SVG_DEFS;

    this.dialLayer = document.createElementNS(SVG_NS, 'g');
    this.dialLayer.setAttribute('class', 'dial-layer');

    this.handsLayer = document.createElementNS(SVG_NS, 'g');
    this.handsLayer.setAttribute('class', 'hands-layer');

    this.overlayLayer = document.createElementNS(SVG_NS, 'g');
    this.overlayLayer.setAttribute('class', 'overlay-layer');

    this.svgEl.append(defsEl, this.dialLayer, this.handsLayer, this.overlayLayer);
    this.container.appendChild(this.svgEl);
    this.shadow.appendChild(this.container);
  }

  connectedCallback(): void {
    if (!this.hasAttribute('role')) {
      this.setAttribute('role', 'img');
    }
    this.updateStyles();
    this.setupObservers();
    this.render();
    this.syncClockLoop();
  }

  disconnectedCallback(): void {
    this.cleanupObservers();
    this.stopClock();
  }

  private setupObservers(): void {
    if (typeof IntersectionObserver !== 'undefined' && !this.observer) {
      this.observer = new IntersectionObserver(
        (entries) => {
          const entry = entries[0];
          const isIntersecting = entry ? entry.isIntersecting : true;
          if (isIntersecting !== this.isVisible) {
            this.isVisible = isIntersecting;
            this.syncClockLoop();
          }
        },
        { rootMargin: '100px' }
      );
      this.observer.observe(this);
    }

    if (typeof document !== 'undefined' && !this.visibilityHandler) {
      this.visibilityHandler = () => {
        this.syncClockLoop();
      };
      document.addEventListener('visibilitychange', this.visibilityHandler);
    }
  }

  private cleanupObservers(): void {
    if (this.observer) {
      this.observer.disconnect();
      this.observer = null;
    }
    if (this.visibilityHandler && typeof document !== 'undefined') {
      document.removeEventListener('visibilitychange', this.visibilityHandler);
      this.visibilityHandler = null;
    }
  }

  attributeChangedCallback(name: string, oldValue: string | null, newValue: string | null): void {
    if (oldValue === newValue || !this.isConnected) return;

    if (name === 'size') {
      this.updateStyles();
    }
    this.render();
    if (name === 'smooth') {
      this.syncClockLoop();
    }
  }

  private parseBoolAttr(name: string, defaultValue: boolean): boolean {
    return this.hasAttribute(name) ? this.getAttribute(name) !== 'false' : defaultValue;
  }

  public getOptions(): ClockOptions {
    const rawNumbers = this.getAttribute('show-numbers');
    let showNumbers: ClockOptions['showNumbers'] = true;
    if (rawNumbers === 'false') {
      showNumbers = false;
    } else if (rawNumbers === 'arabic' || rawNumbers === 'roman') {
      showNumbers = rawNumbers;
    }

    return {
      theme: this.getAttribute('theme') || 'india',
      timezone: this.getAttribute('timezone') || undefined,
      smooth: this.parseBoolAttr('smooth', true),
      size: this.getAttribute('size') || undefined,
      accentColor: this.getAttribute('accent-color') || undefined,
      faceColor: this.getAttribute('face-color') || undefined,
      handColor: this.getAttribute('hand-color') || undefined,
      showSeconds: this.parseBoolAttr('show-seconds', true),
      showNumbers,
      showTicks: this.parseBoolAttr('show-ticks', true),
      showDate: this.hasAttribute('show-date') ? this.getAttribute('show-date') !== 'false' : undefined,
      label: this.getAttribute('label') || undefined,
      blink: this.hasAttribute('blink') ? this.getAttribute('blink') !== 'false' : undefined
    };
  }

  public getTime(): TimeData {
    const opts = this.getOptions();
    return getTimeData(opts.timezone, opts.smooth);
  }

  public setTheme(name: string): void {
    this.setAttribute('theme', name);
  }

  public setTimezone(tz: string): void {
    if (tz && tz.trim() !== '') {
      this.setAttribute('timezone', tz);
    } else {
      this.removeAttribute('timezone');
    }
  }

  private updateStyles(themeStyles: string = this.lastThemeStyles): void {
    const size = sanitizeCssSize(this.getAttribute('size'), '100%');
    if (size === this.lastSize && themeStyles === this.lastThemeStyles && this.styleTag.textContent) {
      return;
    }
    this.lastSize = size;
    this.lastThemeStyles = themeStyles;

    this.styleTag.textContent = `
      :host {
        display: inline-flex;
        align-items: center;
        justify-content: center;
        width: ${size};
        height: ${size};
        max-width: 100%;
        max-height: 100%;
        box-sizing: border-box;
        aspect-ratio: 1 / 1;
        user-select: none;
        vertical-align: middle;
      }
      .analog-clock-container {
        width: 100%;
        height: 100%;
        display: flex;
        align-items: center;
        justify-content: center;
        position: relative;
      }
      .clock-svg {
        width: 100%;
        height: 100%;
        display: block;
        transform: translateZ(0);
        will-change: transform;
      }
      ${themeStyles}
    `;
  }

  private shouldRun(): boolean {
    const pageHidden = typeof document !== 'undefined' && document.visibilityState === 'hidden';
    return this.isConnected && this.isVisible && !pageHidden;
  }

  private syncClockLoop(): void {
    if (this.shouldRun()) {
      this.startLoop();
    } else {
      this.stopClock();
    }
  }

  private startLoop(): void {
    this.stopClock();
    const opts = this.getOptions();

    if (opts.smooth) {
      const loop = () => {
        if (!this.shouldRun()) {
          this.animFrameId = null;
          return;
        }
        this.render();
        this.animFrameId = requestAnimationFrame(loop);
      };
      this.animFrameId = requestAnimationFrame(loop);
    } else {
      this.render();
      this.timerId = window.setInterval(() => {
        if (!this.shouldRun()) {
          this.stopClock();
          return;
        }
        this.render();
      }, 1000);
    }
  }

  public startClock(): void {
    this.isVisible = true;
    this.syncClockLoop();
  }

  public stopClock(): void {
    if (this.animFrameId !== null) {
      cancelAnimationFrame(this.animFrameId);
      this.animFrameId = null;
    }
    if (this.timerId !== null) {
      clearInterval(this.timerId);
      this.timerId = null;
    }
  }

  public render(): void {
    const opts = this.getOptions();
    const time = getTimeData(opts.timezone, opts.smooth);
    const { dialMarkup, handsMarkup, overlayMarkup, themeStyles } = renderClockLayers(opts, time);

    if (themeStyles !== this.lastThemeStyles) {
      this.updateStyles(themeStyles);
    }
    if (dialMarkup !== this.lastDialMarkup) {
      this.dialLayer.innerHTML = dialMarkup;
      this.lastDialMarkup = dialMarkup;
    }
    if (handsMarkup !== this.lastHandsMarkup) {
      this.handsLayer.innerHTML = handsMarkup;
      this.lastHandsMarkup = handsMarkup;
    }
    if (overlayMarkup !== this.lastOverlayMarkup) {
      this.overlayLayer.innerHTML = overlayMarkup;
      this.lastOverlayMarkup = overlayMarkup;
    }

    // Update accessible label only on minute change to prevent screen reader chatter
    if (this.lastRenderedMinute !== time.minutes) {
      this.lastRenderedMinute = time.minutes;
      this.setAttribute('aria-label', `Analog clock displaying ${time.timeString12} (${time.timezoneName})`);
    }
  }
}
