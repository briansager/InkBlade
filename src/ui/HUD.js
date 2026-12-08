import { WEAPON_CATALOG, WEAPON_REALM_TIERS, getWeaponSvgIcon } from '../progression/Inventory.js';
import { PILL_CATALOG } from '../progression/PillCatalog.js';
import { MOUNT_CATALOG } from '../world/MountSystem.js';
import { getItemSvgIcon } from './IconLibrary.js';

export function formatDuelTime(seconds) {
  const mins = Math.floor(seconds / 60);
  const secs = Math.floor(seconds % 60);
  const tenths = Math.floor((seconds * 10) % 10);
  return `${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}.${tenths}`;
}

export class HUD {
  constructor() {
    this.bossHud = document.getElementById('boss-hud');
    this.nowPlayingHud = document.getElementById('now-playing-hud');
    this.npCategoryEl = document.getElementById('np-category');
    this.npTitleEl = document.getElementById('np-title');
    this.bossNameEl = document.getElementById('boss-name-label');
    this.bossSealEl = document.getElementById('boss-seal-stamp');
    this.bossHpFill = document.getElementById('boss-hp-fill');
    this.bossHpTrail = document.getElementById('boss-hp-trail');
    this.bossPostureFill = document.getElementById('boss-posture-fill');
    this.bossPostureTrail = document.getElementById('boss-posture-trail');
    this.bossStatus = document.getElementById('boss-status');
    this.pip1 = document.getElementById('boss-pip-1');
    this.pip2 = document.getElementById('boss-pip-2');

    this.phaseBanner = document.getElementById('phase-banner');
    this.phaseBannerTitle = document.getElementById('phase-banner-title');
    this.phaseBannerSub = document.getElementById('phase-banner-sub');

    this.playerHud = document.getElementById('player-hud');
    this.playerHpFill = document.getElementById('player-hp-fill');
    this.playerHpTrail = document.getElementById('player-hp-trail');
    this.playerPostureFill = document.getElementById('player-posture-fill');
    this.playerPostureTrail = document.getElementById('player-posture-trail');
    this.playerStatus = document.getElementById('player-status');
    this.levelBadgeEl = document.getElementById('player-level-badge');
    this.xpFillEl = document.getElementById('player-xp-fill');
    this.cultivateAlertEl = document.getElementById('cultivate-alert');
    this.gourdHudEl = document.getElementById('gourd-hud');
    this.gourdCountEl = document.getElementById('gourd-count');
    this.gourdPipsEl = document.getElementById('gourd-pips');
    this.pillHudEl = document.getElementById('pill-hud');
    this.pillIconEl = document.getElementById('pill-icon');
    this.pillSealEl = document.getElementById('pill-seal');
    this.pillNameEl = document.getElementById('pill-name');
    this.pillCountEl = document.getElementById('pill-count');
    this.pillBuffBarEl = document.getElementById('pill-buff-bar');
    this.mobilityHudEl = document.getElementById('mobility-hud');
    this.vaultPillEl = document.getElementById('mob-vault-pill');
    this.blinkPillEl = document.getElementById('mob-blink-pill');
    this.blinkCdEl = document.getElementById('mob-blink-cd');
    this.mountPillEl = document.getElementById('mob-mount-pill');
    this.mountIconEl = document.getElementById('mount-icon');
    this.mountValEl = document.getElementById('mob-mount-val');
    this.ultPillEl = document.getElementById('mob-ult-pill');
    this.ultIconEl = document.getElementById('ult-icon');
    this.ultRingEl = document.getElementById('mob-ult-ring');
    this.ultNameEl = document.getElementById('mob-ult-name');
    this.ultCdEl = document.getElementById('mob-ult-cd');
    this.controlsToggleBtn = document.getElementById('controls-toggle-btn');
    this.controlsHintEl = document.getElementById('controls-hint');
    this.fullscreenBtn = document.getElementById('btn-hud-fullscreen');

    if (this.controlsToggleBtn && this.controlsHintEl) {
      this.controlsToggleBtn.addEventListener('mousedown', (e) => e.stopPropagation());
      this.controlsToggleBtn.addEventListener('click', (e) => {
        e.stopPropagation();
        this.controlsHintEl.classList.toggle('hidden');
      });
    }

    this.weaponBadge = document.getElementById('weapon-badge');
    this.weaponIconEl = document.getElementById('weapon-icon');
    this.weaponName = document.getElementById('weapon-name');
    this.weaponTierEl = document.getElementById('weapon-tier-stamp');

    this.timerEl = document.getElementById('duel-timer');
    this.statDeflects = document.getElementById('counter-deflects');
    this.statGhoststeps = document.getElementById('counter-ghoststeps');
    this.statPerfectDodges = document.getElementById('counter-pdodges');

    this.calloutEl = document.getElementById('combat-callout');
    this.kanjiCalloutEl = document.getElementById('kanji-callout');
    this.kanjiGlyphEl = document.getElementById('kanji-glyph');
    this.kanjiSubEl = document.getElementById('kanji-sub');
    this.damageLayerEl = document.getElementById('floating-damage-layer');

    // Delayed white/gold damage-trail percentages
    this._bossHpTrailPct = 100;
    this._bossPostureTrailPct = 100;
    this._playerHpTrailPct = 100;
    this._playerPostureTrailPct = 100;

    this._calloutTimer = 0;
    this._kanjiTimer = 0;
    this._phaseBannerTimer = 0;
    this._switchFlashTimer = 0;
  }

