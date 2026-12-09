var U = Object.defineProperty;
var q = (e, i, t) => i in e ? U(e, i, { enumerable: !0, configurable: !0, writable: !0, value: t }) : e[i] = t;
var a = (e, i, t) => q(e, typeof i != "symbol" ? i + "" : i, t);
import { indiaTheme as C } from "./themes/india.js";
const G = 100, v = /* @__PURE__ */ new Map(), X = new Intl.DateTimeFormat("en-US", {
  weekday: "short",
  month: "short"
});
let E = "", O = "", z = "";
function $(e) {
  const i = `${e.getFullYear()}-${e.getMonth()}-${e.getDate()}`;
  if (i !== E) {
    const t = X.formatToParts(e);
    let s = "", n = "";
    for (const o of t)
      o.type === "weekday" ? s = o.value : o.type === "month" && (n = o.value);
    E = i, O = s, z = n;
  }
  return { dayName: O, monthName: z };
}
function K(e) {
  const i = v.get(e);
  if (i) return i;
  const t = new Intl.DateTimeFormat("en-US", {
    timeZone: e,
    hour: "numeric",
    minute: "numeric",
    second: "numeric",
    fractionalSecondDigits: 3,
    hour12: !1,
    weekday: "short",
    month: "short",
    day: "numeric",
    timeZoneName: "short"
  });
  if (v.size >= G) {
    const s = v.keys().next().value;
    s !== void 0 && v.delete(s);
  }
  return v.set(e, t), t;
}
function H(e, i = !0) {
  const t = /* @__PURE__ */ new Date();
  let s = t.getHours(), n = t.getMinutes(), o = t.getSeconds(), r = t.getMilliseconds(), c = t.getDate(), m = "", f = "", y = "";
  const S = typeof e == "string" ? e.trim() : "";
  if (S !== "")
    try {
      const P = K(S).formatToParts(t), l = {};
      for (const M of P)
        l[M.type] = M.value;
      l.hour !== void 0 && (s = parseInt(l.hour, 10), s === 24 && (s = 0)), l.minute !== void 0 && (n = parseInt(l.minute, 10)), l.second !== void 0 && (o = parseInt(l.second, 10)), l.fractionalSecond !== void 0 ? r = parseInt(l.fractionalSecond.padEnd(3, "0").slice(0, 3), 10) : r = t.getMilliseconds(), l.day !== void 0 && (c = parseInt(l.day, 10)), m = l.weekday || "", f = l.month || "", y = l.timeZoneName || S;
    } catch {
      const h = $(t);
      m = h.dayName, f = h.monthName, y = "Local";
    }
  else {
    const h = $(t);
    m = h.dayName, f = h.monthName, y = "Local";
  }
  const _ = i ? r / 1e3 : 0, A = o + _, L = n + A / 60, D = s % 12 + L / 60, x = A * 6, F = L * 6, R = D * 30, T = s >= 12, B = s % 12 || 12, p = (h) => h.toString().padStart(2, "0"), V = `${B}:${p(n)}:${p(o)} ${T ? "PM" : "AM"}`, Z = `${p(s)}:${p(n)}:${p(o)}`, j = `${m.toUpperCase()} ${c} ${f.toUpperCase()}`;
  return {
    hours: s,
    minutes: n,
    seconds: o,
    hour: s,
    minute: n,
    second: o,
    date: c,
    day: c,
    milliseconds: r,
    hourAngle: R,
    minuteAngle: F,
    secondAngle: x,
    dateString: j,
    dayString: m,
    monthString: f,
    timeString12: V,
    timeString24: Z,
    timezoneName: y,
    isPm: T
  };
}
const d = {
  india: C
}, k = /* @__PURE__ */ Object.create(null);
function w(e, i) {
  return Object.prototype.hasOwnProperty.call(e, i);
}
function gt(e) {
  Object.assign(d, e);
}
function Y(e) {
  const i = typeof e == "string" ? e.toLowerCase().trim() : "india";
  if (!i)
    return C;
  if (w(k, i))
    return k[i];
  if (w(d, i))
    return d[i];
  const t = i.replace(/-/g, "_");
  if (w(d, t)) return d[t];
  const s = i.replace(/_/g, "-");
  return w(d, s) ? d[s] : C;
}
function yt(e) {
  if (!e || typeof e.name != "string" || typeof e.renderDial != "function" || typeof e.renderHands != "function")
    throw new Error("Invalid clock theme: expected an object with name, renderDial(), and renderHands().");
  const i = e.name.toLowerCase().trim();
  if (!i || i === "__proto__" || i === "constructor" || i === "prototype")
    throw new Error(`Invalid clock theme name: "${e.name}".`);
  k[i] = e;
}
function pt() {
  return [...Object.keys(d), ...Object.keys(k)];
}
const J = {
  "&": "&amp;",
  "<": "&lt;",
  ">": "&gt;",
  '"': "&quot;",
  "'": "&#39;"
};
function u(e) {
  return e == null ? "" : String(e).replace(/[&<>"']/g, (i) => J[i]);
}
const Q = /^#(?:[0-9a-fA-F]{3}|[0-9a-fA-F]{4}|[0-9a-fA-F]{6}|[0-9a-fA-F]{8})$/, W = /^[a-zA-Z]{1,32}$/, tt = /^(?:rgb|rgba|hsl|hsla|hwb|lab|lch|oklab|oklch)\(\s*[0-9a-zA-Z.,%\s/+-]+\s*\)$/i, et = /^var\(\s*--[a-zA-Z0-9_-]+\s*\)$/, st = /^url\(\s*#[a-zA-Z0-9_-]+\s*\)$/;
function g(e, i = "", t = !1) {
  if (typeof e != "string") return i;
  const s = e.trim();
  return s && (Q.test(s) || W.test(s) || tt.test(s) || et.test(s) || t && st.test(s)) ? s : i;
}
const it = /^(?:0|\d+(?:\.\d+)?(?:px|em|rem|%|vw|vh|vmin|vmax|svw|svh|dvw|dvh|ch|ex|cm|mm|in|pt|pc)|auto|inherit|initial|unset|fit-content|min-content|max-content)$/i;
function nt(e, i = "100%") {
  if (typeof e != "string") return i;
  const t = e.trim();
  return it.test(t) ? t : i;
}
function ot(e) {
  return typeof e != "string" ? "" : e.replace(/<\/?style[^>]*>/gi, "").replace(/[<>]/g, "");
}
const rt = [
  "face",
  "dialBorder",
  "hourTicks",
  "minuteTicks",
  "numbers",
  "hourHand",
  "minuteHand",
  "secondHand",
  "accent",
  "centerCap",
  "subdialBg",
  "glow",
  "shadow"
], I = `
  <filter id="drop-shadow" x="-20%" y="-20%" width="140%" height="140%">
    <feDropShadow dx="0" dy="2" stdDeviation="3" flood-color="#000000" flood-opacity="0.6"/>
  </filter>
  <filter id="inset-shadow" x="-20%" y="-20%" width="140%" height="140%">
    <feDropShadow dx="1" dy="1" stdDeviation="1.5" flood-color="#000000" flood-opacity="0.3"/>
  </filter>
`.trim();
function at(e, i) {
  const t = {};
  for (const r of rt) {
    const c = e[r];
    typeof c == "string" && (t[r] = g(c, "", !0));
  }
  const s = g(i.faceColor);
  s && (t.face = s);
  const n = g(i.accentColor);
  n && (t.accent = n, t.secondHand = n, t.centerCap = n);
  const o = g(i.handColor);
  return o && (t.hourHand = o, t.minuteHand = o), t;
}
function lt(e) {
  return {
    ...e,
    label: e.label !== void 0 ? u(e.label) : void 0,
    timezone: e.timezone !== void 0 ? u(e.timezone) : void 0,
    faceColor: g(e.faceColor) || void 0,
    accentColor: g(e.accentColor) || void 0,
    handColor: g(e.handColor) || void 0
  };
}
function ct(e) {
  return {
    ...e,
    dateString: u(e.dateString),
    dayString: u(e.dayString),
    monthString: u(e.monthString),
    timeString12: u(e.timeString12),
    timeString24: u(e.timeString24),
    timezoneName: u(e.timezoneName)
  };
}
function N(e, i) {
  const t = lt(e), s = ct(i), n = Y(t.theme), o = at(n.defaultColors || {}, t), r = n.renderDial(t, o, s), c = n.renderHands(t, o, s), m = n.renderOverlay ? n.renderOverlay(t, o, s) : "", f = n.getStyles ? ot(n.getStyles(o)) : "", y = `Analog Clock showing ${s.timeString12} (${s.timezoneName})`;
  return { dialMarkup: r, handsMarkup: c, overlayMarkup: m, themeStyles: f, timeLabel: y };
}
function vt(e, i) {
  const { dialMarkup: t, handsMarkup: s, overlayMarkup: n, themeStyles: o, timeLabel: r } = N(e, i);
  return `
    <svg 
      class="clock-svg" 
      viewBox="0 0 300 300" 
      width="100%" 
      height="100%" 
      xmlns="http://www.w3.org/2000/svg"
      role="img"
      aria-label="${r}"
    >
      ${o ? `<style>${o}</style>` : ""}
      <defs>
        ${I}
      </defs>

      <!-- Dial Base Layer -->
      <g class="dial-layer">
        ${t}
      </g>

      <!-- Hands Layer -->
      <g class="hands-layer">
        ${s}
      </g>

      <!-- Overlay Layer -->
      ${n ? `<g class="overlay-layer">${n}</g>` : ""}
    </svg>
  `;
}
const b = "http://www.w3.org/2000/svg", ht = typeof HTMLElement < "u" ? HTMLElement : class {
};
class dt extends ht {
  constructor() {
    super();
    a(this, "shadow");
    a(this, "container");
    a(this, "styleTag");
    a(this, "svgEl");
    a(this, "dialLayer");
    a(this, "handsLayer");
    a(this, "overlayLayer");
    a(this, "animFrameId", null);
    a(this, "timerId", null);
    a(this, "lastRenderedMinute", -1);
    a(this, "lastDialMarkup", null);
    a(this, "lastHandsMarkup", null);
    a(this, "lastOverlayMarkup", null);
    a(this, "lastThemeStyles", "");
    a(this, "lastSize", "");
    a(this, "observer", null);
    a(this, "visibilityHandler", null);
    a(this, "isVisible", !0);
    this.shadow = this.attachShadow({ mode: "open" }), this.styleTag = document.createElement("style"), this.shadow.appendChild(this.styleTag), this.container = document.createElement("div"), this.container.className = "analog-clock-container", this.svgEl = document.createElementNS(b, "svg"), this.svgEl.setAttribute("class", "clock-svg"), this.svgEl.setAttribute("viewBox", "0 0 300 300"), this.svgEl.setAttribute("width", "100%"), this.svgEl.setAttribute("height", "100%"), this.svgEl.setAttribute("aria-hidden", "true");
    const t = document.createElementNS(b, "defs");
    t.innerHTML = I, this.dialLayer = document.createElementNS(b, "g"), this.dialLayer.setAttribute("class", "dial-layer"), this.handsLayer = document.createElementNS(b, "g"), this.handsLayer.setAttribute("class", "hands-layer"), this.overlayLayer = document.createElementNS(b, "g"), this.overlayLayer.setAttribute("class", "overlay-layer"), this.svgEl.append(t, this.dialLayer, this.handsLayer, this.overlayLayer), this.container.appendChild(this.svgEl), this.shadow.appendChild(this.container);
  }
  static get observedAttributes() {
    return [
      "theme",
      "timezone",
      "smooth",
      "size",
      "accent-color",
      "face-color",
      "hand-color",
      "show-seconds",
      "show-numbers",
      "show-ticks",
      "show-date",
      "label",
      "blink"
    ];
  }
  connectedCallback() {
    this.hasAttribute("role") || this.setAttribute("role", "img"), this.updateStyles(), this.setupObservers(), this.render(), this.syncClockLoop();
  }
  disconnectedCallback() {
    this.cleanupObservers(), this.stopClock();
  }
  setupObservers() {
    typeof IntersectionObserver < "u" && !this.observer && (this.observer = new IntersectionObserver(
      (t) => {
        const s = t[0], n = s ? s.isIntersecting : !0;
        n !== this.isVisible && (this.isVisible = n, this.syncClockLoop());
      },
      { rootMargin: "100px" }
    ), this.observer.observe(this)), typeof document < "u" && !this.visibilityHandler && (this.visibilityHandler = () => {
      this.syncClockLoop();
    }, document.addEventListener("visibilitychange", this.visibilityHandler));
  }
  cleanupObservers() {
    this.observer && (this.observer.disconnect(), this.observer = null), this.visibilityHandler && typeof document < "u" && (document.removeEventListener("visibilitychange", this.visibilityHandler), this.visibilityHandler = null);
  }
  attributeChangedCallback(t, s, n) {
    s === n || !this.isConnected || (t === "size" && this.updateStyles(), this.render(), t === "smooth" && this.syncClockLoop());
  }
  parseBoolAttr(t, s) {
    return this.hasAttribute(t) ? this.getAttribute(t) !== "false" : s;
  }
  getOptions() {
    const t = this.getAttribute("show-numbers");
    let s = !0;
    return t === "false" ? s = !1 : (t === "arabic" || t === "roman") && (s = t), {
      theme: this.getAttribute("theme") || "india",
      timezone: this.getAttribute("timezone") || void 0,
      smooth: this.parseBoolAttr("smooth", !0),
      size: this.getAttribute("size") || void 0,
      accentColor: this.getAttribute("accent-color") || void 0,
      faceColor: this.getAttribute("face-color") || void 0,
      handColor: this.getAttribute("hand-color") || void 0,
      showSeconds: this.parseBoolAttr("show-seconds", !0),
      showNumbers: s,
      showTicks: this.parseBoolAttr("show-ticks", !0),
      showDate: this.hasAttribute("show-date") ? this.getAttribute("show-date") !== "false" : void 0,
      label: this.getAttribute("label") || void 0,
      blink: this.hasAttribute("blink") ? this.getAttribute("blink") !== "false" : void 0
    };
  }
  getTime() {
    const t = this.getOptions();
    return H(t.timezone, t.smooth);
  }
  setTheme(t) {
    this.setAttribute("theme", t);
  }
  setTimezone(t) {
    t && t.trim() !== "" ? this.setAttribute("timezone", t) : this.removeAttribute("timezone");
  }
  updateStyles(t = this.lastThemeStyles) {
    const s = nt(this.getAttribute("size"), "100%");
    s === this.lastSize && t === this.lastThemeStyles && this.styleTag.textContent || (this.lastSize = s, this.lastThemeStyles = t, this.styleTag.textContent = `
      :host {
        display: inline-flex;
        align-items: center;
        justify-content: center;
        width: ${s};
        height: ${s};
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
      ${t}
    `);
  }
  shouldRun() {
    const t = typeof document < "u" && document.visibilityState === "hidden";
    return this.isConnected && this.isVisible && !t;
  }
  syncClockLoop() {
    this.shouldRun() ? this.startLoop() : this.stopClock();
  }
  startLoop() {
    if (this.stopClock(), this.getOptions().smooth) {
      const s = () => {
        if (!this.shouldRun()) {
          this.animFrameId = null;
          return;
        }
        this.render(), this.animFrameId = requestAnimationFrame(s);
      };
      this.animFrameId = requestAnimationFrame(s);
    } else
      this.render(), this.timerId = window.setInterval(() => {
        if (!this.shouldRun()) {
          this.stopClock();
          return;
        }
        this.render();
      }, 1e3);
  }
  startClock() {
    this.isVisible = !0, this.syncClockLoop();
  }
  stopClock() {
    this.animFrameId !== null && (cancelAnimationFrame(this.animFrameId), this.animFrameId = null), this.timerId !== null && (clearInterval(this.timerId), this.timerId = null);
  }
  render() {
    const t = this.getOptions(), s = H(t.timezone, t.smooth), { dialMarkup: n, handsMarkup: o, overlayMarkup: r, themeStyles: c } = N(t, s);
    c !== this.lastThemeStyles && this.updateStyles(c), n !== this.lastDialMarkup && (this.dialLayer.innerHTML = n, this.lastDialMarkup = n), o !== this.lastHandsMarkup && (this.handsLayer.innerHTML = o, this.lastHandsMarkup = o), r !== this.lastOverlayMarkup && (this.overlayLayer.innerHTML = r, this.lastOverlayMarkup = r), this.lastRenderedMinute !== s.minutes && (this.lastRenderedMinute = s.minutes, this.setAttribute("aria-label", `Analog clock displaying ${s.timeString12} (${s.timezoneName})`));
  }
}
typeof window < "u" && typeof customElements < "u" && (customElements.get("analog-clock") || customElements.define("analog-clock", dt));
const ut = [
  ["theme", "theme"],
  ["timezone", "timezone"],
  ["size", "size"],
  ["smooth", "smooth"],
  ["accentColor", "accent-color"],
  ["faceColor", "face-color"],
  ["handColor", "hand-color"],
  ["showSeconds", "show-seconds"],
  ["showNumbers", "show-numbers"],
  ["showTicks", "show-ticks"],
  ["showDate", "show-date"],
  ["label", "label"],
  ["blink", "blink"]
];
function bt(e, i = {}) {
  const t = typeof e == "string" ? document.querySelector(e) : e;
  if (!t)
    throw new Error(`Target element "${e}" not found.`);
  const s = document.createElement("analog-clock");
  for (const [n, o] of ut) {
    const r = i[n];
    r !== void 0 && r !== "" && s.setAttribute(o, String(r));
  }
  return t.appendChild(s), s;
}
export {
  dt as A,
  Y as a,
  d as b,
  bt as c,
  H as d,
  yt as e,
  N as f,
  pt as g,
  vt as h,
  gt as r
};
