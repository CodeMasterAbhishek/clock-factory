"use strict";var G=Object.defineProperty;var X=(t,i,e)=>i in t?G(t,i,{enumerable:!0,configurable:!0,writable:!0,value:e}):t[i]=e;var a=(t,i,e)=>X(t,typeof i!="symbol"?i+"":i,e);const C=require("./themes/india.cjs"),K=100,v=new Map,Y=new Intl.DateTimeFormat("en-US",{weekday:"short",month:"short"});let z="",$="",I="";function H(t){const i=`${t.getFullYear()}-${t.getMonth()}-${t.getDate()}`;if(i!==z){const e=Y.formatToParts(t);let s="",n="";for(const o of e)o.type==="weekday"?s=o.value:o.type==="month"&&(n=o.value);z=i,$=s,I=n}return{dayName:$,monthName:I}}function J(t){const i=v.get(t);if(i)return i;const e=new Intl.DateTimeFormat("en-US",{timeZone:t,hour:"numeric",minute:"numeric",second:"numeric",fractionalSecondDigits:3,hour12:!1,weekday:"short",month:"short",day:"numeric",timeZoneName:"short"});if(v.size>=K){const s=v.keys().next().value;s!==void 0&&v.delete(s)}return v.set(t,e),e}function A(t,i=!0){const e=new Date;let s=e.getHours(),n=e.getMinutes(),o=e.getSeconds(),r=e.getMilliseconds(),c=e.getDate(),m="",f="",y="";const S=typeof t=="string"?t.trim():"";if(S!=="")try{const q=J(S).formatToParts(e),l={};for(const O of q)l[O.type]=O.value;l.hour!==void 0&&(s=parseInt(l.hour,10),s===24&&(s=0)),l.minute!==void 0&&(n=parseInt(l.minute,10)),l.second!==void 0&&(o=parseInt(l.second,10)),l.fractionalSecond!==void 0?r=parseInt(l.fractionalSecond.padEnd(3,"0").slice(0,3),10):r=e.getMilliseconds(),l.day!==void 0&&(c=parseInt(l.day,10)),m=l.weekday||"",f=l.month||"",y=l.timeZoneName||S}catch{const d=H(e);m=d.dayName,f=d.monthName,y="Local"}else{const d=H(e);m=d.dayName,f=d.monthName,y="Local"}const F=i?r/1e3:0,T=o+F,M=n+T/60,x=s%12+M/60,R=T*6,B=M*6,V=x*30,E=s>=12,Z=s%12||12,p=d=>d.toString().padStart(2,"0"),j=`${Z}:${p(n)}:${p(o)} ${E?"PM":"AM"}`,P=`${p(s)}:${p(n)}:${p(o)}`,U=`${m.toUpperCase()} ${c} ${f.toUpperCase()}`;return{hours:s,minutes:n,seconds:o,hour:s,minute:n,second:o,date:c,day:c,milliseconds:r,hourAngle:V,minuteAngle:B,secondAngle:R,dateString:U,dayString:m,monthString:f,timeString12:j,timeString24:P,timezoneName:y,isPm:E}}const h={india:C.indiaTheme},k=Object.create(null);function w(t,i){return Object.prototype.hasOwnProperty.call(t,i)}function Q(t){Object.assign(h,t)}function _(t){const i=typeof t=="string"?t.toLowerCase().trim():"india";if(!i)return C.indiaTheme;if(w(k,i))return k[i];if(w(h,i))return h[i];const e=i.replace(/-/g,"_");if(w(h,e))return h[e];const s=i.replace(/_/g,"-");return w(h,s)?h[s]:C.indiaTheme}function W(t){if(!t||typeof t.name!="string"||typeof t.renderDial!="function"||typeof t.renderHands!="function")throw new Error("Invalid clock theme: expected an object with name, renderDial(), and renderHands().");const i=t.name.toLowerCase().trim();if(!i||i==="__proto__"||i==="constructor"||i==="prototype")throw new Error(`Invalid clock theme name: "${t.name}".`);k[i]=t}function ee(){return[...Object.keys(h),...Object.keys(k)]}const te={"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"};function u(t){return t==null?"":String(t).replace(/[&<>"']/g,i=>te[i])}const se=/^#(?:[0-9a-fA-F]{3}|[0-9a-fA-F]{4}|[0-9a-fA-F]{6}|[0-9a-fA-F]{8})$/,ie=/^[a-zA-Z]{1,32}$/,ne=/^(?:rgb|rgba|hsl|hsla|hwb|lab|lch|oklab|oklch)\(\s*[0-9a-zA-Z.,%\s/+-]+\s*\)$/i,oe=/^var\(\s*--[a-zA-Z0-9_-]+\s*\)$/,re=/^url\(\s*#[a-zA-Z0-9_-]+\s*\)$/;function g(t,i="",e=!1){if(typeof t!="string")return i;const s=t.trim();return s&&(se.test(s)||ie.test(s)||ne.test(s)||oe.test(s)||e&&re.test(s))?s:i}const ae=/^(?:0|\d+(?:\.\d+)?(?:px|em|rem|%|vw|vh|vmin|vmax|svw|svh|dvw|dvh|ch|ex|cm|mm|in|pt|pc)|auto|inherit|initial|unset|fit-content|min-content|max-content)$/i;function le(t,i="100%"){if(typeof t!="string")return i;const e=t.trim();return ae.test(e)?e:i}function ce(t){return typeof t!="string"?"":t.replace(/<\/?style[^>]*>/gi,"").replace(/[<>]/g,"")}const he=["face","dialBorder","hourTicks","minuteTicks","numbers","hourHand","minuteHand","secondHand","accent","centerCap","subdialBg","glow","shadow"],N=`
  <filter id="drop-shadow" x="-20%" y="-20%" width="140%" height="140%">
    <feDropShadow dx="0" dy="2" stdDeviation="3" flood-color="#000000" flood-opacity="0.6"/>
  </filter>
  <filter id="inset-shadow" x="-20%" y="-20%" width="140%" height="140%">
    <feDropShadow dx="1" dy="1" stdDeviation="1.5" flood-color="#000000" flood-opacity="0.3"/>
  </filter>
`.trim();function de(t,i){const e={};for(const r of he){const c=t[r];typeof c=="string"&&(e[r]=g(c,"",!0))}const s=g(i.faceColor);s&&(e.face=s);const n=g(i.accentColor);n&&(e.accent=n,e.secondHand=n,e.centerCap=n);const o=g(i.handColor);return o&&(e.hourHand=o,e.minuteHand=o),e}function ue(t){return{...t,label:t.label!==void 0?u(t.label):void 0,timezone:t.timezone!==void 0?u(t.timezone):void 0,faceColor:g(t.faceColor)||void 0,accentColor:g(t.accentColor)||void 0,handColor:g(t.handColor)||void 0}}function me(t){return{...t,dateString:u(t.dateString),dayString:u(t.dayString),monthString:u(t.monthString),timeString12:u(t.timeString12),timeString24:u(t.timeString24),timezoneName:u(t.timezoneName)}}function L(t,i){const e=ue(t),s=me(i),n=_(e.theme),o=de(n.defaultColors||{},e),r=n.renderDial(e,o,s),c=n.renderHands(e,o,s),m=n.renderOverlay?n.renderOverlay(e,o,s):"",f=n.getStyles?ce(n.getStyles(o)):"",y=`Analog Clock showing ${s.timeString12} (${s.timezoneName})`;return{dialMarkup:r,handsMarkup:c,overlayMarkup:m,themeStyles:f,timeLabel:y}}function fe(t,i){const{dialMarkup:e,handsMarkup:s,overlayMarkup:n,themeStyles:o,timeLabel:r}=L(t,i);return`
    <svg 
      class="clock-svg" 
      viewBox="0 0 300 300" 
      width="100%" 
      height="100%" 
      xmlns="http://www.w3.org/2000/svg"
      role="img"
      aria-label="${r}"
    >
      ${o?`<style>${o}</style>`:""}
      <defs>
        ${N}
      </defs>

      <!-- Dial Base Layer -->
      <g class="dial-layer">
        ${e}
      </g>

      <!-- Hands Layer -->
      <g class="hands-layer">
        ${s}
      </g>

      <!-- Overlay Layer -->
      ${n?`<g class="overlay-layer">${n}</g>`:""}
    </svg>
  `}const b="http://www.w3.org/2000/svg",ge=typeof HTMLElement<"u"?HTMLElement:class{};class D extends ge{constructor(){super();a(this,"shadow");a(this,"container");a(this,"styleTag");a(this,"svgEl");a(this,"dialLayer");a(this,"handsLayer");a(this,"overlayLayer");a(this,"animFrameId",null);a(this,"timerId",null);a(this,"lastRenderedMinute",-1);a(this,"lastDialMarkup",null);a(this,"lastHandsMarkup",null);a(this,"lastOverlayMarkup",null);a(this,"lastThemeStyles","");a(this,"lastSize","");a(this,"observer",null);a(this,"visibilityHandler",null);a(this,"isVisible",!0);this.shadow=this.attachShadow({mode:"open"}),this.styleTag=document.createElement("style"),this.shadow.appendChild(this.styleTag),this.container=document.createElement("div"),this.container.className="analog-clock-container",this.svgEl=document.createElementNS(b,"svg"),this.svgEl.setAttribute("class","clock-svg"),this.svgEl.setAttribute("viewBox","0 0 300 300"),this.svgEl.setAttribute("width","100%"),this.svgEl.setAttribute("height","100%"),this.svgEl.setAttribute("aria-hidden","true");const e=document.createElementNS(b,"defs");e.innerHTML=N,this.dialLayer=document.createElementNS(b,"g"),this.dialLayer.setAttribute("class","dial-layer"),this.handsLayer=document.createElementNS(b,"g"),this.handsLayer.setAttribute("class","hands-layer"),this.overlayLayer=document.createElementNS(b,"g"),this.overlayLayer.setAttribute("class","overlay-layer"),this.svgEl.append(e,this.dialLayer,this.handsLayer,this.overlayLayer),this.container.appendChild(this.svgEl),this.shadow.appendChild(this.container)}static get observedAttributes(){return["theme","timezone","smooth","size","accent-color","face-color","hand-color","show-seconds","show-numbers","show-ticks","show-date","label","blink"]}connectedCallback(){this.hasAttribute("role")||this.setAttribute("role","img"),this.updateStyles(),this.setupObservers(),this.render(),this.syncClockLoop()}disconnectedCallback(){this.cleanupObservers(),this.stopClock()}setupObservers(){typeof IntersectionObserver<"u"&&!this.observer&&(this.observer=new IntersectionObserver(e=>{const s=e[0],n=s?s.isIntersecting:!0;n!==this.isVisible&&(this.isVisible=n,this.syncClockLoop())},{rootMargin:"100px"}),this.observer.observe(this)),typeof document<"u"&&!this.visibilityHandler&&(this.visibilityHandler=()=>{this.syncClockLoop()},document.addEventListener("visibilitychange",this.visibilityHandler))}cleanupObservers(){this.observer&&(this.observer.disconnect(),this.observer=null),this.visibilityHandler&&typeof document<"u"&&(document.removeEventListener("visibilitychange",this.visibilityHandler),this.visibilityHandler=null)}attributeChangedCallback(e,s,n){s===n||!this.isConnected||(e==="size"&&this.updateStyles(),this.render(),e==="smooth"&&this.syncClockLoop())}parseBoolAttr(e,s){return this.hasAttribute(e)?this.getAttribute(e)!=="false":s}getOptions(){const e=this.getAttribute("show-numbers");let s=!0;return e==="false"?s=!1:(e==="arabic"||e==="roman")&&(s=e),{theme:this.getAttribute("theme")||"india",timezone:this.getAttribute("timezone")||void 0,smooth:this.parseBoolAttr("smooth",!0),size:this.getAttribute("size")||void 0,accentColor:this.getAttribute("accent-color")||void 0,faceColor:this.getAttribute("face-color")||void 0,handColor:this.getAttribute("hand-color")||void 0,showSeconds:this.parseBoolAttr("show-seconds",!0),showNumbers:s,showTicks:this.parseBoolAttr("show-ticks",!0),showDate:this.hasAttribute("show-date")?this.getAttribute("show-date")!=="false":void 0,label:this.getAttribute("label")||void 0,blink:this.hasAttribute("blink")?this.getAttribute("blink")!=="false":void 0}}getTime(){const e=this.getOptions();return A(e.timezone,e.smooth)}setTheme(e){this.setAttribute("theme",e)}setTimezone(e){e&&e.trim()!==""?this.setAttribute("timezone",e):this.removeAttribute("timezone")}updateStyles(e=this.lastThemeStyles){const s=le(this.getAttribute("size"),"100%");s===this.lastSize&&e===this.lastThemeStyles&&this.styleTag.textContent||(this.lastSize=s,this.lastThemeStyles=e,this.styleTag.textContent=`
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
      ${e}
    `)}shouldRun(){const e=typeof document<"u"&&document.visibilityState==="hidden";return this.isConnected&&this.isVisible&&!e}syncClockLoop(){this.shouldRun()?this.startLoop():this.stopClock()}startLoop(){if(this.stopClock(),this.getOptions().smooth){const s=()=>{if(!this.shouldRun()){this.animFrameId=null;return}this.render(),this.animFrameId=requestAnimationFrame(s)};this.animFrameId=requestAnimationFrame(s)}else this.render(),this.timerId=window.setInterval(()=>{if(!this.shouldRun()){this.stopClock();return}this.render()},1e3)}startClock(){this.isVisible=!0,this.syncClockLoop()}stopClock(){this.animFrameId!==null&&(cancelAnimationFrame(this.animFrameId),this.animFrameId=null),this.timerId!==null&&(clearInterval(this.timerId),this.timerId=null)}render(){const e=this.getOptions(),s=A(e.timezone,e.smooth),{dialMarkup:n,handsMarkup:o,overlayMarkup:r,themeStyles:c}=L(e,s);c!==this.lastThemeStyles&&this.updateStyles(c),n!==this.lastDialMarkup&&(this.dialLayer.innerHTML=n,this.lastDialMarkup=n),o!==this.lastHandsMarkup&&(this.handsLayer.innerHTML=o,this.lastHandsMarkup=o),r!==this.lastOverlayMarkup&&(this.overlayLayer.innerHTML=r,this.lastOverlayMarkup=r),this.lastRenderedMinute!==s.minutes&&(this.lastRenderedMinute=s.minutes,this.setAttribute("aria-label",`Analog clock displaying ${s.timeString12} (${s.timezoneName})`))}}typeof window<"u"&&typeof customElements<"u"&&(customElements.get("analog-clock")||customElements.define("analog-clock",D));const ye=[["theme","theme"],["timezone","timezone"],["size","size"],["smooth","smooth"],["accentColor","accent-color"],["faceColor","face-color"],["handColor","hand-color"],["showSeconds","show-seconds"],["showNumbers","show-numbers"],["showTicks","show-ticks"],["showDate","show-date"],["label","label"],["blink","blink"]];function pe(t,i={}){const e=typeof t=="string"?document.querySelector(t):t;if(!e)throw new Error(`Target element "${t}" not found.`);const s=document.createElement("analog-clock");for(const[n,o]of ye){const r=i[n];r!==void 0&&r!==""&&s.setAttribute(o,String(r))}return e.appendChild(s),s}exports.AnalogClock=D;exports.builtInThemes=h;exports.createClock=pe;exports.getAvailableThemes=ee;exports.getTheme=_;exports.getTimeData=A;exports.registerBuiltInThemes=Q;exports.registerTheme=W;exports.renderClockLayers=L;exports.renderClockSVG=fe;
