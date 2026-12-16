// Documentation verification only; never imported by the driver, hooks or installer.
// node tools/check-project-instructions.mjs [EXACT_DELIVERED_PROJECT_INSTRUCTIONS]
import { readFileSync } from 'node:fs';
import { createHash } from 'node:crypto';
import { resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

export const MAX_CHARACTERS = 8000;
export function measureInstructions(bytes) {
  // Fatal decoding rejects corrupt UTF-8; ignoreBOM preserves a BOM as counted content.
  const text = new TextDecoder('utf-8', { fatal: true, ignoreBOM: true }).decode(bytes);
  const codePoints = [...text].length;
  const utf16 = text.length;
  const crlf = (text.match(/\r\n/g) || []).length;
  const lf = (text.match(/\n/g) || []).length - crlf;
  const cr = (text.match(/\r/g) || []).length - crlf;
  return {
    codePoints, utf16, counted: Math.max(codePoints, utf16), maximum: MAX_CHARACTERS,
    compliant: Math.max(codePoints, utf16) <= MAX_CHARACTERS,
    bytes: bytes.length, sha256: createHash('sha256').update(bytes).digest('hex'),
    lineEndings: { crlf, lf, cr }, finalNewline: /[\r\n]$/.test(text),
    // Informational only: compliance above always measures the supplied bytes as-is.
    projectedCRLF: Math.max(codePoints, utf16) + lf,
  };
}

if (process.argv[1] && resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  const file = process.argv[2] || fileURLToPath(new URL('../methodology/project-instructions.md', import.meta.url));
  try {
    const result = measureInstructions(readFileSync(file));
    console.log(JSON.stringify({ file: resolve(file), ...result }, null, 2));
    process.exitCode = result.compliant ? 0 : 1;
  } catch (error) {
    console.error(error.message);
    process.exitCode = 2;
  }
}
