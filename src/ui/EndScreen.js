import { formatDuelTime } from './HUD.js';

function computeRank(stats) {
  let score = 0;
  score += stats.deflects * 12;
  score += stats.ghoststeps * 28;
  score += stats.perfectDodges * 24;
  score += stats.switchStrikes * 10;
  score += stats.executions * 20;
  if (stats.duelTime < 65) score += 25;
  else if (stats.duelTime < 100) score += 12;
  score -= Math.floor(stats.damageTaken * 0.4);

  if (score >= 75) return 'S';
  if (score >= 45) return 'A';
  if (score >= 20) return 'B';
  return 'C';
}

export class EndScreen {
  constructor({ onRematch }) {
    this.overlay = document.getElementById('end-screen-overlay');
    this.titleEl = document.getElementById('end-title');
    this.subtitleEl = document.getElementById('end-subtitle');
    this.summaryCard = document.getElementById('end-summary-card');
    this.timeEl = document.getElementById('summary-time');
    this.deflectsEl = document.getElementById('summary-deflects');
    this.ghoststepsEl = document.getElementById('summary-ghoststeps');
    this.pdodgesEl = document.getElementById('summary-pdodges');
    this.rankEl = document.getElementById('summary-rank');
    this.actionBtn = document.getElementById('end-action-btn');

    this._showDelayTimer = null;

    if (this.actionBtn && onRematch) {
      this.actionBtn.addEventListener('click', () => onRematch());
    }
  }

  show(outcome, stats) {
    this.hide();
    const isVictory = outcome === 'victory';

    // Let final slow-mo blow breathe briefly on Victory
    const delayMs = isVictory ? 1150 : 450;

    if (!isVictory) {
      document.body.classList.add('defeated-fade');
    } else {
      document.body.classList.add('victory-vignette');
    }

    this._showDelayTimer = window.setTimeout(() => {
      this.overlay.classList.remove('hidden', 'victory', 'defeat');
      this.overlay.classList.add('visible', isVictory ? 'victory' : 'defeat');

      if (isVictory) {
        this.titleEl.textContent = 'VICTORY';
        this.subtitleEl.textContent = 'KUROGANE, THE RAIN-FORGED · FELLED';
        this.summaryCard.classList.remove('hidden');

        this.timeEl.textContent = formatDuelTime(stats.duelTime);
        this.deflectsEl.textContent = String(stats.deflects);
        this.ghoststepsEl.textContent = String(stats.ghoststeps);
        this.pdodgesEl.textContent = String(stats.perfectDodges);

        const rank = computeRank(stats);
        this.rankEl.textContent = rank;
        this.rankEl.className = `summary-rank rank-${rank.toLowerCase()}`;
        this.actionBtn.textContent = 'REMATCH [R]';
      } else {
        this.titleEl.textContent = 'DEFEATED';
        this.subtitleEl.textContent = 'THE RAIN CLAIMS ANOTHER BLADE';
        this.summaryCard.classList.add('hidden');
        this.actionBtn.textContent = 'RISE AGAIN [R]';
      }
    }, delayMs);
  }

  hide() {
    if (this._showDelayTimer) {
      window.clearTimeout(this._showDelayTimer);
      this._showDelayTimer = null;
    }
    document.body.classList.remove('defeated-fade', 'victory-vignette');
    this.overlay.classList.remove('visible', 'victory', 'defeat');
    this.overlay.classList.add('hidden');
  }
}