  bindFullscreen(onToggleFullscreen) {
    if (!this.fullscreenBtn || !onToggleFullscreen) return;
    this.fullscreenBtn.addEventListener('mousedown', (e) => e.stopPropagation());
    this.fullscreenBtn.addEventListener('click', (e) => {
      e.stopPropagation();
      onToggleFullscreen();
    });
  }

  setVisible(visible) {
    const hudEls = [
      this.bossHud,
      this.nowPlayingHud,
      this.playerHud,
      this.mobilityHudEl,
      this.controlsToggleBtn,
      this.controlsHintEl,
      this.fullscreenBtn,
    ];
    hudEls.forEach((el) => {
      if (el) el.classList.toggle('hud-hidden', !visible);
    });
    const st = document.getElementById('style-tracker');
    if (st) st.classList.add('hud-hidden');
  }

  reset() {
    this._bossHpTrailPct = 100;
    this._bossPostureTrailPct = 100;
    this._playerHpTrailPct = 100;
    this._playerPostureTrailPct = 100;
    this._calloutTimer = 0;
    this._phaseBannerTimer = 0;
    if (this.calloutEl) this.calloutEl.classList.remove('visible');
    if (this.kanjiCalloutEl) this.kanjiCalloutEl.classList.remove('visible');
    if (this.phaseBanner) this.phaseBanner.classList.remove('visible');
    if (this.bossHud) this.bossHud.classList.remove('phase-2');
    this.setBossPhase(1);
  }

  setBossPhase(phase) {
    const isP2 = phase >= 2;
    this.bossHud.classList.toggle('phase-2', isP2);
    if (this.pip1) this.pip1.classList.add('active');
    if (this.pip2) this.pip2.classList.toggle('active', isP2);
  }

  setBossMeta(bossConfig) {
    if (!bossConfig) return;
    if (this.bossNameEl) this.bossNameEl.textContent = bossConfig.name;
    if (this.bossSealEl) this.bossSealEl.textContent = bossConfig.seal;
  }

