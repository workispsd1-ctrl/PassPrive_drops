/**
 * SVG symbols used by several sections (<use href="#fx-g"> etc.): the keyhole glyph, the four-point
 * sparkle and the flamboyant petal. Render once per page, before the sections.
 */
export function SharedSymbols() {
  return (
    <svg width="0" height="0" aria-hidden="true" focusable="false" style={{ position: 'absolute', width: 0, height: 0, overflow: 'hidden' }}>
      <defs>
        <g id="fx-g">
          <path d="M2.88 11.64C-5.12 3.63 5.02 -2.37 15.54 1.91C7.65 4.58 5.6 8.27 4.84 11.01C4.6 11.9 3.53 12.3 2.88 11.64Z" />
          <path d="M10.59 12.59C12.78 12.59 14.56 14.37 14.56 16.56C14.56 17.61 14.15 18.56 13.49 19.27C13.12 19.65 12.86 20.15 12.9 20.68L13.3 26.17C13.36 27.04 12.67 27.78 11.81 27.78H9.46C8.59 27.78 7.91 27.03 7.97 26.17L8.38 20.78C8.42 20.24 8.14 19.72 7.76 19.33C7.06 18.62 6.63 17.64 6.63 16.56C6.63 14.37 8.4 12.59 10.59 12.59Z" />
          <path d="M18.15 18.29C18.42 4.88 7.84 1.36 3.63 1.36C23.42 -5.14 32.26 13.5 19.79 19.47C19 19.85 18.13 19.18 18.15 18.29Z" />
        </g>
        <path id="fx-sp" d="M12 0C12.8 7.5 16.5 11.2 24 12C16.5 12.8 12.8 16.5 12 24C11.2 16.5 7.5 12.8 0 12C7.5 11.2 11.2 7.5 12 0Z" />
        <g id="fx-pet">
          <path d="M0 0C-1.2-7-2.5-12-8-18C-15-25.5-15-37-6.5-41C-2.5-42.8 2.5-42.8 6.5-41C15-37 15-25.5 8-18C2.5-12 1.2-7 0 0Z" />
          <path d="M0-6C-.8-15-.8-25 0-36" fill="none" stroke="#fff" strokeOpacity=".3" strokeWidth="1.3" strokeLinecap="round" />
        </g>
      </defs>
    </svg>
  );
}
