const XML_ESCAPE_MAP: Record<string, string> = {
  '&': '&amp;',
  '<': '&lt;',
  '>': '&gt;',
  '"': '&quot;',
  "'": '&#39;'
};

/**
 * Escapes XML/HTML special characters to prevent attribute or text injection in SVG markup.
 */
export function escapeXML(value: unknown): string {
  if (value === null || value === undefined) return '';
  return String(value).replace(/[&<>"']/g, (ch) => XML_ESCAPE_MAP[ch]);
}

const HEX_COLOR_RE = /^#(?:[0-9a-fA-F]{3}|[0-9a-fA-F]{4}|[0-9a-fA-F]{6}|[0-9a-fA-F]{8})$/;
const NAMED_COLOR_RE = /^[a-zA-Z]{1,32}$/;
const CSS_FUNC_COLOR_RE = /^(?:rgb|rgba|hsl|hsla|hwb|lab|lch|oklab|oklch)\(\s*[0-9a-zA-Z.,%\s/+-]+\s*\)$/i;
const CSS_VAR_RE = /^var\(\s*--[a-zA-Z0-9_-]+\s*\)$/;
const LOCAL_URL_RE = /^url\(\s*#[a-zA-Z0-9_-]+\s*\)$/;

/**
 * Validates a CSS/SVG color value against a strict allowlist to block attribute and style injection.
 */
export function sanitizeColor(value: unknown, fallback = '', allowLocalRef = false): string {
  if (typeof value !== 'string') return fallback;
  const trimmed = value.trim();
  if (!trimmed) return fallback;

  if (
    HEX_COLOR_RE.test(trimmed) ||
    NAMED_COLOR_RE.test(trimmed) ||
    CSS_FUNC_COLOR_RE.test(trimmed) ||
    CSS_VAR_RE.test(trimmed) ||
    (allowLocalRef && LOCAL_URL_RE.test(trimmed))
  ) {
    return trimmed;
  }

  return fallback;
}

const CSS_SIZE_RE =
  /^(?:0|\d+(?:\.\d+)?(?:px|em|rem|%|vw|vh|vmin|vmax|svw|svh|dvw|dvh|ch|ex|cm|mm|in|pt|pc)|auto|inherit|initial|unset|fit-content|min-content|max-content)$/i;

/**
 * Validates a CSS size value for `:host` width/height to prevent CSS rule injection.
 */
export function sanitizeCssSize(value: unknown, fallback = '100%'): string {
  if (typeof value !== 'string') return fallback;
  const trimmed = value.trim();
  return CSS_SIZE_RE.test(trimmed) ? trimmed : fallback;
}

/**
 * Prevents injected CSS from breaking out of an SVG/HTML `<style>` block.
 */
export function sanitizeStyleBlock(css: unknown): string {
  if (typeof css !== 'string') return '';
  return css.replace(/<\/?style[^>]*>/gi, '').replace(/[<>]/g, '');
}