  showPhase2Banner(bossConfig = null) {
    this.setBossPhase(2);
    if (this.phaseBannerTitle) {
      this.phaseBannerTitle.textContent =
        (bossConfig && bossConfig.phase2Title) || 'PHASE II · ASHEN BLADE';
    }
    if (this.phaseBannerSub) {
      this.phaseBannerSub.textContent =
        (bossConfig && bossConfig.phase2Sub) || 'CRIMSON INK AWAKENING';
    }
    this.phaseBanner.classList.add('visible');
    this._phaseBannerTimer = 2.4;
  }

  showPhase3Banner(bossConfig = null) {
    this.setBossPhase(3);
    if (this.phaseBannerTitle) {
      this.phaseBannerTitle.textContent =
        (bossConfig && bossConfig.phase3Title) || 'PHASE III · UNWRITTEN CATACLYSM';
    }
    if (this.phaseBannerSub) {
      this.phaseBannerSub.textContent =
        (bossConfig && bossConfig.phase3Sub) || 'SOVEREIGN GOLD & CRIMSON ECLIPSE';
    }
    this.phaseBanner.classList.add('visible');
    this._phaseBannerTimer = 2.8;
  }

  showBanner(title, subtitle = '', duration = 2.6) {
    if (this.phaseBannerTitle) this.phaseBannerTitle.textContent = title;
    if (this.phaseBannerSub) this.phaseBannerSub.textContent = subtitle;
    this.phaseBanner.classList.add('visible');
    this._phaseBannerTimer = duration;
  }

  showCallout(text, tone = 'neutral') {
    // Check if this is a signature precision play -> trigger Kinetic Kanji Callout!
    const upper = String(text || '').toUpperCase();
    let kanji = null;
    let sub = null;
    let kTone = tone;

    if (upper === 'DEFLECT') {
      kanji = '弾';
      sub = 'DEFLECT';
      kTone = 'gold';
    } else if (upper === 'GHOSTSTEP') {
      kanji = '影歩';
      sub = 'GHOSTSTEP';
      kTone = 'blue';
    } else if (upper === 'PERFECT DODGE') {
      kanji = '見切';
      sub = 'PERFECT DODGE';
      kTone = 'crimson-gold';
    } else if (upper.includes('POSTURE BROKEN')) {
      kanji = '崩';
      sub = 'POSTURE BROKEN';
      kTone = 'crimson';
    } else if (upper === 'EXECUTION') {
      kanji = '斬';
      sub = 'EXECUTE';
      kTone = 'sovereign';
    }

    if (kanji && this.kanjiCalloutEl && this.kanjiGlyphEl && this.kanjiSubEl) {
      this.kanjiGlyphEl.textContent = kanji;
      this.kanjiSubEl.textContent = sub;
      this.kanjiCalloutEl.className = `kanji-callout visible ${kTone}`;
      void this.kanjiCalloutEl.offsetWidth;
      this._kanjiTimer = 0.85;
      return;
    }

    if (this.calloutEl) {
      this.calloutEl.textContent = text;
      this.calloutEl.className = `combat-callout visible ${tone}`;
    }
    this._calloutTimer = 1.2;
  }

  /**
   * Projects a crisp floating ink-brush damage number at a 3D world position.
   */
  spawnFloatingDamage(amount, worldPos, camera, style = 'normal') {
    if (!this.damageLayerEl || !worldPos || !camera || !Number.isFinite(amount) || amount <= 0) {
      return;
    }
    const proj = worldPos.clone().project(camera);
    if (proj.z > 1) return;
    const x = (proj.x * 0.5 + 0.5) * window.innerWidth + (Math.random() - 0.5) * 32;
    const y = (-proj.y * 0.5 + 0.5) * window.innerHeight - 18;

    const el = document.createElement('div');
    el.className = `float-dmg ${style}`;
    el.textContent = style === 'crit' ? `${amount}!` : String(amount);
    el.style.left = `${x}px`;
    el.style.top = `${y}px`;
    this.damageLayerEl.appendChild(el);

    setTimeout(() => {
      el.remove();
    }, 760);
  }

