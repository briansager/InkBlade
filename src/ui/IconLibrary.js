/**
 * InkBlade — Milestone 24: Centralized Crisp SVG Game Icon Library & Rarity System
 * --------------------------------------------------------------------------------
 * Provides sharp, martial-arts vector SVG icons (`viewBox="0 0 32 32"`) for:
 *  - Weapons (Barehanded + all 8 Murim weapons)
 *  - Armor (4 slots: head, chest, bracers, greaves with per-set color accents)
 *  - Pills & Gourd (all 5 Murim Enhancement Pills + Ink Healing Gourd)
 *  - Secret Martial Arts Manuals (all 5 [R] Ultimates)
 *  - Boss Talismans (all 9 Boss Seals)
 *  - Materials (Forging Stones, Spirit Ink, Gourd Dew, Cultivation XP)
 *  - Mounts (all 4 Murim Steeds & Mythical Mounts)
 *  - Skill Tree & Core Attribute Meridian Nodes
 */

export const RARITY_TIERS = {
  1: { tier: 1, roman: 'I', label: 'MORTAL', color: '#9ba6b6', bg: 'rgba(130, 142, 160, 0.16)', glow: 'rgba(155, 166, 182, 0.32)' },
  2: { tier: 2, roman: 'II', label: 'EARTH JADE', color: '#42d48f', bg: 'rgba(48, 196, 126, 0.16)', glow: 'rgba(66, 212, 143, 0.36)' },
  3: { tier: 3, roman: 'III', label: 'SKY AZURE', color: '#48b8ff', bg: 'rgba(56, 168, 240, 0.18)', glow: 'rgba(72, 184, 255, 0.4)' },
  4: { tier: 4, roman: 'IV', label: 'SAINT GOLD', color: '#f2bf48', bg: 'rgba(238, 184, 56, 0.2)', glow: 'rgba(242, 191, 72, 0.46)' },
  5: { tier: 5, roman: 'V', label: 'SOVEREIGN', color: '#ff485e', bg: 'rgba(238, 56, 82, 0.22)', glow: 'rgba(255, 72, 94, 0.52)' },
};

export function getRarityMeta(tier = 1) {
  const t = Math.max(1, Math.min(5, Math.round(Number(tier) || 1)));
  return RARITY_TIERS[t] || RARITY_TIERS[1];
}

function wrapSvg(inner, cls = 'game-svg-icon') {
  return `<svg viewBox="0 0 32 32" class="${cls}" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.85" stroke-linecap="round" stroke-linejoin="round">${inner}</svg>`;
}

