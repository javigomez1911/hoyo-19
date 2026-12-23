// Caras y trampas dibujadas a mano en SVG.
const cara = (f, d) => `<svg viewBox="0 0 48 48" stroke="#2a1a1e" stroke-width="2.6"><circle cx="24" cy="24" r="20" fill="${f}" stroke="none"/>${d}</svg>`;
const ojos = '<path d="M16 18v4M32 18v4" stroke-width="4"/>';
export const CARAS = [
  '<svg viewBox="0 0 48 48" stroke="none"><path d="M24 42C6 29 4 19 8 12c4-6 12-5 16 2 4-7 12-8 16-2 4 7 2 17-16 30z" fill="#dc3a4b"/><path d="M12 16c1-3 4-4 6-3" stroke="#ffc9cd" stroke-width="3" fill="none"/></svg>',
  cara('#ffb3c7', '<path d="M13 20q3-4 6 0M29 20q3-4 6 0"/><path d="M24 27c5 0 5 4 1 4 4 0 4 5-1 5" stroke="#b3203a" stroke-width="3"/><path d="M40 8c-2-4-7-1-4 3l4 4 4-4c3-4-2-7-4-3z" fill="#dc3a4b" stroke="none"/>'),
  cara('#f7c545', '<path d="M12 21l6-4M12 17l6 4M36 21l-6-4M36 17l-6 4"/><path d="M13 27h22c0 14-22 14-22 0z" fill="#2a1a1e" stroke="none"/><path d="M18 35c3-3 9-3 12 0-3 3-9 3-12 0z" fill="#e8574a" stroke="none"/>'),
  cara('#9ccbe8', ojos + '<path d="M17 34q7-7 14 0"/><path d="M14 25v13M34 25v13" stroke="#2f7fd6" stroke-width="5"/>'),
  cara('#ef6a4a', '<path d="M12 16l8 4M36 16l-8 4"/><path d="M17 23v2M31 23v2" stroke-width="4"/><path d="M15 34l4-3 5 3 5-3 4 3"/>'),
  cara('#86c98f', '<path d="M12 18h9M27 18h9" stroke-width="3.5"/><path d="M18 20v3M33 20v3" stroke-width="4"/><path d="M16 31q8 5 17-3"/>'),
];
const t = d => `<svg viewBox="0 0 32 32" stroke="#2a1a1e" stroke-width="2.3">${d}</svg>`;
export const ICO = {
  hielo: t('<path d="M16 4v24M6 10l20 12M26 10L6 22M12 6l4 3 4-3M12 26l4-3 4 3" stroke="#2f7fd6"/>'),
  viento: t('<path d="M4 12h16a4 4 0 1 0-4-4M4 18h21a4 4 0 1 1-4 4M4 24h9" stroke="#17807b"/>'),
  gigante: t('<circle cx="18" cy="17" r="11" fill="#ee5f96"/><circle cx="5" cy="26" r="2.5" fill="#fff"/><path d="M12 12q2-3 6-3" stroke="#fff"/>'),
  espejo: t('<path d="M16 4v24" stroke-dasharray="3 4"/><path d="M12 10L4 16l8 6zM20 10l8 6-8 6z" fill="#8d5fc4"/>'),
  iman: t('<path d="M7 5v12a9 9 0 0 0 18 0V5h-6v12a3 3 0 0 1-6 0V5z" fill="#dc3a4b"/><path d="M7 10h6M19 10h6"/>'),
  repetir: t('<path d="M8 13h11a6 6 0 1 1 0 12h-6M13 7l-6 6 6 6" stroke="#cf2f2a" stroke-width="3"/>'),
};
