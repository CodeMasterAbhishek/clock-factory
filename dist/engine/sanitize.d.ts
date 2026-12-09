/**
 * Escapes XML/HTML special characters to prevent attribute or text injection in SVG markup.
 */
export declare function escapeXML(value: unknown): string;
/**
 * Validates a CSS/SVG color value against a strict allowlist to block attribute and style injection.
 */
export declare function sanitizeColor(value: unknown, fallback?: string, allowLocalRef?: boolean): string;
/**
 * Validates a CSS size value for `:host` width/height to prevent CSS rule injection.
 */
export declare function sanitizeCssSize(value: unknown, fallback?: string): string;
/**
 * Prevents injected CSS from breaking out of an SVG/HTML `<style>` block.
 */
export declare function sanitizeStyleBlock(css: unknown): string;