  updateProgression(progression) {
    if (!progression) return;
    const st = progression.state;
    const needed = Math.max(1, progression.getXpNeeded());
    const pct = Math.max(0, Math.min(100, (st.xp / needed) * 100));
    if (this.levelBadgeEl) {
      this.levelBadgeEl.textContent = `LV.${st.level}`;
    }
    if (this.xpFillEl) {
      this.xpFillEl.style.width = `${pct}%`;
    }
    if (this.cultivateAlertEl) {
      const pts = progression.getUnspentTotal();
      this.cultivateAlertEl.classList.toggle('hidden', pts <= 0);
      if (pts > 0) {
        this.cultivateAlertEl.textContent = `[K] +${pts}`;
      }
    }
  }

  updateNowPlaying(info) {
    if (!info || !this.nowPlayingHud) return;
    const cat = String(info.category || 'SCENIC').toUpperCase();
    if (this.npCategoryEl) {
      this.npCategoryEl.textContent = cat;
      this.npCategoryEl.className = `np-category ${cat.toLowerCase()}`;
    }
    if (this.npTitleEl) {
      this.npTitleEl.textContent = info.title || 'Ink & Bamboo Sanctuary';
    }
  }

  updateGourd(inventory) {
    if (!inventory) return;
    const cur = inventory.state.gourdCharges;
    if (this.gourdCountEl) {
      this.gourdCountEl.textContent = String(cur);
    }
    if (this.gourdHudEl) {
      this.gourdHudEl.classList.toggle('empty', cur <= 0);
    }
  }

  updatePill(inventory, pillBuffs = null) {
    if (!inventory || !this.pillHudEl) return;
    const id = inventory.state.activePillId || 'juqiDan';
    const def = PILL_CATALOG[id] || PILL_CATALOG.juqiDan;
    const count = inventory.getPillCount(id);

    this.pillHudEl.classList.toggle('empty', count <= 0);
    this.pillHudEl.style.setProperty('--diamond-accent', def.color);
    if (this.pillIconEl) {
      this.pillIconEl.innerHTML = getItemSvgIcon('pill', id);
      this.pillIconEl.style.color = def.color;
    }
    if (this.pillCountEl) this.pillCountEl.textContent = String(count);

    if (this.pillBuffBarEl && pillBuffs) {
      const chips = [];
      if (pillBuffs.cuiti > 0.1) {
        chips.push(`<span class="pill-buff-chip" style="color:#e6b23a">DEF ${Math.ceil(pillBuffs.cuiti)}s</span>`);
      }
      if (pillBuffs.xuesha > 0.1) {
        chips.push(`<span class="pill-buff-chip" style="color:#ff5258">ATK ${Math.ceil(pillBuffs.xuesha)}s</span>`);
      }
      if (pillBuffs.qingfeng > 0.1) {
        chips.push(`<span class="pill-buff-chip" style="color:#52c8f5">SPD ${Math.ceil(pillBuffs.qingfeng)}s</span>`);
      }
      this.pillBuffBarEl.innerHTML = chips.join('');
    }
  }

  updateMount(mountSystem, inventory) {
    if (!this.mountPillEl) return;
    const isMounted = Boolean(mountSystem && mountSystem.isMounted);
    const activeId = inventory && inventory.state.activeMountId;
    const cfg = activeId ? MOUNT_CATALOG[activeId] : null;
    this.mountPillEl.classList.toggle('mounted', isMounted);
    this.mountPillEl.classList.toggle('cooling', !cfg);
    if (this.mountIconEl) {
      this.mountIconEl.innerHTML = getItemSvgIcon('mount', activeId || 'cloudSteed');
      this.mountIconEl.style.color = isMounted ? '#5ef0b4' : cfg ? '#e8dcc6' : 'rgba(220,214,200,0.4)';
    }
    if (this.mountValEl) {
      this.mountValEl.textContent = isMounted ? 'ON' : '';
    }
  }

