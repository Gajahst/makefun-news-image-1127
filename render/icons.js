// Simple line icons, drawn in one stroke colour (currentColor), 48x48 viewBox.
window.ICONS = {
  drone: '<path d="M14 24h20M24 20v8"/><circle cx="10" cy="16" r="5"/><circle cx="38" cy="16" r="5"/><circle cx="10" cy="32" r="5"/><circle cx="38" cy="32" r="5"/><rect x="19" y="20" width="10" height="8" rx="2"/><path d="M13 19l6 3M35 19l-6 3M13 29l6-3M35 29l-6-3"/>',
  eu: (() => { let s = ''; for (let i = 0; i < 12; i++) { const a = i * Math.PI / 6; s += `<circle cx="${(24 + 15 * Math.sin(a)).toFixed(1)}" cy="${(24 - 15 * Math.cos(a)).toFixed(1)}" r="2.2" fill="currentColor"/>`; } return s; })(),
  pin: '<path d="M24 42s-12-12-12-21a12 12 0 0 1 24 0c0 9-12 21-12 21z"/><circle cx="24" cy="21" r="4.5"/>',
  ballot: '<rect x="9" y="22" width="30" height="18" rx="2"/><path d="M17 22h14"/><path d="M19 22V8h10v14"/><path d="M22 14l2 2 4-4"/>',
  chart: '<path d="M8 40h32"/><path d="M10 34l9-9 6 5 13-15"/><path d="M31 15h7v7"/>',
  barrel: '<ellipse cx="24" cy="11" rx="11" ry="4"/><path d="M13 11v26c0 2.2 4.9 4 11 4s11-1.8 11-4V11"/><path d="M13 20c0 2.2 4.9 4 11 4s11-1.8 11-4M13 29c0 2.2 4.9 4 11 4s11-1.8 11-4"/>',
  storm: '<path d="M14 28a8 8 0 0 1 1-16 11 11 0 0 1 20 3 7 7 0 0 1-1 13z"/><path d="M25 28l-5 8h7l-4 8"/>',
  planet: '<circle cx="24" cy="24" r="9"/><ellipse cx="24" cy="24" rx="19" ry="6.5" transform="rotate(-20 24 24)"/><circle cx="41" cy="16" r="2" fill="currentColor"/>',
};