const WEAPON_PATHS = {
  barehanded:
    '<path d="M9 17V9.5a2 2 0 0 1 4 0V14h1V7.5a2 2 0 0 1 4 0V14h1V9.5a2 2 0 0 1 4 0V18c0 5-3.4 8.5-8 8.5h-2c-3 0-5-2.2-5-5.2V17h1z" fill="currentColor" fill-opacity="0.16"/><path d="M5 13l-2.5 2.5M26 7l3-3M27 14l2.5 1" stroke="#ffd25a" stroke-width="1.7"/>',
  twinBlades:
    '<path d="M5 26l6.5-6.5m0 0L25 5l-2 7.5-11.5 7zM9.5 17.5l5 5" fill="currentColor" fill-opacity="0.18"/><path d="M27 26l-6.5-6.5m0 0L7 5l2 7.5 11.5 7zM22.5 17.5l-5 5" fill="currentColor" fill-opacity="0.12"/>',
  odachi:
    '<path d="M5 27l6-6M9 19l4 4" stroke-width="2.1"/><path d="M11.5 20.5C17.2 14.8 22 9 27.5 4.5c-2.2 5.8-7.4 11.5-13.2 17.2z" fill="currentColor" fill-opacity="0.22"/>',
  ironFan:
    '<path d="M16 26L5 12.5a15.5 15.5 0 0 1 22 0L16 26z" fill="currentColor" fill-opacity="0.2"/><path d="M16 26V9.2M16 26l-5.5-14.5M16 26l5.5-14.5" stroke-width="1.35"/><path d="M6.5 13.5a13.5 13.5 0 0 1 19 0" stroke="#ffd25a" stroke-width="1.3"/>',
  greatsword:
    '<path d="M5 27l4.5-4.5M8 19l5 5" stroke-width="2.2"/><path d="M11 21L23.5 8.5 27.5 4.5 23.5 8.5 20 5 8 17z" fill="currentColor" fill-opacity="0.24"/><path d="M11 21L24 8l3.5-3.5-4 3.5-12.5 13" /><circle cx="4.5" cy="27.5" r="1.8" fill="currentColor"/>',
  steelUmbrella:
    '<path d="M4.5 17.5a11.5 11.5 0 0 1 23 0H4.5z" fill="currentColor" fill-opacity="0.22"/><path d="M16 6V3.5M16 17.5v8.5a2.4 2.4 0 0 1-4.8 0"/><path d="M10.5 17.5C12 12 14 8.5 16 6.5c2 2 4 5.5 5.5 11" stroke-width="1.2"/>',
  lotusSpear:
    '<path d="M5 27L22 10" stroke-width="2.1"/><path d="M19.5 7.5L28 4l-3.5 8.5-5-5z" fill="currentColor" fill-opacity="0.28"/><path d="M17.5 14.5l4.2 2.2M15.5 16.5l3 4" stroke="#ff5258" stroke-width="1.8"/>',
  ironStaff:
    '<path d="M5.5 26.5l21-21" stroke-width="3.0"/><circle cx="26.5" cy="5.5" r="2.6" fill="#ffd25a" fill-opacity="0.35" stroke="#ffd25a"/><path d="M9.5 18.5l4 4M18.5 9.5l4 4" stroke="#ffd25a" stroke-width="1.8"/>',
  shadowSickles:
    '<path d="M7.5 26.5l5.5-8.5c5-1.5 9-5.5 9.5-11.5-4.4 2.6-8 4-12.2 3.2L13 18" fill="currentColor" fill-opacity="0.22"/><path d="M21 26.5l-3-5.2" stroke="#74a4ff" stroke-width="2"/><circle cx="7.5" cy="26.5" r="1.4" fill="currentColor"/>',
};

const ARMOR_PATHS = {
  head: (accent = '#ffd25a') =>
    `<path d="M4 17.5L16 8l12 9.5-12 2.5z" fill="currentColor" fill-opacity="0.24"/><path d="M10 19v4.5c0 2.5 2.7 4 6 4s6-1.5 6-4V19" /><path d="M12.5 21.5h7" stroke="${accent}" stroke-width="1.7"/><path d="M16 5.5v2.5" stroke="${accent}" stroke-width="2"/>`,
  chest: (accent = '#ffd25a') =>
    `<path d="M10 6.5l6 3 6-3 5.5 4.5-3 6-2-1.5V26H9.5V15.5l-2 1.5-3-6z" fill="currentColor" fill-opacity="0.22"/><path d="M12.5 8.5L16 14l3.5-5.5M10 19h12" stroke="${accent}" stroke-width="1.7"/>`,
  bracers: (accent = '#ffd25a') =>
    `<path d="M7 9l6-2 3 15-6 3z" fill="currentColor" fill-opacity="0.22"/><path d="M19 7l6 2-3 16-6-3z" fill="currentColor" fill-opacity="0.18"/><path d="M8.5 14l5-1.5M18.5 12.5l5 1.5M9.5 19l4.5-1.5M18 17.5l4.5 1.5" stroke="${accent}" stroke-width="1.6"/>`,
  greaves: (accent = '#ffd25a') =>
    `<path d="M8.5 6h5.5l-1 15 2.5 4.5H7.5l1-5.5z" fill="currentColor" fill-opacity="0.22"/><path d="M18 6h5.5l1 14 1 5.5h-8l2.5-4.5z" fill="currentColor" fill-opacity="0.18"/><path d="M9 12.5h4.5M18.5 12.5H23" stroke="${accent}" stroke-width="1.7"/>`,
};

