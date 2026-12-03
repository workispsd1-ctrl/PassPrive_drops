// Mauritius mobile numbers: +230 followed by 8 digits starting with 5 (ICTA numbering plan).
// [CONFIRM] whether 7-prefix tourist and non-citizen SIMs may redeem; the server must apply the same rule.

/** Keep digits only, drop a pasted +230 / 230 / 00230 prefix, cap at 8 digits. */
export function normaliseMuMobile(input: string): string {
  let d = String(input || '').replace(/\D/g, '');
  if (d.length > 8) d = d.replace(/^(00230|230)/, '');
  return d.slice(0, 8);
}

/** "52512345" -> "5251 2345" */
export function formatMuMobile(digits: string): string {
  return digits.length > 4 ? `${digits.slice(0, 4)} ${digits.slice(4)}` : digits;
}

export type MuMobileError = 'len' | 'start' | '';

export function muMobileError(digits: string): MuMobileError {
  if (digits.length < 8) return 'len';
  if (digits[0] !== '5') return 'start';
  return '';
}

/** "+230 5XXX XX45": what the page shows back to the visitor. */
export function maskMuMobile(digits: string): string {
  return digits.length === 8 ? `+230 ${digits[0]}XXX XX${digits.slice(6)}` : '+230 5XXX XX45';
}