  updateUltimate(manual, cooldownSec = 0) {
    if (!this.ultPillEl) return;
    const maxCd = (manual && manual.cooldown) || 14;
    if (manual) {
      this.ultPillEl.style.setProperty('--diamond-accent', manual.color || '#f2c95c');
      if (this.ultIconEl) {
        this.ultIconEl.innerHTML = getItemSvgIcon('manual', manual.id);
        this.ultIconEl.style.color = manual.color || '#f2c95c';
      }
    }
    const cooling = cooldownSec > 0.05;
    const pct = cooling ? Math.max(0, Math.min(100, (cooldownSec / maxCd) * 100)) : 0;
    this.ultPillEl.classList.toggle('cooling', cooling);
    if (this.ultRingEl) {
      this.ultRingEl.style.setProperty('--cd-pct', `${pct}%`);
    }
    if (this.ultCdEl) {
      this.ultCdEl.textContent = cooling ? `${Math.ceil(cooldownSec)}` : '';
    }
  }

  updateWeapon(weaponType, upgradeLevel = 0) {
    const realm = WEAPON_REALM_TIERS[Math.max(0, Math.min(5, upgradeLevel))] || WEAPON_REALM_TIERS[0];
    if (this.weaponIconEl) {
      this.weaponIconEl.innerHTML = getWeaponSvgIcon(weaponType);
      this.weaponIconEl.style.color = realm.color;
    }
    if (this.weaponName) {
      const def = WEAPON_CATALOG[weaponType] || WEAPON_CATALOG.twinBlades;
      this.weaponName.textContent = def.shortName;
    }
    if (this.weaponTierEl) {
      const romans = ['I', 'II', 'III', 'IV', 'V', 'V+'];
      this.weaponTierEl.textContent = romans[Math.max(0, Math.min(5, upgradeLevel))] || 'I';
      this.weaponTierEl.style.color = realm.color;
    }
    if (this.weaponBadge) {
      this.weaponBadge.style.setProperty('--diamond-accent', realm.color);
      this.weaponBadge.classList.toggle('odachi', weaponType !== 'twinBlades' || upgradeLevel >= 2);
      this.weaponBadge.classList.toggle('barehanded', weaponType === 'barehanded');
    }
  }

  flashSwitchStrike() {
    this.weaponBadge.classList.remove('switch-flash');
    // Trigger reflow to restart CSS flash cleanly
    void this.weaponBadge.offsetWidth;
    this.weaponBadge.classList.add('switch-flash');
    this._switchFlashTimer = 0.45;
  }