const PILL_PATHS = {
  juqiDan:
    '<circle cx="16" cy="16" r="9.5" fill="currentColor" fill-opacity="0.22"/><path d="M12 16c0-2.5 2-4.5 4-4.5s4 2 4 4.5-2 4.5-4 4.5" stroke-width="1.8"/><path d="M16 4v2.5M16 25.5V28M4 16h2.5M25.5 16H28" stroke="#a6ffd8" stroke-width="1.5"/>',
  cuitiDan:
    '<polygon points="16,5 25.5,10.5 25.5,21.5 16,27 6.5,21.5 6.5,10.5" fill="currentColor" fill-opacity="0.24"/><path d="M16 10l5 3v6l-5 3-5-3v-6z" stroke="#ffe494" stroke-width="1.5"/>',
  xueshaDan:
    '<circle cx="16" cy="17.5" r="8.5" fill="currentColor" fill-opacity="0.26"/><path d="M16 5c2.2 3.4 4.5 5.4 4.5 9a4.5 4.5 0 1 1-9 0c0-2 1-4 2.5-6 .2 1.8 1.2 2.6 2 3z" fill="#ff9048" fill-opacity="0.45" stroke="#ffcf70"/>',
  qingfengDan:
    '<circle cx="16" cy="16" r="9" fill="currentColor" fill-opacity="0.18"/><path d="M8 14c2.5-3 6-3 8.5 0s6 3 8.5 0M9 19c2-2 5-2 7 0s5 2 7 0" stroke="#a8ebff" stroke-width="1.8"/>',
  jiutianSui:
    '<path d="M16 4l3.5 6.5L27 12l-5.5 5 1.5 7.5L16 21l-7 3.5L10.5 17 5 12l7.5-1.5z" fill="currentColor" fill-opacity="0.28"/><circle cx="16" cy="15.5" r="3.2" fill="#fff0b8" stroke="none"/>',
  gourd:
    '<path d="M13 4h6v3.5c2.6 1.6 3.5 4.2 1.8 6.8 3.6 2.5 5 6.8 3.2 10.6-1.3 2.7-4.2 3.8-8 3.8s-6.7-1.1-8-3.8c-1.8-3.8-.4-8.1 3.2-10.6-1.7-2.6-.8-5.2 1.8-6.8z" fill="currentColor" fill-opacity="0.24"/><path d="M11 14.5h10" stroke="#e6353b" stroke-width="2.4"/>',
};

const MANUAL_PATHS = {
  galeBladeCrescent:
    '<path d="M6 23C10 10 19 6 27 7c-5 4-9 10-10 19-4-1-8-2-11-3z" fill="currentColor" fill-opacity="0.26"/><path d="M5 17c4-6 10-9 17-10" stroke="#b6ffe0" stroke-width="1.5"/>',
  crimsonLotusCyclone:
    '<circle cx="16" cy="16" r="4" fill="currentColor" fill-opacity="0.35"/><path d="M16 4c5 2 8 6 7 11M28 16c-2 5-6 8-11 7M16 28c-5-2-8-6-7-11M4 16c2-5 6-8 11-7" stroke-width="2.1"/>',
  eightTrigramCrusher:
    '<polygon points="11.5,5 20.5,5 27,11.5 27,20.5 20.5,27 11.5,27 5,20.5 5,11.5" fill="currentColor" fill-opacity="0.2"/><circle cx="16" cy="16" r="4.5" stroke="#fff0b0"/><path d="M16 8v2.5M16 21.5V24M8 16h2.5M21.5 16H24" stroke-width="1.6"/>',
  tenThousandSwordRain:
    '<path d="M9 5v15m-2.5-3.5L9 20l2.5-3.5M16 4v20m-2.8-4L16 24l2.8-4M23 7v15m-2.5-3.5L23 22l2.5-3.5" stroke-width="1.9"/><path d="M6 26h20" stroke="#ffd970" stroke-width="1.4"/>',
  nineNetherAnnihilation:
    '<circle cx="16" cy="16" r="10.5" fill="currentColor" fill-opacity="0.22"/><circle cx="16" cy="16" r="4.8" fill="#180a24" stroke="#ff4868" stroke-width="2"/><path d="M4 8l6 4M28 8l-6 4M4 24l6-4M28 24l-6-4M16 3v4M16 25v4" stroke="#ff6296" stroke-width="1.7"/>',
};

