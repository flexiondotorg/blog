(function () {
  var currentScript = document.currentScript;
  var PIXI_PRIMARY = (currentScript && currentScript.dataset && currentScript.dataset.pixiPrimary) || '/vendor/pixi.min.mjs';
  var PIXI_FALLBACK = (currentScript && currentScript.dataset && currentScript.dataset.pixiFallback) || '/blog/vendor/pixi.min.mjs';
  var BLOG_HOME_HREF = (currentScript && currentScript.dataset && currentScript.dataset.blogHome) || '/blog/';

  var DECKS = [
    { key: 'about', label: 'About', accent: 'rosewater', isScrabble: true, href: '/#about' },
    { key: 'projects', label: 'Projects', accent: 'mauve', href: '/#projects' },
    { key: 'links', label: 'Links', accent: 'blue', href: '/#links' },
    { key: 'media', label: 'Media', accent: 'teal', href: '/#media' },
    { key: 'blog', label: 'Blog', accent: 'peach', href: BLOG_HOME_HREF },
  ];

  var SCRABBLE_POINTS = {
    A: 1, B: 3, C: 3, D: 2, E: 1, F: 4, G: 2, H: 4, I: 1,
    J: 8, K: 5, L: 1, M: 3, N: 1, O: 1, P: 3, Q: 10, R: 1,
    S: 1, T: 1, U: 1, V: 4, W: 4, X: 8, Y: 4, Z: 10,
  };

  var SCRABBLE_TEX_BASE = 64;
  var SCRABBLE_TILE_PAD = 2;
  var SCRABBLE_TEX_SIZE = SCRABBLE_TEX_BASE + SCRABBLE_TILE_PAD * 2;
  var SCRABBLE_TILE_RADIUS = 9;

  function buildMiniScrabbleBoard(words) {
    var seen = new Set();
    var tiles = [];
    for (var w = 0; w < words.length; w += 1) {
      var entry = words[w];
      for (var i = 0; i < entry.word.length; i += 1) {
        var col = entry.dir === 'h' ? entry.col + i : entry.col;
        var row = entry.dir === 'v' ? entry.row + i : entry.row;
        var key = col + ',' + row;
        if (seen.has(key)) {
          continue;
        }
        seen.add(key);
        tiles.push({ col: col, row: row, ch: entry.word[i] });
      }
    }
    return tiles;
  }

  // 14 verified off-centre 7 x 7 miniature Scrabble boards matching wimpys.world/app.js.
  var MINI_SCRABBLE_BOARDS = [
    buildMiniScrabbleBoard([
      { word: 'SOURCE', col: 1, row: 0, dir: 'v' },
      { word: 'OPEN', col: 1, row: 1, dir: 'h' },
      { word: 'CODE', col: 1, row: 4, dir: 'h' },
    ]),
    buildMiniScrabbleBoard([
      { word: 'DEVELOP', col: 0, row: 1, dir: 'h' },
      { word: 'FOSS', col: 5, row: 0, dir: 'v' },
      { word: 'NIXOS', col: 1, row: 3, dir: 'h' },
    ]),
    buildMiniScrabbleBoard([
      { word: 'CONSOLE', col: 0, row: 2, dir: 'h' },
      { word: 'SHELL', col: 3, row: 2, dir: 'v' },
      { word: 'LINUX', col: 5, row: 2, dir: 'v' },
    ]),
    buildMiniScrabbleBoard([
      { word: 'INDIE', col: 4, row: 1, dir: 'v' },
      { word: 'GAME', col: 1, row: 5, dir: 'h' },
      { word: 'DEV', col: 4, row: 3, dir: 'h' },
    ]),
    buildMiniScrabbleBoard([
      { word: 'PODCAST', col: 0, row: 1, dir: 'h' },
      { word: 'HOST', col: 1, row: 0, dir: 'v' },
      { word: 'COMMIT', col: 3, row: 1, dir: 'v' },
    ]),
    buildMiniScrabbleBoard([
      { word: 'ARCADE', col: 4, row: 0, dir: 'v' },
      { word: 'RETRO', col: 1, row: 1, dir: 'h' },
      { word: 'PLAYER', col: 0, row: 5, dir: 'h' },
    ]),
    buildMiniScrabbleBoard([
      { word: 'PATCH', col: 3, row: 0, dir: 'v' },
      { word: 'SHIP', col: 0, row: 0, dir: 'h' },
      { word: 'HACK', col: 3, row: 4, dir: 'h' },
    ]),
    buildMiniScrabbleBoard([
      { word: 'RELEASE', col: 0, row: 4, dir: 'h' },
      { word: 'BUILD', col: 2, row: 1, dir: 'v' },
      { word: 'TAG', col: 4, row: 3, dir: 'v' },
    ]),
    buildMiniScrabbleBoard([
      { word: 'BRANCH', col: 1, row: 2, dir: 'h' },
      { word: 'MERGE', col: 2, row: 0, dir: 'v' },
      { word: 'CLONE', col: 5, row: 2, dir: 'v' },
    ]),
    buildMiniScrabbleBoard([
      { word: 'DISTRO', col: 2, row: 0, dir: 'v' },
      { word: 'LINUX', col: 1, row: 1, dir: 'h' },
      { word: 'ISO', col: 0, row: 5, dir: 'h' },
    ]),
    buildMiniScrabbleBoard([
      { word: 'SOCKET', col: 0, row: 2, dir: 'h' },
      { word: 'DAEMON', col: 4, row: 0, dir: 'v' },
      { word: 'PORT', col: 3, row: 4, dir: 'h' },
    ]),
    buildMiniScrabbleBoard([
      { word: 'KERNEL', col: 0, row: 4, dir: 'h' },
      { word: 'PIPE', col: 4, row: 1, dir: 'v' },
      { word: 'UNIX', col: 2, row: 2, dir: 'h' },
    ]),
    buildMiniScrabbleBoard([
      { word: 'SCRIPT', col: 2, row: 0, dir: 'v' },
      { word: 'BASH', col: 0, row: 0, dir: 'h' },
      { word: 'CURL', col: 0, row: 2, dir: 'h' },
      { word: 'PIPE', col: 2, row: 4, dir: 'h' },
    ]),
    buildMiniScrabbleBoard([
      { word: 'REBOOT', col: 0, row: 3, dir: 'h' },
      { word: 'SUDO', col: 3, row: 0, dir: 'v' },
    ]),
  ];

  var MINI_BOARD_BONUSES = {
    '0,0': 'tw', '6,0': 'tw', '0,6': 'tw', '6,6': 'tw',
    '1,1': 'dw', '5,1': 'dw', '1,5': 'dw', '5,5': 'dw',
    '3,0': 'tl', '0,3': 'tl', '6,3': 'tl', '3,6': 'tl',
    '2,2': 'dl', '4,2': 'dl', '2,4': 'dl', '4,4': 'dl',
    '3,3': 'star',
  };

  // Portrait 5:7 Top Trumps playing-card geometry (logical px, baked at 2x).
  var CARD_W = 224;
  var CARD_H = 314;
  var CARD_PAD = 2;
  var CARD_TEX_W = CARD_W + CARD_PAD * 2;
  var CARD_TEX_H = CARD_H + CARD_PAD * 2;
  var CARD_RADIUS = 14;
  var TEX_SCALE = 2;
  var MODAL_MAX_W = 619;
  var MODAL_MAX_H = 868;
  var FLIP_IN_MS = 460;
  var FLIP_OUT_MS = 340;
  var MODAL_INTERACTIVE_SELECTOR = 'a, button, iframe, input, select, textarea, label, .media-player, .video-embed';

  var DECK_STACK_SLICES = 7;
  var DECK_STACK_MAX_LIFT = 14;
  var DEAL_STAGGER_SEC = 0.062;
  var RECALL_STAGGER_SEC = 0.012;
  var RECALL_FLIGHT_SEC = 0.28;
  var TILT_MAX_Y = 12 * (Math.PI / 180);
  var TILT_MAX_X = 10 * (Math.PI / 180);
  var TILT_PERSPECTIVE_D = 850;
  var FLAT_CARD_CORNERS = [
    -(CARD_W / 2 + CARD_PAD), -(CARD_H / 2 + CARD_PAD),
    CARD_W / 2 + CARD_PAD, -(CARD_H / 2 + CARD_PAD),
    CARD_W / 2 + CARD_PAD, CARD_H / 2 + CARD_PAD,
    -(CARD_W / 2 + CARD_PAD), CARD_H / 2 + CARD_PAD,
  ];

  var FONT_SANS = "'Work Sans', -apple-system, BlinkMacSystemFont, 'Segoe UI', Helvetica, Arial, sans-serif";
  var FONT_MONO = "'Fira Code', ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace";

  // Exact Primer Octicon "book" icon used for Blog cards on wimpys.world.
  var BLOG_ICON_PATH = 'M0 3.75A.75.75 0 0 1 .75 3h7.497c1.566 0 2.945.8 3.751 2.014A4.495 4.495 0 0 1 15.75 3h7.5a.75.75 0 0 1 .75.75v15.063a.752.752 0 0 1-.755.75l-7.682-.052a3 3 0 0 0-2.142.878l-.89.891a.75.75 0 0 1-1.061 0l-.902-.901a2.996 2.996 0 0 0-2.121-.879H.75a.75.75 0 0 1-.75-.75Zm12.75 15.232a4.503 4.503 0 0 1 2.823-.971l6.927.047V4.5h-6.75a3 3 0 0 0-3 3ZM11.247 7.497a3 3 0 0 0-3-2.997H1.5V18h6.947c1.018 0 2.006.346 2.803.98Z';

  var PALETTES = {
    mocha: {
      name: 'mocha',
      crust: '#11111b',
      mantle: '#181825',
      base: '#1e1e2e',
      surface0: '#313244',
      surface1: '#45475a',
      surface2: '#585b70',
      text: '#cdd6f4',
      subtext: '#bac2de',
      muted: '#a6adc8',
      mauve: '#cba6f7',
      lavender: '#b4befe',
      blue: '#89b4fa',
      sapphire: '#74c7ec',
      teal: '#94e2d5',
      green: '#a6e3a1',
      yellow: '#f9e2af',
      peach: '#fab387',
      red: '#f38ba8',
      pink: '#f5c2e7',
      rosewater: '#f5e0dc',
      flamingo: '#f2cdcd',
      linkText: '#89b4fa',
      freshText: '#a6e3a1',
      freshBg: 'rgba(166, 227, 161, 0.14)',
      rowEven: 'rgba(24, 24, 37, 0.82)',
      rowOdd: 'rgba(49, 50, 68, 0.44)',
      innerFrame: 'rgba(205, 214, 244, 0.08)',
      badgeBg: '#181825',
      shadowAlpha: 0.42,
      foilAlpha: 0.13,
    },
    latte: {
      name: 'latte',
      crust: '#dce0e8',
      mantle: '#e6e9ef',
      base: '#eff1f5',
      surface0: '#ccd0da',
      surface1: '#bcc0cc',
      surface2: '#acb0be',
      text: '#4c4f69',
      subtext: '#5c5f77',
      muted: '#5c5f77',
      mauve: '#8839ef',
      lavender: '#7287fd',
      blue: '#1e66f5',
      sapphire: '#209fb5',
      teal: '#179299',
      green: '#40a02b',
      yellow: '#df8e1d',
      peach: '#fe640b',
      red: '#d20f39',
      pink: '#ea76cb',
      rosewater: '#dc8a78',
      flamingo: '#dd7878',
      linkText: '#1752c8',
      freshText: '#2a6f1d',
      freshBg: 'rgba(64, 160, 43, 0.14)',
      rowEven: 'rgba(230, 233, 239, 0.92)',
      rowOdd: 'rgba(204, 208, 218, 0.48)',
      innerFrame: 'rgba(76, 79, 105, 0.09)',
      badgeBg: '#e6e9ef',
      shadowAlpha: 0.22,
      foilAlpha: 0.11,
    },
  };

  var reducedMotionMQ = window.matchMedia
    ? window.matchMedia('(prefers-reduced-motion: reduce)')
    : { matches: false };

  var PIXI = null;
  var blogIconPath2D = typeof window.Path2D === 'function' ? new window.Path2D(BLOG_ICON_PATH) : null;

  var state = {
    theme: document.documentElement.dataset.theme === 'latte' ? 'latte' : 'mocha',
    hasCards: false,
    cardsData: [],
    deckCounts: {
      about: 14,
      projects: 12,
      links: 8,
      media: 10,
      blog: 10,
    },
    miniBoardIdx: Math.floor(Math.random() * MINI_SCRABBLE_BOARDS.length),

    app: null,
    pixiRoot: null,
    dockSlot: null,
    cardsSlot: null,
    world: null,
    decksLayer: null,
    cardsLayer: null,
    particlesLayer: null,

    shadowTex: null,
    deckShadowTex: null,
    deckSliceTex: null,
    foilTexA: null,
    foilTexB: null,
    sparkleTex: null,
    scrabbleTexCache: new Map(),

    deckRecords: [],
    cardRecords: [],
    recallingCards: [],
    pendingNavUrl: null,
    recalledForNav: false,
    particles: [],

    pointer: { x: 0, y: 0, active: false },
    hoveredDeckKey: null,
    hoveredCardId: null,
    focusedCardId: null,
    resizeTimer: 0,

    activeCard: null,
    modalOpen: false,
    modalPhase: 'closed',
    suppressHoverSfxUntil: 0,
    modalAnimRaf: 0,
    lastFocusedEl: null,
    openedByKeyboard: false,
    mediaCleanup: null,
    modalEls: null,

    layout: {
      viewportW: window.innerWidth,
      viewportH: window.innerHeight,
      narrow: window.innerWidth < 640,
      dockOriginY: 96,
      dockLeft: 0,
      dockStageH: 178,
      cardsOriginY: 320,
      cardsLeft: 0,
      deckW: 104,
      deckH: 146,
      deckGap: 24,
      cardScale: 1,
      effW: CARD_W,
      effH: CARD_H,
      cardGapX: 26,
      cardGapY: 30,
      cols: 4,
    },
  };

  function palette() {
    return PALETTES[state.theme] || PALETTES.mocha;
  }

  function accentColor(p, name) {
    if (!name) {
      return p.peach;
    }
    var key = String(name).toLowerCase().trim();
    return p[key] || p.peach;
  }

  function hexToNumber(hex) {
    return parseInt(String(hex || '#fab387').replace('#', ''), 16);
  }

  function hexToRgba(hex, alpha) {
    var n = hexToNumber(hex);
    return 'rgba(' + ((n >> 16) & 255) + ', ' + ((n >> 8) & 255) + ', ' + (n & 255) + ', ' + alpha + ')';
  }

  function seeded(n) {
    var x = Math.sin(n * 12.9898 + 78.233) * 43758.5453;
    return (x - Math.floor(x)) * 2 - 1;
  }

  function isReducedMotion() {
    return Boolean(reducedMotionMQ && reducedMotionMQ.matches);
  }

  // ---------------------------------------------------------------------------
  // Subtle Web Audio card foley engine (shared /sfx/ clips, lazy gesture unlock)
  // ---------------------------------------------------------------------------

  var SFX_STORAGE_KEY = 'wimpys-world-sfx';
  var SFX_BASE_MASTER_GAIN = 0.22;
  var SFX_MAX_VOICES = 6;
  var SFX_CARD_DEAL_COOLDOWN_MS = 45;
  var SFX_CARD_STACK_COOLDOWN_MS = 50;
  var SFX_CARD_HOVER_COOLDOWN_MS = 90;
  var SFX_CARD_UNHOVER_COOLDOWN_MS = 75;
  var SFX_CARD_UNHOVER_DEBOUNCE_MS = 110;

  var SFX_POOLS = {
    cardDeal: ['card-deal-1', 'card-deal-2', 'card-deal-3', 'card-deal-4', 'card-deal-5'],
    cardHover: ['card-hover-1'],
  };

  var SFX_ALL_CLIPS = SFX_POOLS.cardDeal
    .concat(SFX_POOLS.cardHover)
    .concat(['card-flip-open', 'card-flip-close']);

  var tabletopSfx = (function () {
    var enabled = true;
    try {
      if (window.localStorage.getItem(SFX_STORAGE_KEY) === 'off') {
        enabled = false;
      }
    } catch (_) {
      enabled = document.documentElement.dataset.sfx !== 'off';
    }

    var unlocked = false;
    var gesturesBound = false;
    var audioCtx = null;
    var masterGain = null;
    var ext = '';
    var preloadPromise = null;
    var lastCardDealAt = -Infinity;
    var lastCardStackAt = -Infinity;
    var lastCardHoverAt = -Infinity;
    var lastCardUnhoverAt = -Infinity;
    var pendingUnhoverTimer = 0;
    var playCount = 0;

    var buffers = new Map();
    var activeVoices = new Set();
    var lastPoolIdx = new Map();

    function detectExt() {
      if (ext) {
        return ext;
      }
      try {
        var probe = new Audio();
        if (typeof probe.canPlayType === 'function' && probe.canPlayType('audio/ogg; codecs="opus"') !== '') {
          ext = 'ogg';
          return ext;
        }
      } catch (_) {
        // Fall back to MP3 when HTMLAudioElement probing is unavailable.
      }
      ext = 'mp3';
      return ext;
    }

    function isMediaSpeaking() {
      try {
        if (window.speechSynthesis && window.speechSynthesis.speaking) {
          return true;
        }
      } catch (_) {
        // Ignore speechSynthesis access errors.
      }
      return false;
    }

    function ensureContext() {
      if (!audioCtx) {
        var Ctx = window.AudioContext || window.webkitAudioContext;
        if (typeof Ctx !== 'function') {
          return null;
        }
        try {
          audioCtx = new Ctx();
          masterGain = audioCtx.createGain();
          masterGain.gain.value = SFX_BASE_MASTER_GAIN;
          masterGain.connect(audioCtx.destination);
        } catch (_) {
          audioCtx = null;
          masterGain = null;
          return null;
        }
      }
      if (audioCtx.state === 'suspended' && typeof audioCtx.resume === 'function') {
        audioCtx.resume().catch(function () {});
      }
      return audioCtx;
    }

    function preload() {
      if (preloadPromise) {
        return preloadPromise;
      }
      var ctx = ensureContext();
      if (!ctx) {
        return Promise.resolve();
      }
      var format = detectExt();
      preloadPromise = Promise.allSettled(
        SFX_ALL_CLIPS.map(async function (name) {
          try {
            var resp = await fetch('/sfx/' + name + '.' + format, { credentials: 'same-origin' });
            if (!resp.ok) {
              return;
            }
            var raw = await resp.arrayBuffer();
            var decoded = await ctx.decodeAudioData(raw.slice(0));
            if (decoded) {
              buffers.set(name, decoded);
            }
          } catch (_) {
            // Non-fatal on offline, aborted, or unsupported decode paths.
          }
        })
      );
      return preloadPromise;
    }

    function unlock() {
      unlocked = true;
      if (!enabled) {
        return;
      }
      ensureContext();
      preload();
    }

    function setEnabled(nextEnabled) {
      enabled = Boolean(nextEnabled);
      if (!enabled) {
        cancelPendingCardUnhover();
      }
      if (enabled && state.hasCards) {
        unlock();
      }
    }

    function pickNonRepeating(poolName) {
      var pool = SFX_POOLS[poolName];
      if (!pool || pool.length === 0) {
        return '';
      }
      if (pool.length === 1) {
        return pool[0];
      }
      var prev = lastPoolIdx.has(poolName) ? lastPoolIdx.get(poolName) : -1;
      var idx = Math.floor(Math.random() * pool.length);
      if (idx === prev) {
        idx = (idx + 1 + Math.floor(Math.random() * (pool.length - 1))) % pool.length;
      }
      lastPoolIdx.set(poolName, idx);
      return pool[idx];
    }

    function playClip(name, opts) {
      if (!enabled || !unlocked || !name || isMediaSpeaking()) {
        return false;
      }
      var ctx = ensureContext();
      if (!ctx || !masterGain) {
        return false;
      }
      var buffer = buffers.get(name);
      if (!buffer || activeVoices.size >= SFX_MAX_VOICES) {
        return false;
      }

      var options = opts || {};
      var targetGain = Number.isFinite(options.gain) ? options.gain : SFX_BASE_MASTER_GAIN;
      var rate = Number.isFinite(options.rate) ? Math.max(0.5, Math.min(2.0, options.rate)) : 1.0;

      try {
        var src = ctx.createBufferSource();
        src.buffer = buffer;
        src.playbackRate.value = rate;

        var voiceGain = ctx.createGain();
        voiceGain.gain.value = Math.max(0, Math.min(1.5, targetGain / SFX_BASE_MASTER_GAIN));

        if (typeof ctx.createStereoPanner === 'function') {
          var panner = ctx.createStereoPanner();
          var vw = Math.max(1, state.layout.viewportW || window.innerWidth || 1);
          var rawPan = Number.isFinite(options.x) ? ((options.x / vw) * 2 - 1) * 0.35 : 0;
          panner.pan.value = Math.max(-0.35, Math.min(0.35, rawPan));
          src.connect(voiceGain);
          voiceGain.connect(panner);
          panner.connect(masterGain);
        } else {
          src.connect(voiceGain);
          voiceGain.connect(masterGain);
        }

        activeVoices.add(src);
        src.onended = function () {
          activeVoices.delete(src);
        };
        src.start(0);
        playCount += 1;
        return true;
      } catch (_) {
        return false;
      }
    }

    function jitterRate(base, spread) {
      return base * (1 + (Math.random() * 2 - 1) * spread);
    }

    function playCardDeal(x) {
      if (!enabled || !unlocked || isReducedMotion() || isMediaSpeaking()) {
        return;
      }
      var now = performance.now();
      if (now - lastCardDealAt < SFX_CARD_DEAL_COOLDOWN_MS) {
        return;
      }
      var clip = pickNonRepeating('cardDeal');
      if (playClip(clip, { gain: 0.18, rate: jitterRate(1.0, 0.05), x: x })) {
        lastCardDealAt = now;
      }
    }

    function playCardStack(x) {
      if (!enabled || !unlocked || isReducedMotion() || isMediaSpeaking()) {
        return;
      }
      var now = performance.now();
      if (now - lastCardStackAt < SFX_CARD_STACK_COOLDOWN_MS) {
        return;
      }
      var clip = pickNonRepeating('cardDeal');
      if (playClip(clip, { gain: 0.15, rate: jitterRate(1.0, 0.05), x: x })) {
        lastCardStackAt = now;
      }
    }

    function cancelPendingCardUnhover() {
      if (pendingUnhoverTimer) {
        window.clearTimeout(pendingUnhoverTimer);
        pendingUnhoverTimer = 0;
      }
    }

    function playCardHover(x) {
      cancelPendingCardUnhover();
      if (!enabled || !unlocked || isMediaSpeaking()) {
        return;
      }
      var now = performance.now();
      if (now - lastCardHoverAt < SFX_CARD_HOVER_COOLDOWN_MS) {
        return;
      }
      var clip = pickNonRepeating('cardHover');
      if (playClip(clip, { gain: 0.11, rate: jitterRate(1.0, 0.05), x: x })) {
        lastCardHoverAt = now;
      }
    }

    function playCardUnhover(x) {
      if (!enabled || !unlocked || isMediaSpeaking()) {
        return;
      }
      var now = performance.now();
      if (now - lastCardUnhoverAt < SFX_CARD_UNHOVER_COOLDOWN_MS) {
        return;
      }
      var clip = pickNonRepeating('cardHover');
      if (playClip(clip, { gain: 0.07, rate: jitterRate(0.86, 0.03), x: x })) {
        lastCardUnhoverAt = now;
      }
    }

    function scheduleCardUnhover(x, shouldPlayFn) {
      cancelPendingCardUnhover();
      if (!enabled || !unlocked || isMediaSpeaking()) {
        return;
      }
      pendingUnhoverTimer = window.setTimeout(function () {
        pendingUnhoverTimer = 0;
        if (typeof shouldPlayFn === 'function' && !shouldPlayFn()) {
          return;
        }
        playCardUnhover(x);
      }, SFX_CARD_UNHOVER_DEBOUNCE_MS);
    }

    function playCardFlipOpen(x) {
      cancelPendingCardUnhover();
      playClip('card-flip-open', { gain: 0.22, rate: jitterRate(1.0, 0.05), x: x });
    }

    function playCardFlipClose(x) {
      playClip('card-flip-close', { gain: 0.18, rate: jitterRate(1.0, 0.05), x: x });
    }

    function bindUnlockGestures() {
      if (gesturesBound) {
        return;
      }
      gesturesBound = true;
      function onFirstGesture(ev) {
        var target = ev && ev.target instanceof Element ? ev.target : null;
        var sfxBtn = document.getElementById('sfx-toggle');
        if (target && sfxBtn && sfxBtn.contains(target)) {
          return;
        }
        unlock();
        window.removeEventListener('pointerdown', onFirstGesture, true);
        window.removeEventListener('keydown', onFirstGesture, true);
        window.removeEventListener('click', onFirstGesture, true);
      }
      window.addEventListener('pointerdown', onFirstGesture, { capture: true, passive: true });
      window.addEventListener('keydown', onFirstGesture, { capture: true, passive: true });
      window.addEventListener('click', onFirstGesture, { capture: true, passive: true });
    }

    window.addEventListener('wimpys-sfx-change', function (ev) {
      var next = ev && ev.detail ? Boolean(ev.detail.enabled) : document.documentElement.dataset.sfx !== 'off';
      setEnabled(next);
    });

    function getState() {
      return {
        enabled: enabled,
        unlocked: unlocked,
        ext: detectExt(),
        ctxState: audioCtx ? audioCtx.state : 'uncreated',
        decodedCount: buffers.size,
        totalClips: SFX_ALL_CLIPS.length,
        activeVoices: activeVoices.size,
        playCount: playCount,
      };
    }

    return {
      unlock: unlock,
      setEnabled: setEnabled,
      bindUnlockGestures: bindUnlockGestures,
      playCardDeal: playCardDeal,
      playCardStack: playCardStack,
      playCardHover: playCardHover,
      playCardUnhover: playCardUnhover,
      scheduleCardUnhover: scheduleCardUnhover,
      cancelPendingCardUnhover: cancelPendingCardUnhover,
      playCardFlipOpen: playCardFlipOpen,
      playCardFlipClose: playCardFlipClose,
      getState: getState,
    };
  })();

  window.__sfxDebug = function () {
    return tabletopSfx.getState();
  };

  function normalizePath(pathname) {
    return String(pathname || '/').replace(/\/+$/, '') || '/';
  }

  function isOnBlogHome() {
    try {
      var home = new URL(BLOG_HOME_HREF, window.location.href);
      return normalizePath(window.location.pathname) === normalizePath(home.pathname) && !window.location.search;
    } catch (_) {
      return normalizePath(window.location.pathname) === '/blog' && !window.location.search;
    }
  }

  function safePostUrl(raw) {
    try {
      var u = new URL(String(raw || ''), window.location.href);
      if (u.protocol === 'http:' || u.protocol === 'https:') {
        return u.href;
      }
    } catch (_) {
      // Ignore malformed URLs.
    }
    return BLOG_HOME_HREF;
  }

  function readBlogCardsData() {
    var node = document.getElementById('blog-cards-data');
    if (!node || !node.textContent) {
      return [];
    }
    try {
      var parsed = JSON.parse(node.textContent);
      return Array.isArray(parsed) ? parsed : [];
    } catch (_) {
      return [];
    }
  }

  // ---------------------------------------------------------------------------
  // Canvas 2D & PixiJS v8 texture helpers (matching wimpys.world/app.js)
  // ---------------------------------------------------------------------------

  function createCanvas(w, h) {
    var canvas = document.createElement('canvas');
    canvas.width = Math.round(w * TEX_SCALE);
    canvas.height = Math.round(h * TEX_SCALE);
    var ctx = canvas.getContext('2d');
    ctx.scale(TEX_SCALE, TEX_SCALE);
    return { canvas: canvas, ctx: ctx };
  }

  function canvasToTexture(canvas) {
    var source = new PIXI.CanvasSource({
      resource: canvas,
      resolution: TEX_SCALE,
      scaleMode: 'linear',
      autoGenerateMipmaps: true,
      maxAnisotropy: 4,
    });
    return new PIXI.Texture({ source: source });
  }

  function roundedRectPath(ctx, x, y, w, h, r) {
    var rr = Math.min(r, w / 2, h / 2);
    ctx.beginPath();
    ctx.moveTo(x + rr, y);
    ctx.arcTo(x + w, y, x + w, y + h, rr);
    ctx.arcTo(x + w, y + h, x, y + h, rr);
    ctx.arcTo(x, y + h, x, y, rr);
    ctx.arcTo(x, y, x + w, y, rr);
    ctx.closePath();
  }

  function truncateText(ctx, text, maxW) {
    var str = String(text || '').trim();
    if (!str) {
      return '';
    }
    if (ctx.measureText(str).width <= maxW) {
      return str;
    }
    var ellipsis = '\u2026';
    var lo = 0;
    var hi = str.length;
    while (lo < hi) {
      var mid = Math.ceil((lo + hi) / 2);
      if (ctx.measureText(str.slice(0, mid).trimEnd() + ellipsis).width <= maxW) {
        lo = mid;
      } else {
        hi = mid - 1;
      }
    }
    return str.slice(0, Math.max(1, lo)).trimEnd() + ellipsis;
  }

  function wrapLines(ctx, text, maxW, maxLines) {
    var words = String(text || '').trim().split(/\s+/).filter(Boolean);
    if (words.length === 0) {
      return [];
    }
    var lines = [];
    var current = '';
    for (var i = 0; i < words.length; i += 1) {
      var candidate = current ? current + ' ' + words[i] : words[i];
      if (ctx.measureText(candidate).width <= maxW || !current) {
        current = candidate;
      } else {
        lines.push(current);
        if (lines.length === maxLines - 1) {
          var rest = words.slice(i).join(' ');
          lines.push(truncateText(ctx, rest, maxW));
          return lines;
        }
        current = words[i];
      }
    }
    if (current) {
      lines.push(truncateText(ctx, current, maxW));
    }
    return lines.slice(0, maxLines);
  }

  function buildSoftShadowTexture(w, h, r, pad) {
    var totalW = w + pad * 2;
    var totalH = h + pad * 2;
    var built = createCanvas(totalW, totalH);
    var ctx = built.ctx;
    ctx.save();
    ctx.shadowColor = 'rgba(0, 0, 0, 0.85)';
    ctx.shadowBlur = pad * 0.72;
    ctx.shadowOffsetX = 0;
    ctx.shadowOffsetY = 4;
    ctx.fillStyle = 'rgba(0, 0, 0, 0.65)';
    roundedRectPath(ctx, pad, pad, w, h, r);
    ctx.fill();
    ctx.restore();
    return canvasToTexture(built.canvas);
  }

  function buildFoilTexture(w, h, r, flipDiagonal) {
    var built = createCanvas(w + CARD_PAD * 2, h + CARD_PAD * 2);
    var ctx = built.ctx;
    ctx.save();
    ctx.translate(CARD_PAD, CARD_PAD);
    roundedRectPath(ctx, 0, 0, w, h, r);
    ctx.clip();

    var grad = flipDiagonal
      ? ctx.createLinearGradient(w, 0, 0, h)
      : ctx.createLinearGradient(0, 0, w, h);
    grad.addColorStop(0.0, 'rgba(245, 194, 231, 0.0)');
    grad.addColorStop(0.24, 'rgba(203, 166, 247, 0.24)');
    grad.addColorStop(0.40, 'rgba(137, 180, 250, 0.34)');
    grad.addColorStop(0.50, 'rgba(255, 255, 255, 0.42)');
    grad.addColorStop(0.60, 'rgba(148, 226, 213, 0.32)');
    grad.addColorStop(0.76, 'rgba(249, 226, 175, 0.20)');
    grad.addColorStop(1.0, 'rgba(245, 194, 231, 0.0)');
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, w, h);
    ctx.restore();
    return canvasToTexture(built.canvas);
  }

  function buildSparkleTexture() {
    var s = 20;
    var built = createCanvas(s, s);
    var ctx = built.ctx;
    var c = s / 2;
    ctx.fillStyle = '#ffffff';
    ctx.beginPath();
    ctx.moveTo(c, 1);
    ctx.quadraticCurveTo(c + 1.5, c - 1.5, s - 1, c);
    ctx.quadraticCurveTo(c + 1.5, c + 1.5, c, s - 1);
    ctx.quadraticCurveTo(c - 1.5, c + 1.5, 1, c);
    ctx.quadraticCurveTo(c - 1.5, c - 1.5, c, 1);
    ctx.closePath();
    ctx.fill();
    return canvasToTexture(built.canvas);
  }

  // ---------------------------------------------------------------------------
  // Scrabble tile cache & 7x7 miniature Scrabble board dock painter
  // ---------------------------------------------------------------------------

  function computeMiniBoardGrid(w, h) {
    var padX = w < 74 ? 5 : 8;
    var gridSize = Math.min(w - padX * 2, Math.floor(h * 0.62));
    var cell = gridSize / 7;
    var gx = (w - gridSize) / 2;
    var gy = w < 74 ? 9 : 12;
    return { gridSize: gridSize, cell: cell, gx: gx, gy: gy };
  }

  function buildScrabbleTileTexture(ch, p) {
    var built = createCanvas(SCRABBLE_TEX_SIZE, SCRABBLE_TEX_SIZE);
    var ctx = built.ctx;
    var s = SCRABBLE_TEX_BASE;
    var r = SCRABBLE_TILE_RADIUS;
    var bevelH = 6;
    var faceH = s - bevelH;

    ctx.save();
    ctx.translate(SCRABBLE_TILE_PAD, SCRABBLE_TILE_PAD);

    roundedRectPath(ctx, 0.5, 0.5, s - 1, s - 1, r);
    var bevelGrad = ctx.createLinearGradient(0, faceH - 6, 0, s);
    bevelGrad.addColorStop(0, '#f2cdcd');
    bevelGrad.addColorStop(0.58, '#fab387');
    bevelGrad.addColorStop(1, '#e69b72');
    ctx.fillStyle = bevelGrad;
    ctx.fill();

    ctx.save();
    roundedRectPath(ctx, 0.5, 0.5, s - 1, faceH, r);
    var faceGrad = ctx.createLinearGradient(0, 0, 0, faceH);
    faceGrad.addColorStop(0, '#faf0ed');
    faceGrad.addColorStop(0.28, '#f5e0dc');
    faceGrad.addColorStop(1, '#ecd0ca');
    ctx.fillStyle = faceGrad;
    ctx.fill();
    ctx.clip();

    ctx.strokeStyle = 'rgba(130, 82, 68, 0.045)';
    ctx.lineWidth = 1;
    for (var y = 7; y < faceH; y += 7) {
      ctx.beginPath();
      ctx.moveTo(0, y);
      ctx.lineTo(s, y + 0.5);
      ctx.stroke();
    }

    ctx.strokeStyle = 'rgba(255, 255, 255, 0.68)';
    ctx.lineWidth = 1.4;
    ctx.beginPath();
    ctx.moveTo(r, 1.5);
    ctx.lineTo(s - r, 1.5);
    ctx.stroke();

    ctx.strokeStyle = 'rgba(250, 179, 135, 0.52)';
    ctx.lineWidth = 1.2;
    ctx.beginPath();
    ctx.moveTo(r * 0.7, faceH - 0.5);
    ctx.lineTo(s - r * 0.7, faceH - 0.5);
    ctx.stroke();
    ctx.restore();

    roundedRectPath(ctx, 0.5, 0.5, s - 1, s - 1, r);
    ctx.strokeStyle = p.name === 'latte' ? 'rgba(76, 79, 105, 0.24)' : 'rgba(242, 205, 205, 0.42)';
    ctx.lineWidth = 1.1;
    ctx.stroke();

    var upper = String(ch).toUpperCase();
    var pts = Object.prototype.hasOwnProperty.call(SCRABBLE_POINTS, upper) ? SCRABBLE_POINTS[upper] : null;
    ctx.fillStyle = '#1e1e2e';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';

    if (pts !== null) {
      ctx.font = '700 33px ' + FONT_SANS;
      ctx.fillText(upper, s * 0.47, faceH * 0.51);

      ctx.font = '700 ' + (pts >= 10 ? 11 : 12.5) + 'px ' + FONT_MONO;
      ctx.fillStyle = 'rgba(30, 30, 46, 0.84)';
      ctx.textAlign = 'right';
      ctx.textBaseline = 'alphabetic';
      ctx.fillText(String(pts), s - 6.5, faceH - 5.5);
    } else {
      ctx.font = '700 34px ' + FONT_SANS;
      ctx.fillText(upper, s * 0.5, faceH * 0.52);
    }

    ctx.restore();
    return canvasToTexture(built.canvas);
  }

  function getScrabbleTileTexture(ch, p) {
    var upper = String(ch).toUpperCase();
    var key = p.name + ':' + upper;
    if (state.scrabbleTexCache.has(key)) {
      return state.scrabbleTexCache.get(key);
    }
    var tex = buildScrabbleTileTexture(upper, p);
    state.scrabbleTexCache.set(key, tex);
    return tex;
  }

  function drawScrabbleDockCanvas(canvas, deck, isHighlighted, isStacked, w, h, p) {
    var ctx = canvas.getContext('2d');
    ctx.save();
    ctx.setTransform(TEX_SCALE, 0, 0, TEX_SCALE, 0, 0);
    ctx.clearRect(0, 0, w, h);

    var acc = accentColor(p, deck.accent);
    var radius = 11;
    var isLatte = p.name === 'latte';
    var boardSurface = isLatte ? '#e6e9ef' : '#1e1e2e';

    ctx.save();
    roundedRectPath(ctx, 1, 1, w - 2, h - 2, radius);
    if (isStacked) {
      ctx.fillStyle = boardSurface;
    } else {
      ctx.fillStyle = isLatte ? 'rgba(230, 233, 239, 0.68)' : 'rgba(30, 30, 46, 0.72)';
    }
    ctx.fill();
    ctx.clip();

    var topGrad = ctx.createLinearGradient(0, 0, w, 0);
    topGrad.addColorStop(0, acc);
    topGrad.addColorStop(0.55, p.peach);
    topGrad.addColorStop(1, p.teal);
    ctx.fillStyle = topGrad;
    ctx.globalAlpha = isStacked ? 1 : 0.72;
    ctx.fillRect(0, 0, w, isHighlighted ? 4 : 3);
    ctx.globalAlpha = 1;

    var grid = computeMiniBoardGrid(w, h);
    var gridSize = grid.gridSize;
    var cell = grid.cell;
    var gx = grid.gx;
    var gy = grid.gy;

    roundedRectPath(ctx, gx - 1.5, gy - 1.5, gridSize + 3, gridSize + 3, 4);
    ctx.fillStyle = isLatte ? '#dce0e8' : '#181825';
    ctx.fill();

    var bonusFill = {
      tw: isLatte ? 'rgba(210, 15, 57, 0.22)' : 'rgba(243, 139, 168, 0.28)',
      dw: isLatte ? 'rgba(254, 100, 11, 0.20)' : 'rgba(250, 179, 135, 0.26)',
      tl: isLatte ? 'rgba(30, 102, 245, 0.20)' : 'rgba(137, 180, 250, 0.26)',
      dl: isLatte ? 'rgba(23, 146, 153, 0.20)' : 'rgba(148, 226, 213, 0.25)',
      star: isLatte ? 'rgba(220, 138, 120, 0.30)' : 'rgba(245, 224, 220, 0.24)',
    };

    for (var row = 0; row < 7; row += 1) {
      for (var col = 0; col < 7; col += 1) {
        var cx = gx + col * cell;
        var cy = gy + row * cell;
        var bonus = MINI_BOARD_BONUSES[col + ',' + row];
        ctx.fillStyle = bonus
          ? bonusFill[bonus]
          : (isLatte ? 'rgba(239, 241, 245, 0.72)' : 'rgba(49, 50, 68, 0.56)');
        ctx.fillRect(cx + 0.5, cy + 0.5, cell - 1, cell - 1);
      }
    }

    ctx.strokeStyle = isLatte ? 'rgba(76, 79, 105, 0.16)' : 'rgba(205, 214, 244, 0.12)';
    ctx.lineWidth = 0.75;
    for (var i = 0; i <= 7; i += 1) {
      var px = gx + i * cell;
      var py = gy + i * cell;
      ctx.beginPath();
      ctx.moveTo(px, gy);
      ctx.lineTo(px, gy + gridSize);
      ctx.stroke();
      ctx.beginPath();
      ctx.moveTo(gx, py);
      ctx.lineTo(gx + gridSize, py);
      ctx.stroke();
    }

    ctx.fillStyle = acc;
    ctx.globalAlpha = isStacked ? 0.72 : 0.85;
    ctx.font = '700 ' + Math.max(7, Math.round(cell * 0.72)) + 'px ' + FONT_SANS;
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText('\u2605', gx + 3.5 * cell, gy + 3.5 * cell + 0.5);
    ctx.globalAlpha = 1;

    roundedRectPath(ctx, gx - 1.5, gy - 1.5, gridSize + 3, gridSize + 3, 4);
    ctx.strokeStyle = isHighlighted ? acc : p.surface1;
    ctx.globalAlpha = isHighlighted ? 0.65 : 0.72;
    ctx.lineWidth = 1;
    ctx.stroke();
    ctx.globalAlpha = 1;

    var footerTop = gy + gridSize + 4;
    var footerH = h - footerTop - 4;
    ctx.font = '700 ' + (w < 84 ? 11.5 : 13.5) + 'px ' + FONT_SANS;
    ctx.fillStyle = isHighlighted ? p.text : p.subtext;
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText(deck.label, w / 2, footerTop + footerH * 0.52);

    ctx.restore();

    roundedRectPath(ctx, 1, 1, w - 2, h - 2, radius);
    if (!isStacked) {
      ctx.save();
      ctx.setLineDash([6, 4]);
      ctx.strokeStyle = isHighlighted ? acc : p.surface1;
      ctx.globalAlpha = isHighlighted ? 0.85 : 0.65;
      ctx.lineWidth = isHighlighted ? 1.8 : 1.3;
      ctx.stroke();
      ctx.restore();
    } else {
      ctx.strokeStyle = isHighlighted ? acc : p.surface1;
      ctx.lineWidth = isHighlighted ? 2 : 1.5;
      ctx.stroke();
    }

    ctx.restore();
  }

  function rebuildMiniBoardSprites(drec, p) {
    if (!drec || !drec.miniBoard) {
      return;
    }
    var miniBoard = drec.miniBoard;
    while (miniBoard.tiles.length > 0) {
      var old = miniBoard.tiles.pop();
      old.sprite.destroy();
    }

    var deckW = state.layout.deckW;
    var deckH = state.layout.deckH;
    var grid = computeMiniBoardGrid(deckW, deckH);
    var cell = grid.cell;
    var gx = grid.gx;
    var gy = grid.gy;
    var inset = Math.max(0.4, cell * 0.05);
    var baseScale = (cell - inset * 2) / SCRABBLE_TEX_BASE;
    var board = MINI_SCRABBLE_BOARDS[state.miniBoardIdx] || MINI_SCRABBLE_BOARDS[0];

    for (var i = 0; i < board.length; i += 1) {
      var spec = board[i];
      var tex = getScrabbleTileTexture(spec.ch, p);
      var sprite = new PIXI.Sprite(tex);
      sprite.anchor.set(0.5);
      var baseX = gx + (spec.col + 0.5) * cell - deckW / 2;
      var baseY = gy + (spec.row + 0.5) * cell - deckH / 2;
      sprite.position.set(baseX, baseY);
      sprite.scale.set(baseScale);
      miniBoard.container.addChild(sprite);
      miniBoard.tiles.push({ sprite: sprite, ch: spec.ch });
    }
  }

  // ---------------------------------------------------------------------------
  // Portrait 5:7 deck painters (stack slice, dealt slot, card back)
  // ---------------------------------------------------------------------------

  function buildDeckSliceTexture(w, h, p) {
    var built = createCanvas(w, h);
    var ctx = built.ctx;
    var radius = 11;
    roundedRectPath(ctx, 1, 1, w - 2, h - 2, radius);
    ctx.fillStyle = p.name === 'latte' ? p.surface0 : p.mantle;
    ctx.fill();
    ctx.strokeStyle = p.surface1;
    ctx.lineWidth = 1;
    ctx.stroke();

    ctx.strokeStyle = p.name === 'latte' ? 'rgba(255, 255, 255, 0.55)' : 'rgba(205, 214, 244, 0.14)';
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.moveTo(radius, h - 2.2);
    ctx.lineTo(w - radius, h - 2.2);
    ctx.stroke();

    return canvasToTexture(built.canvas);
  }

  function drawDeckDealtSlotCanvas(canvas, deck, totalCount, isActive, w, h, p) {
    if (deck.isScrabble) {
      drawScrabbleDockCanvas(canvas, deck, isActive, false, w, h, p);
      return;
    }
    var ctx = canvas.getContext('2d');
    ctx.save();
    ctx.setTransform(TEX_SCALE, 0, 0, TEX_SCALE, 0, 0);
    ctx.clearRect(0, 0, w, h);

    var acc = accentColor(p, deck.accent);
    var radius = 11;

    roundedRectPath(ctx, 1.5, 1.5, w - 3, h - 3, radius);
    ctx.fillStyle = p.name === 'latte' ? 'rgba(188, 192, 204, 0.34)' : 'rgba(17, 17, 27, 0.44)';
    ctx.fill();

    ctx.save();
    ctx.setLineDash([6, 4]);
    ctx.strokeStyle = isActive ? acc : p.surface1;
    ctx.globalAlpha = isActive ? 0.85 : 0.65;
    ctx.lineWidth = isActive ? 1.8 : 1.3;
    ctx.stroke();
    ctx.restore();

    ctx.fillStyle = isActive ? acc : p.muted;
    ctx.globalAlpha = isActive ? 0.72 : 0.4;
    ctx.font = '600 9px ' + FONT_MONO;
    ctx.textAlign = 'left';
    ctx.textBaseline = 'top';
    ctx.fillText('\u25c6', 9, 8);
    ctx.textAlign = 'right';
    ctx.textBaseline = 'bottom';
    ctx.fillText('\u25c6', w - 9, h - 8);
    ctx.globalAlpha = 1;

    ctx.font = '700 ' + (w < 96 ? 12.5 : 14) + 'px ' + FONT_SANS;
    ctx.fillStyle = isActive ? p.text : p.subtext;
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText(deck.label, w / 2, h * 0.45);

    var subStr = totalCount > 0 ? totalCount + ' dealt' : 'Dealt';
    ctx.font = '600 ' + (w < 96 ? 9 : 10) + 'px ' + FONT_MONO;
    var pillW = Math.min(w - 18, ctx.measureText(subStr).width + 14);
    var pillH = 18;
    var pillX = w / 2 - pillW / 2;
    var pillY = h * 0.65 - pillH / 2;
    roundedRectPath(ctx, pillX, pillY, pillW, pillH, 9);
    ctx.fillStyle = p.name === 'latte' ? 'rgba(239, 241, 245, 0.75)' : 'rgba(30, 30, 46, 0.72)';
    ctx.fill();
    ctx.strokeStyle = isActive ? acc : p.surface1;
    ctx.globalAlpha = isActive ? 0.65 : 0.5;
    ctx.lineWidth = 1;
    ctx.stroke();
    ctx.globalAlpha = 1;

    ctx.fillStyle = isActive ? acc : p.muted;
    ctx.fillText(subStr, w / 2, pillY + pillH / 2 + 0.5);

    ctx.restore();
  }

  function drawDeckBackCanvas(canvas, deck, isHighlighted, w, h, p) {
    if (deck.isScrabble) {
      drawScrabbleDockCanvas(canvas, deck, isHighlighted, true, w, h, p);
      return;
    }
    var ctx = canvas.getContext('2d');
    ctx.save();
    ctx.setTransform(TEX_SCALE, 0, 0, TEX_SCALE, 0, 0);
    ctx.clearRect(0, 0, w, h);

    var acc = accentColor(p, deck.accent);
    var radius = 11;

    ctx.save();
    roundedRectPath(ctx, 1, 1, w - 2, h - 2, radius);
    ctx.fillStyle = isHighlighted ? p.base : p.mantle;
    ctx.fill();
    ctx.clip();

    ctx.strokeStyle = isHighlighted
      ? (p.name === 'latte' ? 'rgba(136, 57, 239, 0.13)' : 'rgba(203, 166, 247, 0.13)')
      : (p.name === 'latte' ? 'rgba(76, 79, 105, 0.07)' : 'rgba(205, 214, 244, 0.06)');
    ctx.lineWidth = 1;
    for (var x = -h; x < w + h; x += 12) {
      ctx.beginPath();
      ctx.moveTo(x, 0);
      ctx.lineTo(x + h, h);
      ctx.stroke();
      ctx.beginPath();
      ctx.moveTo(x + h, 0);
      ctx.lineTo(x, h);
      ctx.stroke();
    }

    var grad = ctx.createLinearGradient(0, 0, w, 0);
    grad.addColorStop(0, acc);
    grad.addColorStop(0.65, p.blue);
    grad.addColorStop(1, p.teal);
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, w, isHighlighted ? 4 : 3);

    roundedRectPath(ctx, 6, 7.5, w - 12, h - 13.5, 7);
    ctx.strokeStyle = isHighlighted ? acc : p.surface1;
    ctx.globalAlpha = isHighlighted ? 0.55 : 0.72;
    ctx.lineWidth = 1;
    ctx.stroke();
    ctx.globalAlpha = 1;

    ctx.fillStyle = acc;
    ctx.globalAlpha = 0.78;
    ctx.font = '600 9px ' + FONT_MONO;
    ctx.textAlign = 'left';
    ctx.textBaseline = 'top';
    ctx.fillText('\u25c6', 10, 11);
    ctx.textAlign = 'right';
    ctx.textBaseline = 'bottom';
    ctx.fillText('\u25c6', w - 10, h - 10);
    ctx.globalAlpha = 1;

    ctx.font = '700 ' + (w < 96 ? 13 : 14.5) + 'px ' + FONT_SANS;
    ctx.fillStyle = p.text;
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText(deck.label, w / 2, h * 0.44);

    var pillW = w < 96 ? 50 : 58;
    var pillH = 20;
    var pillX = w / 2 - pillW / 2;
    var pillY = h * 0.65 - pillH / 2;
    roundedRectPath(ctx, pillX, pillY, pillW, pillH, 10);
    ctx.fillStyle = isHighlighted ? acc : p.base;
    ctx.fill();
    if (!isHighlighted) {
      ctx.strokeStyle = p.surface1;
      ctx.lineWidth = 1;
      ctx.stroke();
    }

    ctx.restore();

    roundedRectPath(ctx, 1, 1, w - 2, h - 2, radius);
    ctx.strokeStyle = isHighlighted ? acc : p.surface1;
    ctx.lineWidth = isHighlighted ? 2 : 1.5;
    ctx.stroke();

    ctx.restore();
  }

  // ---------------------------------------------------------------------------
  // Top Trumps Blog Post Card Face Painter (224 x 314 @ 2x, CARD_PAD = 2)
  // ---------------------------------------------------------------------------

  function drawCardFaceToCanvas(canvas, item, p, renderScale, pad) {
    var scale = typeof renderScale === 'number' && renderScale > 0 ? renderScale : TEX_SCALE;
    var padPx = typeof pad === 'number' && pad >= 0 ? pad : CARD_PAD;
    var ctx = canvas.getContext('2d');
    ctx.save();
    ctx.setTransform(scale, 0, 0, scale, 0, 0);
    ctx.imageSmoothingEnabled = true;
    ctx.imageSmoothingQuality = 'high';
    ctx.clearRect(0, 0, CARD_W + padPx * 2, CARD_H + padPx * 2);
    ctx.translate(padPx, padPx);

    var accent = accentColor(p, item.accent || 'peach');
    var padX = 14;
    var topLeft = item.label || 'Blog';
    var topBadge = '';
    var readTimeVal = item.readTime ? item.readTime + ' min' : '\u2014';

    var rows = [
      {
        label: 'READ TIME',
        value: readTimeVal,
        valueColor: p.text,
      },
      {
        label: 'PUBLISHED',
        value: item.date || item.dateISO || '\u2014',
        valueColor: p.subtext,
      },
    ];

    // Card body clipped to rounded playing-card silhouette
    ctx.save();
    roundedRectPath(ctx, 0.75, 0.75, CARD_W - 1.5, CARD_H - 1.5, CARD_RADIUS);
    ctx.fillStyle = p.base;
    ctx.fill();
    ctx.clip();

    // Subtle vertical sheen tint from top
    var bgTint = ctx.createLinearGradient(0, 1, 0, 121);
    bgTint.addColorStop(0, p.name === 'latte' ? 'rgba(255,255,255,0.45)' : 'rgba(255,255,255,0.03)');
    bgTint.addColorStop(1, 'rgba(255,255,255,0)');
    ctx.fillStyle = bgTint;
    ctx.fillRect(0, 1, CARD_W, 120);

    // Subtle Top Trumps inner hairline frame
    roundedRectPath(ctx, 5.5, 8.5, CARD_W - 11, CARD_H - 14, 10);
    ctx.strokeStyle = p.innerFrame;
    ctx.lineWidth = 1;
    ctx.stroke();

    // 1. Top index row (y = 23) — full inner width for category, no top-right pill
    var topY = 23;
    ctx.fillStyle = accent;
    ctx.beginPath();
    ctx.arc(padX + 4, topY, 4, 0, Math.PI * 2);
    ctx.fill();

    ctx.font = '500 10.5px ' + FONT_MONO;
    ctx.fillStyle = p.subtext;
    ctx.textBaseline = 'middle';
    ctx.textAlign = 'left';
    var maxLeftW = topBadge ? 82 : CARD_W - padX * 2 - 14;
    ctx.fillText(truncateText(ctx, topLeft, maxLeftW), padX + 12, topY + 0.5);

    // 2. Upper unframed illustration panel (y = 38..108)
    var artCx = CARD_W / 2;
    var artCy = 73;
    var halo = ctx.createRadialGradient(artCx, artCy, 4, artCx, artCy, 38);
    halo.addColorStop(0, hexToRgba(accent, p.name === 'latte' ? 0.14 : 0.16));
    halo.addColorStop(1, 'rgba(0, 0, 0, 0)');
    ctx.fillStyle = halo;
    ctx.beginPath();
    ctx.arc(artCx, artCy, 38, 0, Math.PI * 2);
    ctx.fill();

    if (blogIconPath2D) {
      var iconBox = 44;
      var iconScale = iconBox / 24;
      ctx.save();
      ctx.translate(artCx - iconBox / 2, artCy - iconBox / 2);
      ctx.scale(iconScale, iconScale);
      ctx.fillStyle = accent;
      ctx.fill(blogIconPath2D);
      ctx.restore();
    } else {
      roundedRectPath(ctx, artCx - 22, artCy - 22, 44, 44, 11);
      ctx.fillStyle = p.surface0;
      ctx.fill();
      ctx.strokeStyle = accent;
      ctx.lineWidth = 1.5;
      ctx.stroke();
    }

    // 3. Bold Work Sans title + crisp excerpt filling space above bottom stat band
    var textW = CARD_W - padX * 2;
    ctx.textAlign = 'left';
    ctx.textBaseline = 'top';
    ctx.font = '700 15.5px ' + FONT_SANS;
    ctx.fillStyle = p.text;

    var titleLines = wrapLines(ctx, item.title || 'Blog Post', textW, 2);
    var cursorY = 114;
    if (titleLines.length === 1) {
      ctx.fillText(titleLines[0], padX, cursorY);
      cursorY += 22;
    } else {
      ctx.font = '700 14px ' + FONT_SANS;
      var tightTitle = wrapLines(ctx, item.title || 'Blog Post', textW, 2);
      for (var tl = 0; tl < tightTitle.length; tl += 1) {
        ctx.fillText(tightTitle[tl], padX, cursorY);
        cursorY += 17;
      }
      cursorY += 3;
    }

    var rowH = 25;
    var rowGap = 3;
    var rowW = CARD_W - padX * 2;
    var rowCount = rows.length;
    var rowsBlockH = rowCount * rowH + (rowCount - 1) * rowGap;
    var rowsStartY = 302 - rowsBlockH;

    var descLineH = 15;
    ctx.font = '400 11.2px ' + FONT_SANS;
    ctx.fillStyle = p.subtext;
    var availDescH = Math.max(descLineH * 2, rowsStartY - 8 - cursorY);
    var maxDescLines = Math.max(2, Math.floor(availDescH / descLineH));
    var descLines = wrapLines(ctx, item.description || '', textW, maxDescLines);
    for (var dl = 0; dl < descLines.length; dl += 1) {
      ctx.fillText(descLines[dl], padX, cursorY);
      cursorY += descLineH;
    }

    // 4. Bottom-anchored Top Trumps stat rows (ending at y = 302)
    for (var r = 0; r < rowCount; r += 1) {
      var row = rows[r];
      var ry = rowsStartY + r * (rowH + rowGap);

      roundedRectPath(ctx, padX, ry, rowW, rowH, 6);
      ctx.fillStyle = r % 2 === 0 ? p.rowEven : p.rowOdd;
      ctx.fill();

      ctx.font = '600 9px ' + FONT_MONO;
      ctx.fillStyle = p.muted;
      ctx.textAlign = 'left';
      ctx.textBaseline = 'middle';
      ctx.fillText(row.label, padX + 8, ry + rowH / 2 + 0.5);
      var labelW = ctx.measureText(row.label).width;

      ctx.font = '600 10.5px ' + FONT_MONO;
      ctx.fillStyle = row.valueColor || p.text;
      ctx.textAlign = 'right';
      var maxValW = Math.max(68, rowW - 22 - labelW);
      ctx.fillText(truncateText(ctx, row.value, maxValW), padX + rowW - 8, ry + rowH / 2 + 0.5);
    }

    ctx.restore(); // End clip

    // Outer crisp 1.5px border
    roundedRectPath(ctx, 0.75, 0.75, CARD_W - 1.5, CARD_H - 1.5, CARD_RADIUS);
    ctx.strokeStyle = p.surface1;
    ctx.lineWidth = 1.5;
    ctx.stroke();

    // Vitrine feathered neon top curve (2.4px halo + 1.2px core) following CARD_RADIUS corners
    var topGrad = ctx.createLinearGradient(0.75, 0, CARD_W - 0.75, 0);
    topGrad.addColorStop(0, hexToRgba(p.mauve, 0));
    topGrad.addColorStop(0.1, p.mauve);
    topGrad.addColorStop(0.5, p.blue);
    topGrad.addColorStop(0.9, p.teal);
    topGrad.addColorStop(1, hexToRgba(p.teal, 0));
    ctx.beginPath();
    ctx.moveTo(0.75, 0.75 + CARD_RADIUS);
    ctx.arcTo(0.75, 0.75, 0.75 + CARD_RADIUS, 0.75, CARD_RADIUS);
    ctx.lineTo(CARD_W - 0.75 - CARD_RADIUS, 0.75);
    ctx.arcTo(CARD_W - 0.75, 0.75, CARD_W - 0.75, 0.75 + CARD_RADIUS, CARD_RADIUS);
    ctx.strokeStyle = topGrad;
    ctx.lineCap = 'round';
    ctx.save();
    ctx.globalAlpha = 0.32;
    ctx.lineWidth = 2.4;
    ctx.stroke();
    ctx.globalAlpha = 0.95;
    ctx.lineWidth = 1.2;
    ctx.stroke();
    ctx.restore();

    ctx.restore();
  }

  // ---------------------------------------------------------------------------
  // 3D perspective tilt projection & sparkle burst
  // ---------------------------------------------------------------------------

  function projectCardCorners(rotX, rotY) {
    var hw = CARD_W / 2 + CARD_PAD;
    var hh = CARD_H / 2 + CARD_PAD;
    var cosY = Math.cos(rotY);
    var sinY = Math.sin(rotY);
    var cosX = Math.cos(rotX);
    var sinX = Math.sin(rotX);
    var d = TILT_PERSPECTIVE_D;

    var raw = [
      [-hw, -hh],
      [hw, -hh],
      [hw, hh],
      [-hw, hh],
    ];
    var out = new Array(8);
    for (var i = 0; i < 4; i += 1) {
      var x0 = raw[i][0];
      var y0 = raw[i][1];
      var x1 = x0 * cosY;
      var z1 = -x0 * sinY;
      var y2 = y0 * cosX - z1 * sinX;
      var z2 = y0 * sinX + z1 * cosX;
      var scale = d / (d - z2);
      out[i * 2] = x1 * scale;
      out[i * 2 + 1] = y2 * scale;
    }
    return out;
  }

  function applyCardPerspective(rec, rotX, rotY) {
    var isFlat = rotX === 0 && rotY === 0;
    var c = isFlat ? FLAT_CARD_CORNERS : projectCardCorners(rotX, rotY);
    rec.cardMesh.setCorners(c[0], c[1], c[2], c[3], c[4], c[5], c[6], c[7]);
    rec.foilMeshA.setCorners(c[0], c[1], c[2], c[3], c[4], c[5], c[6], c[7]);
    rec.foilMeshB.setCorners(c[0], c[1], c[2], c[3], c[4], c[5], c[6], c[7]);
  }

  function spawnDealSparkles(x, y, accentHex) {
    if (!state.particlesLayer || !state.sparkleTex || isReducedMotion()) {
      return;
    }
    var color = hexToNumber(accentHex);
    var count = 5;
    for (var i = 0; i < count; i += 1) {
      var sp = new PIXI.Sprite(state.sparkleTex);
      sp.anchor.set(0.5);
      sp.tint = color;
      var angle = (Math.PI * 2 * i) / count + seeded(x + i) * 0.6;
      var dist = 54 + Math.abs(seeded(y + i * 3)) * 52;
      sp.position.set(x + Math.cos(angle) * dist * 0.7, y + Math.sin(angle) * dist * 0.9);
      sp.scale.set(0.55 + Math.abs(seeded(i + 7)) * 0.5);
      sp.alpha = 0.95;
      state.particlesLayer.addChild(sp);

      state.particles.push({
        sprite: sp,
        vx: Math.cos(angle) * (48 + Math.abs(seeded(i + 19)) * 42),
        vy: Math.sin(angle) * (48 + Math.abs(seeded(i + 29)) * 42) - 18,
        vRot: (i % 2 === 0 ? 1 : -1) * 3.8,
        life: 0.44,
        maxLife: 0.44,
      });
    }
  }

  function spawnDeckArrivalSparkles(x, y, accentHex) {
    if (!state.particlesLayer || !state.sparkleTex || isReducedMotion()) {
      return;
    }
    var color = hexToNumber(accentHex);
    var count = 4;
    for (var i = 0; i < count; i += 1) {
      var sp = new PIXI.Sprite(state.sparkleTex);
      sp.anchor.set(0.5);
      sp.tint = color;
      var angle = (Math.PI * 2 * i) / count + seeded(x + y + i * 5) * 0.9;
      var dist = 24 + Math.abs(seeded(y + i * 7)) * 28;
      sp.position.set(x + Math.cos(angle) * dist, y + Math.sin(angle) * dist * 1.15);
      sp.scale.set(0.5 + Math.abs(seeded(i + 11)) * 0.45);
      sp.alpha = 0.95;
      state.particlesLayer.addChild(sp);

      state.particles.push({
        sprite: sp,
        vx: Math.cos(angle) * (36 + Math.abs(seeded(i + 23)) * 28),
        vy: Math.sin(angle) * (36 + Math.abs(seeded(i + 31)) * 28) - 12,
        vRot: (i % 2 === 0 ? 1 : -1) * 4.2,
        life: 0.32,
        maxLife: 0.32,
      });
    }
  }

  // ---------------------------------------------------------------------------
  // Layout measurement (5-deck dock + optional dynamic blog card rows)
  // ---------------------------------------------------------------------------

  function measureLayout() {
    var viewportW = window.innerWidth;
    var viewportH = window.innerHeight;
    var deckCount = DECKS.length;
    var narrow = viewportW < 640;
    var deckGap = narrow ? 8 : 24;
    var deckW = narrow
      ? Math.max(58, Math.min(90, Math.floor((viewportW - 24 - deckGap * (deckCount - 1)) / deckCount)))
      : 104;
    var deckH = Math.round(deckW * (CARD_H / CARD_W));
    var dockStageH = DECK_STACK_MAX_LIFT + 8 + deckH + 10;

    if (state.dockSlot) {
      state.dockSlot.style.height = dockStageH + 'px';
    }

    var dockRect = state.dockSlot ? state.dockSlot.getBoundingClientRect() : { top: 82, left: 0 };
    var dockOriginY = Math.round(dockRect.top + window.scrollY);
    var dockLeft = Math.round(dockRect.left + window.scrollX);

    var usableW = Math.min(1260, Math.max(260, viewportW - (narrow ? 24 : 56)));
    var cardGapX = narrow ? 16 : 26;
    var cardGapY = narrow ? 22 : 30;
    var cardScale = viewportW < 340 ? Math.max(0.84, (viewportW - 28) / CARD_W) : 1;
    var effW = CARD_W * cardScale;
    var effH = CARD_H * cardScale;
    var cols = Math.max(1, Math.min(5, Math.floor((usableW + cardGapX) / (effW + cardGapX))));

    var cardsOriginY = dockOriginY + dockStageH + 40;
    var cardsLeft = 0;
    if (state.cardsSlot) {
      var count = state.cardsData.length;
      var effCols = Math.max(1, Math.min(cols, count));
      var rows = count > 0 ? Math.ceil(count / effCols) : 0;
      var slotHeight = rows > 0
        ? Math.ceil(16 + rows * effH + Math.max(0, rows - 1) * cardGapY + 14 + 28)
        : 0;
      state.cardsSlot.style.height = slotHeight + 'px';
      var cardsRect = state.cardsSlot.getBoundingClientRect();
      cardsOriginY = Math.round(cardsRect.top + window.scrollY);
      cardsLeft = Math.round(cardsRect.left + window.scrollX);
    }

    state.layout = {
      viewportW: viewportW,
      viewportH: viewportH,
      narrow: narrow,
      dockOriginY: dockOriginY,
      dockLeft: dockLeft,
      dockStageH: dockStageH,
      cardsOriginY: cardsOriginY,
      cardsLeft: cardsLeft,
      deckW: deckW,
      deckH: deckH,
      deckGap: deckGap,
      cardScale: cardScale,
      effW: effW,
      effH: effH,
      cardGapX: cardGapX,
      cardGapY: cardGapY,
      cols: cols,
    };
  }

  function findDeckRecord(deckKey) {
    for (var i = 0; i < state.deckRecords.length; i += 1) {
      if (state.deckRecords[i].deck.key === deckKey) {
        return state.deckRecords[i];
      }
    }
    return null;
  }

  function redrawDeckRecordTextures(drec, p) {
    var deckW = state.layout.deckW;
    var deckH = state.layout.deckH;
    var isSelected = drec.deck.key === 'blog';
    drawDeckDealtSlotCanvas(drec.placeholderCanvas, drec.deck, drec.totalCount, isSelected, deckW, deckH, p);
    drec.placeholderTex.source.update();
    drawDeckBackCanvas(drec.topCardCanvas, drec.deck, isSelected, deckW, deckH, p);
    drec.topCardTex.source.update();
    if (drec.countText) {
      drec.countText.style.fill = isSelected ? (p.name === 'latte' ? '#eff1f5' : '#11111b') : p.subtext;
    }
  }

  function syncDeckVisual(drec, p, dt, snap) {
    var maxLift = drec.deck.isScrabble ? 5 : DECK_STACK_MAX_LIFT;
    var maxSlices = drec.deck.isScrabble ? 3 : DECK_STACK_SLICES;
    var ratio = drec.totalCount > 0
      ? Math.max(0, Math.min(1, drec.remainingCount / drec.totalCount))
      : 0;
    var targetLift = drec.remainingCount > 0
      ? Math.max(1.5, ratio * maxLift)
      : 0;
    var targetStackScale = drec.remainingCount > 0
      ? (drec.deck.isScrabble ? 0.97 + 0.03 * ratio : 0.93 + 0.07 * ratio)
      : (drec.deck.isScrabble ? 0.97 : 0.93);

    if (snap) {
      drec.visualLift = targetLift;
      drec.stackScale = targetStackScale;
    } else {
      var step = Math.min(1, dt * 22);
      drec.visualLift += (targetLift - drec.visualLift) * step;
      drec.stackScale += (targetStackScale - drec.stackScale) * step;
    }

    var hasCards = drec.remainingCount > 0;
    var visibleSlices = drec.remainingCount > 1
      ? Math.max(1, Math.min(maxSlices, Math.ceil(((drec.remainingCount - 1) / Math.max(1, drec.totalCount - 1)) * maxSlices)))
      : 0;

    drec.stackGroup.visible = hasCards;
    for (var k = 0; k < drec.stackSlices.length; k += 1) {
      var sl = drec.stackSlices[k];
      var show = k < visibleSlices;
      sl.visible = show;
      if (show) {
        var frac = k / Math.max(1, visibleSlices);
        var liftY = -(frac * drec.visualLift);
        sl.position.set(0, liftY);
        var sliceScale = 0.93 + 0.07 * ((k + 1) / Math.max(1, maxSlices)) * ratio;
        sl.scale.set(sliceScale);
      }
    }

    drec.topCardGroup.visible = hasCards;
    if (hasCards) {
      var catchScale = drec.catchBump > 0 ? Math.sin(drec.catchBump * Math.PI) * 0.05 : 0;
      var recoilY = drec.recoil > 0 ? Math.sin(drec.recoil * Math.PI) * 3.5 : 0;
      drec.topCardGroup.position.set(0, -drec.visualLift + recoilY);
      drec.topCardGroup.scale.set(drec.stackScale + catchScale);

      var countStr = String(drec.remainingCount);
      if (drec.lastRenderedCount !== countStr && drec.countText) {
        drec.countText.text = countStr;
        drec.lastRenderedCount = countStr;
      }
    }

    if (drec.miniBoard) {
      if (hasCards) {
        drec.miniBoard.container.position.copyFrom(drec.topCardGroup.position);
        drec.miniBoard.container.scale.copyFrom(drec.topCardGroup.scale);
      } else {
        drec.miniBoard.container.position.set(0, 0);
        drec.miniBoard.container.scale.set(1);
      }
    }

    if (drec.shadowSprite) {
      drec.shadowSprite.alpha = hasCards ? p.shadowAlpha * 0.85 * (0.42 + 0.58 * ratio) : 0;
      drec.shadowSprite.y = 5 + drec.visualLift * 0.35;
    }
  }

  function buildDecks(preserveBlogCount) {
    if (!state.decksLayer) {
      return;
    }

    var prevBlogRemaining = null;
    if (preserveBlogCount) {
      var existingBlog = findDeckRecord('blog');
      if (existingBlog) {
        prevBlogRemaining = existingBlog.remainingCount;
      }
    }

    for (var i = 0; i < state.deckRecords.length; i += 1) {
      var old = state.deckRecords[i];
      old.container.destroy({ children: true });
      old.placeholderTex.destroy(true);
      old.topCardTex.destroy(true);
    }
    state.deckRecords = [];
    if (state.deckShadowTex) {
      state.deckShadowTex.destroy(true);
    }
    if (state.deckSliceTex) {
      state.deckSliceTex.destroy(true);
    }

    var p = palette();
    var L = state.layout;
    var deckW = L.deckW;
    var deckH = L.deckH;
    var deckGap = L.deckGap;
    var stageW = state.hasCards ? L.viewportW : ((state.dockSlot && state.dockSlot.clientWidth) || L.viewportW);

    state.deckShadowTex = buildSoftShadowTexture(deckW, deckH, 11, 16);
    state.deckSliceTex = buildDeckSliceTexture(deckW, deckH, p);

    var totalW = DECKS.length * deckW + (DECKS.length - 1) * deckGap;
    var startX = (stageW - totalW) / 2;
    var baseY = state.hasCards ? L.dockOriginY : 0;
    var centerY = baseY + DECK_STACK_MAX_LIFT + 8 + deckH / 2;

    var a11yDecks = state.dockSlot ? state.dockSlot.querySelector('.pixi-a11y-decks') : null;
    if (!a11yDecks && state.dockSlot) {
      a11yDecks = document.createElement('nav');
      a11yDecks.className = 'pixi-a11y-decks';
      a11yDecks.setAttribute('aria-label', 'Site decks');
      state.dockSlot.appendChild(a11yDecks);
    }
    if (a11yDecks) {
      a11yDecks.textContent = '';
    }

    var reduced = isReducedMotion();

    for (var idx = 0; idx < DECKS.length; idx += 1) {
      (function (deck, dIdx) {
        var isSelected = deck.key === 'blog';
        var totalCount = deck.key === 'blog' && state.hasCards
          ? state.cardsData.length
          : (state.deckCounts[deck.key] || 0);
        var remainingCount;
        if (deck.key === 'blog') {
          if (prevBlogRemaining !== null) {
            remainingCount = prevBlogRemaining;
          } else {
            remainingCount = (state.hasCards && !reduced) ? state.cardsData.length : 0;
          }
        } else {
          remainingCount = totalCount;
        }

        var phBuilt = createCanvas(deckW, deckH);
        drawDeckDealtSlotCanvas(phBuilt.canvas, deck, totalCount, isSelected, deckW, deckH, p);
        var placeholderTex = canvasToTexture(phBuilt.canvas);

        var topBuilt = createCanvas(deckW, deckH);
        drawDeckBackCanvas(topBuilt.canvas, deck, isSelected, deckW, deckH, p);
        var topCardTex = canvasToTexture(topBuilt.canvas);

        var container = new PIXI.Container();
        var homeX = startX + dIdx * (deckW + deckGap) + deckW / 2;
        var homeY = centerY;
        container.position.set(homeX, homeY);

        var placeholderSprite = new PIXI.Sprite(placeholderTex);
        placeholderSprite.anchor.set(0.5);
        placeholderSprite.width = deckW;
        placeholderSprite.height = deckH;
        container.addChild(placeholderSprite);

        var shadowSprite = new PIXI.Sprite(state.deckShadowTex);
        shadowSprite.anchor.set(0.5);
        shadowSprite.position.set(0, 6);
        shadowSprite.alpha = p.shadowAlpha * 0.85;
        container.addChild(shadowSprite);

        var stackGroup = new PIXI.Container();
        var stackSlices = [];
        for (var s = 0; s < DECK_STACK_SLICES; s += 1) {
          var sl = new PIXI.Sprite(state.deckSliceTex);
          sl.anchor.set(0.5);
          sl.width = deckW;
          sl.height = deckH;
          stackGroup.addChild(sl);
          stackSlices.push(sl);
        }
        container.addChild(stackGroup);

        var topCardGroup = new PIXI.Container();
        var topCardSprite = new PIXI.Sprite(topCardTex);
        topCardSprite.anchor.set(0.5);
        topCardSprite.width = deckW;
        topCardSprite.height = deckH;
        topCardGroup.addChild(topCardSprite);

        var countText = null;
        if (!deck.isScrabble) {
          countText = new PIXI.Text({
            text: String(remainingCount),
            style: {
              fontFamily: FONT_MONO,
              fontSize: deckW < 96 ? 10 : 11,
              fontWeight: '600',
              fill: isSelected ? (p.name === 'latte' ? '#eff1f5' : '#11111b') : p.subtext,
            },
          });
          countText.anchor.set(0.5);
          countText.position.set(0, Math.round(deckH * 0.15) + 0.5);
          countText.resolution = Math.min(window.devicePixelRatio || 1, 2);
          topCardGroup.addChild(countText);
        }
        container.addChild(topCardGroup);

        var miniBoard = null;
        if (deck.isScrabble) {
          var miniTilesContainer = new PIXI.Container();
          container.addChild(miniTilesContainer);
          miniBoard = {
            container: miniTilesContainer,
            tiles: [],
          };
        }

        state.decksLayer.addChild(container);

        var linkLabel = deck.isScrabble
          ? deck.label + ' Scrabble board'
          : deck.label + ' deck (' + totalCount + (totalCount === 1 ? ' card)' : ' cards)');
        var link = document.createElement('a');
        link.className = 'pixi-a11y-deck-btn';
        link.href = deck.href;
        link.dataset.deck = deck.key;
        link.textContent = linkLabel;
        link.setAttribute('aria-label', linkLabel);
        if (isSelected) {
          link.setAttribute('aria-current', 'page');
        }

        var btnLeft = state.hasCards ? (homeX - L.dockLeft - deckW / 2) : (homeX - deckW / 2);
        var btnTop = (DECK_STACK_MAX_LIFT + 8) - DECK_STACK_MAX_LIFT / 2;
        link.style.left = Math.round(btnLeft) + 'px';
        link.style.top = Math.round(btnTop) + 'px';
        link.style.width = Math.round(deckW) + 'px';
        link.style.height = Math.round(deckH + DECK_STACK_MAX_LIFT / 2) + 'px';

        link.addEventListener('pointerenter', function () {
          state.hoveredDeckKey = deck.key;
        });
        link.addEventListener('pointerleave', function () {
          if (state.hoveredDeckKey === deck.key) {
            state.hoveredDeckKey = null;
          }
        });
        link.addEventListener('focus', function () {
          state.hoveredDeckKey = deck.key;
        });
        link.addEventListener('blur', function () {
          if (state.hoveredDeckKey === deck.key) {
            state.hoveredDeckKey = null;
          }
        });
        link.addEventListener('click', function (ev) {
          if (ev.metaKey || ev.ctrlKey || ev.shiftKey || ev.altKey || ev.button !== 0) {
            return;
          }
          var recRef = findDeckRecord(deck.key);
          if (recRef && !isReducedMotion()) {
            recRef.pressBounce = 1;
          }
          if (deck.key === 'blog') {
            if (isOnBlogHome()) {
              ev.preventDefault();
            }
            return;
          }
          if (state.pendingNavUrl || state.recallingCards.length > 0) {
            ev.preventDefault();
            state.pendingNavUrl = deck.href;
            return;
          }
          if (!isReducedMotion() && state.cardRecords.length > 0) {
            if (recallBlogCards(deck.href)) {
              ev.preventDefault();
            }
          }
        });

        if (a11yDecks) {
          a11yDecks.appendChild(link);
        }

        var drec = {
          deck: deck,
          totalCount: totalCount,
          remainingCount: remainingCount,
          lastRenderedCount: String(remainingCount),
          visualLift: 0,
          stackScale: 1,
          placeholderCanvas: phBuilt.canvas,
          placeholderTex: placeholderTex,
          placeholderSprite: placeholderSprite,
          topCardCanvas: topBuilt.canvas,
          topCardTex: topCardTex,
          topCardGroup: topCardGroup,
          topCardSprite: topCardSprite,
          countText: countText,
          miniBoard: miniBoard,
          stackGroup: stackGroup,
          stackSlices: stackSlices,
          container: container,
          shadowSprite: shadowSprite,
          link: link,
          homeX: homeX,
          homeY: homeY,
          scale: 1,
          pressBounce: 0,
          recoil: 0,
          catchBump: 0,
          rot: (dIdx - (DECKS.length - 1) / 2) * 0.018,
        };

        if (drec.miniBoard) {
          rebuildMiniBoardSprites(drec, p);
        }
        syncDeckVisual(drec, p, 0, true);
        state.deckRecords.push(drec);
      })(DECKS[idx], idx);
    }
  }

  // ---------------------------------------------------------------------------
  // Floating 224 x 314 Blog Post Cards (list / pagination / taxonomy pages)
  // ---------------------------------------------------------------------------

  function computeCardSlots(count) {
    var L = state.layout;
    var effCols = Math.max(1, Math.min(L.cols, count));
    var rows = Math.ceil(count / effCols);
    var hasSectionHead = Boolean(document.querySelector('#main .section-head'));
    var dockBottomY = L.dockOriginY + DECK_STACK_MAX_LIFT + 8 + L.deckH;
    var cardsTopY = hasSectionHead
      ? L.cardsOriginY + (L.narrow ? 28 : 18)
      : dockBottomY + 30;

    var slots = [];
    var maxBottom = cardsTopY + 180;

    for (var i = 0; i < count; i += 1) {
      var row = Math.floor(i / effCols);
      var col = i % effCols;
      var itemsInRow = row === rows - 1 ? count - row * effCols : effCols;
      var rowWidth = itemsInRow * L.effW + Math.max(0, itemsInRow - 1) * L.cardGapX;
      var startX = (L.viewportW - rowWidth) / 2;

      var normCol = itemsInRow > 1 ? (col / (itemsInRow - 1)) * 2 - 1 : 0;
      var arcY = normCol * normCol * 10 + seeded(i + 3) * 4;
      var baseRot = (normCol * 1.35 + seeded(i + 17) * 0.85) * (Math.PI / 180);

      var cx = startX + col * (L.effW + L.cardGapX) + L.effW / 2;
      var cy = cardsTopY + row * (L.effH + L.cardGapY) + L.effH / 2 + arcY;
      slots.push({ x: cx, y: cy, baseRot: baseRot });

      var bottom = cy + L.effH / 2;
      if (bottom > maxBottom) {
        maxBottom = bottom;
      }
    }

    if (state.cardsSlot) {
      var slotH = Math.max(240, Math.ceil(maxBottom - L.cardsOriginY + 28));
      state.cardsSlot.style.height = slotH + 'px';
    }
    return slots;
  }

  function handleCardKeyNav(ev, index) {
    var keys = ['ArrowRight', 'ArrowLeft', 'ArrowDown', 'ArrowUp', 'Home', 'End'];
    if (keys.indexOf(ev.key) === -1 || !state.cardsSlot) {
      return;
    }
    var links = Array.from(state.cardsSlot.querySelectorAll('.pixi-a11y-card-btn'));
    if (links.length === 0) {
      return;
    }
    var cols = state.layout.cols || 1;
    var next = index;
    if (ev.key === 'ArrowRight') {
      next = (index + 1) % links.length;
    } else if (ev.key === 'ArrowLeft') {
      next = (index - 1 + links.length) % links.length;
    } else if (ev.key === 'ArrowDown') {
      next = Math.min(links.length - 1, index + cols);
    } else if (ev.key === 'ArrowUp') {
      next = Math.max(0, index - cols);
    } else if (ev.key === 'Home') {
      next = 0;
    } else if (ev.key === 'End') {
      next = links.length - 1;
    }
    if (next !== index && links[next]) {
      ev.preventDefault();
      links[next].focus();
    }
  }

  function destroyCardRecord(rec) {
    if (!rec || rec.destroyed) {
      return;
    }
    rec.destroyed = true;
    rec.container.destroy({ children: true });
    rec.texture.destroy(true);
  }

  function flushRecallingCards() {
    var blogDeck = findDeckRecord('blog');
    for (var i = 0; i < state.recallingCards.length; i += 1) {
      if (blogDeck) {
        blogDeck.remainingCount = Math.min(blogDeck.totalCount, blogDeck.remainingCount + 1);
      }
      destroyCardRecord(state.recallingCards[i]);
    }
    state.recallingCards = [];
  }

  function recallBlogCards(targetUrl) {
    tabletopSfx.cancelPendingCardUnhover();
    if (state.modalPhase !== 'closed') {
      cancelCardModal(false);
    }
    if (isReducedMotion() || state.cardRecords.length === 0) {
      return false;
    }

    var blogDeck = findDeckRecord('blog');
    var tx = blogDeck ? blogDeck.homeX : state.layout.viewportW / 2;
    var ty = blogDeck ? blogDeck.homeY : state.layout.dockOriginY + 90;

    // Reclaim nearest cards first so front rows clear a clean path for rows behind them.
    var launched = [];
    for (var i = 0; i < state.cardRecords.length; i += 1) {
      var rec = state.cardRecords[i];
      if (!rec.launched) {
        continue;
      }
      launched.push({
        rec: rec,
        dist: Math.hypot(rec.x - tx, rec.y - ty),
      });
    }

    if (launched.length === 0) {
      return false;
    }

    // Discard any unlaunched cards (still counted in the deck stack).
    for (var j = 0; j < state.cardRecords.length; j += 1) {
      if (!state.cardRecords[j].launched) {
        destroyCardRecord(state.cardRecords[j]);
      }
    }

    var a11yCards = state.cardsSlot ? state.cardsSlot.querySelector('.pixi-a11y-cards') : null;
    if (a11yCards) {
      a11yCards.textContent = '';
    }

    launched.sort(function (a, b) {
      return (a.dist - b.dist) || (a.rec.index - b.rec.index);
    });

    var stagger = launched.length > 1
      ? Math.min(RECALL_STAGGER_SEC, 0.12 / (launched.length - 1))
      : 0;

    for (var queued = 0; queued < launched.length; queued += 1) {
      var card = launched[queued].rec;
      var dx = tx - card.x;
      var leanDir = dx === 0 ? (queued % 2 === 0 ? -1 : 1) : (dx > 0 ? 1 : -1);
      var bankDeg = 22 + Math.abs(seeded(card.index + 13)) * 13;

      card.recalling = true;
      card.recallFromX = card.x;
      card.recallFromY = card.y;
      card.recallFromRot = card.rot;
      card.recallFromScaleX = card.scaleX;
      card.recallFromScaleY = card.scaleY;
      card.recallDelay = queued * stagger;
      card.recallElapsed = 0;
      card.recallDur = RECALL_FLIGHT_SEC;
      card.recallSpin = leanDir * bankDeg * (Math.PI / 180);
      card.recallArcX = leanDir * (18 + Math.abs(seeded(card.index + 19)) * 24);
      card.foilMeshA.alpha = 0;
      card.foilMeshB.alpha = 0;
      card.tiltX = 0;
      card.tiltY = 0;
      if (card.isTilted) {
        applyCardPerspective(card, 0, 0);
        card.isTilted = false;
      }
      card.container.zIndex = 140 + (launched.length - queued);
      state.recallingCards.push(card);
    }

    state.cardRecords = [];
    state.hoveredCardId = null;
    state.focusedCardId = null;
    state.pendingNavUrl = targetUrl;
    return true;
  }

  function dealBlogCards() {
    if (!state.cardsLayer || !state.hasCards) {
      return;
    }

    if (state.modalPhase !== 'closed') {
      cancelCardModal(false);
    }

    flushRecallingCards();
    state.pendingNavUrl = null;
    state.recalledForNav = false;

    for (var oldIdx = 0; oldIdx < state.cardRecords.length; oldIdx += 1) {
      destroyCardRecord(state.cardRecords[oldIdx]);
    }
    state.cardRecords = [];
    state.hoveredCardId = null;
    state.focusedCardId = null;

    var items = state.cardsData;
    var p = palette();
    var reduced = isReducedMotion();
    var L = state.layout;
    var slots = computeCardSlots(items.length);
    var blogDeck = findDeckRecord('blog');
    var deckScale = Math.max(0.32, (L.deckW / CARD_W) * L.cardScale);

    if (blogDeck) {
      blogDeck.totalCount = items.length;
      blogDeck.remainingCount = reduced ? 0 : items.length;
      redrawDeckRecordTextures(blogDeck, p);
      syncDeckVisual(blogDeck, p, 0, true);
    }

    var a11yCards = state.cardsSlot ? state.cardsSlot.querySelector('.pixi-a11y-cards') : null;
    if (!a11yCards && state.cardsSlot) {
      a11yCards = document.createElement('div');
      a11yCards.className = 'pixi-a11y-cards';
      a11yCards.setAttribute('role', 'region');
      a11yCards.setAttribute('aria-label', 'Blog posts');
      state.cardsSlot.appendChild(a11yCards);
    }
    if (a11yCards) {
      a11yCards.textContent = '';
    }

    var originDeckX = blogDeck ? blogDeck.homeX : L.viewportW / 2;
    var originDeckY = blogDeck ? blogDeck.homeY - blogDeck.visualLift : L.dockOriginY + 90;
    var originDeckRot = blogDeck ? blogDeck.rot : 0;

    // Deal farthest destinations first so later cards never cross over settled foreground cards.
    var orderEntries = items.map(function (_, idx) {
      return {
        idx: idx,
        dist: Math.hypot(slots[idx].x - originDeckX, slots[idx].y - originDeckY),
      };
    });
    orderEntries.sort(function (a, b) {
      return (b.dist - a.dist) || (b.idx - a.idx);
    });
    var dealOrderByIdx = new Array(items.length);
    for (var o = 0; o < orderEntries.length; o += 1) {
      dealOrderByIdx[orderEntries[o].idx] = o;
    }

    var hw = CARD_W / 2 + CARD_PAD;
    var hh = CARD_H / 2 + CARD_PAD;

    for (var idx = 0; idx < items.length; idx += 1) {
      (function (item, i) {
        var slot = slots[i];
        var dealOrder = dealOrderByIdx[i];
        var cardId = item.id || ('blog-card-' + i);
        var accent = accentColor(p, item.accent || 'peach');
        var built = createCanvas(CARD_TEX_W, CARD_TEX_H);
        drawCardFaceToCanvas(built.canvas, item, p);
        var texture = canvasToTexture(built.canvas);

        var container = new PIXI.Container();
        container.zIndex = reduced ? 20 + i : 120 + dealOrder;

        var shadowSprite = new PIXI.Sprite(state.shadowTex);
        shadowSprite.anchor.set(0.5);
        shadowSprite.position.set(0, 10);
        shadowSprite.alpha = p.shadowAlpha;
        container.addChild(shadowSprite);

        var cardMesh = new PIXI.PerspectiveMesh({
          texture: texture,
          verticesX: 12,
          verticesY: 16,
          x0: -hw, y0: -hh,
          x1: hw, y1: -hh,
          x2: hw, y2: hh,
          x3: -hw, y3: hh,
        });
        container.addChild(cardMesh);

        var foilMeshA = new PIXI.PerspectiveMesh({
          texture: state.foilTexA,
          verticesX: 8,
          verticesY: 10,
          x0: -hw, y0: -hh,
          x1: hw, y1: -hh,
          x2: hw, y2: hh,
          x3: -hw, y3: hh,
        });
        foilMeshA.alpha = 0;
        foilMeshA.blendMode = 'screen';
        container.addChild(foilMeshA);

        var foilMeshB = new PIXI.PerspectiveMesh({
          texture: state.foilTexB,
          verticesX: 8,
          verticesY: 10,
          x0: -hw, y0: -hh,
          x1: hw, y1: -hh,
          x2: hw, y2: hh,
          x3: -hw, y3: hh,
        });
        foilMeshB.alpha = 0;
        foilMeshB.blendMode = 'screen';
        container.addChild(foilMeshB);

        var rec = {
          id: cardId,
          item: item,
          index: i,
          accent: accent,
          canvas: built.canvas,
          texture: texture,
          container: container,
          shadowSprite: shadowSprite,
          cardMesh: cardMesh,
          foilMeshA: foilMeshA,
          foilMeshB: foilMeshB,
          link: null,

          homeX: slot.x,
          homeY: slot.y,
          baseRot: slot.baseRot,

          x: reduced ? slot.x : originDeckX,
          y: reduced ? slot.y : originDeckY,
          vx: 0,
          vy: 0,
          rot: reduced ? slot.baseRot : originDeckRot,
          vRot: 0,
          scaleX: reduced ? L.cardScale : deckScale,
          scaleY: reduced ? L.cardScale : deckScale,
          tiltX: 0,
          tiltY: 0,
          isTilted: false,

          dealOrder: dealOrder,
          dealDelay: reduced ? 0 : dealOrder * DEAL_STAGGER_SEC,
          launched: reduced,
          dealt: reduced,
          sparkled: reduced,
          pickedUp: false,

          phaseX: i * 1.13 + 0.5,
          phaseY: i * 0.89 + 1.7,
          phaseRot: i * 1.41,
          freqX: 0.65 + (i % 5) * 0.08,
          freqY: 0.78 + (i % 4) * 0.09,
        };

        container.position.set(rec.x, rec.y);
        container.rotation = rec.rot;
        container.scale.set(rec.scaleX, rec.scaleY);
        container.visible = reduced;
        state.cardsLayer.addChild(container);

        var href = safePostUrl(item.url);
        var category = item.label || 'Blog';
        var badge = item.readTime ? item.readTime + ' min read' : 'Blog';
        var ariaText = (item.title || 'Blog post')
          + ' (' + category + ')'
          + (badge ? ', ' + badge : '')
          + '. Open details.';

        var link = document.createElement('a');
        link.className = 'pixi-a11y-card-btn';
        link.href = href;
        link.dataset.cardId = cardId;
        link.textContent = ariaText;
        link.setAttribute('aria-label', ariaText);
        link.style.left = Math.round(slot.x - L.cardsLeft - L.effW / 2) + 'px';
        link.style.top = Math.round(slot.y - L.cardsOriginY - L.effH / 2) + 'px';
        link.style.width = Math.round(L.effW) + 'px';
        link.style.height = Math.round(L.effH) + 'px';

        link.addEventListener('pointerenter', function () {
          tabletopSfx.cancelPendingCardUnhover();
          var changed = state.hoveredCardId !== cardId;
          state.hoveredCardId = cardId;
          if (
            changed
            && rec.dealt
            && !rec.pickedUp
            && !rec.recalling
            && !state.modalOpen
            && state.modalPhase === 'closed'
            && performance.now() >= state.suppressHoverSfxUntil
          ) {
            tabletopSfx.playCardHover(rec.homeX);
          }
        });
        link.addEventListener('pointerleave', function (ev) {
          if (state.hoveredCardId === cardId) {
            state.hoveredCardId = null;
          }
          if (
            !state.modalOpen
            && state.modalPhase === 'closed'
            && performance.now() >= state.suppressHoverSfxUntil
            && rec.dealt
            && !rec.pickedUp
            && !rec.recalling
            && !(ev && ev.relatedTarget && ev.relatedTarget.closest && ev.relatedTarget.closest('.pixi-a11y-card-btn'))
          ) {
            tabletopSfx.scheduleCardUnhover(rec.x, function () {
              return (
                !state.modalOpen
                && state.modalPhase === 'closed'
                && !state.hoveredCardId
                && performance.now() >= state.suppressHoverSfxUntil
              );
            });
          }
        });
        link.addEventListener('focus', function () {
          try {
            if (link.matches(':focus-visible')) {
              state.focusedCardId = cardId;
            }
          } catch (_) {
            state.focusedCardId = cardId;
          }
        });
        link.addEventListener('blur', function () {
          if (state.focusedCardId === cardId) {
            state.focusedCardId = null;
          }
        });
        link.addEventListener('click', function (ev) {
          if (ev.metaKey || ev.ctrlKey || ev.shiftKey || ev.altKey || ev.button !== 0) {
            return;
          }
          ev.preventDefault();
          var byKeyboard = ev.detail === 0;
          triggerCardOpen(rec, link, byKeyboard);
        });
        link.addEventListener('keydown', function (ev) {
          handleCardKeyNav(ev, i);
        });

        if (a11yCards) {
          a11yCards.appendChild(link);
        }
        rec.link = link;
        state.cardRecords.push(rec);
      })(items[idx], idx);
    }
  }

  // ---------------------------------------------------------------------------
  // Theme refresh & responsive relayout
  // ---------------------------------------------------------------------------

  function refreshPixiForTheme() {
    if (!state.app) {
      return;
    }
    var p = palette();

    if (state.deckSliceTex) {
      state.deckSliceTex.destroy(true);
    }
    state.deckSliceTex = buildDeckSliceTexture(state.layout.deckW, state.layout.deckH, p);

    for (var i = 0; i < state.deckRecords.length; i += 1) {
      var drec = state.deckRecords[i];
      for (var s = 0; s < drec.stackSlices.length; s += 1) {
        drec.stackSlices[s].texture = state.deckSliceTex;
      }
      redrawDeckRecordTextures(drec, p);
      syncDeckVisual(drec, p, 0, true);
    }

    var oldScrabbleTextures = Array.from(state.scrabbleTexCache.values());
    state.scrabbleTexCache = new Map();
    var aboutDeck = findDeckRecord('about');
    if (aboutDeck && aboutDeck.miniBoard) {
      for (var m = 0; m < aboutDeck.miniBoard.tiles.length; m += 1) {
        var tile = aboutDeck.miniBoard.tiles[m];
        tile.sprite.texture = getScrabbleTileTexture(tile.ch, p);
      }
    }
    for (var t = 0; t < oldScrabbleTextures.length; t += 1) {
      oldScrabbleTextures[t].destroy(true);
    }

    for (var c = 0; c < state.cardRecords.length; c += 1) {
      var rec = state.cardRecords[c];
      rec.accent = accentColor(p, rec.item.accent || 'peach');
      rec.shadowSprite.alpha = p.shadowAlpha;
      drawCardFaceToCanvas(rec.canvas, rec.item, p);
      rec.texture.source.update();
    }
    for (var r = 0; r < state.recallingCards.length; r += 1) {
      var rrec = state.recallingCards[r];
      if (!rrec.destroyed) {
        rrec.accent = accentColor(p, rrec.item.accent || 'peach');
        rrec.shadowSprite.alpha = p.shadowAlpha;
        drawCardFaceToCanvas(rrec.canvas, rrec.item, p);
        rrec.texture.source.update();
      }
    }
  }

  function relayoutScene() {
    if (!state.app) {
      return;
    }
    if (state.modalPhase === 'flippingIn' || state.modalPhase === 'flippingOut') {
      cancelCardModal(false);
    }
    if (state.recallingCards.length > 0 || state.pendingNavUrl) {
      flushRecallingCards();
      if (state.pendingNavUrl) {
        var navUrl = state.pendingNavUrl;
        state.pendingNavUrl = null;
        state.recalledForNav = true;
        window.location.assign(navUrl);
        return;
      }
    }
    measureLayout();

    var L = state.layout;
    if (state.hasCards) {
      state.app.renderer.resize(L.viewportW, L.viewportH);
    } else {
      var w = (state.dockSlot && state.dockSlot.clientWidth) || L.viewportW;
      state.app.renderer.resize(w, L.dockStageH);
    }

    buildDecks(true);

    if (!state.hasCards || state.cardRecords.length === 0) {
      return;
    }

    var slots = computeCardSlots(state.cardRecords.length);
    for (var i = 0; i < state.cardRecords.length; i += 1) {
      var rec = state.cardRecords[i];
      var slot = slots[i];
      rec.homeX = slot.x;
      rec.homeY = slot.y;
      rec.baseRot = slot.baseRot;
      if (rec.launched) {
        rec.x = slot.x;
        rec.y = slot.y;
        rec.vx = 0;
        rec.vy = 0;
        rec.rot = slot.baseRot;
        rec.vRot = 0;
        rec.scaleX = L.cardScale;
        rec.scaleY = L.cardScale;
        rec.dealt = true;
        rec.container.position.set(rec.x, rec.y);
        rec.container.rotation = rec.rot;
        rec.container.scale.set(L.cardScale);
      }
      if (rec.link) {
        rec.link.style.left = Math.round(slot.x - L.cardsLeft - L.effW / 2) + 'px';
        rec.link.style.top = Math.round(slot.y - L.cardsOriginY - L.effH / 2) + 'px';
        rec.link.style.width = Math.round(L.effW) + 'px';
        rec.link.style.height = Math.round(L.effH) + 'px';
      }
    }

    if (state.modalPhase === 'open') {
      refreshOpenModalGeometry();
    }
  }

  // ---------------------------------------------------------------------------
  // Ticker: deck spring physics, sequential deal-in, hover tilt, foil sheen
  // ---------------------------------------------------------------------------

  function onTick(ticker) {
    var dt = Math.min(0.05, Math.max(0.001, ticker.deltaMS / 1000));
    var reduced = isReducedMotion();
    var p = palette();

    if (state.world) {
      state.world.y = state.hasCards ? -window.scrollY : 0;
    }

    var t = performance.now() / 1000;
    var L = state.layout;
    var deckScale = Math.max(0.32, (L.deckW / CARD_W) * L.cardScale);
    var deckCenterIdx = (state.deckRecords.length - 1) / 2;

    // 1. Fast magnetic recall: sweep floating Blog cards back into the Blog deck
    if (state.recallingCards.length > 0) {
      var recallDeck = findDeckRecord('blog');
      for (var ri = state.recallingCards.length - 1; ri >= 0; ri -= 1) {
        var rrec = state.recallingCards[ri];
        if (rrec.recallDelay > 0) {
          rrec.recallDelay -= dt;
          continue;
        }

        rrec.recallElapsed += dt;
        var u = Math.min(1, rrec.recallElapsed / rrec.recallDur);
        var e = Math.pow(u, 1.55);

        var rTargetX = recallDeck ? recallDeck.homeX : L.viewportW / 2;
        var rTargetY = recallDeck ? recallDeck.homeY - recallDeck.visualLift : L.dockOriginY + 90;
        var rTargetRot = recallDeck ? recallDeck.rot : 0;

        var arc = Math.sin(u * Math.PI) * rrec.recallArcX;
        rrec.x = rrec.recallFromX + (rTargetX - rrec.recallFromX) * e + arc;
        rrec.y = rrec.recallFromY + (rTargetY - rrec.recallFromY) * e;
        rrec.rot = rrec.recallFromRot + (rTargetRot + rrec.recallSpin - rrec.recallFromRot) * e;
        rrec.scaleX = rrec.recallFromScaleX + (deckScale - rrec.recallFromScaleX) * e;
        rrec.scaleY = rrec.recallFromScaleY + (deckScale - rrec.recallFromScaleY) * e;

        rrec.container.position.set(rrec.x, rrec.y);
        rrec.container.rotation = rrec.rot;
        rrec.container.scale.set(rrec.scaleX, rrec.scaleY);
        rrec.container.alpha = u > 0.84 ? Math.max(0.15, 1 - (u - 0.84) / 0.19) : 1;

        if (u >= 1) {
          tabletopSfx.playCardStack(rTargetX);
          if (recallDeck) {
            recallDeck.remainingCount = Math.min(recallDeck.totalCount, recallDeck.remainingCount + 1);
            recallDeck.catchBump = 1;
            spawnDeckArrivalSparkles(recallDeck.homeX, recallDeck.homeY - recallDeck.visualLift, rrec.accent);
          }
          destroyCardRecord(rrec);
          state.recallingCards.splice(ri, 1);
        }
      }
    }

    // 2. Animate 5-deck top dock
    for (var i = 0; i < state.deckRecords.length; i += 1) {
      var drec = state.deckRecords[i];
      var isHovered = state.hoveredDeckKey === drec.deck.key;
      var isSelected = drec.deck.key === 'blog';

      if (drec.pressBounce > 0) {
        drec.pressBounce = Math.max(0, drec.pressBounce - dt * 5.5);
      }
      if (drec.recoil > 0) {
        drec.recoil = Math.max(0, drec.recoil - dt * 9.5);
      }
      if (drec.catchBump > 0) {
        drec.catchBump = Math.max(0, drec.catchBump - dt * 9.0);
      }

      syncDeckVisual(drec, p, dt, reduced);

      var bounceOffset = reduced ? 0 : Math.sin(drec.pressBounce * Math.PI) * 4;
      var hoverLift = drec.remainingCount > 0 ? -4 : -2;
      var targetScale = reduced ? 1 : (isHovered ? 1.045 : (isSelected ? 1.015 : 1)) - drec.pressBounce * 0.035;
      var targetY = drec.homeY + (reduced ? 0 : (isHovered ? hoverLift : 0) + bounceOffset);
      var fanOffset = i - deckCenterIdx;
      var targetRot = reduced ? 0 : (isHovered ? fanOffset * 0.028 : fanOffset * 0.015);

      drec.scale += (targetScale - drec.scale) * Math.min(1, dt * 14);
      drec.container.y += (targetY - drec.container.y) * Math.min(1, dt * 14);
      drec.container.rotation += (targetRot - drec.container.rotation) * Math.min(1, dt * 14);
      drec.container.scale.set(drec.scale);
    }

    // Navigate the moment all recalled Blog cards have landed in the stacked Blog deck.
    if (state.pendingNavUrl && state.recallingCards.length === 0) {
      var landedDeck = findDeckRecord('blog');
      if (landedDeck) {
        syncDeckVisual(landedDeck, p, 0, true);
      }
      var targetUrl = state.pendingNavUrl;
      state.pendingNavUrl = null;
      state.recalledForNav = true;
      window.location.assign(targetUrl);
      return;
    }

    // 3. Sparkle particles
    for (var pi = state.particles.length - 1; pi >= 0; pi -= 1) {
      var pt = state.particles[pi];
      pt.life -= dt;
      pt.sprite.x += pt.vx * dt;
      pt.sprite.y += pt.vy * dt;
      pt.sprite.rotation += pt.vRot * dt;
      var ratio = Math.max(0, pt.life / pt.maxLife);
      pt.sprite.alpha = ratio;
      pt.sprite.scale.set(ratio * 0.9);
      if (pt.life <= 0) {
        pt.sprite.destroy();
        state.particles.splice(pi, 1);
      }
    }

    // 4. Floating blog post cards
    for (var ci = 0; ci < state.cardRecords.length; ci += 1) {
      var rec = state.cardRecords[ci];
      var cardHovered = !state.modalOpen && !rec.pickedUp && rec.dealt && (state.hoveredCardId === rec.id || state.focusedCardId === rec.id);

      if (reduced) {
        rec.x = rec.homeX;
        rec.y = rec.homeY;
        rec.rot = rec.baseRot;
        rec.scaleX = cardHovered ? L.cardScale * 1.03 : L.cardScale;
        rec.scaleY = rec.scaleX;
        rec.tiltX = 0;
        rec.tiltY = 0;
        if (rec.isTilted) {
          applyCardPerspective(rec, 0, 0);
          rec.isTilted = false;
        }
        rec.container.visible = !rec.pickedUp;
        rec.container.position.set(rec.x, rec.y);
        rec.container.rotation = rec.rot;
        rec.container.scale.set(rec.scaleX, rec.scaleY);
        rec.container.zIndex = cardHovered ? 200 : 20 + ci;
        rec.foilMeshA.alpha = 0;
        rec.foilMeshB.alpha = 0;
        continue;
      }

      if (!rec.launched) {
        if (rec.dealDelay > 0) {
          rec.dealDelay -= dt;
          continue;
        }
        rec.launched = true;
        tabletopSfx.playCardDeal(rec.homeX);
        var blogDeck = findDeckRecord('blog');
        var launchX = blogDeck ? blogDeck.homeX : L.viewportW / 2;
        var launchY = blogDeck ? blogDeck.homeY - blogDeck.visualLift : L.dockOriginY + 90;
        if (blogDeck) {
          blogDeck.remainingCount = Math.max(0, blogDeck.remainingCount - 1);
          blogDeck.recoil = 1;
        }

        var dx = rec.homeX - launchX;
        var flickDir = dx === 0 ? (ci % 2 === 0 ? 1 : -1) : (dx > 0 ? 1 : -1);
        var flickDeg = 28 + Math.abs(seeded(ci + 11)) * 14;
        rec.x = launchX;
        rec.y = launchY;
        rec.vx = dx * 0.55 + flickDir * 60;
        rec.vy = -120;
        rec.rot = flickDir * flickDeg * (Math.PI / 180);
        rec.vRot = 0;
        rec.scaleX = deckScale;
        rec.scaleY = deckScale;
        rec.container.position.set(rec.x, rec.y);
        rec.container.rotation = rec.rot;
        rec.container.scale.set(rec.scaleX, rec.scaleY);
        rec.container.visible = !rec.pickedUp;
      }

      var bobX = cardHovered ? 0 : Math.sin(t * rec.freqX + rec.phaseX) * 3.5;
      var bobY = cardHovered ? -8 : Math.cos(t * rec.freqY + rec.phaseY) * 4.0;
      var targetX = rec.homeX + bobX;
      var targetY = rec.homeY + bobY;

      var nx = 0;
      var ny = 0;
      if (cardHovered && state.pointer.active) {
        var screenX = rec.homeX;
        var screenY = rec.homeY - window.scrollY;
        nx = Math.max(-1, Math.min(1, (state.pointer.x - screenX) / (CARD_W * 0.55)));
        ny = Math.max(-1, Math.min(1, (state.pointer.y - screenY) / (CARD_H * 0.55)));
      }

      var idleRot = rec.baseRot + Math.sin(t * 0.95 + rec.phaseRot) * (1.6 * (Math.PI / 180));
      var targetRot = cardHovered ? nx * 0.015 : idleRot;

      var posK = rec.dealt ? (cardHovered ? 150 : 62) : 115;
      var posDamp = rec.dealt ? (cardHovered ? 18 : 11) : 13.5;
      var rotK = rec.dealt ? 95 : 105;
      var rotDamp = rec.dealt ? 13 : 13.0;

      rec.vx += ((targetX - rec.x) * posK - rec.vx * posDamp) * dt;
      rec.vy += ((targetY - rec.y) * posK - rec.vy * posDamp) * dt;
      rec.x += rec.vx * dt;
      rec.y += rec.vy * dt;

      rec.vRot += ((targetRot - rec.rot) * rotK - rec.vRot * rotDamp) * dt;
      rec.rot += rec.vRot * dt;

      if (!rec.dealt && Math.hypot(targetX - rec.x, targetY - rec.y) < 18 && Math.hypot(rec.vx, rec.vy) < 190) {
        rec.dealt = true;
        if (!rec.sparkled) {
          rec.sparkled = true;
          spawnDealSparkles(rec.homeX, rec.homeY, rec.accent);
        }
      }

      var targetCardScale = L.cardScale * (cardHovered ? 1.06 : 1);
      var targetTiltY = cardHovered ? nx * TILT_MAX_Y : 0;
      var targetTiltX = cardHovered ? -ny * TILT_MAX_X : 0;

      var scaleLerp = Math.min(1, dt * (rec.dealt ? 15 : 8.5));
      var lerp = Math.min(1, dt * 15);
      rec.scaleX += (targetCardScale - rec.scaleX) * scaleLerp;
      rec.scaleY += (targetCardScale - rec.scaleY) * scaleLerp;
      rec.tiltX += (targetTiltX - rec.tiltX) * lerp;
      rec.tiltY += (targetTiltY - rec.tiltY) * lerp;

      rec.container.position.set(rec.x, rec.y);
      rec.container.rotation = rec.rot;
      rec.container.scale.set(rec.scaleX, rec.scaleY);
      rec.container.zIndex = cardHovered ? 200 : (rec.dealt ? 20 + ci : 120 + (rec.dealOrder || ci));

      var targetShadowX = cardHovered ? -nx * 10 : 0;
      var targetShadowY = cardHovered ? 18 - ny * 6 : 10;
      rec.shadowSprite.x += (targetShadowX - rec.shadowSprite.x) * lerp;
      rec.shadowSprite.y += (targetShadowY - rec.shadowSprite.y) * lerp;

      if (Math.abs(rec.tiltX) > 0.0004 || Math.abs(rec.tiltY) > 0.0004) {
        applyCardPerspective(rec, rec.tiltX, rec.tiltY);
        rec.isTilted = true;
      } else if (rec.isTilted) {
        rec.tiltX = 0;
        rec.tiltY = 0;
        applyCardPerspective(rec, 0, 0);
        rec.isTilted = false;
      }

      var targetFoilA = cardHovered
        ? p.foilAlpha * Math.max(0.18, Math.min(1, 0.56 + (nx + ny) * 0.36))
        : 0;
      var targetFoilB = cardHovered
        ? p.foilAlpha * Math.max(0.18, Math.min(1, 0.56 + (-nx + ny) * 0.36))
        : 0;
      rec.foilMeshA.alpha += (targetFoilA - rec.foilMeshA.alpha) * lerp;
      rec.foilMeshB.alpha += (targetFoilB - rec.foilMeshB.alpha) * lerp;
    }
  }

  // ---------------------------------------------------------------------------
  // Live deck counts from /data.json (graceful fallback on failure)
  // ---------------------------------------------------------------------------

  function fetchLiveDeckCounts() {
    if (typeof window.fetch !== 'function') {
      return;
    }
    window.fetch('/data.json', { credentials: 'same-origin' })
      .then(function (resp) {
        if (!resp || !resp.ok) {
          throw new Error('HTTP ' + (resp ? resp.status : 'error'));
        }
        return resp.json();
      })
      .then(function (data) {
        if (!data || typeof data !== 'object') {
          return;
        }
        var projectsCount = Array.isArray(data.projects) ? data.projects.length : state.deckCounts.projects;
        var linksCount = Array.isArray(data.links) ? data.links.length : state.deckCounts.links;
        var mediaCount = Array.isArray(data.media)
          ? data.media.filter(function (m) { return m && m.kind !== 'post'; }).length
          : state.deckCounts.media;
        var blogFeedCount = Array.isArray(data.blog) && data.blog.length > 0
          ? data.blog.length
          : (Array.isArray(data.media)
              ? data.media.filter(function (m) { return m && m.kind === 'post'; }).length
              : state.deckCounts.blog);

        state.deckCounts.projects = projectsCount;
        state.deckCounts.links = linksCount;
        state.deckCounts.media = mediaCount;
        if (!state.hasCards && blogFeedCount > 0) {
          state.deckCounts.blog = blogFeedCount;
        }

        var p = palette();
        for (var i = 0; i < state.deckRecords.length; i += 1) {
          var drec = state.deckRecords[i];
          var key = drec.deck.key;
          if (key === 'about') {
            continue;
          }
          if (key === 'blog') {
            if (!state.hasCards && blogFeedCount > 0) {
              drec.totalCount = blogFeedCount;
              redrawDeckRecordTextures(drec, p);
              if (drec.link) {
                var lbl = drec.deck.label + ' deck (' + drec.totalCount + (drec.totalCount === 1 ? ' card)' : ' cards)');
                drec.link.textContent = lbl;
                drec.link.setAttribute('aria-label', lbl);
              }
            }
            continue;
          }
          var nextCount = state.deckCounts[key];
          if (typeof nextCount === 'number' && nextCount >= 0) {
            drec.totalCount = nextCount;
            drec.remainingCount = nextCount;
            redrawDeckRecordTextures(drec, p);
            syncDeckVisual(drec, p, 0, true);
            if (drec.link) {
              var deckLbl = drec.deck.label + ' deck (' + nextCount + (nextCount === 1 ? ' card)' : ' cards)');
              drec.link.textContent = deckLbl;
              drec.link.setAttribute('aria-label', deckLbl);
            }
          }
        }
      })
      .catch(function () {
        // Keep fallback counts quietly when /data.json is unavailable.
      });
  }

  // ---------------------------------------------------------------------------
  // PixiJS v8 Loader & Bootstrap
  // ---------------------------------------------------------------------------

  async function loadPixiModule() {
    var candidates = [PIXI_PRIMARY];
    if (PIXI_FALLBACK && PIXI_FALLBACK !== PIXI_PRIMARY) {
      candidates.push(PIXI_FALLBACK);
    }
    for (var i = 0; i < candidates.length; i += 1) {
      try {
        var mod = await import(candidates[i]);
        if (mod && mod.Application) {
          return mod;
        }
      } catch (_) {
        // Try next candidate URL.
      }
    }
    return null;
  }

  function setupStageContainers() {
    var fallbackDock = document.querySelector('nav.deck-dock');
    var dockSlot = document.getElementById('pixi-dock-slot');
    if (!dockSlot) {
      dockSlot = document.createElement('div');
      dockSlot.id = 'pixi-dock-slot';
      dockSlot.className = 'pixi-dock-slot';
      if (fallbackDock && fallbackDock.parentNode) {
        fallbackDock.parentNode.insertBefore(dockSlot, fallbackDock);
      } else {
        var header = document.getElementById('site-header');
        if (header && header.parentNode) {
          header.parentNode.insertBefore(dockSlot, header.nextSibling);
        } else {
          document.body.insertBefore(dockSlot, document.body.firstChild);
        }
      }
    }
    dockSlot.hidden = false;
    state.dockSlot = dockSlot;

    if (state.hasCards) {
      var pixiRoot = document.getElementById('pixi-blog-root');
      if (!pixiRoot) {
        pixiRoot = document.createElement('div');
        pixiRoot.id = 'pixi-blog-root';
        pixiRoot.className = 'pixi-blog-root';
        pixiRoot.setAttribute('aria-hidden', 'true');
        document.body.insertBefore(pixiRoot, document.body.firstChild);
      }
      state.pixiRoot = pixiRoot;

      var postGrid = document.querySelector('#main .post-grid');
      var cardsSlot = document.getElementById('pixi-cards-slot');
      if (!cardsSlot && postGrid && postGrid.parentNode) {
        cardsSlot = document.createElement('div');
        cardsSlot.id = 'pixi-cards-slot';
        cardsSlot.className = 'pixi-cards-slot';
        postGrid.parentNode.insertBefore(cardsSlot, postGrid);
      }
      state.cardsSlot = cardsSlot;
    }
  }

  function markFallbackAccessibility(mountedCards) {
    document.body.classList.add('pixi-dock-ready');
    var fallbackDock = document.querySelector('nav.deck-dock');
    if (fallbackDock) {
      fallbackDock.setAttribute('aria-hidden', 'true');
      fallbackDock.inert = true;
    }
    if (mountedCards) {
      document.body.classList.add('pixi-blog-ready');
      var postGrid = document.querySelector('#main .post-grid');
      if (postGrid) {
        postGrid.setAttribute('aria-hidden', 'true');
        postGrid.inert = true;
      }
    }
  }

  // ---------------------------------------------------------------------------
  // Physical 3D pick-up & 868 px locked-ratio flipped Blog card modal
  // ---------------------------------------------------------------------------

  function getModalEls() {
    if (!state.modalEls) {
      state.modalEls = {
        modal: document.getElementById('card-modal'),
        flipFloatWrap: document.getElementById('flip-float-wrap'),
        flipScene: document.getElementById('flip-scene'),
        flipCard: document.getElementById('flip-card'),
        flipFront: document.getElementById('flip-face-front'),
        flipBack: document.getElementById('flip-face-back'),
      };
    }
    return state.modalEls;
  }

  function el(tag, className, text) {
    var node = document.createElement(tag);
    if (className) {
      node.className = className;
    }
    if (text !== undefined && text !== null) {
      node.textContent = String(text);
    }
    return node;
  }

  function isInteractiveModalTarget(target) {
    var node = target instanceof Element ? target : (target && target.parentElement);
    return Boolean(node && node.closest(MODAL_INTERACTIVE_SELECTOR));
  }

  function makeBlogBookSVG() {
    var ns = 'http://www.w3.org/2000/svg';
    var svg = document.createElementNS(ns, 'svg');
    svg.setAttribute('viewBox', '0 0 24 24');
    svg.setAttribute('aria-hidden', 'true');
    svg.setAttribute('focusable', 'false');
    var path = document.createElementNS(ns, 'path');
    path.setAttribute('d', BLOG_ICON_PATH);
    path.setAttribute('fill', 'currentColor');
    svg.appendChild(path);
    return svg;
  }

  function makeModalLink(href, className, text) {
    var a = el('a', className, text);
    a.href = safePostUrl(href);
    a.addEventListener('click', function (ev) {
      ev.stopPropagation();
    });
    return a;
  }

  function stopActiveMediaPlayer() {
    if (typeof state.mediaCleanup === 'function') {
      var fn = state.mediaCleanup;
      state.mediaCleanup = null;
      try {
        fn();
      } catch (_) {
        // Ignore cleanup errors on already-released media handles.
      }
    }
  }

  function getSavedVolume() {
    try {
      var raw = window.localStorage.getItem('wimpys-world-volume');
      if (raw !== null) {
        var parsed = parseFloat(raw);
        if (Number.isFinite(parsed) && parsed >= 0 && parsed <= 1) {
          return parsed;
        }
      }
    } catch (_) {
      // Ignore storage access errors.
    }
    return 0.85;
  }

  function saveVolume(val) {
    try {
      window.localStorage.setItem('wimpys-world-volume', String(Math.max(0, Math.min(1, val))));
    } catch (_) {
      // Ignore storage access errors.
    }
  }

  function makePlayerIconSVG(kind) {
    var ns = 'http://www.w3.org/2000/svg';
    var svg = document.createElementNS(ns, 'svg');
    svg.setAttribute('viewBox', '0 0 24 24');
    svg.setAttribute('aria-hidden', 'true');
    svg.setAttribute('focusable', 'false');

    function add(tag, attrs) {
      var node = document.createElementNS(ns, tag);
      var keys = Object.keys(attrs);
      for (var i = 0; i < keys.length; i += 1) {
        node.setAttribute(keys[i], attrs[keys[i]]);
      }
      svg.appendChild(node);
    }

    if (kind === 'play') {
      add('path', { d: 'M8 5.2v13.6L19 12 8 5.2Z', fill: 'currentColor' });
    } else if (kind === 'pause') {
      add('rect', { x: '6.5', y: '5', width: '4', height: '14', rx: '1.2', fill: 'currentColor' });
      add('rect', { x: '13.5', y: '5', width: '4', height: '14', rx: '1.2', fill: 'currentColor' });
    } else if (kind === 'reset') {
      add('path', {
        d: 'M4.5 12a7.5 7.5 0 1 0 2.2-5.3L4.5 9M4.5 4.5V9H9',
        fill: 'none',
        stroke: 'currentColor',
        'stroke-width': '2',
        'stroke-linecap': 'round',
        'stroke-linejoin': 'round',
      });
    } else if (kind === 'muted') {
      add('path', { d: 'M11 5 6 9H2v6h4l5 4V5Z', fill: 'currentColor' });
      add('path', {
        d: 'm15.5 9.5 5 5m0-5-5 5',
        fill: 'none',
        stroke: 'currentColor',
        'stroke-width': '2',
        'stroke-linecap': 'round',
      });
    } else {
      add('path', { d: 'M11 5 6 9H2v6h4l5 4V5Z', fill: 'currentColor' });
      add('path', {
        d: 'M15.5 8.5a5 5 0 0 1 0 7M18.5 5.5a9 9 0 0 1 0 13',
        fill: 'none',
        stroke: 'currentColor',
        'stroke-width': '1.9',
        'stroke-linecap': 'round',
      });
    }
    return svg;
  }

  function setRangeProgress(input, ratio) {
    var clamped = Math.max(0, Math.min(1, Number.isFinite(ratio) ? ratio : 0));
    input.style.setProperty('--range-pct', (clamped * 100).toFixed(2) + '%');
  }

  function splitSpeechChunks(rawText, maxLen) {
    var cleaned = String(rawText || '')
      .replace(/https?:\/\/\S+/gi, ' ')
      .replace(/\s+/g, ' ')
      .trim();
    if (!cleaned) {
      return [];
    }
    var sentences = cleaned.split(/(?<=[.!?])\s+/).filter(Boolean);
    var chunks = [];

    for (var i = 0; i < sentences.length; i += 1) {
      var sentence = sentences[i];
      if (sentence.length <= maxLen) {
        chunks.push(sentence);
        continue;
      }
      var words = sentence.split(/\s+/);
      var buf = '';
      for (var w = 0; w < words.length; w += 1) {
        var word = words[w];
        var candidate = buf ? buf + ' ' + word : word;
        if (candidate.length <= maxLen || !buf) {
          buf = candidate;
        } else {
          chunks.push(buf);
          buf = word;
        }
      }
      if (buf) {
        chunks.push(buf);
      }
    }
    return chunks;
  }

  function pickSpeechVoice(synth) {
    if (!synth || typeof synth.getVoices !== 'function') {
      return null;
    }
    var voices = synth.getVoices() || [];
    if (voices.length === 0) {
      return null;
    }
    for (var i = 0; i < voices.length; i += 1) {
      if (/^en-GB/i.test(voices[i].lang) && /natural|neural|google|serena|daniel|martha/i.test(voices[i].name)) {
        return voices[i];
      }
    }
    for (var j = 0; j < voices.length; j += 1) {
      if (/^en-GB/i.test(voices[j].lang)) {
        return voices[j];
      }
    }
    for (var k = 0; k < voices.length; k += 1) {
      if (/^en/i.test(voices[k].lang)) {
        return voices[k];
      }
    }
    return voices[0];
  }

  function extractArticleSpeechText(html, fallbackTitle) {
    if (!html || typeof window.DOMParser !== 'function') {
      return '';
    }
    var doc = new window.DOMParser().parseFromString(html, 'text/html');
    var prose = doc.querySelector('.post-sheet .prose') || doc.querySelector('.prose');
    if (!prose) {
      return '';
    }
    var clone = prose.cloneNode(true);
    var skip = clone.querySelectorAll('pre, .highlight, script, style, noscript, iframe, svg, button, .code-header');
    for (var i = 0; i < skip.length; i += 1) {
      if (skip[i].parentNode) {
        skip[i].parentNode.removeChild(skip[i]);
      }
    }
    var blocks = clone.querySelectorAll('h1, h2, h3, h4, h5, h6, p, li, blockquote');
    var pieces = [];
    for (var b = 0; b < blocks.length; b += 1) {
      var node = blocks[b];
      if ((node.tagName === 'BLOCKQUOTE' || node.tagName === 'LI') && node.querySelector('p')) {
        continue;
      }
      var txt = String(node.textContent || '').replace(/\s+/g, ' ').trim();
      if (!txt) {
        continue;
      }
      if (!/[.!?:;]$/.test(txt)) {
        txt += '.';
      }
      pieces.push(txt);
    }
    var combined = pieces.length > 0
      ? pieces.join(' ')
      : String(clone.textContent || '').replace(/\s+/g, ' ').trim();
    if (!combined) {
      return '';
    }
    var titlePrefix = String(fallbackTitle || '').trim();
    if (titlePrefix && combined.toLowerCase().indexOf(titlePrefix.toLowerCase()) !== 0) {
      if (!/[.!?]$/.test(titlePrefix)) {
        titlePrefix += '.';
      }
      return titlePrefix + ' ' + combined;
    }
    return combined;
  }

  function buildBlogSpeechPlayer(speechText, postUrl, postTitle) {
    if (!('speechSynthesis' in window) || typeof window.SpeechSynthesisUtterance !== 'function') {
      return null;
    }
    var chunks = splitSpeechChunks(speechText, 210);
    if (chunks.length === 0) {
      return null;
    }

    var synth = window.speechSynthesis;
    var wrap = el('div', 'media-player');
    wrap.dataset.playerKind = 'blog-tts';
    wrap.dataset.ttsParts = String(chunks.length);
    wrap.dataset.ttsFullLoaded = 'false';
    wrap.addEventListener('click', function (ev) {
      ev.stopPropagation();
    });

    var rates = [1, 1.25, 1.5];
    var rateIdx = 0;

    var top = el('div', 'player-top');
    top.appendChild(el('span', 'player-eyebrow', 'Listen \u00b7 Text-to-Speech'));
    var rateBtn = el('button', 'player-rate-btn', '1x');
    rateBtn.type = 'button';
    rateBtn.setAttribute('aria-label', 'Reading speed');
    top.appendChild(rateBtn);
    wrap.appendChild(top);

    var center = el('div', 'player-center-controls');
    var playBtn = el('button', 'player-play-btn');
    playBtn.type = 'button';
    playBtn.setAttribute('aria-label', 'Read post aloud');
    playBtn.setAttribute('aria-pressed', 'false');
    playBtn.appendChild(makePlayerIconSVG('play'));

    var resetBtn = el('button', 'player-reset-btn');
    resetBtn.type = 'button';
    resetBtn.hidden = true;
    resetBtn.setAttribute('aria-label', 'Restart reading from beginning');
    resetBtn.appendChild(makePlayerIconSVG('reset'));

    center.appendChild(playBtn);
    center.appendChild(resetBtn);
    wrap.appendChild(center);

    var progWrap = el('div', 'player-progress-wrap');
    var seek = document.createElement('input');
    seek.type = 'range';
    seek.className = 'player-range player-seek';
    seek.min = '0';
    seek.max = String(Math.max(0, chunks.length - 1));
    seek.step = '1';
    seek.value = '0';
    seek.setAttribute('aria-label', 'Reading progress');
    setRangeProgress(seek, 0);

    var times = el('div', 'player-times');
    var elapsedEl = el('span', '', 'Part 1 / ' + chunks.length);
    var totalEl = el('span', '', chunks.length + (chunks.length === 1 ? ' part' : ' parts'));
    times.appendChild(elapsedEl);
    times.appendChild(totalEl);
    progWrap.appendChild(seek);
    progWrap.appendChild(times);
    wrap.appendChild(progWrap);

    var volRow = el('div', 'player-volume-row');
    var muteBtn = el('button', 'player-mute-btn');
    muteBtn.type = 'button';
    muteBtn.setAttribute('aria-label', 'Mute speech');

    var volInput = document.createElement('input');
    volInput.type = 'range';
    volInput.className = 'player-range player-vol';
    volInput.min = '0';
    volInput.max = '1';
    volInput.step = '0.05';
    var volume = getSavedVolume();
    var muted = volume <= 0.001;
    var lastNonZeroVol = volume > 0 ? volume : 0.85;
    volInput.value = String(volume);
    volInput.setAttribute('aria-label', 'Speech volume');
    setRangeProgress(volInput, volume);

    var volLabel = el('span', 'player-vol-label', Math.round(volume * 100) + '%');
    volRow.appendChild(muteBtn);
    volRow.appendChild(volInput);
    volRow.appendChild(volLabel);
    wrap.appendChild(volRow);

    var statusEl = el('p', 'player-status sr-only');
    statusEl.setAttribute('aria-live', 'polite');
    statusEl.setAttribute('aria-atomic', 'true');
    wrap.appendChild(statusEl);

    var currentIdx = 0;
    var isPlaying = false;
    var runToken = 0;
    var disposed = false;
    var fullLoaded = false;
    var loadingFull = false;
    var fetchToken = 0;
    var statusMessage = '';
    var resolvedPostUrl = postUrl ? safePostUrl(postUrl) : '';

    function isSameOriginUrl(url) {
      if (!url) {
        return false;
      }
      try {
        return new URL(url, window.location.href).origin === window.location.origin;
      } catch (_) {
        return false;
      }
    }

    function formatPartCount() {
      return chunks.length + (chunks.length === 1 ? ' part' : ' parts');
    }

    function setStatus(msg) {
      statusMessage = msg ? String(msg) : '';
      statusEl.textContent = statusMessage;
      totalEl.textContent = statusMessage || formatPartCount();
    }

    function syncPlayUI() {
      playBtn.textContent = '';
      playBtn.appendChild(makePlayerIconSVG(isPlaying ? 'pause' : 'play'));
      playBtn.setAttribute('aria-label', isPlaying ? 'Pause reading' : 'Read post aloud');
      playBtn.setAttribute('aria-pressed', String(isPlaying));
      resetBtn.hidden = !isPlaying && currentIdx === 0;
    }

    function syncProgressUI() {
      var denom = Math.max(1, chunks.length - 1);
      var ratio = chunks.length <= 1 ? (isPlaying ? 1 : 0) : currentIdx / denom;
      seek.max = String(Math.max(0, chunks.length - 1));
      seek.value = String(currentIdx);
      setRangeProgress(seek, ratio);
      elapsedEl.textContent = 'Part ' + (currentIdx + 1) + ' / ' + chunks.length;
      totalEl.textContent = statusMessage || formatPartCount();
      wrap.dataset.ttsParts = String(chunks.length);
    }

    function syncVolumeUI() {
      var eff = muted ? 0 : volume;
      muteBtn.textContent = '';
      muteBtn.appendChild(makePlayerIconSVG(eff <= 0.001 ? 'muted' : 'volume'));
      muteBtn.setAttribute('aria-label', eff <= 0.001 ? 'Unmute speech' : 'Mute speech');
      volInput.value = String(eff);
      setRangeProgress(volInput, eff);
      volLabel.textContent = Math.round(eff * 100) + '%';
    }
    syncVolumeUI();
    syncProgressUI();

    function speakFrom(index) {
      if (disposed) {
        return;
      }
      var token = ++runToken;
      synth.cancel();

      if (index >= chunks.length) {
        isPlaying = false;
        currentIdx = 0;
        syncPlayUI();
        syncProgressUI();
        setStatus('');
        return;
      }

      currentIdx = index;
      isPlaying = true;
      syncPlayUI();
      syncProgressUI();
      setStatus('');

      var utter = new window.SpeechSynthesisUtterance(chunks[index]);
      var voice = pickSpeechVoice(synth);
      if (voice) {
        utter.voice = voice;
        utter.lang = voice.lang;
      } else {
        utter.lang = 'en-GB';
      }
      utter.rate = rates[rateIdx];
      utter.volume = muted ? 0 : volume;

      utter.onend = function () {
        if (disposed || token !== runToken) {
          return;
        }
        speakFrom(index + 1);
      };

      utter.onerror = function (ev) {
        if (disposed || token !== runToken) {
          return;
        }
        if (ev && (ev.error === 'interrupted' || ev.error === 'canceled')) {
          return;
        }
        isPlaying = false;
        syncPlayUI();
        setStatus('No browser speech voice available.');
      };

      synth.speak(utter);
    }

    function loadFullArticleAndSpeak() {
      loadingFull = true;
      var myFetchToken = ++fetchToken;
      setStatus('Loading full post\u2026');

      window.fetch(resolvedPostUrl, { credentials: 'same-origin' })
        .then(function (resp) {
          if (!resp || !resp.ok) {
            throw new Error('HTTP ' + (resp ? resp.status : 'error'));
          }
          return resp.text();
        })
        .then(function (html) {
          if (disposed || myFetchToken !== fetchToken) {
            return;
          }
          var fullText = extractArticleSpeechText(html, postTitle);
          var fullChunks = fullText ? splitSpeechChunks(fullText, 210) : [];
          if (fullChunks.length > 0) {
            chunks = fullChunks;
            currentIdx = Math.min(currentIdx, chunks.length - 1);
            wrap.dataset.ttsFullLoaded = 'true';
          }
          fullLoaded = true;
          loadingFull = false;
          syncProgressUI();
          speakFrom(currentIdx);
        })
        .catch(function () {
          if (disposed || myFetchToken !== fetchToken) {
            return;
          }
          fullLoaded = true;
          loadingFull = false;
          speakFrom(currentIdx);
        });
    }

    playBtn.addEventListener('click', function (ev) {
      ev.stopPropagation();
      if (disposed) {
        return;
      }
      if (loadingFull) {
        fetchToken += 1;
        loadingFull = false;
        setStatus('');
        return;
      }
      if (isPlaying) {
        runToken += 1;
        synth.cancel();
        isPlaying = false;
        syncPlayUI();
        setStatus('');
      } else if (!fullLoaded && typeof window.fetch === 'function' && isSameOriginUrl(resolvedPostUrl)) {
        loadFullArticleAndSpeak();
      } else {
        speakFrom(currentIdx);
      }
    });

    resetBtn.addEventListener('click', function (ev) {
      ev.stopPropagation();
      if (disposed) {
        return;
      }
      fetchToken += 1;
      loadingFull = false;
      runToken += 1;
      synth.cancel();
      currentIdx = 0;
      isPlaying = false;
      syncPlayUI();
      syncProgressUI();
      setStatus('');
    });

    rateBtn.addEventListener('click', function (ev) {
      ev.stopPropagation();
      rateIdx = (rateIdx + 1) % rates.length;
      rateBtn.textContent = rates[rateIdx] + 'x';
      if (isPlaying) {
        speakFrom(currentIdx);
      }
    });

    seek.addEventListener('input', function () {
      currentIdx = Math.max(0, Math.min(chunks.length - 1, parseInt(seek.value, 10) || 0));
      syncProgressUI();
    });

    seek.addEventListener('change', function () {
      currentIdx = Math.max(0, Math.min(chunks.length - 1, parseInt(seek.value, 10) || 0));
      syncProgressUI();
      if (isPlaying) {
        speakFrom(currentIdx);
      }
    });

    volInput.addEventListener('input', function () {
      var v = Math.max(0, Math.min(1, parseFloat(volInput.value) || 0));
      volume = v;
      muted = v <= 0.001;
      if (v > 0.001) {
        lastNonZeroVol = v;
        saveVolume(v);
      }
      syncVolumeUI();
      if (isPlaying) {
        speakFrom(currentIdx);
      }
    });

    muteBtn.addEventListener('click', function (ev) {
      ev.stopPropagation();
      if (muted || volume <= 0.001) {
        muted = false;
        volume = lastNonZeroVol;
        saveVolume(lastNonZeroVol);
      } else {
        lastNonZeroVol = volume;
        muted = true;
      }
      syncVolumeUI();
      if (isPlaying) {
        speakFrom(currentIdx);
      }
    });

    state.mediaCleanup = function () {
      disposed = true;
      fetchToken += 1;
      loadingFull = false;
      runToken += 1;
      isPlaying = false;
      synth.cancel();
    };

    return wrap;
  }

  function resolveBlogTagLinks(item) {
    if (Array.isArray(item.tagLinks) && item.tagLinks.length > 0) {
      return item.tagLinks.filter(function (entry) {
        return entry && entry.name && entry.url;
      });
    }
    var tags = Array.isArray(item.tags) ? item.tags.filter(Boolean) : [];
    var base = BLOG_HOME_HREF.replace(/\/+$/, '');
    return tags.map(function (name) {
      var slug = String(name).toLowerCase().trim().replace(/[^a-z0-9]+/g, '-').replace(/^-+|-+$/g, '');
      return {
        name: name,
        url: base + '/tags/' + encodeURIComponent(slug || name) + '/',
      };
    });
  }

  function buildBlogModalContent(item) {
    var scroll = el('div', 'flip-back-scroll flip-back-scroll--blog');
    var primaryURL = safePostUrl(item.url);
    var titleText = item.title || 'Blog Post';
    var category = item.label || 'Blog';
    var dateLabel = item.date || item.dateISO || '';
    var readTime = Number(item.readTime) || 0;
    var bodyText = item.excerpt || item.description || '';
    var tagLinks = resolveBlogTagLinks(item);

    var header = el('div', 'modal-header');
    var titleGroup = el('div', 'modal-title-group');

    var art = el('div', 'modal-art is-brand-icon');
    art.appendChild(makeBlogBookSVG());
    var artLink = makeModalLink(primaryURL, 'modal-art-link');
    artLink.setAttribute('aria-label', 'Open ' + titleText);
    artLink.appendChild(art);
    titleGroup.appendChild(artLink);

    var titleCol = el('div', 'modal-title-col');
    var h2 = el('h2', 'modal-title');
    h2.id = 'modal-title';
    var titleLink = makeModalLink(primaryURL, 'modal-title-link');
    titleLink.appendChild(document.createTextNode(titleText + ' '));
    var arrow = el('span', 'modal-title-arrow', '\u2192');
    arrow.setAttribute('aria-hidden', 'true');
    titleLink.appendChild(arrow);
    h2.appendChild(titleLink);
    titleCol.appendChild(h2);

    var eyebrowParts = [category];
    if (dateLabel) {
      eyebrowParts.push(dateLabel);
    }
    if (readTime > 0) {
      eyebrowParts.push(readTime + ' min read');
    }
    titleCol.appendChild(el('p', 'modal-eyebrow', eyebrowParts.join(' \u00b7 ')));
    titleGroup.appendChild(titleCol);
    header.appendChild(titleGroup);
    scroll.appendChild(header);

    var ttsSource = bodyText || titleText;
    if (ttsSource) {
      var ttsPlayer = buildBlogSpeechPlayer(ttsSource, primaryURL, titleText);
      if (ttsPlayer) {
        scroll.appendChild(ttsPlayer);
      }
    }

    if (bodyText) {
      var descWrap = el('div', 'modal-desc-wrap');
      descWrap.appendChild(el('p', 'modal-desc modal-desc-text', bodyText));
      scroll.appendChild(descWrap);
    }

    if (tagLinks.length > 0) {
      var tagsRow = el('div', 'blog-modal-tags');
      tagsRow.setAttribute('aria-label', 'Post tags');
      for (var t = 0; t < tagLinks.length; t += 1) {
        var chip = makeModalLink(tagLinks[t].url, 'blog-modal-tag', tagLinks[t].name);
        tagsRow.appendChild(chip);
      }
      scroll.appendChild(tagsRow);
    }

    return scroll;
  }

  function fallbackModalDimensions() {
    var h = Math.min(MODAL_MAX_H, window.innerHeight * 0.9, (window.innerWidth * 0.9 * CARD_H) / CARD_W);
    var w = Math.min(MODAL_MAX_W, (h * CARD_W) / CARD_H);
    return { w: w, h: h };
  }

  function captureCardFrontDataURL(rec, targetH) {
    if (!rec) {
      return '';
    }
    var desiredH = Number(targetH) > 0 ? Number(targetH) : fallbackModalDimensions().h;
    var scale = Math.min(4, Math.max(TEX_SCALE, Math.ceil((desiredH / CARD_H) * (window.devicePixelRatio || 1))));

    if (rec.item) {
      try {
        var p = palette();
        var hiRes = document.createElement('canvas');
        hiRes.width = Math.round(CARD_W * scale);
        hiRes.height = Math.round(CARD_H * scale);
        drawCardFaceToCanvas(hiRes, rec.item, p, scale, 0);
        return hiRes.toDataURL('image/png');
      } catch (_) {
        // Fall back to cropping the tabletop texture canvas below.
      }
    }

    if (!rec.canvas) {
      return '';
    }
    try {
      var crop = document.createElement('canvas');
      crop.width = Math.round(CARD_W * TEX_SCALE);
      crop.height = Math.round(CARD_H * TEX_SCALE);
      var padPx = Math.round(CARD_PAD * TEX_SCALE);
      var ctx = crop.getContext('2d');
      ctx.clearRect(0, 0, crop.width, crop.height);
      ctx.imageSmoothingEnabled = true;
      ctx.imageSmoothingQuality = 'high';
      ctx.drawImage(rec.canvas, padPx, padPx, crop.width, crop.height, 0, 0, crop.width, crop.height);
      return crop.toDataURL('image/png');
    } catch (_) {
      return '';
    }
  }

  function mountFrontFaceSnapshot(rec, targetH) {
    var els = getModalEls();
    if (!els.flipFront) {
      return;
    }
    els.flipFront.textContent = '';
    var dataURL = captureCardFrontDataURL(rec, targetH);
    if (dataURL) {
      var img = document.createElement('img');
      img.className = 'flip-front-img';
      img.src = dataURL;
      img.alt = '';
      img.draggable = false;
      els.flipFront.appendChild(img);
    }
  }

  function easeOutCubic(t) {
    return 1 - Math.pow(1 - t, 3);
  }

  function formatFlightTransform(dx, dy, rz, sx, sy, rx, ry) {
    return (
      'translate3d(' + dx.toFixed(2) + 'px, ' + dy.toFixed(2) + 'px, 0) '
      + 'rotateZ(' + rz.toFixed(4) + 'rad) '
      + 'scale(' + sx.toFixed(4) + ', ' + sy.toFixed(4) + ') '
      + 'rotateX(' + rx.toFixed(2) + 'deg) '
      + 'rotateY(' + ry.toFixed(2) + 'deg)'
    );
  }

  function finishModalClose(restoreFocus) {
    stopActiveMediaPlayer();
    if (state.modalAnimRaf) {
      window.cancelAnimationFrame(state.modalAnimRaf);
      state.modalAnimRaf = 0;
    }

    var rec = state.activeCard;
    if (rec && !rec.destroyed) {
      rec.container.visible = true;
      rec.pickedUp = false;
    }

    tabletopSfx.cancelPendingCardUnhover();
    state.suppressHoverSfxUntil = performance.now() + 250;
    state.activeCard = null;
    state.modalOpen = false;
    state.modalPhase = 'closed';
    state.hoveredCardId = null;
    state.focusedCardId = null;

    var els = getModalEls();
    if (els.flipFloatWrap) {
      els.flipFloatWrap.classList.remove('is-floating');
    }
    if (els.flipCard) {
      els.flipCard.classList.remove('is-settled');
      els.flipCard.style.transform = '';
    }
    if (els.flipBack) {
      els.flipBack.textContent = '';
      delete els.flipBack.dataset.cardAccent;
    }
    if (els.modal) {
      els.modal.style.setProperty('--backdrop-progress', '0');
      els.modal.hidden = true;
    }
    document.body.classList.remove('modal-open');

    var returnTarget = state.lastFocusedEl;
    var shouldRestoreFocus = Boolean(restoreFocus && state.openedByKeyboard);
    state.lastFocusedEl = null;
    state.openedByKeyboard = false;
    if (shouldRestoreFocus && returnTarget && typeof returnTarget.focus === 'function') {
      returnTarget.focus();
    } else if (document.activeElement && typeof document.activeElement.blur === 'function') {
      document.activeElement.blur();
    }
  }

  function cancelCardModal(restoreFocus) {
    if (state.modalPhase === 'closed' && !state.modalOpen) {
      return;
    }
    finishModalClose(Boolean(restoreFocus));
  }

  function clampModalDescription() {
    var els = getModalEls();
    if (!els.flipBack) {
      return;
    }
    var tagsRow = els.flipBack.querySelector('.blog-modal-tags');
    if (tagsRow) {
      var chips = tagsRow.querySelectorAll('.blog-modal-tag');
      for (var c = 0; c < chips.length; c += 1) {
        chips[c].hidden = false;
      }
      var maxRows = els.flipBack.clientHeight < 520 ? 1 : 2;
      var rowTops = [];
      for (var k = 0; k < chips.length; k += 1) {
        var top = chips[k].offsetTop;
        var matched = false;
        for (var r = 0; r < rowTops.length; r += 1) {
          if (Math.abs(rowTops[r] - top) <= 4) {
            matched = true;
            break;
          }
        }
        if (!matched) {
          rowTops.push(top);
        }
        if (rowTops.length > maxRows) {
          chips[k].hidden = true;
        }
      }
    }
    var descWrap = els.flipBack.querySelector('.modal-desc-wrap');
    var descText = descWrap && descWrap.querySelector('.modal-desc-text');
    if (!descWrap || !descText) {
      return;
    }
    var availH = descWrap.clientHeight;
    var computed = window.getComputedStyle(descText);
    var parsedLH = parseFloat(computed.lineHeight);
    var fontSize = parseFloat(computed.fontSize) || 14.72;
    var lineHeight = Number.isFinite(parsedLH) && parsedLH > 0 ? parsedLH : fontSize * 1.55;
    if (availH <= 0 || lineHeight <= 0) {
      return;
    }
    var lines = Math.max(1, Math.floor((availH - 0.5) / lineHeight));
    descText.style.webkitLineClamp = String(lines);
    descText.style.lineClamp = String(lines);
  }

  function refreshOpenModalGeometry() {
    var els = getModalEls();
    if (state.modalPhase !== 'open' || !els.modal || !els.flipFloatWrap || !els.flipCard) {
      return;
    }
    els.modal.style.setProperty('--backdrop-progress', '1');
    els.flipCard.style.transform = 'rotateY(180deg)';
    els.flipCard.classList.add('is-settled');
    els.flipFloatWrap.style.width = '';
    els.flipFloatWrap.style.height = '';
    els.flipFloatWrap.classList.toggle('is-floating', !isReducedMotion());
    clampModalDescription();
  }

  function applyBackFaceBranding(item) {
    var els = getModalEls();
    if (!els.flipBack) {
      return;
    }
    delete els.flipBack.dataset.cardAccent;
    var acc = String((item && item.accent) || 'peach').toLowerCase().trim();
    if (acc) {
      els.flipBack.dataset.cardAccent = acc;
    }
  }

  function triggerCardOpen(rec, triggerEl, byKeyboard) {
    tabletopSfx.cancelPendingCardUnhover();
    var els = getModalEls();
    if (state.modalPhase !== 'closed' || !els.modal || !els.flipFloatWrap || !els.flipCard || !els.flipBack) {
      window.location.assign(safePostUrl(rec && rec.item && rec.item.url));
      return;
    }

    tabletopSfx.playCardFlipOpen(rec.x);

    state.lastFocusedEl = triggerEl || document.activeElement;
    state.openedByKeyboard = Boolean(byKeyboard);
    state.activeCard = rec;
    state.modalOpen = true;
    state.hoveredCardId = null;
    state.focusedCardId = null;

    var startX = rec.x;
    var startY = rec.y - window.scrollY;
    var startRot = rec.rot;
    var cardScale = state.layout.cardScale || 1;
    var startW = CARD_W * (rec.scaleX || cardScale);
    var startH = CARD_H * (rec.scaleY || cardScale);

    stopActiveMediaPlayer();
    applyBackFaceBranding(rec.item);
    els.flipBack.textContent = '';
    els.flipBack.appendChild(buildBlogModalContent(rec.item));
    els.flipFloatWrap.classList.remove('is-floating');
    els.flipCard.classList.remove('is-settled');
    els.flipCard.style.transform = '';

    els.modal.hidden = false;
    document.body.classList.add('modal-open');
    clampModalDescription();

    var fallback = fallbackModalDimensions();
    var rect = els.flipFloatWrap.getBoundingClientRect();
    var targetW = rect.width || fallback.w;
    var targetH = rect.height || fallback.h;
    mountFrontFaceSnapshot(rec, targetH);

    if (isReducedMotion() || !state.app) {
      if (rec && !rec.destroyed) {
        rec.container.visible = false;
        rec.pickedUp = true;
      }
      els.modal.style.setProperty('--backdrop-progress', '1');
      els.flipCard.style.transform = 'rotateY(180deg)';
      els.flipCard.classList.add('is-settled');
      state.modalPhase = 'open';
      els.flipBack.focus();
      return;
    }

    var targetCx = rect.left + targetW / 2;
    var targetCy = rect.top + targetH / 2;

    var startDx = startX - targetCx;
    var startDy = startY - targetCy;
    var startSx = startW / targetW;
    var startSy = startH / targetH;

    // Place flying card on the exact tabletop slot and hide the PixiJS sprite on the same frame.
    els.modal.style.setProperty('--backdrop-progress', '0');
    els.flipCard.style.transform = formatFlightTransform(startDx, startDy, startRot, startSx, startSy, 0, 0);
    if (rec && !rec.destroyed) {
      rec.container.visible = false;
      rec.pickedUp = true;
    }

    state.modalPhase = 'flippingIn';
    var startTime = performance.now();

    function stepIn(now) {
      if (state.modalPhase !== 'flippingIn') {
        return;
      }
      var rawT = Math.min(1, Math.max(0, (now - startTime) / FLIP_IN_MS));
      var e = easeOutCubic(rawT);

      var dx = startDx * (1 - e);
      var dy = startDy * (1 - e);
      var sx = startSx + (1 - startSx) * e;
      var sy = startSy + (1 - startSy) * e;
      var rz = startRot * (1 - e);
      var ry = 180 * e;
      var rx = Math.sin(rawT * Math.PI) * 10;

      els.flipCard.style.transform = formatFlightTransform(dx, dy, rz, sx, sy, rx, ry);
      els.modal.style.setProperty('--backdrop-progress', e.toFixed(3));

      if (rawT < 1) {
        state.modalAnimRaf = window.requestAnimationFrame(stepIn);
        return;
      }

      state.modalAnimRaf = 0;
      state.modalPhase = 'open';
      els.flipCard.style.transform = 'rotateY(180deg)';
      els.flipCard.classList.add('is-settled');
      els.modal.style.setProperty('--backdrop-progress', '1');
      els.flipFloatWrap.classList.add('is-floating');
      clampModalDescription();
      els.flipBack.focus();
    }

    state.modalAnimRaf = window.requestAnimationFrame(stepIn);
  }

  function closeDetailModal() {
    var els = getModalEls();
    if (state.modalPhase !== 'open' || !els.modal || !els.flipFloatWrap || !els.flipCard) {
      return;
    }
    stopActiveMediaPlayer();

    var rec = state.activeCard;
    tabletopSfx.playCardFlipClose(rec ? rec.x : state.layout.viewportW / 2);
    if (isReducedMotion() || !state.app || !rec || rec.destroyed) {
      finishModalClose(true);
      return;
    }

    state.modalPhase = 'flippingOut';
    els.flipFloatWrap.classList.remove('is-floating');
    els.flipCard.classList.remove('is-settled');

    var fallback = fallbackModalDimensions();
    var rect = els.flipFloatWrap.getBoundingClientRect();
    var fromW = rect.width || fallback.w;
    var fromH = rect.height || fallback.h;
    var fromCx = rect.left + fromW / 2;
    var fromCy = rect.top + fromH / 2;
    var startTime = performance.now();

    function stepOut(now) {
      if (state.modalPhase !== 'flippingOut') {
        return;
      }
      if (!rec || rec.destroyed) {
        finishModalClose(true);
        return;
      }

      var rawT = Math.min(1, Math.max(0, (now - startTime) / FLIP_OUT_MS));
      var e = easeOutCubic(rawT);

      var cardScale = state.layout.cardScale || 1;
      var endX = rec.x;
      var endY = rec.y - window.scrollY;
      var endRot = rec.rot;
      var endSx = (CARD_W * (rec.scaleX || cardScale)) / fromW;
      var endSy = (CARD_H * (rec.scaleY || cardScale)) / fromH;

      var dx = (endX - fromCx) * e;
      var dy = (endY - fromCy) * e;
      var sx = 1 + (endSx - 1) * e;
      var sy = 1 + (endSy - 1) * e;
      var rz = endRot * e;
      var ry = 180 * (1 - e);
      var rx = Math.sin(rawT * Math.PI) * 8;

      els.flipCard.style.transform = formatFlightTransform(dx, dy, rz, sx, sy, rx, ry);
      els.modal.style.setProperty('--backdrop-progress', (1 - e).toFixed(3));

      if (rawT < 1) {
        state.modalAnimRaf = window.requestAnimationFrame(stepOut);
        return;
      }

      state.modalAnimRaf = 0;
      finishModalClose(true);
    }

    state.modalAnimRaf = window.requestAnimationFrame(stepOut);
  }

  function trapModalFocus(ev) {
    var els = getModalEls();
    if (!state.modalOpen || ev.key !== 'Tab' || !els.flipBack) {
      return;
    }
    var focusable = els.flipBack.querySelectorAll(
      'a[href], button:not([disabled]), input:not([disabled]), select:not([disabled]), textarea:not([disabled]), iframe, [tabindex]:not([tabindex="-1"])'
    );
    if (focusable.length === 0) {
      return;
    }
    var first = focusable[0];
    var last = focusable[focusable.length - 1];
    if (ev.shiftKey && document.activeElement === first) {
      ev.preventDefault();
      last.focus();
    } else if (!ev.shiftKey && document.activeElement === last) {
      ev.preventDefault();
      first.focus();
    }
  }

  function bindGlobalEvents() {
    // Watch data-theme attribute mutations on <html> for Mocha/Latte sync
    if (typeof window.MutationObserver === 'function') {
      var observer = new window.MutationObserver(function () {
        var next = document.documentElement.dataset.theme === 'latte' ? 'latte' : 'mocha';
        if (next !== state.theme) {
          state.theme = next;
          if (state.modalPhase !== 'closed') {
            cancelCardModal(false);
          }
          refreshPixiForTheme();
        }
      });
      observer.observe(document.documentElement, {
        attributes: true,
        attributeFilter: ['data-theme'],
      });
    }

    var els = getModalEls();
    if (els.modal) {
      els.modal.addEventListener('click', function (ev) {
        if (isInteractiveModalTarget(ev.target)) {
          return;
        }
        if (ev.target === els.modal) {
          closeDetailModal();
        }
      });
    }

    if (els.flipBack) {
      els.flipBack.addEventListener('click', function (ev) {
        if (state.modalPhase !== 'open') {
          return;
        }
        var sel = window.getSelection && window.getSelection();
        if (sel && String(sel).trim().length > 0) {
          return;
        }
        if (isInteractiveModalTarget(ev.target)) {
          return;
        }
        closeDetailModal();
      });
    }

    document.addEventListener('keydown', function (ev) {
      if (state.modalOpen && ev.key === 'Escape') {
        ev.preventDefault();
        if (state.modalPhase === 'flippingIn') {
          cancelCardModal(true);
        } else {
          closeDetailModal();
        }
        return;
      }
      trapModalFocus(ev);
    });

    window.addEventListener('beforeunload', stopActiveMediaPlayer);

    if (reducedMotionMQ && typeof reducedMotionMQ.addEventListener === 'function') {
      reducedMotionMQ.addEventListener('change', function () {
        relayoutScene();
      });
    }

    window.addEventListener('pointermove', function (ev) {
      state.pointer.x = ev.clientX;
      state.pointer.y = ev.clientY;
      state.pointer.active = true;
    }, { passive: true });

    window.addEventListener('pointerleave', function () {
      state.pointer.active = false;
    });

    if (state.hasCards) {
      window.addEventListener('scroll', function () {
        if (state.world) {
          state.world.y = -window.scrollY;
        }
      }, { passive: true });
    }

    window.addEventListener('resize', function () {
      if (state.modalPhase === 'open' || state.modalPhase === 'flippingIn') {
        clampModalDescription();
      }
      window.clearTimeout(state.resizeTimer);
      state.resizeTimer = window.setTimeout(function () {
        relayoutScene();
        clampModalDescription();
      }, 100);
    });

    // Cleanly reset hover/press/scroll state and restore dealt cards on bfcache Back
    window.addEventListener('pageshow', function (ev) {
      if (state.modalPhase !== 'closed') {
        cancelCardModal(false);
      }
      state.hoveredDeckKey = null;
      state.hoveredCardId = null;
      state.focusedCardId = null;
      state.pointer.active = false;
      for (var i = 0; i < state.deckRecords.length; i += 1) {
        state.deckRecords[i].pressBounce = 0;
        state.deckRecords[i].recoil = 0;
        state.deckRecords[i].catchBump = 0;
      }
      if (state.world) {
        state.world.y = state.hasCards ? -window.scrollY : 0;
      }
      if (ev && ev.persisted) {
        var needsRedeal = state.recalledForNav
          || Boolean(state.pendingNavUrl)
          || state.recallingCards.length > 0
          || (state.hasCards && state.cardRecords.length === 0);
        state.pendingNavUrl = null;
        state.recalledForNav = false;
        flushRecallingCards();
        for (var pi = state.particles.length - 1; pi >= 0; pi -= 1) {
          state.particles[pi].sprite.destroy();
          state.particles.splice(pi, 1);
        }
        if (needsRedeal && state.hasCards && state.cardsData.length > 0 && state.app) {
          var resized = window.innerWidth !== state.layout.viewportW || window.innerHeight !== state.layout.viewportH;
          if (resized) {
            measureLayout();
            state.app.renderer.resize(state.layout.viewportW, state.layout.viewportH);
            buildDecks(false);
          }
          dealBlogCards();
        }
      }
    });
  }

  async function init() {
    state.cardsData = readBlogCardsData();
    state.hasCards = state.cardsData.length > 0;
    if (state.hasCards) {
      state.deckCounts.blog = state.cardsData.length;
      tabletopSfx.bindUnlockGestures();
    }

    var pixiMod = await loadPixiModule();
    if (!pixiMod) {
      return;
    }
    PIXI = pixiMod;

    if (document.fonts && document.fonts.ready) {
      await Promise.race([
        document.fonts.ready,
        new Promise(function (resolve) { window.setTimeout(resolve, 450); }),
      ]);
    }

    setupStageContainers();
    measureLayout();

    var L = state.layout;
    var initW = state.hasCards ? L.viewportW : ((state.dockSlot && state.dockSlot.clientWidth) || L.viewportW);
    var initH = state.hasCards ? L.viewportH : L.dockStageH;
    var app = new PIXI.Application();

    try {
      await app.init({
        preference: 'webgl',
        antialias: true,
        autoDensity: true,
        resolution: Math.min(window.devicePixelRatio || 1, 2),
        width: initW,
        height: initH,
        backgroundAlpha: 0,
      });
    } catch (_) {
      try {
        await app.init({
          antialias: true,
          autoDensity: true,
          resolution: Math.min(window.devicePixelRatio || 1, 2),
          width: initW,
          height: initH,
          backgroundAlpha: 0,
        });
      } catch (_) {
        if (state.dockSlot) {
          state.dockSlot.hidden = true;
        }
        return;
      }
    }

    app.canvas.className = state.hasCards ? 'pixi-blog-canvas' : 'pixi-dock-canvas';
    app.canvas.setAttribute('aria-hidden', 'true');
    if (state.hasCards && state.pixiRoot) {
      state.pixiRoot.textContent = '';
      state.pixiRoot.appendChild(app.canvas);
    } else if (state.dockSlot) {
      state.dockSlot.insertBefore(app.canvas, state.dockSlot.firstChild);
    }
    state.app = app;

    var world = new PIXI.Container();
    world.sortableChildren = true;
    app.stage.addChild(world);
    state.world = world;

    var decksLayer = new PIXI.Container();
    decksLayer.zIndex = 10;
    world.addChild(decksLayer);
    state.decksLayer = decksLayer;

    if (state.hasCards) {
      var cardsLayer = new PIXI.Container();
      cardsLayer.zIndex = 20;
      cardsLayer.sortableChildren = true;
      world.addChild(cardsLayer);
      state.cardsLayer = cardsLayer;

      var particlesLayer = new PIXI.Container();
      particlesLayer.zIndex = 30;
      world.addChild(particlesLayer);
      state.particlesLayer = particlesLayer;

      state.shadowTex = buildSoftShadowTexture(CARD_W, CARD_H, CARD_RADIUS, 26);
      state.foilTexA = buildFoilTexture(CARD_W, CARD_H, CARD_RADIUS, false);
      state.foilTexB = buildFoilTexture(CARD_W, CARD_H, CARD_RADIUS, true);
      state.sparkleTex = buildSparkleTexture();
    }

    // Hide fallback HTML dock (and post-grid on list pages) BEFORE measuring final coordinates
    // so dockSlot and cardsSlot settle at their exact post-mount positions.
    markFallbackAccessibility(state.hasCards);
    measureLayout();

    buildDecks(false);
    if (state.hasCards) {
      dealBlogCards();
    }

    app.ticker.add(onTick);
    bindGlobalEvents();
    fetchLiveDeckCounts();

    // Re-bake crisp typography and re-sync positions if web fonts finish loading late.
    if (document.fonts && document.fonts.ready) {
      document.fonts.ready.then(function () {
        if (!state.app) {
          return;
        }
        relayoutScene();
        refreshPixiForTheme();
      });
    }
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
