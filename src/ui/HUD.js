import { WEAPON_CATALOG } from '../progression/Inventory.js';

export function formatDuelTime(seconds) {
  const mins = Math.floor(seconds / 60);
  const secs = Math.floor(seconds % 60);
  const tenths = Math.floor((seconds * 10) % 10);
  return `${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}.${tenths}`;
}

export class HUD {
  constructor() {
    this.bossHud = document.getElementById('boss-hud');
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

    this.weaponBadge = document.getElementById('weapon-badge');
    this.weaponName = document.getElementById('weapon-name');

    this.timerEl = document.getElementById('duel-timer');
    this.statDeflects = document.getElementById('counter-deflects');
    this.statGhoststeps = document.getElementById('counter-ghoststeps');
    this.statPerfectDodges = document.getElementById('counter-pdodges');

    this.calloutEl = document.getElementById('combat-callout');

    // Delayed white/gold damage-trail percentages
    this._bossHpTrailPct = 100;
    this._bossPostureTrailPct = 100;
    this._playerHpTrailPct = 100;
    this._playerPostureTrailPct = 100;

    this._calloutTimer = 0;
    this._phaseBannerTimer = 0;
    this._switchFlashTimer = 0;
  }

  setVisible(visible) {
    const hudEls = [
      this.bossHud,
      this.playerHud,
      this.gourdHudEl,
      document.getElementById('style-tracker'),
      document.getElementById('controls-hint'),
    ];
    hudEls.forEach((el) => {
      if (el) el.classList.toggle('hud-hidden', !visible);
    });
  }

  reset() {
    this._bossHpTrailPct = 100;
    this._bossPostureTrailPct = 100;
    this._playerHpTrailPct = 100;
    this._playerPostureTrailPct = 100;
    this._calloutTimer = 0;
    this._phaseBannerTimer = 0;
    this.calloutEl.classList.remove('visible');
    this.phaseBanner.classList.remove('visible');
    this.bossHud.classList.remove('phase-2');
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
    this.calloutEl.textContent = text;
    this.calloutEl.className = `combat-callout visible ${tone}`;
    this._calloutTimer = 1.2;
  }

  updateProgression(progression) {
    if (!progression) return;
    const st = progression.state;
    const needed = Math.max(1, progression.getXpNeeded());
    const pct = Math.max(0, Math.min(100, (st.xp / needed) * 100));
    if (this.levelBadgeEl) {
      this.levelBadgeEl.textContent = `LV. ${st.level}`;
    }
    if (this.xpFillEl) {
      this.xpFillEl.style.width = `${pct}%`;
    }
    if (this.cultivateAlertEl) {
      const pts = progression.getUnspentTotal();
      this.cultivateAlertEl.classList.toggle('hidden', pts <= 0);
      if (pts > 0) {
        this.cultivateAlertEl.textContent = `[K] CULTIVATE · ${pts} PT${pts > 1 ? 'S' : ''}`;
      }
    }
  }

  updateGourd(inventory) {
    if (!inventory) return;
    const cur = inventory.state.gourdCharges;
    const max = inventory.state.gourdMaxCharges;
    if (this.gourdCountEl) {
      this.gourdCountEl.textContent = `${cur}/${max}`;
    }
    if (this.gourdHudEl) {
      this.gourdHudEl.classList.toggle('empty', cur <= 0);
    }
    if (this.gourdPipsEl) {
      this.gourdPipsEl.innerHTML = '';
      for (let i = 0; i < max; i++) {
        const pip = document.createElement('span');
        pip.className = `gourd-pip${i < cur ? ' filled' : ''}`;
        this.gourdPipsEl.appendChild(pip);
      }
    }
  }

  updateWeapon(weaponType, upgradeLevel = 0) {
    const def = WEAPON_CATALOG[weaponType] || WEAPON_CATALOG.twinBlades;
    const suffix = upgradeLevel > 0 ? ` +${upgradeLevel}` : '';
    this.weaponName.textContent = `${def.shortName}${suffix}`;
    this.weaponBadge.classList.toggle('odachi', weaponType !== 'twinBlades' || upgradeLevel >= 3);
  }

  flashSwitchStrike() {
    this.weaponBadge.classList.remove('switch-flash');
    // Trigger reflow to restart CSS flash cleanly
    void this.weaponBadge.offsetWidth;
    this.weaponBadge.classList.add('switch-flash');
    this._switchFlashTimer = 0.45;
  }

  update(dt, { player, boss, stats }) {
    // Transient timers
    if (this._calloutTimer > 0) {
      this._calloutTimer -= dt;
      if (this._calloutTimer <= 0) this.calloutEl.classList.remove('visible');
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

    this.playerStatus.textContent = player.isStaggered
      ? 'GUARD BROKEN'
      : player.isGuarding
        ? 'GUARDING'
        : 'SHA-CHI';

    // Duel timer & style counters
    if (stats) {
      this.timerEl.textContent = formatDuelTime(stats.duelTime);
      this.statDeflects.textContent = String(stats.deflects);
      this.statGhoststeps.textContent = String(stats.ghoststeps);
      this.statPerfectDodges.textContent = String(stats.perfectDodges);
    }
  }
}