const TALISMAN_PATHS = {
  rainForgedSeal:
    '<rect x="7" y="6" width="18" height="20" rx="2" fill="currentColor" fill-opacity="0.22"/><path d="M12 11l-1.5 4M16 10l-1.5 5M20 11l-1.5 4M11 21h10"/>',
  crimsonLotusCrest:
    '<path d="M16 6c3.5 4.5 4.5 9 0 14-4.5-5-3.5-9.5 0-14z" fill="currentColor" fill-opacity="0.28"/><path d="M7 18c4-3 7.5-2 9 2 1.5-4 5-5 9-2-3 4.5-6.5 6.5-9 6.5S10 22.5 7 18z" fill="currentColor" fill-opacity="0.18"/>',
  stoneHermitBead:
    '<circle cx="16" cy="16" r="8.5" fill="currentColor" fill-opacity="0.2"/><path d="M9.5 20.5L16 10l6.5 10.5z" fill="currentColor" fill-opacity="0.25"/>',
  mirageVeilFang:
    '<path d="M7 23c4-11 11-16 18-17-3 7-5 12-11 18-2.5 1-5 1-7-1z" fill="currentColor" fill-opacity="0.26"/><path d="M12 14l6 4"/>',
  skySwordPendant:
    '<polygon points="16,4 25,16 16,28 7,16" fill="currentColor" fill-opacity="0.2"/><path d="M16 8v16M12.5 19h7" stroke="#fff2b8"/>',
  bloodCleaverFang:
    '<path d="M7 9c6 0 14 2 18 9-4 5-10 8-16 8l4-7-6-3z" fill="currentColor" fill-opacity="0.28"/>',
  ninePetalMirror:
    '<circle cx="16" cy="16" r="8" fill="currentColor" fill-opacity="0.22"/><circle cx="16" cy="16" r="11" stroke-dasharray="3 3"/><path d="M13 13l6 6"/>',
  azureDragonScale:
    '<path d="M16 5c6 3 9 8.5 9 14.5-4 3.5-9 6.5-9 6.5s-5-3-9-6.5C7 13.5 10 8 16 5z" fill="currentColor" fill-opacity="0.26"/><path d="M16 9v14M11 14l5 3 5-3" stroke="#b6ffe6"/>',
  heavenlyDemonSeal:
    '<path d="M6 12l4-6 6 5 6-5 4 6-3 12H9z" fill="currentColor" fill-opacity="0.28"/><circle cx="16" cy="16" r="2.8" fill="#ff4868" stroke="none"/>',
};

const MATERIAL_PATHS = {
  forgingStone:
    '<polygon points="16,4 26,11 23,25 9,25 6,11" fill="currentColor" fill-opacity="0.26"/><path d="M16 4l-2 10 9 11M16 4l4 9-11 12" stroke="#fff0b0" stroke-width="1.35"/>',
  spiritInk:
    '<path d="M16 5c5 7.5 8.5 11.5 8.5 16a8.5 8.5 0 1 1-17 0c0-4.5 3.5-8.5 8.5-16z" fill="currentColor" fill-opacity="0.3"/><path d="M13 21.5a3.5 3.5 0 0 0 4 2.5" stroke="#ffffff" stroke-width="1.4"/>',
  gourdDew:
    '<path d="M16 4c4.5 7 7.5 11 7.5 15.2a7.5 7.5 0 1 1-15 0C8.5 15 11.5 11 16 4z" fill="currentColor" fill-opacity="0.26"/><circle cx="14" cy="19" r="2" fill="#b8ffe2" stroke="none"/>',
  xp:
    '<path d="M16 4l3 8.5L27.5 16 19 19l-3 9-3-9-8.5-3 8.5-3.5z" fill="currentColor" fill-opacity="0.28"/>',
  blueprint:
    '<rect x="6" y="6" width="20" height="20" rx="2" fill="currentColor" fill-opacity="0.2"/><path d="M10 12h12M10 16h8M10 20h10M21 19l3 3" stroke="#fff0b8"/>',
};

