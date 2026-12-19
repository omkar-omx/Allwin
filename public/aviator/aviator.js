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

  // Reliable Audio & Flight-Only Aviator Background Music Engine
  let soundEnabled = true;
  let musicEnabled = true;
  let animationEnabled = true;

  const SFX_URLS = {
    start: '/aviator/audio/game-start.mp3',
    crash: '/aviator/audio/plane-crash.mp3',
    cashout: '/aviator/audio/cashout.mp3',
  };
  const BGM_URL = '/aviator/audio/bgm.mp3';
  const fallbackAudioEls = {};
  Object.entries(SFX_URLS).forEach(([key, url]) => {
    const a = new Audio(url);
    a.volume = 0.56;
    a.preload = 'auto';
    fallbackAudioEls[key] = a;
  });
  const bgmFallbackEl = new Audio(BGM_URL);
  bgmFallbackEl.loop = true;
  bgmFallbackEl.volume = 0.28;
  bgmFallbackEl.preload = 'auto';

  let audioCtx = null;
  let sfxGain = null;
  let bgmGain = null;
  const decodedSfx = {};
  let decodedBgm = null;
  let audioPreloadStarted = false;
  let htmlAudioUnlocked = false;
  let bgmSource = null;
  let bgmStartedCtxTime = 0;
  let bgmStartedOffsetSec = 0;
  let bgmPausedAtSec = 0;
  let bgmFadeStopTimer = null;

  function isFlightBgmActive() {
    return Boolean(
      soundEnabled &&
        musicEnabled &&
        !document.hidden &&
        typeof serverState !== 'undefined' &&
        serverState &&
        serverState.phase === 'flying'
    );
  }

  function ensureAudioContext() {
    if (audioCtx) return audioCtx;
    const AudioCtx = window.AudioContext || window.webkitAudioContext;
    if (!AudioCtx) return null;
    try {
      audioCtx = new AudioCtx();
      sfxGain = audioCtx.createGain();
      sfxGain.gain.value = 0.64;
      sfxGain.connect(audioCtx.destination);
      bgmGain = audioCtx.createGain();
      bgmGain.gain.value = 0;
      bgmGain.connect(audioCtx.destination);
    } catch {
      audioCtx = null;
    }
    return audioCtx;
  }

  function preloadAudioBuffers() {
    if (audioPreloadStarted) return;
    const ctxAudio = ensureAudioContext();
    if (!ctxAudio) return;
    audioPreloadStarted = true;
    Object.entries(SFX_URLS).forEach(([key, url]) => {
      fetch(url)
        .then((res) => (res.ok ? res.arrayBuffer() : null))
        .then((buf) => (buf ? ctxAudio.decodeAudioData(buf) : null))
        .then((decoded) => {
          if (decoded) decodedSfx[key] = decoded;
        })
        .catch(() => {
          // Keep HTML5 audio fallback cleanly
        });
    });
    fetch(BGM_URL)
      .then((res) => (res.ok ? res.arrayBuffer() : null))
      .then((buf) => (buf ? ctxAudio.decodeAudioData(buf) : null))
      .then((decoded) => {
        if (!decoded) return;
        decodedBgm = decoded;
        if (isFlightBgmActive()) {
          if (!bgmFallbackEl.paused && Number.isFinite(bgmFallbackEl.currentTime)) {
            bgmPausedAtSec = bgmFallbackEl.currentTime % decoded.duration;
          }
          try {
            bgmFallbackEl.pause();
          } catch {
            // Ignore
          }
          syncBgmPlayback();
        }
      })
      .catch(() => {
        // Keep bgmFallbackEl cleanly
      });
  }

  function stopBgmSourceImmediate(saveOffset = true) {
    clearTimeout(bgmFadeStopTimer);
    bgmFadeStopTimer = null;
    const active = bgmSource;
    if (!active) return;
    bgmSource = null;
    if (saveOffset && audioCtx && decodedBgm && decodedBgm.duration > 0) {
      const elapsed = Math.max(0, audioCtx.currentTime - bgmStartedCtxTime);
      bgmPausedAtSec = (bgmStartedOffsetSec + elapsed) % decodedBgm.duration;
    }
    try {
      active.stop(0);
    } catch {
      // Ignore already stopped
    }
  }

  function syncBgmPlayback() {
    const shouldPlay = isFlightBgmActive();
    if (!shouldPlay) {
      if (bgmGain && audioCtx) {
        try {
          bgmGain.gain.cancelScheduledValues(audioCtx.currentTime);
          bgmGain.gain.setTargetAtTime(0.0001, audioCtx.currentTime, 0.045);
        } catch {
          // Ignore teardown timing
        }
      }
      if (bgmSource) {
        const fadingSrc = bgmSource;
        bgmSource = null;
        if (audioCtx && decodedBgm && decodedBgm.duration > 0) {
          const elapsed = Math.max(0, audioCtx.currentTime - bgmStartedCtxTime);
          bgmPausedAtSec = (bgmStartedOffsetSec + elapsed) % decodedBgm.duration;
        }
        clearTimeout(bgmFadeStopTimer);
        bgmFadeStopTimer = setTimeout(() => {
          try {
            fadingSrc.stop(0);
          } catch {
            // Ignore
          }
        }, 140);
      }
      if (!bgmFallbackEl.paused) {
        try {
          if (Number.isFinite(bgmFallbackEl.currentTime)) {
            bgmPausedAtSec = bgmFallbackEl.currentTime;
          }
          bgmFallbackEl.pause();
        } catch {
          // Ignore
        }
      }
      return;
    }

    if (audioCtx && audioCtx.state === 'running' && decodedBgm) {
      if (!bgmFallbackEl.paused) {
        try {
          if (Number.isFinite(bgmFallbackEl.currentTime) && decodedBgm.duration > 0) {
            bgmPausedAtSec = bgmFallbackEl.currentTime % decodedBgm.duration;
          }
          bgmFallbackEl.pause();
        } catch {
          // Ignore
        }
      }
      if (!bgmSource) {
        clearTimeout(bgmFadeStopTimer);
        bgmFadeStopTimer = null;
        const dur = Math.max(0.1, decodedBgm.duration || 1);
        const offset = ((bgmPausedAtSec % dur) + dur) % dur;
        const src = audioCtx.createBufferSource();
        src.buffer = decodedBgm;
        src.loop = true;
        src.connect(bgmGain);
        if (bgmGain) {
          try {
            bgmGain.gain.cancelScheduledValues(audioCtx.currentTime);
            bgmGain.gain.setValueAtTime(0.001, audioCtx.currentTime);
            bgmGain.gain.setTargetAtTime(0.30, audioCtx.currentTime, 0.08);
          } catch {
            // Ignore
          }
        }
        src.start(0, offset);
        bgmSource = src;
        bgmStartedCtxTime = audioCtx.currentTime;
        bgmStartedOffsetSec = offset;
      } else if (bgmGain) {
        try {
          bgmGain.gain.setTargetAtTime(0.30, audioCtx.currentTime, 0.06);
        } catch {
          // Ignore
        }
      }
      return;
    }

    // Smooth fallback if decodedBgm is still loading during the very first flight
    try {
      bgmFallbackEl.muted = false;
      bgmFallbackEl.volume = 0.28;
      if (bgmPausedAtSec > 0 && Number.isFinite(bgmFallbackEl.duration) && bgmFallbackEl.duration > 0) {
        bgmFallbackEl.currentTime = bgmPausedAtSec % bgmFallbackEl.duration;
      }
      const p = bgmFallbackEl.play();
      if (p && typeof p.catch === 'function') p.catch(() => {});
    } catch {
      // Ignore autoplay blocks until user gesture
    }
  }

  function unlockAudioSystem() {
    const ctxAudio = ensureAudioContext();
    if (ctxAudio && ctxAudio.state === 'suspended') {
      ctxAudio.resume().then(() => syncBgmPlayback()).catch(() => {});
    }
    preloadAudioBuffers();
    if (!htmlAudioUnlocked) {
      htmlAudioUnlocked = true;
      Object.values(fallbackAudioEls).forEach((el) => {
        try {
          el.muted = true;
          const p = el.play();
          if (p && typeof p.then === 'function') {
            p.then(() => {
              el.pause();
              el.currentTime = 0;
              el.muted = false;
            }).catch(() => {
              el.muted = false;
            });
          } else {
            el.muted = false;
          }
        } catch {
          el.muted = false;
        }
      });
      if (!isFlightBgmActive() && bgmFallbackEl.paused) {
        try {
          bgmFallbackEl.muted = true;
          const pb = bgmFallbackEl.play();
          if (pb && typeof pb.then === 'function') {
            pb.then(() => {
              if (!isFlightBgmActive()) {
                bgmFallbackEl.pause();
                bgmFallbackEl.currentTime = bgmPausedAtSec || 0;
              }
              bgmFallbackEl.muted = false;
            }).catch(() => {
              bgmFallbackEl.muted = false;
            });
          } else {
            bgmFallbackEl.muted = false;
          }
        } catch {
          bgmFallbackEl.muted = false;
        }
      }
    }
    syncBgmPlayback();
  }

  ['pointerdown', 'touchstart', 'mousedown', 'keydown'].forEach((evtName) => {
    document.addEventListener(evtName, unlockAudioSystem, { capture: true, passive: true });
  });

  function playSfx(key) {
    if (!soundEnabled) return;
    const ctxAudio = ensureAudioContext();
    if (ctxAudio && ctxAudio.state === 'suspended') {
      ctxAudio.resume().catch(() => {});
    }
    if (ctxAudio && ctxAudio.state === 'running' && decodedSfx[key]) {
      try {
        const src = ctxAudio.createBufferSource();
        src.buffer = decodedSfx[key];
        src.connect(sfxGain || ctxAudio.destination);
        src.start(0);
        return;
      } catch {
        // Fall through to HTML5 audio fallback
      }
    }
    const baseEl = fallbackAudioEls[key];
    if (!baseEl) return;
    try {
      // Clone only when already playing so rapid/overlapping cashouts never clip each other
      const player = !baseEl.paused && !baseEl.ended ? baseEl.cloneNode() : baseEl;
      player.volume = baseEl.volume;
      if (player === baseEl) player.currentTime = 0;
      const p = player.play();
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
  const networkErrorBanner = document.getElementById('networkErrorBanner');
  const networkErrorText = document.getElementById('networkErrorText');
  const errorToast = document.getElementById('errorToast');
  const betControlsContainer = document.getElementById('betControls') || document.querySelector('.av-bet-controls');

  // App State
  const PHASE_ORDER = { betting: 0, flying: 1, crashed: 2 };
  const DISPLAY_LAG_MS = 240;
  let serverState = null;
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
  let pollTimer = null;
  let consecutivePollFailures = 0;
  let lastHealthyPollPerfMs = performance.now();
  let networkErrorShown = false;
  let pollSeqCounter = 0;
  let latestAppliedPollSeq = 0;
  let lastAppliedSyncVersion = 0;
  let clockRoundId = 0;
  let clockPhase = 'betting';
  let crashedEnteredPerfMs = 0;
  let visualElapsedMs = 0;
  let lastFlyingMult = 1.0;
  let confirmedServerElapsedMs = 0;
  let confirmedServerPerfMs = 0;
  let bettingRemainingSmoothMs = 5000;
  let confirmedBettingRemainingMs = 5000;
  let bettingConfirmedPerfMs = 0;
  let lastRafPerfMs = performance.now();
  let boardW = 0;
  let boardH = 0;
  let lastRenderedTier = '';
  let lastDisplayedMultText = '';
  let lastWaitPctText = '';
  let lastWaitSecText = '';
  let lastHistoryKey = '';
  let lastBetsKey = '';
  let lastBetsTab = '';
  let lastBetsRoundId = 0;
  const slotBtnCache = [
    { mode: '', amtText: '', curText: '', hasLive: false },
    { mode: '', amtText: '', curText: '', hasLive: false },
  ];
  const slotActionInFlight = [false, false];
  const slotPendingAction = [null, null];
  const slotDesiredQueue = [null, null];
  const slotOptimisticTx = [null, null];
  const optimisticCashoutToastActive = [false, false];
  const lastPointerTriggerPerf = [0, 0];

  function getSlotOptimisticDelta(slot, state) {
    const opt = slotOptimisticTx[slot];
    if (!opt || !state) return 0;
    if (performance.now() - opt.createdPerf > 5000) {
      slotOptimisticTx[slot] = null;
      return 0;
    }
    const activeBet = (state.myActiveBets || []).find((b) => b.slot === slot && b.status === 'active');
    const queuedBet = (state.myQueuedBets || []).find((b) => b.slot === slot);

    if (opt.action === 'bet') {
      if (activeBet || queuedBet) return 0;
      return -opt.amount;
    }
    if (opt.action === 'cancel') {
      if (!activeBet && !queuedBet) return 0;
      return opt.amount;
    }
    if (opt.action === 'cashout') {
      if (!activeBet || activeBet.status !== 'active') return 0;
      return opt.payout;
    }
    return 0;
  }

  function getDisplayBalance(state = serverState) {
    if (!state || typeof state.balance !== 'number') return 0;
    const delta = getSlotOptimisticDelta(0, state) + getSlotOptimisticDelta(1, state);
    return Math.max(0, Math.round((Number(state.balance) + delta) * 100) / 100);
  }

  function renderWalletBalance(state = serverState) {
    if (!walletBalanceEl || !state || typeof state.balance !== 'number') return;
    walletBalanceEl.textContent = formatMoney(getDisplayBalance(state));
  }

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

  function updateNetworkStatus(isError, message) {
    if (!networkErrorBanner) return;
    if (isError) {
      if (networkErrorText) {
        networkErrorText.textContent = message || 'Network connection error';
      }
      if (!networkErrorShown) {
        networkErrorShown = true;
        networkErrorBanner.classList.remove('hidden');
      }
    } else if (networkErrorShown) {
      networkErrorShown = false;
      networkErrorBanner.classList.add('hidden');
    }
  }

  function hideWinToast() {
    clearTimeout(winToastTimer);
    winToast?.classList.add('hidden');
  }

  function updateWinToastQuiet(mult, payout) {
    if (!winToast) return;
    winToastMult.textContent = `${Number(mult).toFixed(2)}x`;
    winToastPayout.textContent = `${Number(payout).toFixed(2)}`;
    winToast.classList.remove('hidden');
    clearTimeout(winToastTimer);
    winToastTimer = setTimeout(() => {
      winToast.classList.add('hidden');
    }, 3200);
  }

  function showWinToast(mult, payout) {
    if (!winToast) return;
    winToastMult.textContent = `${Number(mult).toFixed(2)}x`;
    winToastPayout.textContent = `${Number(payout).toFixed(2)}`;
    winToast.classList.remove('hidden');
    playSfx('cashout');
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

  function advanceRenderClocks(rafPerfMs) {
    const dtMs = Math.min(50, Math.max(0, rafPerfMs - lastRafPerfMs));
    lastRafPerfMs = rafPerfMs;
    if (!serverState) return;
    if (serverState.phase === 'flying') {
      const estServerElapsedNow = confirmedServerElapsedMs + Math.max(0, rafPerfMs - confirmedServerPerfMs);
      const targetVisualElapsed = Math.max(0, estServerElapsedNow - DISPLAY_LAG_MS);
      const diff = targetVisualElapsed - visualElapsedMs;
      let corr = 0;
      if (Math.abs(diff) > 25) {
        corr = Math.max(-dtMs * 0.12, Math.min(dtMs * 0.14, diff * 0.08));
      }
      // Never stall mid-air: keep forward velocity smoothly within [0.88x .. 1.14x]
      const step = Math.max(dtMs * 0.88, dtMs + corr);
      visualElapsedMs += step;
    } else if (serverState.phase === 'betting') {
      const idealRem = Math.max(0, confirmedBettingRemainingMs - Math.max(0, rafPerfMs - bettingConfirmedPerfMs));
      const diff = idealRem - bettingRemainingSmoothMs;
      let corr = 0;
      if (Math.abs(diff) > 30) {
        corr = Math.max(-dtMs * 0.12, Math.min(dtMs * 0.12, diff * 0.15));
      }
      bettingRemainingSmoothMs = Math.max(0, bettingRemainingSmoothMs - dtMs + corr);
    }
  }

  function getCurrentFlyingElapsedMs() {
    if (!serverState || serverState.phase !== 'flying') return serverState?.elapsedMs || 0;
    return visualElapsedMs;
  }

  function getInterpolatedMultiplier() {
    if (!serverState) return 1.0;
    if (serverState.phase === 'betting') return 1.0;
    if (serverState.phase === 'crashed') return serverState.crashedAt || serverState.multiplier || 1.0;
    const est = Math.floor(Math.exp(MULTIPLIER_GROWTH_RATE * getCurrentFlyingElapsedMs()) * 100) / 100;
    lastFlyingMult = Math.max(lastFlyingMult, Math.max(1.0, est));
    return lastFlyingMult;
  }

  function drainDesiredSlotAction(slot) {
    const queued = slotDesiredQueue[slot];
    if (!queued) return;
    slotDesiredQueue[slot] = null;
    if (queued === 'bet') placeBet(slot);
    else if (queued === 'cancel') cancelBet(slot);
    else if (queued === 'cashout') cashOut(slot);
  }

  async function sendSlotAction(slot, endpoint, payload, networkErrMsg, fallbackErrMsg, onSuccess, onError) {
    slotActionInFlight[slot] = true;
    updateBetButtonLabels(getInterpolatedMultiplier());
    const controller = typeof AbortController !== 'undefined' ? new AbortController() : null;
    const abortTimer = controller ? setTimeout(() => controller.abort(), 4500) : null;
    try {
      const res = await fetch(endpoint, {
        method: 'POST',
        headers: apiHeaders(),
        body: JSON.stringify(payload),
        priority: 'high',
        signal: controller ? controller.signal : undefined,
      });
      const json = await res.json();
      slotActionInFlight[slot] = false;
      const hasQueued = Boolean(slotDesiredQueue[slot]);
      if (!res.ok || !json.ok) {
        if (!hasQueued) {
          slotPendingAction[slot] = null;
          slotOptimisticTx[slot] = null;
          renderWalletBalance();
          updateBetButtonLabels(getInterpolatedMultiplier());
        }
        if (onError) onError(json.error || fallbackErrMsg);
        showError(json.error || fallbackErrMsg);
        drainDesiredSlotAction(slot);
        return;
      }
      if (!hasQueued) {
        slotPendingAction[slot] = null;
        slotOptimisticTx[slot] = null;
      }
      if (onSuccess) onSuccess(json);
      latestAppliedPollSeq = ++pollSeqCounter;
      applyState(json.state, 20);
      drainDesiredSlotAction(slot);
    } catch {
      slotActionInFlight[slot] = false;
      const hasQueued = Boolean(slotDesiredQueue[slot]);
      if (!hasQueued) {
        slotPendingAction[slot] = null;
        slotOptimisticTx[slot] = null;
        renderWalletBalance();
        updateBetButtonLabels(getInterpolatedMultiplier());
      }
      if (onError) onError('Network connection error');
      showError('Network connection error');
      updateNetworkStatus(true, 'Network connection error — reconnecting...');
      drainDesiredSlotAction(slot);
    } finally {
      if (abortTimer) clearTimeout(abortTimer);
    }
  }

  async function placeBet(slot) {
    const amount = getStake(slot);
    const { minBet, maxBet } = getBetBounds();
    if (!Number.isFinite(amount) || amount < minBet || amount > maxBet) {
      showError(`Bet amount must be between ${minBet} and ${maxBet}.`);
      return;
    }
    if (
      typeof serverState?.balance === 'number' &&
      !serverState?.user?.requiresDeposit &&
      amount > getDisplayBalance(serverState)
    ) {
      if (slotActionInFlight[slot]) {
        slotDesiredQueue[slot] = null;
      }
      showError('Insufficient balance.');
      return;
    }
    const autoCashout = getAutoCashout(slot);
    const viewPhase = serverState?.phase || 'betting';
    slotOptimisticTx[slot] = {
      action: 'bet',
      roundId: serverState?.roundId || 0,
      amount,
      payout: 0,
      createdPerf: performance.now(),
    };
    renderWalletBalance();
    slotPendingAction[slot] =
      viewPhase === 'betting'
        ? { intended: 'bet', mode: 'cancel', title: 'Cancel', amtText: `${amount.toFixed(2)} `, curText: 'INR', expiresAt: performance.now() + 4500 }
        : { intended: 'bet', mode: 'cancel', title: 'Cancel', amtText: 'Waiting for next round', curText: '', expiresAt: performance.now() + 4500 };
    if (slotActionInFlight[slot]) {
      slotDesiredQueue[slot] = 'bet';
      updateBetButtonLabels(getInterpolatedMultiplier());
      return;
    }
    await sendSlotAction(
      slot,
      '/api/aviator/bet',
      { slot, amount, autoCashout, token: authToken },
      'Network error placing bet',
      'Could not place bet'
    );
  }

  async function cancelBet(slot) {
    const activeBet = (serverState?.myActiveBets || []).find((b) => b.slot === slot && b.status === 'active');
    const queuedBet = (serverState?.myQueuedBets || []).find((b) => b.slot === slot);
    const refundAmt = activeBet?.amount ?? queuedBet?.amount ?? slotOptimisticTx[slot]?.amount ?? getStake(slot);
    slotOptimisticTx[slot] = {
      action: 'cancel',
      roundId: serverState?.roundId || 0,
      amount: refundAmt,
      payout: 0,
      createdPerf: performance.now(),
    };
    renderWalletBalance();
    slotPendingAction[slot] = {
      intended: 'cancel',
      mode: 'bet',
      title: 'Bet',
      amtText: `${getStake(slot).toFixed(2)} `,
      curText: 'INR',
      expiresAt: performance.now() + 4500,
    };
    if (slotActionInFlight[slot]) {
      slotDesiredQueue[slot] = 'cancel';
      updateBetButtonLabels(getInterpolatedMultiplier());
      return;
    }
    await sendSlotAction(
      slot,
      '/api/aviator/cancel',
      { slot, token: authToken },
      'Network error cancelling bet',
      'Could not cancel bet'
    );
  }

  async function cashOut(slot) {
    const activeBet = (serverState?.myActiveBets || []).find((b) => b.slot === slot && b.status === 'active');
    const tapMult = getInterpolatedMultiplier();
    const estPayout = activeBet ? Math.floor(activeBet.amount * tapMult * 100) / 100 : 0;
    if (activeBet) {
      slotOptimisticTx[slot] = {
        action: 'cashout',
        roundId: serverState?.roundId || 0,
        amount: activeBet.amount,
        payout: estPayout,
        createdPerf: performance.now(),
      };
      renderWalletBalance();
      shownCashoutIds.add(activeBet.id);
      optimisticCashoutToastActive[slot] = true;
      showWinToast(tapMult, estPayout);
    }
    slotPendingAction[slot] = {
      intended: 'cashout',
      mode: 'bet',
      title: 'Bet',
      amtText: `${getStake(slot).toFixed(2)} `,
      curText: 'INR',
      expiresAt: performance.now() + 4500,
    };
    if (slotActionInFlight[slot]) {
      slotDesiredQueue[slot] = 'cashout';
      updateBetButtonLabels(getInterpolatedMultiplier());
      return;
    }
    await sendSlotAction(
      slot,
      '/api/aviator/cashout',
      { slot, token: authToken },
      'Network error cashing out',
      'Could not cash out',
      (json) => {
        if (activeBet?.id) shownCashoutIds.add(activeBet.id);
        if (optimisticCashoutToastActive[slot]) {
          optimisticCashoutToastActive[slot] = false;
          updateWinToastQuiet(json.multiplier, json.payout);
        } else {
          showWinToast(json.multiplier, json.payout);
        }
      },
      () => {
        if (optimisticCashoutToastActive[slot]) {
          optimisticCashoutToastActive[slot] = false;
          hideWinToast();
        }
        if (activeBet?.id) shownCashoutIds.delete(activeBet.id);
      }
    );
  }

  function applyState(nextState, sampleAgeMs = 45) {
    if (!nextState) return;
    if (nextState.user && nextState.user.requiresDeposit) {
      window.location.replace('/#/wallet/Recharge?depositRequired=1');
      return;
    }
    if (serverState) {
      if (nextState.roundId < serverState.roundId) return;
      const nextPhaseOrd = PHASE_ORDER[nextState.phase] ?? 0;
      const curPhaseOrd = PHASE_ORDER[serverState.phase] ?? 0;
      if (nextState.roundId === serverState.roundId && nextPhaseOrd < curPhaseOrd) {
        return;
      }
      if (
        nextState.roundId === serverState.roundId &&
        nextPhaseOrd === curPhaseOrd &&
        nextState.syncVersion &&
        lastAppliedSyncVersion &&
        nextState.syncVersion < lastAppliedSyncVersion
      ) {
        return;
      }
    }
    if (nextState.syncVersion) {
      lastAppliedSyncVersion = Math.max(lastAppliedSyncVersion, Number(nextState.syncVersion));
    }

    const prevPhase = lastPhase;
    serverState = nextState;

    const perfNow = performance.now();
    const safeAgeMs = Math.max(0, Math.min(180, Number(sampleAgeMs) || 0));
    if (nextState.phase === 'betting') {
      const estRemaining = Math.max(0, (nextState.bettingRemainingMs ?? 0) - safeAgeMs);
      confirmedBettingRemainingMs = estRemaining;
      bettingConfirmedPerfMs = perfNow;
      if (clockRoundId !== nextState.roundId || clockPhase !== 'betting') {
        clockRoundId = nextState.roundId;
        clockPhase = 'betting';
        bettingRemainingSmoothMs = estRemaining;
        visualElapsedMs = 0;
        lastFlyingMult = 1.0;
        confirmedServerElapsedMs = 0;
        confirmedServerPerfMs = perfNow;
      } else if (Math.abs(estRemaining - bettingRemainingSmoothMs) > 1200) {
        bettingRemainingSmoothMs = estRemaining;
      }
    } else if (nextState.phase === 'flying') {
      const serverElapsed = Math.max(0, (nextState.elapsedMs || 0) + safeAgeMs);
      if (clockRoundId !== nextState.roundId || clockPhase !== 'flying') {
        clockRoundId = nextState.roundId;
        clockPhase = 'flying';
        confirmedServerElapsedMs = serverElapsed;
        confirmedServerPerfMs = perfNow;
        if (serverElapsed <= 1500) {
          visualElapsedMs = 0;
          lastFlyingMult = 1.0;
        } else {
          visualElapsedMs = Math.max(0, serverElapsed - DISPLAY_LAG_MS);
          lastFlyingMult = Math.max(1.0, Math.floor(Math.exp(MULTIPLIER_GROWTH_RATE * visualElapsedMs) * 100) / 100);
        }
      } else if (serverElapsed > confirmedServerElapsedMs) {
        confirmedServerElapsedMs = serverElapsed;
        confirmedServerPerfMs = perfNow;
        const targetNow = Math.max(0, serverElapsed - DISPLAY_LAG_MS);
        if (Math.abs(targetNow - visualElapsedMs) > 2500) {
          visualElapsedMs = targetNow;
        }
      }
    } else {
      if (clockRoundId !== nextState.roundId || clockPhase !== 'crashed') {
        crashedEnteredPerfMs = perfNow;
      }
      clockRoundId = nextState.roundId;
      clockPhase = 'crashed';
      confirmedServerElapsedMs = 0;
    }

    document.body.setAttribute('data-phase', nextState.phase);
    if (fairRoundIdEl) fairRoundIdEl.textContent = `#${nextState.roundId}`;
    renderWalletBalance(nextState);
    syncStakeInputLimits();

    if (prevPhase !== nextState.phase) {
      if (nextState.phase === 'flying') {
        if (flewAwayLabel) flewAwayLabel.classList.add('hidden');
        const initText = `${getInterpolatedMultiplier().toFixed(2)}x`;
        if (multiplierDisplay && lastDisplayedMultText !== initText) {
          lastDisplayedMultText = initText;
          multiplierDisplay.textContent = initText;
        }
        playSfx('start');
      } else if (nextState.phase === 'crashed') {
        if (flewAwayLabel) flewAwayLabel.classList.remove('hidden');
        const crashText = `${Number(nextState.crashedAt ?? nextState.multiplier ?? 1).toFixed(2)}x`;
        if (multiplierDisplay && lastDisplayedMultText !== crashText) {
          lastDisplayedMultText = crashText;
          multiplierDisplay.textContent = crashText;
        }
        crashFlyAwayStartMs = perfNow;
        playSfx('crash');
      } else {
        if (flewAwayLabel) flewAwayLabel.classList.add('hidden');
      }
      lastPhase = nextState.phase;
      syncBgmPlayback();
    } else if (nextState.phase === 'flying') {
      syncBgmPlayback();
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
    const key = topItems.map((r) => `${r.roundId}:${r.crashMultiplier}`).join('|') + `#${history.length}`;
    if (key === lastHistoryKey) return;
    lastHistoryKey = key;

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

    const key =
      rows.length === 0
        ? 'empty'
        : rows.map((r) => `${r.name}:${r.amount}:${r.mult || ''}:${r.payout}:${r.cls}`).join('|');
    if (key === lastBetsKey && activeTab === lastBetsTab && state.roundId === lastBetsRoundId) {
      return;
    }
    lastBetsKey = key;
    lastBetsTab = activeTab;
    lastBetsRoundId = state.roundId;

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
    const nowPerf = performance.now();
    for (let slot = 0; slot < 2; slot++) {
      const btn = document.getElementById(`actionBtn${slot}`);
      if (!btn) continue;

      const activeBet = (serverState.myActiveBets || []).find((b) => b.slot === slot && b.status === 'active');
      const queuedBet = (serverState.myQueuedBets || []).find((b) => b.slot === slot);
      let pend = slotPendingAction[slot];
      // Never mask a live active flying bet's Cash Out button with a stale betting->cancel optimistic flip
      if (serverState.phase === 'flying' && activeBet && pend?.intended === 'bet' && !slotDesiredQueue[slot]) {
        slotPendingAction[slot] = null;
        pend = null;
      }

      let mode = 'bet';
      let titleText = 'Bet';
      let amtText = `${getStake(slot).toFixed(2)} `;
      let curText = 'INR';
      let hasLive = false;

      if (pend && nowPerf < pend.expiresAt) {
        mode = pend.mode;
        titleText = pend.title;
        amtText = pend.amtText;
        curText = pend.curText;
        hasLive = pend.mode === 'cancel';
      } else {
        if (serverState.phase === 'flying' && activeBet) {
          mode = 'cashout';
          titleText = 'Cash Out';
          amtText = `${(activeBet.amount * mult).toFixed(2)} `;
          hasLive = true;
        } else if (queuedBet) {
          mode = 'cancel';
          titleText = 'Cancel';
          amtText = 'Waiting for next round';
          curText = '';
          hasLive = true;
        } else if (serverState.phase === 'betting' && activeBet) {
          mode = 'cancel';
          titleText = 'Cancel';
          amtText = `${activeBet.amount.toFixed(2)} `;
          hasLive = true;
        }
      }

      const cache = slotBtnCache[slot];
      if (cache.mode === mode && cache.amtText === amtText && cache.curText === curText && cache.hasLive === hasLive) {
        continue;
      }

      if (cache.hasLive !== hasLive) {
        document.getElementById(`betPanel${slot}`)?.classList.toggle('has-live-bet', hasLive);
        cache.hasLive = hasLive;
      }

      if (cache.mode !== mode) {
        btn.classList.remove('state-bet', 'state-cancel', 'state-cashout');
        btn.classList.add(`state-${mode}`);
        btn.dataset.action = mode;
        const titleEl = btn.querySelector('.av-btn-title');
        if (titleEl && titleEl.textContent !== titleText) titleEl.textContent = titleText;
        cache.mode = mode;
      }

      const subEl = btn.querySelector('.av-btn-sub');
      if (subEl) {
        if (curText) {
          let valNode = subEl._amtNode;
          let curNode = subEl._curNode;
          if (!valNode || !curNode || !subEl.contains(curNode)) {
            subEl.textContent = '';
            valNode = document.createTextNode(amtText);
            curNode = document.createElement('span');
            curNode.className = 'av-btn-cur';
            curNode.textContent = curText;
            subEl.appendChild(valNode);
            subEl.appendChild(curNode);
            subEl._amtNode = valNode;
            subEl._curNode = curNode;
          } else if (valNode.nodeValue !== amtText) {
            valNode.nodeValue = amtText;
          }
        } else {
          subEl._amtNode = null;
          subEl._curNode = null;
          if (subEl.textContent !== amtText) subEl.textContent = amtText;
        }
      }
      cache.amtText = amtText;
      cache.curText = curText;
    }
  }

  // ==================== SPRIBE FLIGHT CANVAS ENGINE ====================
  function resizeCanvas() {
    if (!canvas || !stageBoard) return;
    const rect = stageBoard.getBoundingClientRect();
    if (!rect.width || !rect.height) return;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    boardW = rect.width;
    boardH = rect.height;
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
    ctx.beginPath();
    for (let i = 0; i < rayCount; i++) {
      const a0 = i * step;
      const a1 = a0 + step * 0.44;
      ctx.moveTo(0, 0);
      ctx.lineTo(Math.cos(a0) * radius, Math.sin(a0) * radius);
      ctx.lineTo(Math.cos(a1) * radius, Math.sin(a1) * radius);
      ctx.closePath();
    }
    ctx.fill();
    ctx.restore();
  }

  function renderFrame(rafPerfMs) {
    requestAnimationFrame(renderFrame);
    if (!stageBoard || !ctx) return;
    const nowMs = typeof rafPerfMs === 'number' ? rafPerfMs : performance.now();
    advanceRenderClocks(nowMs);

    if (!boardW || !boardH) resizeCanvas();
    const w = boardW;
    const h = boardH;
    if (!w || !h) return;
    ctx.clearRect(0, 0, w, h);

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
      if (lastRenderedTier !== 'blue') {
        lastRenderedTier = 'blue';
        document.body.setAttribute('data-tier', 'blue');
      }

      const totalMs = serverState?.bettingDurationMs || 5000;
      const remMs = serverState ? Math.max(0, Math.min(totalMs, bettingRemainingSmoothMs)) : totalMs;
      const pctText = `${Math.max(0, Math.min(100, (remMs / totalMs) * 100)).toFixed(1)}%`;
      if (lastWaitPctText !== pctText) {
        lastWaitPctText = pctText;
        waitingProgress.style.width = pctText;
      }
      if (waitingCountdown) {
        const cdText = `Next flight in ${(remMs / 1000).toFixed(1)}s`;
        if (lastWaitSecText !== cdText) {
          lastWaitSecText = cdText;
          waitingCountdown.textContent = cdText;
        }
      }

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

    const mult = getInterpolatedMultiplier();
    const multText = `${mult.toFixed(2)}x`;
    if (lastDisplayedMultText !== multText) {
      lastDisplayedMultText = multText;
      multiplierDisplay.textContent = multText;
    }
    const nextTier = pillClass(mult);
    if (lastRenderedTier !== nextTier) {
      lastRenderedTier = nextTier;
      document.body.setAttribute('data-tier', nextTier);
    }
    updateBetButtonLabels(mult);

    if (phase === 'flying') {
      flewAwayLabel.classList.add('hidden');
      const elapsedSec = getCurrentFlyingElapsedMs() / 1000;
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

  function scheduleNextPoll(delayMs = 240) {
    clearTimeout(pollTimer);
    pollTimer = setTimeout(pollState, delayMs);
  }

  async function pollState() {
    if (document.hidden) {
      scheduleNextPoll(900);
      return;
    }
    if (slotActionInFlight[0] || slotActionInFlight[1]) {
      scheduleNextPoll(120);
      return;
    }
    if (pollInFlight) return;
    pollInFlight = true;
    const mySeq = ++pollSeqCounter;
    const reqStartPerfMs = performance.now();
    const controller = typeof AbortController !== 'undefined' ? new AbortController() : null;
    const abortTimer = controller ? setTimeout(() => controller.abort(), 2500) : null;
    if (!navigator.onLine) {
      updateNetworkStatus(true, 'Network connection error');
    }
    try {
      const qs = authToken ? `?token=${encodeURIComponent(authToken)}` : '';
      const res = await fetch(`/api/aviator/state${qs}`, {
        headers: authToken ? { Authorization: `Bearer ${authToken}` } : {},
        cache: 'no-store',
        signal: controller ? controller.signal : undefined,
      });
      if (res.ok) {
        const json = await res.json();
        const respEndPerfMs = performance.now();
        if (json && json.user && json.user.requiresDeposit) {
          window.location.replace('/#/wallet/Recharge?depositRequired=1');
          return;
        }
        if (json.ok) {
          consecutivePollFailures = 0;
          lastHealthyPollPerfMs = respEndPerfMs;
          updateNetworkStatus(false);
          if (mySeq > latestAppliedPollSeq) {
            latestAppliedPollSeq = mySeq;
            const rtt = Math.max(0, respEndPerfMs - reqStartPerfMs);
            applyState(json, Math.min(180, rtt * 0.35));
          }
        } else {
          consecutivePollFailures += 1;
          if (!navigator.onLine || consecutivePollFailures >= 2 || performance.now() - lastHealthyPollPerfMs >= 2200) {
            updateNetworkStatus(true, 'Network connection error — reconnecting...');
          }
        }
      } else {
        consecutivePollFailures += 1;
        if (!navigator.onLine || consecutivePollFailures >= 2 || performance.now() - lastHealthyPollPerfMs >= 2200) {
          updateNetworkStatus(true, 'Network connection error — reconnecting...');
        }
      }
    } catch {
      consecutivePollFailures += 1;
      if (!navigator.onLine || consecutivePollFailures >= 2 || performance.now() - lastHealthyPollPerfMs >= 2200) {
        updateNetworkStatus(true, 'Network connection error — reconnecting...');
      }
    } finally {
      if (abortTimer) clearTimeout(abortTimer);
      pollInFlight = false;
      let nextDelay = 240;
      if (document.hidden) {
        nextDelay = 900;
      } else if (serverState?.phase === 'flying') {
        nextDelay = 170;
      } else if (serverState?.phase === 'betting' && bettingRemainingSmoothMs <= 750) {
        nextDelay = 85;
      } else if (serverState?.phase === 'crashed' && performance.now() - crashedEnteredPerfMs >= 2200) {
        nextDelay = 100;
      }
      scheduleNextPoll(nextDelay);
    }
  }

  // ==================== UI & MENU EVENT BINDINGS ====================
  function syncSoundUi() {
    document.getElementById('soundIconOn')?.classList.toggle('hidden', !soundEnabled);
    document.getElementById('soundIconOff')?.classList.toggle('hidden', soundEnabled);
    document.getElementById('soundToggleBtn')?.classList.toggle('muted', !soundEnabled);
    const menuCheck = document.getElementById('menuSoundToggle');
    if (menuCheck) menuCheck.checked = soundEnabled;
    const musicCheck = document.getElementById('menuMusicToggle');
    if (musicCheck) musicCheck.checked = musicEnabled;
    syncBgmPlayback();
  }

  document.getElementById('soundToggleBtn')?.addEventListener('click', () => {
    soundEnabled = !soundEnabled;
    unlockAudioSystem();
    syncSoundUi();
  });

  document.getElementById('menuSoundToggle')?.addEventListener('change', (e) => {
    soundEnabled = Boolean(e.target.checked);
    unlockAudioSystem();
    syncSoundUi();
  });

  document.getElementById('menuMusicToggle')?.addEventListener('change', (e) => {
    musicEnabled = Boolean(e.target.checked);
    unlockAudioSystem();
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

  function triggerSlotButtonAction(slot, btn) {
    const action = btn?.dataset?.action || 'bet';
    if (action === 'cashout') cashOut(slot);
    else if (action === 'cancel') cancelBet(slot);
    else placeBet(slot);
  }

  [0, 1].forEach((slot) => {
    document.getElementById(`stakeInput${slot}`)?.addEventListener('input', () => {
      updateBetButtonLabels(getInterpolatedMultiplier());
    });
    const btn = document.getElementById(`actionBtn${slot}`);
    if (btn) {
      btn.addEventListener('pointerdown', (e) => {
        if (e.pointerType === 'mouse' && e.button !== 0) return;
        lastPointerTriggerPerf[slot] = performance.now();
        unlockAudioSystem();
        triggerSlotButtonAction(slot, e.currentTarget);
      });
      btn.addEventListener('click', (e) => {
        if (performance.now() - lastPointerTriggerPerf[slot] < 500) return;
        triggerSlotButtonAction(slot, e.currentTarget);
      });
    }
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

  window.addEventListener('pagehide', () => {
    stopBgmSourceImmediate(true);
  });
  window.addEventListener('resize', resizeCanvas);
  if (typeof ResizeObserver !== 'undefined' && stageBoard) {
    new ResizeObserver(() => resizeCanvas()).observe(stageBoard);
  }
  window.addEventListener('offline', () => {
    updateNetworkStatus(true, 'Network connection error');
  });
  window.addEventListener('online', () => {
    consecutivePollFailures = 0;
    lastHealthyPollPerfMs = performance.now();
    if (!pollInFlight) pollState();
  });
  document.addEventListener('visibilitychange', () => {
    if (document.hidden) {
      syncBgmPlayback();
    } else {
      lastRafPerfMs = performance.now();
      clearTimeout(pollTimer);
      syncBgmPlayback();
      if (!pollInFlight) pollState();
    }
  });
  resizeCanvas();
  syncSoundUi();
  pollState();
  requestAnimationFrame(renderFrame);
})();
