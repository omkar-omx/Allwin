(() => {
  const MULTIPLIER_GROWTH_RATE = 0.000075;

  const urlParams = new URLSearchParams(window.location.search);
  const queryToken = urlParams.get('token') || '';
  let storedToken = '';
  try {
    storedToken = window.localStorage.getItem('token') || '';
  } catch {
    storedToken = '';
  }
  const authToken = queryToken || storedToken;

  // Only hide Lobby button when explicitly embedded inside an inner frame
  const backBtn = document.getElementById('backHomeBtn');
  if (urlParams.get('embed') === '1' && backBtn) {
    backBtn.classList.add('hidden');
  }

  // Audio setup
  let soundEnabled = true;
  let animationEnabled = true;
  const audioStart = new Audio('/aviator/audio/game-start.mp3');
  const audioCrash = new Audio('/aviator/audio/plane-crash.mp3');
  const audioCashout = new Audio('/aviator/audio/cashout.mp3');
  [audioStart, audioCrash, audioCashout].forEach((a) => {
    a.volume = 0.45;
    a.preload = 'auto';
  });

  function playSfx(audioEl) {
    if (!soundEnabled) return;
    try {
      audioEl.currentTime = 0;
      const p = audioEl.play();
      if (p && typeof p.catch === 'function') p.catch(() => {});
    } catch {
      // Ignore autoplay blocks before first user gesture
    }
  }

  // Official 4-frame Spribe Aviator vector plane SVG frames (spinning propeller)
  // Pre-rasterized once into high-res offscreen bitmaps for silky 60fps rendering on all devices
  const planeFrameUrls = [
    '/aviator/images/canvas/plane-00.svg',
    '/aviator/images/canvas/plane-11.svg',
    '/aviator/images/canvas/plane-22.svg',
    '/aviator/images/canvas/plane-33.svg',
  ];
  const planeFrameBitmaps = [null, null, null, null];
  const planeFrames = planeFrameUrls.map((src, idx) => {
    const img = new Image();
    img.onload = () => {
      try {
        const off = document.createElement('canvas');
        off.width = 300;
        off.height = 148;
        const octx = off.getContext('2d');
        octx.drawImage(img, 0, 0, off.width, off.height);
        planeFrameBitmaps[idx] = off;
      } catch {
        // Fallback to direct SVG draw
      }
    };
    img.src = src;
    return img;
  });

  // Fallback high-res sprite if SVG frame is still decoding
  const planeFallbackImg = new Image();
  planeFallbackImg.src = '/aviator/images/sprite3.png';

  // DOM References
  const canvas = document.getElementById('aviatorCanvas');
  const ctx = canvas.getContext('2d');
  const stageBoard = document.getElementById('stageBoard');
  const waitingOverlay = document.getElementById('waitingOverlay');
  const waitingProgress = document.getElementById('waitingProgress');
  const waitingCountdown = document.getElementById('waitingCountdown');
  const multiplierOverlay = document.getElementById('multiplierOverlay');
  const flewAwayLabel = document.getElementById('flewAwayLabel');
  const multiplierDisplay = document.getElementById('multiplierDisplay');
  const fairRoundIdEl = document.getElementById('fairRoundId');
  const walletBalanceEl = document.getElementById('walletBalance');
  const historyStrip = document.getElementById('historyStrip');
  const historyDropdown = document.getElementById('historyDropdown');
  const historyDropdownGrid = document.getElementById('historyDropdownGrid');
  const betsListContainer = document.getElementById('betsListContainer');
  const cashedFractionEl = document.getElementById('cashedFraction');
  const totalBetsAmountEl = document.getElementById('totalBetsAmount');
  const cashedProgressFillEl = document.getElementById('cashedProgressFill');
  const stagePlayersCountEl = document.getElementById('stagePlayersCount');
  const winToast = document.getElementById('winToast');
  const winToastMult = document.getElementById('winToastMult');
  const winToastPayout = document.getElementById('winToastPayout');
  const errorToast = document.getElementById('errorToast');
  const betControlsContainer = document.getElementById('betControls') || document.querySelector('.av-bet-controls');

  // App State
  const PHASE_ORDER = { betting: 0, flying: 1, crashed: 2 };
  let serverState = null;
  let lastSyncTimeMs = Date.now();
  let lastPhase = 'betting';
  let lastRoundId = 0;
  let activeTab = 'all';
  let crashFlyAwayStartMs = 0;
  let lastPlaneX = 0;
  let lastPlaneY = 0;
  let lastPlaneAngle = -0.04;
  let shownCashoutIds = new Set();
  let winToastTimer = null;
  let errorToastTimer = null;
  let autoBetQueuedRound = { 0: 0, 1: 0 };
  let pollInFlight = false;
  let pollSeqCounter = 0;
  let latestAppliedPollSeq = 0;
  let clockRoundId = 0;
  let clockPhase = 'betting';
  let flightClockStartClientMs = Date.now();
  let bettingEndClientMs = Date.now() + 5000;
  let maxFlyingElapsedMs = 0;

  function apiHeaders() {
    const h = { 'Content-Type': 'application/json' };
    if (authToken) h['Authorization'] = `Bearer ${authToken}`;
    return h;
  }

  function pillClass(mult) {
    if (mult >= 10) return 'pink';
    if (mult >= 2) return 'purple';
    return 'blue';
  }

  function formatMoney(val) {
    return Number(val || 0).toLocaleString('en-US', {
      minimumFractionDigits: 2,
      maximumFractionDigits: 2,
    });
  }

  function showError(msg) {
    if (!errorToast) return;
    errorToast.textContent = msg;
    errorToast.classList.remove('hidden');
    clearTimeout(errorToastTimer);
    errorToastTimer = setTimeout(() => {
      errorToast.classList.add('hidden');
    }, 3200);
  }

  function showWinToast(mult, payout) {
    if (!winToast) return;
    winToastMult.textContent = `${Number(mult).toFixed(2)}x`;
    winToastPayout.textContent = `${Number(payout).toFixed(2)}`;
    winToast.classList.remove('hidden');
    playSfx(audioCashout);
    clearTimeout(winToastTimer);
    winToastTimer = setTimeout(() => {
      winToast.classList.add('hidden');
    }, 3200);
  }

  function getBetBounds() {
    const min = Number(serverState?.minBet);
    const max = Number(serverState?.maxBet);
    const minBet = Number.isFinite(min) && min >= 1 ? min : 10;
    const maxBet = Number.isFinite(max) && max >= minBet ? max : Math.max(minBet, 100000);
    return { minBet, maxBet };
  }

  function getStake(slot) {
    const { minBet, maxBet } = getBetBounds();
    const inp = document.getElementById(`stakeInput${slot}`);
    const val = Number(inp?.value || minBet);
    return Number.isFinite(val) ? Math.max(minBet, Math.min(maxBet, Math.round(val * 100) / 100)) : minBet;
  }

  function setStake(slot, val) {
    const { minBet, maxBet } = getBetBounds();
    const inp = document.getElementById(`stakeInput${slot}`);
    if (!inp) return;
    const clamped = Math.max(minBet, Math.min(maxBet, Math.round(val * 100) / 100));
    inp.value = String(clamped);
    updateBetButtonLabels(getInterpolatedMultiplier());
  }

  function syncStakeInputLimits() {
    const { minBet, maxBet } = getBetBounds();
    [0, 1].forEach((slot) => {
      const inp = document.getElementById(`stakeInput${slot}`);
      if (!inp) return;
      inp.min = String(minBet);
      inp.max = String(maxBet);
      if (document.activeElement !== inp) {
        const cur = Number(inp.value);
        if (!Number.isFinite(cur) || cur < minBet) inp.value = String(minBet);
        else if (cur > maxBet) inp.value = String(maxBet);
      }
    });
  }

  function getAutoCashout(slot) {
    const check = document.getElementById(`autoCashCheck${slot}`);
    const valInp = document.getElementById(`autoCashVal${slot}`);
    if (!check?.checked) return null;
    const val = Number(valInp?.value || 2);
    return Number.isFinite(val) && val >= 1.01 ? Number(val.toFixed(2)) : 2.0;
  }

  function getCurrentFlyingElapsedMs(nowMs = Date.now()) {
    if (!serverState || serverState.phase !== 'flying') return serverState?.elapsedMs || 0;
    const clockElapsed = Math.max(0, nowMs - flightClockStartClientMs);
    maxFlyingElapsedMs = Math.max(maxFlyingElapsedMs, serverState.elapsedMs || 0, clockElapsed);
    return maxFlyingElapsedMs;
  }

  function getInterpolatedMultiplier(nowMs = Date.now()) {
    if (!serverState) return 1.0;
    if (serverState.phase === 'betting') return 1.0;
    if (serverState.phase === 'crashed') return serverState.crashedAt || serverState.multiplier || 1.0;
    const effectiveElapsed = getCurrentFlyingElapsedMs(nowMs);
    const est = Math.floor(Math.exp(MULTIPLIER_GROWTH_RATE * effectiveElapsed) * 100) / 100;
    return Math.max(serverState.multiplier || 1.0, est);
  }

  async function placeBet(slot) {
    const amount = getStake(slot);
    const autoCashout = getAutoCashout(slot);
    try {
      const res = await fetch('/api/aviator/bet', {
        method: 'POST',
        headers: apiHeaders(),
        body: JSON.stringify({ slot, amount, autoCashout, token: authToken }),
      });
      const json = await res.json();
      if (!res.ok || !json.ok) {
        showError(json.error || 'Could not place bet');
        return;
      }
      applyState(json.state);
    } catch {
      showError('Network error placing bet');
    }
  }

  async function cancelBet(slot) {
    try {
      const res = await fetch('/api/aviator/cancel', {
        method: 'POST',
        headers: apiHeaders(),
        body: JSON.stringify({ slot, token: authToken }),
      });
      const json = await res.json();
      if (!res.ok || !json.ok) {
        showError(json.error || 'Could not cancel bet');
        return;
      }
      applyState(json.state);
    } catch {
      showError('Network error cancelling bet');
    }
  }

  async function cashOut(slot) {
    try {
      const res = await fetch('/api/aviator/cashout', {
        method: 'POST',
        headers: apiHeaders(),
        body: JSON.stringify({ slot, token: authToken }),
      });
      const json = await res.json();
      if (!res.ok || !json.ok) {
        showError(json.error || 'Could not cash out');
        return;
      }
      showWinToast(json.multiplier, json.payout);
      applyState(json.state);
    } catch {
      showError('Network error cashing out');
    }
  }

  function applyState(nextState, syncMidMs = Date.now()) {
    if (!nextState) return;
    if (nextState.user && nextState.user.requiresDeposit) {
      window.location.replace('/#/wallet/Recharge?depositRequired=1');
      return;
    }
    if (serverState) {
      if (nextState.roundId < serverState.roundId) return;
      if (
        nextState.roundId === serverState.roundId &&
        (PHASE_ORDER[nextState.phase] ?? 0) < (PHASE_ORDER[serverState.phase] ?? 0)
      ) {
        return;
      }
    }

    const prevPhase = lastPhase;
    serverState = nextState;
    lastSyncTimeMs = syncMidMs;

    if (nextState.phase === 'betting') {
      const targetEnd = syncMidMs + Math.max(0, nextState.bettingRemainingMs ?? 0);
      if (clockRoundId !== nextState.roundId || clockPhase !== 'betting') {
        clockRoundId = nextState.roundId;
        clockPhase = 'betting';
        bettingEndClientMs = targetEnd;
        maxFlyingElapsedMs = 0;
      } else {
        const drift = targetEnd - bettingEndClientMs;
        if (Math.abs(drift) > 900) bettingEndClientMs = targetEnd;
        else bettingEndClientMs += drift * 0.25;
      }
    } else if (nextState.phase === 'flying') {
      const serverElapsed = Math.max(0, nextState.elapsedMs || 0);
      const targetStart = syncMidMs - serverElapsed;
      if (clockRoundId !== nextState.roundId || clockPhase !== 'flying') {
        clockRoundId = nextState.roundId;
        clockPhase = 'flying';
        flightClockStartClientMs = targetStart;
        maxFlyingElapsedMs = serverElapsed;
      } else {
        const drift = targetStart - flightClockStartClientMs;
        if (Math.abs(drift) > 900) flightClockStartClientMs = targetStart;
        else flightClockStartClientMs += drift * 0.2;
        if (serverElapsed > maxFlyingElapsedMs) maxFlyingElapsedMs = serverElapsed;
      }
    } else {
      clockRoundId = nextState.roundId;
      clockPhase = 'crashed';
    }

    document.body.setAttribute('data-phase', nextState.phase);
    if (fairRoundIdEl) fairRoundIdEl.textContent = `#${nextState.roundId}`;
    if (walletBalanceEl && typeof nextState.balance === 'number') {
      walletBalanceEl.textContent = formatMoney(nextState.balance);
    }
    syncStakeInputLimits();

    if (prevPhase !== nextState.phase) {
      if (nextState.phase === 'flying') {
        playSfx(audioStart);
      } else if (nextState.phase === 'crashed') {
        crashFlyAwayStartMs = Date.now();
        playSfx(audioCrash);
      }
      lastPhase = nextState.phase;
    }

    // Check newly auto-cashed bets for toast
    for (const b of nextState.myActiveBets || []) {
      if (b.status === 'cashed' && !shownCashoutIds.has(b.id)) {
        shownCashoutIds.add(b.id);
        showWinToast(b.cashoutMultiplier, b.payout);
      }
    }

    // Handle Auto Bet when a new betting round opens
    if (nextState.phase === 'betting' && nextState.roundId !== lastRoundId) {
      lastRoundId = nextState.roundId;
      [0, 1].forEach((slot) => {
        const autoCheck = document.getElementById(`autoBetCheck${slot}`);
        const hasActive = (nextState.myActiveBets || []).some((b) => b.slot === slot && b.status === 'active');
        if (autoCheck?.checked && !hasActive && autoBetQueuedRound[slot] !== nextState.roundId) {
          autoBetQueuedRound[slot] = nextState.roundId;
          placeBet(slot);
        }
      });
    }

    renderHistory(nextState.history || []);
    renderBetsList(nextState);
    updateBetButtonLabels(getInterpolatedMultiplier());
  }

  function renderHistory(history) {
    if (!historyStrip) return;
    const topItems = history.slice(0, 22);
    historyStrip.innerHTML = topItems
      .map((r) => `<span class="av-hist-item ${pillClass(r.crashMultiplier)}">${Number(r.crashMultiplier).toFixed(2)}x</span>`)
      .join('');

    if (historyDropdownGrid) {
      historyDropdownGrid.innerHTML = history
        .slice(0, 36)
        .map((r) => `<span class="av-hist-pill ${pillClass(r.crashMultiplier)}">${Number(r.crashMultiplier).toFixed(2)}x</span>`)
        .join('');
    }
  }

  function escapeHtml(str) {
    return String(str || '').replace(/[&<>"']/g, (ch) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[ch]));
  }

  function renderBetsList(state) {
    if (!betsListContainer) return;
    const allBets = state.allBets || [];
    const totalCount = state.totalBetsCount || allBets.length || 0;
    const cashedCount = allBets.filter((b) => b.cashedOut).length;
    const totalWinPkr = allBets.reduce((acc, b) => acc + (b.cashedOut ? Number(b.payout || 0) : 0), 0);
    const cashedRatio = totalCount > 0 ? Math.min(100, Math.round((cashedCount / totalCount) * 100)) : 0;

    if (cashedFractionEl) cashedFractionEl.textContent = `${cashedCount}/${totalCount}`;
    if (totalBetsAmountEl) totalBetsAmountEl.textContent = formatMoney(totalWinPkr);
    if (stagePlayersCountEl) stagePlayersCountEl.textContent = String(totalCount);
    if (cashedProgressFillEl) {
      cashedProgressFillEl.style.width = `${cashedRatio}%`;
    }

    let rows = [];
    if (activeTab === 'all') {
      rows = allBets.map((r) => ({
        name: r.userName,
        avatar: r.avatar,
        amount: r.amount,
        mult: r.cashoutMultiplier,
        payout: r.payout,
        cls: r.cashedOut ? 'cashed' : '',
      }));
    } else if (activeTab === 'my') {
      const active = (state.myActiveBets || []).filter((b) => b.status === 'active').map((b) => ({
        name: `Round #${b.roundId}`,
        avatar: b.avatar,
        amount: b.amount,
        mult: null,
        payout: 0,
        cls: '',
      }));
      const past = (state.myHistory || []).map((h) => ({
        name: `Round #${h.roundId}`,
        avatar: h.avatar,
        amount: h.amount,
        mult: h.cashoutMultiplier,
        payout: h.payout,
        cls: h.status === 'cashed' ? 'cashed' : 'lost',
      }));
      rows = [...active, ...past];
    } else {
      rows = (state.topWins || []).map((t) => ({
        name: t.userName,
        avatar: t.avatar,
        amount: t.amount,
        mult: t.cashoutMultiplier,
        payout: t.payout,
        cls: 'cashed',
      }));
    }

    if (rows.length === 0) {
      betsListContainer.innerHTML = `<div class="av-empty-bets">${activeTab === 'my' ? 'Place a bet to track your Aviator history here.' : 'Waiting for players to join the round.'}</div>`;
      return;
    }

    betsListContainer.innerHTML = rows
      .map((r) => {
        const multHtml = r.mult
          ? `<span class="av-mult-tag ${pillClass(r.mult)}">${Number(r.mult).toFixed(2)}x</span>`
          : '—';
        const payHtml = r.payout > 0 ? `${Number(r.payout).toFixed(2)}` : '—';
        return `
          <div class="av-bet-row ${r.cls}">
            <div class="av-bet-user">
              <img src="${escapeHtml(r.avatar || '/aviator/images/avtar/av-1.png')}" alt="" class="av-bet-avatar" />
              <span class="av-bet-name">${escapeHtml(r.name)}</span>
            </div>
            <div class="av-bet-val">${Number(r.amount).toFixed(2)}</div>
            <div class="av-bet-mult">${multHtml}</div>
            <div class="av-bet-payout">${payHtml}</div>
          </div>
        `;
      })
      .join('');
  }

  function updateBetButtonLabels(mult) {
    if (!serverState) return;
    [0, 1].forEach((slot) => {
      const btn = document.getElementById(`actionBtn${slot}`);
      if (!btn) return;
      const titleEl = btn.querySelector('.av-btn-title');
      const subEl = btn.querySelector('.av-btn-sub');

      const activeBet = (serverState.myActiveBets || []).find((b) => b.slot === slot && b.status === 'active');
      const queuedBet = (serverState.myQueuedBets || []).find((b) => b.slot === slot);

      btn.classList.remove('state-bet', 'state-cancel', 'state-cashout');

      if (serverState.phase === 'flying' && activeBet) {
        btn.classList.add('state-cashout');
        titleEl.textContent = 'Cash Out';
        subEl.innerHTML = `${(activeBet.amount * mult).toFixed(2)} <span class="av-btn-cur">INR</span>`;
        btn.dataset.action = 'cashout';
      } else if (queuedBet) {
        btn.classList.add('state-cancel');
        titleEl.textContent = 'Cancel';
        subEl.textContent = 'Waiting for next round';
        btn.dataset.action = 'cancel';
      } else if (serverState.phase === 'betting' && activeBet) {
        btn.classList.add('state-cancel');
        titleEl.textContent = 'Cancel';
        subEl.innerHTML = `${activeBet.amount.toFixed(2)} <span class="av-btn-cur">INR</span>`;
        btn.dataset.action = 'cancel';
      } else {
        btn.classList.add('state-bet');
        titleEl.textContent = 'Bet';
        subEl.innerHTML = `${getStake(slot).toFixed(2)} <span class="av-btn-cur">INR</span>`;
        btn.dataset.action = 'bet';
      }
    });
  }

  // ==================== SPRIBE FLIGHT CANVAS ENGINE ====================
  function resizeCanvas() {
    if (!canvas || !stageBoard) return;
    const rect = stageBoard.getBoundingClientRect();
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    canvas.width = Math.max(300, Math.floor(rect.width * dpr));
    canvas.height = Math.max(200, Math.floor(rect.height * dpr));
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  }

  function smoothstep(edge0, edge1, x) {
    const t = Math.max(0, Math.min(1, (x - edge0) / (edge1 - edge0)));
    return t * t * (3 - 2 * t);
  }

  // Draw the authentic 4-frame red Spribe Aviator plane with curve-anchored tail offset
  function drawSpribePlane(anchorX, anchorY, angleRad, w, h, nowMs, frameMs) {
    const frameIdx = Math.floor(nowMs / frameMs) % planeFrames.length;
    const bitmap = planeFrameBitmaps[frameIdx];
    const svgFrame = planeFrames[frameIdx];

    ctx.save();
    ctx.translate(anchorX, anchorY);
    ctx.rotate(angleRad);

    // Anchor lower rear fuselage right onto the curve tip
    const drawX = -w * 0.14;
    const drawY = -h * 0.88;

    if (bitmap) {
      ctx.drawImage(bitmap, drawX, drawY, w, h);
    } else if (svgFrame && svgFrame.complete && svgFrame.naturalWidth > 0) {
      ctx.drawImage(svgFrame, drawX, drawY, w, h);
    } else if (planeFallbackImg.complete && planeFallbackImg.naturalWidth > 0) {
      const f = Math.floor(nowMs / 85) % 2;
      const fw = planeFallbackImg.naturalWidth / 2;
      const fh = planeFallbackImg.naturalHeight;
      ctx.drawImage(planeFallbackImg, f * fw, 0, fw, fh, drawX, drawY, w, h);
    } else {
      ctx.fillStyle = '#E50539';
      ctx.beginPath();
      ctx.moveTo(0, 0);
      ctx.lineTo(w * 0.82, -h * 0.42);
      ctx.lineTo(w * 0.14, -h * 0.52);
      ctx.closePath();
      ctx.fill();
    }

    ctx.restore();
  }

  function drawAxes(w, h, elapsedSec, isFlying) {
    const padLeft = 24;
    const padBottom = 18;
    ctx.save();

    ctx.strokeStyle = 'rgba(255, 255, 255, 0.08)';
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.moveTo(padLeft, 0);
    ctx.lineTo(padLeft, h - padBottom);
    ctx.lineTo(w, h - padBottom);
    ctx.stroke();

    const xCount = w < 520 ? 7 : 10;
    const yCount = h < 270 ? 5 : 7;
    const xSpan = w - padLeft;
    const ySpan = h - padBottom;
    const xSpacing = xSpan / xCount;
    const ySpacing = ySpan / yCount;

    const speedFactor = isFlying ? 1 + Math.min(1.6, elapsedSec * 0.08) : 0;
    const xShift = isFlying ? (elapsedSec * 34 * speedFactor) % xSpacing : 0;
    const yShift = isFlying ? (elapsedSec * 22 * speedFactor) % ySpacing : 0;

    ctx.fillStyle = 'rgba(255, 255, 255, 0.6)';
    for (let i = 0; i <= xCount; i++) {
      const px = padLeft + i * xSpacing - xShift;
      if (px > padLeft + 4 && px < w - 6) {
        ctx.beginPath();
        ctx.arc(px, h - padBottom / 2, 1.8, 0, Math.PI * 2);
        ctx.fill();
      }
    }

    ctx.fillStyle = '#34b4ff';
    for (let j = 0; j <= yCount; j++) {
      const py = h - padBottom - j * ySpacing + yShift;
      if (py > 10 && py < h - padBottom - 4) {
        ctx.beginPath();
        ctx.arc(padLeft / 2, py, 1.9, 0, Math.PI * 2);
        ctx.fill();
      }
    }

    ctx.restore();
  }

  function drawSunburst(cx, cy, w, h, nowMs) {
    const rayCount = 28;
    const radius = Math.hypot(w, h) * 1.3;
    const rot = animationEnabled ? ((nowMs / 1000) * 0.12) % (Math.PI * 2) : 0;
    const step = (Math.PI * 2) / rayCount;

    ctx.save();
    ctx.translate(cx, cy);
    ctx.rotate(rot);
    ctx.fillStyle = 'rgba(255, 255, 255, 0.05)';
    for (let i = 0; i < rayCount; i++) {
      const a0 = i * step;
      const a1 = a0 + step * 0.44;
      ctx.beginPath();
      ctx.moveTo(0, 0);
      ctx.lineTo(Math.cos(a0) * radius, Math.sin(a0) * radius);
      ctx.lineTo(Math.cos(a1) * radius, Math.sin(a1) * radius);
      ctx.closePath();
      ctx.fill();
    }
    ctx.restore();
  }

  function renderFrame() {
    requestAnimationFrame(renderFrame);
    if (!stageBoard || !ctx) return;

    const rect = stageBoard.getBoundingClientRect();
    const w = rect.width;
    const h = rect.height;
    if (!w || !h) return;
    ctx.clearRect(0, 0, w, h);

    const nowMs = Date.now();
    const phase = serverState?.phase || 'betting';
    const padLeft = 24;
    const padBottom = 18;
    const x0 = padLeft;
    const y0 = h - padBottom;
    const planeW = w < 520 ? 94 : Math.min(142, Math.max(114, w * 0.14));
    const planeH = planeW * (74 / 150);

    // Sunburst centered right at bottom-left corner like official Spribe
    drawSunburst(0, h, w, h, nowMs);

    if (phase === 'betting') {
      waitingOverlay.classList.remove('hidden');
      multiplierOverlay.classList.add('hidden');
      flewAwayLabel.classList.add('hidden');
      document.body.setAttribute('data-tier', 'blue');

      const totalMs = serverState?.bettingDurationMs || 5000;
      const remMs = serverState ? Math.max(0, Math.min(totalMs, bettingEndClientMs - nowMs)) : totalMs;
      const pct = Math.max(0, Math.min(100, (remMs / totalMs) * 100));
      waitingProgress.style.width = `${pct.toFixed(1)}%`;
      if (waitingCountdown) waitingCountdown.textContent = `Next flight in ${(remMs / 1000).toFixed(1)}s`;

      // Red Spribe plane parked cleanly in bottom-left corner ready for takeoff (matches screenshot)
      if (animationEnabled) {
        const idleBob = Math.sin(nowMs / 320) * 1.4;
        const idleW = w < 520 ? 96 : Math.min(130, planeW * 0.94);
        const idleH = idleW * (74 / 150);
        drawSpribePlane(22, h - 12 + idleBob, 0.01, idleW, idleH, nowMs, 95);
      }
      return;
    }

    waitingOverlay.classList.add('hidden');
    multiplierOverlay.classList.remove('hidden');

    const mult = getInterpolatedMultiplier(nowMs);
    multiplierDisplay.textContent = `${mult.toFixed(2)}x`;
    document.body.setAttribute('data-tier', pillClass(mult));
    updateBetButtonLabels(mult);

    if (phase === 'flying') {
      flewAwayLabel.classList.add('hidden');
      const elapsedSec = getCurrentFlyingElapsedMs(nowMs) / 1000;
      drawAxes(w, h, elapsedSec, animationEnabled);

      if (!animationEnabled) return;

      // Smooth Spribe takeoff curve into cruise hover/bobbing
      const climbT = Math.min(1, elapsedSec / 4.2);
      const easedX = 1 - Math.pow(1 - climbT, 2.2);
      const easedY = Math.pow(climbT, 1.35) * (1 - 0.12 * (1 - climbT));

      const cruiseAnchorX = x0 + (w - padLeft - planeW * 0.92) * 0.84;
      const cruiseAnchorY = Math.max(planeH * 0.95 + 14, y0 - (h - padBottom - planeH * 0.95) * 0.78);

      const hoverBlend = smoothstep(2.4, 4.5, elapsedSec);
      const hoverPhase = Math.max(0, elapsedSec - 2.4);
      const bobAmpX = Math.min(28, w * 0.032);
      const bobAmpY = Math.min(24, h * 0.085);
      const waveX = hoverBlend * (Math.sin(hoverPhase * 1.15) * bobAmpX);
      const waveY = hoverBlend * (Math.sin(hoverPhase * 1.85) * bobAmpY + Math.cos(hoverPhase * 0.95) * (bobAmpY * 0.35));

      const targetX = x0 + (cruiseAnchorX - x0) * easedX + waveX;
      const targetY = y0 - (y0 - cruiseAnchorY) * easedY + waveY;

      const cpX = x0 + (targetX - x0) * 0.56;
      const cpY = y0 - Math.max(2, (y0 - targetY) * 0.08);

      const areaGrad = ctx.createLinearGradient(0, targetY, 0, y0);
      areaGrad.addColorStop(0, 'rgba(229, 5, 57, 0.48)');
      areaGrad.addColorStop(0.55, 'rgba(205, 5, 48, 0.24)');
      areaGrad.addColorStop(1, 'rgba(120, 2, 22, 0.04)');

      ctx.save();
      ctx.beginPath();
      ctx.moveTo(x0, y0);
      ctx.quadraticCurveTo(cpX, cpY, targetX, targetY);
      ctx.lineTo(targetX, y0);
      ctx.closePath();
      ctx.fillStyle = areaGrad;
      ctx.fill();

      ctx.beginPath();
      ctx.moveTo(x0, y0);
      ctx.quadraticCurveTo(cpX, cpY, targetX, targetY);
      ctx.lineWidth = 9;
      ctx.lineCap = 'round';
      ctx.strokeStyle = 'rgba(229, 5, 57, 0.28)';
      ctx.stroke();

      ctx.beginPath();
      ctx.moveTo(x0, y0);
      ctx.quadraticCurveTo(cpX, cpY, targetX, targetY);
      ctx.lineWidth = 3.8;
      ctx.lineCap = 'round';
      ctx.strokeStyle = '#E50539';
      ctx.stroke();
      ctx.restore();

      const hoverSlope = hoverBlend * (Math.cos(hoverPhase * 1.85) * 0.045);
      const climbPitch = (1 - hoverBlend) * (-0.06 * (1 - climbT * 0.4));
      const angle = climbPitch + hoverSlope;

      lastPlaneX = targetX;
      lastPlaneY = targetY;
      lastPlaneAngle = angle;

      drawSpribePlane(targetX, targetY, angle, planeW, planeH, nowMs, 52);
    } else {
      flewAwayLabel.classList.remove('hidden');
      drawAxes(w, h, 0, false);

      if (!animationEnabled) return;

      const flyElapsed = Math.max(0, (nowMs - crashFlyAwayStartMs) / 1000);
      if (flyElapsed < 0.95) {
        const startX = lastPlaneX || w * 0.58;
        const startY = lastPlaneY || h * 0.42;
        const accel = flyElapsed + flyElapsed * flyElapsed * 1.85;
        const px = startX + accel * (w * 0.85);
        const py = startY - accel * (h * 0.65);
        const flyAngle = (lastPlaneAngle || -0.04) - Math.min(0.24, flyElapsed * 0.35);
        drawSpribePlane(px, py, flyAngle, planeW, planeH, nowMs, 40);
      }
    }
  }

  async function pollState() {
    if (pollInFlight) return;
    pollInFlight = true;
    const mySeq = ++pollSeqCounter;
    const reqStartMs = Date.now();
    const controller = typeof AbortController !== 'undefined' ? new AbortController() : null;
    const abortTimer = controller ? setTimeout(() => controller.abort(), 5000) : null;
    try {
      const qs = authToken ? `?token=${encodeURIComponent(authToken)}` : '';
      const res = await fetch(`/api/aviator/state${qs}`, {
        headers: authToken ? { Authorization: `Bearer ${authToken}` } : {},
        cache: 'no-store',
        signal: controller ? controller.signal : undefined,
      });
      if (res.ok) {
        const json = await res.json();
        const respEndMs = Date.now();
        if (json && json.user && json.user.requiresDeposit) {
          window.location.replace('/#/wallet/Recharge?depositRequired=1');
          return;
        }
        if (json.ok && mySeq > latestAppliedPollSeq) {
          latestAppliedPollSeq = mySeq;
          const rtt = Math.max(0, respEndMs - reqStartMs);
          const syncMidMs = reqStartMs + Math.min(rtt, 600) * 0.5;
          applyState(json, syncMidMs);
        }
      }
    } catch {
      // Retry next interval
    } finally {
      if (abortTimer) clearTimeout(abortTimer);
      pollInFlight = false;
    }
  }

  // ==================== UI & MENU EVENT BINDINGS ====================
  function syncSoundUi() {
    document.getElementById('soundIconOn')?.classList.toggle('hidden', !soundEnabled);
    document.getElementById('soundIconOff')?.classList.toggle('hidden', soundEnabled);
    document.getElementById('soundToggleBtn')?.classList.toggle('muted', !soundEnabled);
    const menuCheck = document.getElementById('menuSoundToggle');
    if (menuCheck) menuCheck.checked = soundEnabled;
  }

  document.getElementById('soundToggleBtn')?.addEventListener('click', () => {
    soundEnabled = !soundEnabled;
    syncSoundUi();
  });

  document.getElementById('menuSoundToggle')?.addEventListener('change', (e) => {
    soundEnabled = Boolean(e.target.checked);
    syncSoundUi();
  });

  document.getElementById('menuAnimToggle')?.addEventListener('change', (e) => {
    animationEnabled = Boolean(e.target.checked);
    document.body.classList.toggle('anim-paused', !animationEnabled);
  });

  // Hamburger Menu Dropdown
  const menuToggleBtn = document.getElementById('menuToggleBtn');
  const menuDropdown = document.getElementById('menuDropdown');
  menuToggleBtn?.addEventListener('click', (e) => {
    e.stopPropagation();
    const isHidden = menuDropdown?.classList.toggle('hidden');
    menuToggleBtn.setAttribute('aria-expanded', String(!isHidden));
  });
  document.addEventListener('click', (e) => {
    if (menuDropdown && !menuDropdown.classList.contains('hidden')) {
      if (!menuDropdown.contains(e.target) && e.target !== menuToggleBtn) {
        menuDropdown.classList.add('hidden');
        menuToggleBtn?.setAttribute('aria-expanded', 'false');
      }
    }
  });

  // How to Play Modal
  function openHowToModal() {
    menuDropdown?.classList.add('hidden');
    document.getElementById('howToPlayModal')?.classList.remove('hidden');
  }
  document.getElementById('howToPlayBtn')?.addEventListener('click', openHowToModal);
  document.getElementById('menuRulesBtn')?.addEventListener('click', openHowToModal);
  document.getElementById('closeHowToBtn')?.addEventListener('click', () => {
    document.getElementById('howToPlayModal')?.classList.add('hidden');
  });
  document.getElementById('howToPlayModal')?.addEventListener('click', (e) => {
    if (e.target === e.currentTarget) e.currentTarget.classList.add('hidden');
  });

  // Provably Fair Modal
  function openFairModal() {
    menuDropdown?.classList.add('hidden');
    document.getElementById('fairModal')?.classList.remove('hidden');
  }
  document.getElementById('menuFairBtn')?.addEventListener('click', openFairModal);
  document.getElementById('fairFooterBtn')?.addEventListener('click', openFairModal);
  document.getElementById('closeFairBtn')?.addEventListener('click', () => {
    document.getElementById('fairModal')?.classList.add('hidden');
  });
  document.getElementById('fairModal')?.addEventListener('click', (e) => {
    if (e.target === e.currentTarget) e.currentTarget.classList.add('hidden');
  });

  // Round History Dropdown
  document.getElementById('historyExpandBtn')?.addEventListener('click', () => {
    historyDropdown?.classList.toggle('hidden');
  });
  document.getElementById('historyCloseBtn')?.addEventListener('click', () => {
    historyDropdown?.classList.add('hidden');
  });

  // Sidebar Tabs
  document.querySelectorAll('.av-tab').forEach((btn) => {
    btn.addEventListener('click', () => {
      document.querySelectorAll('.av-tab').forEach((b) => {
        b.classList.remove('active');
        b.setAttribute('aria-selected', 'false');
      });
      btn.classList.add('active');
      btn.setAttribute('aria-selected', 'true');
      activeTab = btn.dataset.tab || 'all';
      if (serverState) renderBetsList(serverState);
    });
  });

  // Bet / Auto Mode Tabs
  document.querySelectorAll('.av-mode-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      const slot = Number(btn.dataset.slot);
      const mode = btn.dataset.mode;
      document.querySelectorAll(`.av-mode-btn[data-slot="${slot}"]`).forEach((b) => b.classList.remove('active'));
      btn.classList.add('active');
      document.getElementById(`autoRow${slot}`)?.classList.toggle('hidden', mode !== 'auto');
    });
  });

  // Stake Stepper & Quick Stake Chips
  document.querySelectorAll('.av-step-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      const slot = Number(btn.dataset.slot);
      const delta = Number(btn.dataset.step);
      setStake(slot, getStake(slot) + delta);
    });
  });

  document.querySelectorAll('.av-chip').forEach((btn) => {
    btn.addEventListener('click', () => {
      const slot = Number(btn.dataset.slot);
      setStake(slot, Number(btn.dataset.amount));
    });
  });

  [0, 1].forEach((slot) => {
    document.getElementById(`stakeInput${slot}`)?.addEventListener('input', () => {
      updateBetButtonLabels(getInterpolatedMultiplier());
    });
    document.getElementById(`actionBtn${slot}`)?.addEventListener('click', (e) => {
      const action = e.currentTarget.dataset.action || 'bet';
      if (action === 'cashout') cashOut(slot);
      else if (action === 'cancel') cancelBet(slot);
      else placeBet(slot);
    });
  });

  // Toggle Second Bet Panel (+ / -)
  document.getElementById('toggleExtraPanelBtn')?.addEventListener('click', () => {
    document.getElementById('betPanel1')?.classList.remove('hidden');
    document.getElementById('toggleExtraPanelBtn')?.classList.add('hidden');
    betControlsContainer?.classList.add('two-panels');
    setTimeout(resizeCanvas, 20);
  });
  document.getElementById('removeExtraPanelBtn')?.addEventListener('click', () => {
    document.getElementById('betPanel1')?.classList.add('hidden');
    document.getElementById('toggleExtraPanelBtn')?.classList.remove('hidden');
    betControlsContainer?.classList.remove('two-panels');
    setTimeout(resizeCanvas, 20);
  });

  window.addEventListener('resize', resizeCanvas);
  if (typeof ResizeObserver !== 'undefined' && stageBoard) {
    new ResizeObserver(() => resizeCanvas()).observe(stageBoard);
  }
  document.addEventListener('visibilitychange', () => {
    if (!document.hidden) pollState();
  });
  resizeCanvas();
  pollState();
  setInterval(pollState, 450);
  requestAnimationFrame(renderFrame);
})();