const MOUNT_PATHS = {
  ferghanaSteed:
    '<path d="M7 25v-6l4-5 7-1 4-5 3 2-2 5 2 3v7h-3v-5h-8v5z" fill="currentColor" fill-opacity="0.24"/><path d="M11 14l-4 1"/>',
  crimsonCharger:
    '<path d="M6 25v-7l5-5 7-1 4-6 4 2-2.5 6 2.5 3v8h-3v-5H12v5z" fill="currentColor" fill-opacity="0.28"/><path d="M15 12l4-4M9 17h12" stroke="#ffd25a"/>',
  jadeStag:
    '<path d="M8 26v-6l4-4 7-1 3-5 2 2-1.5 4.5 2 3V26h-3v-4.5h-8V26z" fill="currentColor" fill-opacity="0.24"/><path d="M21 9l-2-5m2 5l4-4m-2 2l2-3" stroke="#9effdf" stroke-width="1.6"/>',
  obsidianQilin:
    '<path d="M6 25v-6l4-5 7-1 4-5 4 2-2 5 2 3v7h-3v-5h-8v5z" fill="currentColor" fill-opacity="0.3"/><path d="M11 13c-3-4-2-7 3-7 2 0 4 2 4 4" stroke="#e480ff" stroke-width="1.7"/>',
};

const SKILL_PATHS = {
  vitality: '<path d="M16 26.5S6 20 6 12.5A5.5 5.5 0 0 1 16 9.2a5.5 5.5 0 0 1 10 3.3C26 20 16 26.5 16 26.5z" fill="currentColor" fill-opacity="0.26"/>',
  might: '<path d="M7 24l6-6 4-9 6-2-2 6-6 4 4 4-4 4-8-1z" fill="currentColor" fill-opacity="0.26"/>',
  agility: '<path d="M5 20c5-1 9-4 13-11l4 2-3 5h7l-9 10 2-6z" fill="currentColor" fill-opacity="0.26"/>',
  spirit: '<circle cx="16" cy="16" r="8.5" fill="currentColor" fill-opacity="0.2"/><path d="M16 6v20M6 16h20M10 10l12 12M22 10L10 22" stroke-width="1.4"/>',
  blade_keen: '<path d="M6 26L26 6M19 6h7v7" stroke-width="2.1"/><path d="M8 18l6 6"/>',
  blade_switch: '<path d="M6 11h16l-4-4M26 21H10l4 4" stroke-width="2.1"/>',
  blade_finisher: '<path d="M6 25L24 7M13 7h11v11" stroke-width="2"/><circle cx="10" cy="10" r="3" fill="currentColor" fill-opacity="0.35"/>',
  blade_severance: '<path d="M5 22C9 9 19 6 27 8c-5 5-8 10-9 18" fill="currentColor" fill-opacity="0.28"/>',
  ghost_reflex: '<circle cx="16" cy="16" r="9.5"/><path d="M16 10v6l4 3" stroke-width="2.1"/>',
  ghost_mirage: '<circle cx="12" cy="12" r="4" fill="currentColor" fill-opacity="0.15"/><circle cx="20" cy="18" r="5" fill="currentColor" fill-opacity="0.3"/><path d="M7 24l18-16" stroke-dasharray="3 3"/>',
  ghost_siphon: '<path d="M16 5l7 7-7 15-7-15z" fill="currentColor" fill-opacity="0.25"/><circle cx="16" cy="14" r="2.5" fill="#fff"/>',
  ghost_execution: '<path d="M6 6l20 20M26 6L6 26" stroke-width="2.2"/><circle cx="16" cy="16" r="6" fill="currentColor" fill-opacity="0.2"/>',
  iron_stance: '<path d="M16 5l10 4v8c0 5.5-4 9-10 11-6-2-10-5.5-10-11V9z" fill="currentColor" fill-opacity="0.26"/>',
  iron_rebound: '<path d="M16 5l9 4v7c0 5-3.5 8.5-9 10.5C10.5 24.5 7 21 7 16V9z"/><path d="M12 16l4-5 4 5M16 11v10" stroke="#fff0b0"/>',
  iron_resilience: '<path d="M5 24l7-14 4 6 5-10 6 18z" fill="currentColor" fill-opacity="0.28"/>',
  iron_earthshatter: '<circle cx="16" cy="16" r="5" fill="currentColor" fill-opacity="0.35"/><path d="M16 4v5M16 23v5M4 16h5M23 16h5M7.5 7.5l3.5 3.5M21 21l3.5 3.5M24.5 7.5L21 11M11 21l-3.5 3.5" stroke-width="2"/>',
};