  update(dt, { player, boss, stats, traversalStatus = null }) {
    // Transient timers
    if (this._calloutTimer > 0) {
      this._calloutTimer -= dt;
      if (this._calloutTimer <= 0) this.calloutEl.classList.remove('visible');
    }
    if (this._kanjiTimer > 0) {
      this._kanjiTimer -= dt;
      if (this._kanjiTimer <= 0 && this.kanjiCalloutEl) {
        this.kanjiCalloutEl.classList.remove('visible');
      }
    }
    if (this._phaseBannerTimer > 0) {
      this._phaseBannerTimer -= dt;
      if (this._phaseBannerTimer <= 0) this.phaseBanner.classList.remove('visible');
    }
    if (this._switchFlashTimer > 0) {
      this._switchFlashTimer -= dt;
      if (this._switchFlashTimer <= 0) this.weaponBadge.classList.remove('switch-flash');
    }

    const trailRate = 1 - Math.exp(-3.2 * dt);

    // Boss bars + delayed damage trails
    const bHpPct = (boss.hp / boss.maxHp) * 100;
    const bPosPct = (boss.posture / boss.maxPosture) * 100;
    this._bossHpTrailPct = bHpPct < this._bossHpTrailPct
      ? this._bossHpTrailPct + (bHpPct - this._bossHpTrailPct) * trailRate
      : bHpPct;
    this._bossPostureTrailPct = bPosPct < this._bossPostureTrailPct
      ? this._bossPostureTrailPct + (bPosPct - this._bossPostureTrailPct) * trailRate
      : bPosPct;

    this.bossHpFill.style.width = `${bHpPct}%`;
    this.bossHpTrail.style.width = `${this._bossHpTrailPct}%`;
    this.bossPostureFill.style.width = `${bPosPct}%`;
    this.bossPostureTrail.style.width = `${this._bossPostureTrailPct}%`;

    this.bossHud.classList.toggle('staggered', boss.isStaggered);
    this.bossHud.classList.toggle('near-break', !boss.isStaggered && bPosPct > 0 && bPosPct <= 30);

    this.bossStatus.textContent = boss.isDead
      ? 'VANQUISHED'
      : boss.isTransitioning
        ? 'ASHEN AWAKENING'
        : boss.isStaggered
          ? 'STAGGERED — EXECUTE'
          : boss.attack && boss.attack.flashType === 'blue'
            ? 'BRUTAL MOVE'
            : boss.attack && boss.attack.flashType === 'red'
              ? 'KILLER MOVE'
              : boss.phase >= 3
                ? 'PHASE III'
                : boss.phase >= 2
                  ? 'PHASE II'
                  : 'PHASE I';

    // Player bars + delayed damage trails
    const pHpPct = (player.hp / player.maxHp) * 100;
    const pPosPct = (player.posture / player.maxPosture) * 100;
    this._playerHpTrailPct = pHpPct < this._playerHpTrailPct
      ? this._playerHpTrailPct + (pHpPct - this._playerHpTrailPct) * trailRate
      : pHpPct;
    this._playerPostureTrailPct = pPosPct < this._playerPostureTrailPct
      ? this._playerPostureTrailPct + (pPosPct - this._playerPostureTrailPct) * trailRate
      : pPosPct;

    this.playerHpFill.style.width = `${pHpPct}%`;
    this.playerHpTrail.style.width = `${this._playerHpTrailPct}%`;
    this.playerPostureFill.style.width = `${pPosPct}%`;
    this.playerPostureTrail.style.width = `${this._playerPostureTrailPct}%`;

    this.playerHud.classList.toggle('staggered', player.isStaggered);
    this.playerHud.classList.toggle('near-break', !player.isStaggered && pPosPct > 0 && pPosPct <= 30);

    if (this.playerStatus) {
      this.playerStatus.textContent = traversalStatus
        ? traversalStatus
        : player.isStaggered
          ? 'GUARD BROKEN'
          : player.isAirborne
            ? 'CLOUD-VAULT'
            : player.isGuarding
              ? 'GUARDING'
              : '';
    }

    // Mobility Skill Cooldown Indicators (Cloud-Vault & Shadow-Blink)
    if (this.vaultPillEl) {
      const remJumps = Math.max(0, player.maxJumps - player.jumpsUsed);
      this.vaultPillEl.classList.toggle('cooling', remJumps === 0);
      const vSpan = this.vaultPillEl.querySelector('.mob-val');
      if (vSpan) vSpan.textContent = `${remJumps}/${player.maxJumps}`;
    }
    if (this.blinkPillEl && this.blinkCdEl) {
      const cd = player.blinkCooldown || 0;
      this.blinkPillEl.classList.toggle('cooling', cd > 0.05);
      this.blinkCdEl.textContent = cd > 0.05 ? `${cd.toFixed(1)}s` : 'READY';
    }

    // Duel timer & style counters
    if (stats) {
      this.timerEl.textContent = formatDuelTime(stats.duelTime);
      this.statDeflects.textContent = String(stats.deflects);
      this.statGhoststeps.textContent = String(stats.ghoststeps);
      this.statPerfectDodges.textContent = String(stats.perfectDodges);
    }
  }
}