const CHEST_PATH =
  '<rect x="5" y="12" width="22" height="14" rx="2" fill="currentColor" fill-opacity="0.24"/><path d="M5 13l3-6h16l3 6M5 17h22"/><rect x="13.5" y="14.5" width="5" height="5" rx="1" fill="#ffd25a" stroke="none"/>';

/**
 * Unified crisp SVG icon lookup for every item, skill, armor slot, pill, manual, talisman & mount.
 */
export function getItemSvgIcon(category, id, opts = {}) {
  const cls = opts.className || 'game-svg-icon';
  if (category === 'weapon') {
    return wrapSvg(WEAPON_PATHS[id] || WEAPON_PATHS.twinBlades, cls);
  }
  if (category === 'armor') {
    const fn = ARMOR_PATHS[id] || ARMOR_PATHS.chest;
    return wrapSvg(fn(opts.accent || '#ffd25a'), cls);
  }
  if (category === 'pill') {
    return wrapSvg(PILL_PATHS[id] || PILL_PATHS.juqiDan, cls);
  }
  if (category === 'manual') {
    return wrapSvg(MANUAL_PATHS[id] || MANUAL_PATHS.galeBladeCrescent, cls);
  }
  if (category === 'talisman') {
    return wrapSvg(TALISMAN_PATHS[id] || TALISMAN_PATHS.rainForgedSeal, cls);
  }
  if (category === 'material') {
    return wrapSvg(MATERIAL_PATHS[id] || MATERIAL_PATHS.forgingStone, cls);
  }
  if (category === 'mount') {
    return wrapSvg(MOUNT_PATHS[id] || MOUNT_PATHS.ferghanaSteed, cls);
  }
  if (category === 'skill') {
    return wrapSvg(SKILL_PATHS[id] || SKILL_PATHS.spirit, cls);
  }
  if (category === 'chest') {
    return wrapSvg(CHEST_PATH, cls);
  }
  return wrapSvg(MATERIAL_PATHS.forgingStone, cls);
}

/**
 * Shared "Show Full Description" collapsible block renderer for all modals.
 * Keeps cards clean by default (icon + name + compact stat badges) and reveals
 * lore/mechanics text only when the player clicks the toggle button.
 */
export function renderCollapsibleDesc(text, label = 'Show Full Description') {
  if (!text) return '';
  return `
    <div class="desc-toggle-wrap">
      <button type="button" class="desc-toggle-btn" data-desc-toggle="1">${label}</button>
      <div class="desc-collapsible">${text}</div>
    </div>
  `;
}

/**
 * Attach delegated click handling once on a modal container so every
 * [data-desc-toggle] button toggles its sibling .desc-collapsible cleanly.
 */
export function bindCollapsibleDescs(rootEl) {
  if (!rootEl || rootEl.dataset.descToggleBound) return;
  rootEl.dataset.descToggleBound = '1';
  rootEl.addEventListener('click', (e) => {
    const btn = e.target && e.target.closest ? e.target.closest('[data-desc-toggle]') : null;
    if (!btn) return;
    e.stopPropagation();
    const wrap = btn.closest('.desc-toggle-wrap');
    const body = wrap ? wrap.querySelector('.desc-collapsible') : null;
    if (!body) return;
    const isOpen = body.classList.toggle('expanded');
    btn.textContent = isOpen ? 'Hide Description' : 'Show Full Description';
  });
}
