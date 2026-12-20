/* V61 Pixar 3D Seated Characters & Verified Transparent Video Controller.
   - Covers all 9 active club players x 3 seats (27 Pixar cutouts + 3 velvet armchairs).
   - Plays ONLY verified clean transparent VP9 WebM videos:
       * Thomas Top Seat: 51 complete clips wired to real game events & directional reactions
         (trophy strictly locked to winning a round/match, never manually triggerable mid-match).
       * Khalil (top, left, right) & Chris (top): 4 validated V2 closed-mouth 8s idle loops.
   - Respects #environment-quality ("Animations sur cet appareil"): AUTO / FULL / REDUCED / OFF. */

const PIXAR_BASE = './assets/pixar-v61';

export const PIXAR_PLAYERS = Object.freeze({
  khalil:      Object.freeze({ top: [519, 518, 19.2], left: [477, 535, 29.8], right: [525, 529, 29.8] }),
  thomas:      Object.freeze({ top: [519, 575, 20.6], left: [558, 585, 32.2], right: [462, 581, 32.0] }),
  emmanuelle:  Object.freeze({ top: [518, 525, 19.4], left: [477, 525, 29.8], right: [446, 532, 29.8] }),
  eddy:        Object.freeze({ top: [519, 505, 19.0], left: [532, 552, 30.0], right: [454, 492, 29.6] }),
  cedric:      Object.freeze({ top: [519, 510, 19.0], left: [478, 512, 29.6], right: [468, 510, 29.6] }),
  christopher: Object.freeze({ top: [571, 491, 19.4], left: [478, 515, 29.8], right: [497, 500, 29.8] }),
  alexis:      Object.freeze({ top: [505, 502, 19.0], left: [465, 501, 29.6], right: [454, 503, 29.6] }),
  ryad:        Object.freeze({ top: [505, 498, 19.0], left: [464, 499, 29.6], right: [454, 497, 29.6] }),
  'jean-claude': Object.freeze({ top: [505, 493, 19.0], left: [613, 528, 29.2], right: [553, 521, 29.6] }),
});

export const SEAT_ANCHORS = Object.freeze({
  top:   Object.freeze({ cx: 49.8, rimY: 33.0 }),
  left:  Object.freeze({ cx: 12.2, rimY: 51.4 }),
  right: Object.freeze({ cx: 87.8, rimY: 51.4 }),
});

// Validated V2 8s transparent loops integrated in V61 (Khalil 3/3, Chris 3/3, Cédric 3/3 = 9 loops + Thomas Top 51)
const IDLE_VIDEOS = Object.freeze({
  'khalil-top':        Object.freeze({ file: 'khalil-top-idle-transparent.webm',        w: 760, h: 598, bottomPct: 97.16, subjHPct: 83.78 }),
  'khalil-left':       Object.freeze({ file: 'khalil-left-idle-transparent.webm',       w: 760, h: 616, bottomPct: 97.24, subjHPct: 84.25 }),
  'khalil-right':      Object.freeze({ file: 'khalil-right-idle-transparent.webm',      w: 760, h: 610, bottomPct: 97.21, subjHPct: 84.10 }),
  'christopher-top':   Object.freeze({ file: 'christopher-top-idle-transparent.webm',   w: 794, h: 572, bottomPct: 97.03, subjHPct: 83.04 }),
  'christopher-left':  Object.freeze({ file: 'christopher-left-idle-transparent.webm',  w: 760, h: 598, bottomPct: 96.99, subjHPct: 83.61 }),
  'christopher-right': Object.freeze({ file: 'christopher-right-idle-transparent.webm', w: 760, h: 582, bottomPct: 97.08, subjHPct: 83.33 }),
  'cedric-top':        Object.freeze({ file: 'cedric-top-idle-transparent.webm',        w: 760, h: 592, bottomPct: 96.96, subjHPct: 83.45 }),
  'cedric-left':       Object.freeze({ file: 'cedric-left-idle-transparent.webm',       w: 760, h: 594, bottomPct: 97.14, subjHPct: 83.67 }),
  'cedric-right':      Object.freeze({ file: 'cedric-right-idle-transparent.webm',      w: 760, h: 592, bottomPct: 96.96, subjHPct: 83.45 }),
});

// Safari / iOS WebKit does not support transparent VP9 alpha WebM (can render a black box);
// fall back cleanly to crisp transparent Pixar PNG cutouts on Safari/iOS while keeping full videos on Chrome/Edge/Firefox/Android.
const IS_WEBKIT_NO_WEBM_ALPHA = (() => {
  if (typeof navigator === 'undefined') return false;
  const ua = navigator.userAgent || '';
  const isIOS = /iP(hone|ad|od)/i.test(ua) || (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1);
  const isSafari = /Safari/i.test(ua) && !/(Chrome|Chromium|CriOS|FxiOS|Edg|OPR|Android)/i.test(ua);
  return isIOS || isSafari;
})();

// Thomas Top Seat 51 complete transparent WebM clips (1280 x 628, subjectH = 89.17%, bottom = 96.18%)
const THOMAS_TOP_META = Object.freeze({ w: 1280, h: 628, bottomPct: 96.18, subjHPct: 89.17 });

const THOMAS_SELF_MAP = Object.freeze({
  working:   'thomas-working-transparent.webm',
  happy:     'thomas-laugh-transparent.webm',
  cool:      'thomas-cool-transparent.webm',
  panic:     'thomas-panic-transparent.webm',
  pray:      'thomas-pray-transparent.webm',
  cry:       'thomas-cry-transparent.webm',
  angry:     'thomas-angry-transparent.webm',
  doubtful:  'thomas-doubtful-transparent.webm',
  thatsgood: 'thomas-thatsgood-transparent.webm',
  hematte:   'thomas-hematte-transparent.webm',
  toilet:    'thomas-toilet-transparent.webm',
  catherine: 'thomas-catherine-transparent.webm',
  papy:      'thomas-papy-transparent.webm',
  suzanne:   'thomas-suzanne-transparent.webm',
  food:      'thomas-food-transparent.webm',
});

const THOMAS_OPP_SLUG = Object.freeze({
  pig:          'pig',
  clock:        'clock',
  loser:        'loser',
  boss:         'boss',
  applause:     'aid',
  smallkeeper:  'smallkeeper',
  unplayable:   'unplayable',
  pigforever:   'pigforever',
  vivalgeria:   'vivalgeria',
  cvousquifait: 'cvousquifait',
  chattard:     'chattard',
  enculax:      'enculax',
  sakamache:    'sakamache',
  cuthead:      'cuthead',
});

const SEATS = ['top', 'left', 'right'];

export function isPixarSupported(characterId) {
  return Boolean(PIXAR_PLAYERS[characterId]);
}

function el(doc, tag, className) {
  const node = doc.createElement(tag);
  if (className) node.className = className;
  return node;
}

export function createPixarSeatsController({ stage, motionPreference = () => 'AUTO' }) {
  const doc = stage.ownerDocument;
  const reducedQuery = matchMedia('(prefers-reduced-motion: reduce)');

  const layer = el(doc, 'div', 'pixar-stage-layer');
  layer.setAttribute('aria-hidden', 'true');

  const chairs = {};
  const shadows = {};
  const statics = {};
  const staticImgs = {};
  const idleRigs = {};
  const idleVids = {};

  for (const seat of SEATS) {
    const chair = el(doc, 'img', `pixar-chair pixar-chair--${seat}`);
    chair.src = `${PIXAR_BASE}/seats/chair-${seat}.png`;
    chair.alt = '';
    chair.draggable = false;
    chairs[seat] = chair;
    layer.append(chair);
  }

  for (const seat of SEATS) {
    const sh = el(doc, 'div', `pixar-rim-shadow pixar-rim-shadow--${seat}`);
    shadows[seat] = sh;
    layer.append(sh);
  }

  for (const seat of SEATS) {
    const box = el(doc, 'div', `pixar-seat-char pixar-seat-char--${seat}`);
    box.style.left = `${SEAT_ANCHORS[seat].cx}%`;
    box.style.top = `${SEAT_ANCHORS[seat].rimY}%`;
    const img = el(doc, 'img');
    img.alt = '';
    img.draggable = false;
    box.append(img);
    statics[seat] = box;
    staticImgs[seat] = img;
    layer.append(box);

    const rig = el(doc, 'div', `pixar-video-rig pixar-video-rig--${seat}`);
    const v = el(doc, 'video');
    v.autoplay = true;
    v.loop = true;
    v.muted = true;
    v.playsInline = true;
    v.preload = 'auto';
    rig.append(v);
    idleRigs[seat] = rig;
    idleVids[seat] = v;
    layer.append(rig);
  }

  // Dedicated double-buffered video rig for Thomas Top (51 complete clips, zero-flash swap)
  const thomasRig = el(doc, 'div', 'pixar-video-rig pixar-video-rig--thomas');
  const thomasBaseH = PIXAR_PLAYERS.thomas.top[2];
  const thomasVidH = thomasBaseH / (THOMAS_TOP_META.subjHPct / 100);
  const thomasVidTop = SEAT_ANCHORS.top.rimY + ((100 - THOMAS_TOP_META.bottomPct) / 100) * thomasVidH;
  thomasRig.style.left = `${SEAT_ANCHORS.top.cx}%`;
  thomasRig.style.top = `${thomasVidTop.toFixed(2)}%`;
  thomasRig.style.height = `${thomasVidH.toFixed(2)}%`;
  thomasRig.style.aspectRatio = `${THOMAS_TOP_META.w} / ${THOMAS_TOP_META.h}`;

  const vidA = el(doc, 'video', 'is-front');
  const vidB = el(doc, 'video', 'is-back');
  for (const v of [vidA, vidB]) {
    v.muted = true;
    v.playsInline = true;
    v.preload = 'auto';
  }
  thomasRig.append(vidA, vidB);
  layer.append(thomasRig);

  // Insert right after #character-right so z-index matches original plates (below vignette, plaques, board)
  const anchorNode = stage.querySelector('#character-right') || stage.querySelector('.scene-base');
  if (anchorNode?.parentNode === stage) anchorNode.after(layer);
  else stage.prepend(layer);

  // Runtime state for Thomas Top double-buffered video player
  let frontVid = vidA;
  let backVid = vidB;
  let thomasClipKey = '';
  let thomasSwapToken = 0;
  let thomasEndTimer = null;
  let thomasActiveOnTop = false;
  let thomasWorking = false;

  // Deduplication keys so re-renders of the same room snapshot don't restart animations
  let lastTurnKey = '';
  let lastActionKey = '';
  let lastReactionKey = '';
  let lastOutcomeKey = '';
  let currentSeats = { top: null, left: null, right: null };

  function videoMode() {
    if (IS_WEBKIT_NO_WEBM_ALPHA) return 'off';
    const pref = String(motionPreference() || 'AUTO').toUpperCase();
    if (pref === 'OFF') return 'off';
    if (pref === 'REDUCED') return 'reduced';
    // In AUTO and FULL, play all Pixar character clips & reactions even when Windows has
    // OS-level reduced-motion enabled; users can still pick REDUCED or OFF in the menu.
    return 'full';
  }

  function stopThomas() {
    clearTimeout(thomasEndTimer);
    thomasEndTimer = null;
    thomasSwapToken += 1;
    thomasClipKey = '';
    thomasRig.classList.remove('is-active');
    try { vidA.pause(); vidB.pause(); } catch {}
  }

  function matchTrophyVideo(player) {
    if (player?.characterId === 'thomas' && player.seat === 'top'
        && stage.dataset.roomStyle === 'luxe' && videoMode() === 'full') {
      return `${PIXAR_BASE}/videos/thomas/thomas-trophy-transparent.webm`;
    }
    return '';
  }

  function playThomasFile(file, { key, loop = false, holdMs = 0 } = {}) {
    if (!thomasActiveOnTop) return;
    const mode = videoMode();
    if (mode === 'off') {
      stopThomas();
      return;
    }
    if (mode === 'reduced' && key !== 'idle' && key !== 'working') return;
    if (key && key === thomasClipKey && loop) return;

    const url = `${PIXAR_BASE}/videos/thomas/${file}`;
    clearTimeout(thomasEndTimer);
    thomasEndTimer = null;
    const token = ++thomasSwapToken;
    thomasClipKey = key || file;
    thomasRig.classList.add('is-active');
    statics.top.classList.remove('is-visible');

    const incoming = backVid;
    const outgoing = frontVid;
    incoming.loop = Boolean(loop);
    incoming.onended = null;
    incoming.onerror = null;

    const commit = () => {
      if (token !== thomasSwapToken || !thomasActiveOnTop) return;
      incoming.currentTime = 0;
      incoming.play().catch(() => {});
      incoming.classList.add('is-front');
      incoming.classList.remove('is-back');
      outgoing.classList.remove('is-front');
      outgoing.classList.add('is-back');
      setTimeout(() => {
        if (outgoing !== frontVid) {
          try { outgoing.pause(); } catch {}
        }
      }, 120);
      frontVid = incoming;
      backVid = outgoing;
      if (!loop) {
        const backToRest = () => {
          if (token !== thomasSwapToken || !thomasActiveOnTop) return;
          if (thomasWorking) playThomasFile('thomas-working-transparent.webm', { key: 'working', loop: true });
          else playThomasFile('thomas-idle-transparent.webm', { key: 'idle', loop: true });
        };
        incoming.onended = backToRest;
        if (holdMs > 0) thomasEndTimer = setTimeout(backToRest, holdMs);
      }
    };

    incoming.onerror = () => {
      if (token !== thomasSwapToken) return;
      // Graceful fallback to static Pixar image if video fails to decode
      stopThomas();
      if (currentSeats.top === 'thomas') statics.top.classList.add('is-visible');
    };

    if (incoming.dataset.src === url && incoming.readyState >= 3) {
      commit();
    } else {
      incoming.dataset.src = url;
      incoming.src = url;
      incoming.oncanplay = () => {
        incoming.oncanplay = null;
        commit();
      };
      incoming.load();
    }
  }

  function syncThomasWorking(working) {
    if (!thomasActiveOnTop) return;
    thomasWorking = Boolean(working);
    if (thomasWorking) {
      if (thomasClipKey !== 'working') {
        playThomasFile('thomas-working-transparent.webm', { key: 'working', loop: true });
      }
    } else if (!thomasClipKey || thomasClipKey === 'working') {
      playThomasFile('thomas-idle-transparent.webm', { key: 'idle', loop: true });
    }
  }

  function applySeat(seat, characterId, { working = false } = {}) {
    const plate = stage.querySelector(`#character-${seat}`);
    const isLuxe = stage.dataset.roomStyle === 'luxe';
    const supported = isLuxe && Boolean(characterId) && isPixarSupported(characterId);
    currentSeats[seat] = supported ? characterId : null;

    if (plate) plate.dataset.pixarSeat = supported ? 'true' : 'false';

    if (!supported) {
      chairs[seat].classList.remove('is-visible');
      shadows[seat].classList.remove('is-visible');
      statics[seat].classList.remove('is-visible');
      idleRigs[seat].classList.remove('is-active');
      try { idleVids[seat].pause(); } catch {}
      if (seat === 'top') {
        thomasActiveOnTop = false;
        thomasWorking = false;
        stopThomas();
      }
      return;
    }

    chairs[seat].classList.add('is-visible');
    shadows[seat].classList.add('is-visible');

    const [w, h, baseH] = PIXAR_PLAYERS[characterId][seat];
    statics[seat].style.height = `${baseH.toFixed(2)}%`;
    statics[seat].style.aspectRatio = `${w} / ${h}`;
    const staticSrc = `${PIXAR_BASE}/seats/${characterId}-${seat}.png`;
    if (staticImgs[seat].dataset.src !== staticSrc) {
      staticImgs[seat].dataset.src = staticSrc;
      staticImgs[seat].src = staticSrc;
    }

    const mode = videoMode();
    const idleMeta = IDLE_VIDEOS[`${characterId}-${seat}`];

    if (seat === 'top' && characterId === 'thomas' && mode !== 'off') {
      thomasActiveOnTop = true;
      idleRigs.top.classList.remove('is-active');
      try { idleVids.top.pause(); } catch {}
      syncThomasWorking(working);
      return;
    }

    if (seat === 'top') {
      thomasActiveOnTop = false;
      thomasWorking = false;
      stopThomas();
    }

    if (idleMeta && mode !== 'off') {
      statics[seat].classList.remove('is-visible');
      const anchor = SEAT_ANCHORS[seat];
      const vidH = baseH / (idleMeta.subjHPct / 100);
      const vidTop = anchor.rimY + ((100 - idleMeta.bottomPct) / 100) * vidH;
      const rig = idleRigs[seat];
      const vid = idleVids[seat];
      rig.style.left = `${anchor.cx}%`;
      rig.style.top = `${vidTop.toFixed(2)}%`;
      rig.style.height = `${vidH.toFixed(2)}%`;
      rig.style.aspectRatio = `${idleMeta.w} / ${idleMeta.h}`;
      const src = `${PIXAR_BASE}/videos/${idleMeta.file}`;
      if (vid.dataset.src !== src) {
        vid.dataset.src = src;
        vid.src = src;
        vid.load();
      }
      rig.classList.add('is-active');
      vid.play().catch(() => {});
    } else {
      idleRigs[seat].classList.remove('is-active');
      try { idleVids[seat].pause(); } catch {}
      statics[seat].classList.add('is-visible');
    }
  }

  function syncRoom({ room, seated, seatOrder = SEATS, characterIdForProfile, playerIsWorking, matchScene = false }) {
    const isLuxe = stage.dataset.roomStyle === 'luxe';
    layer.classList.toggle('is-active', isLuxe);
    if (!isLuxe) {
      for (const seat of SEATS) applySeat(seat, null);
      return;
    }

    const game = room?.game || {};
    const bySeat = { top: null, left: null, right: null };
    seatOrder.forEach((seat, idx) => {
      if (SEATS.includes(seat)) bySeat[seat] = seated[idx] || null;
    });

    SEATS.forEach((seat) => {
      const player = bySeat[seat];
      const cid = player ? characterIdForProfile(player) : null;
      const working = Boolean(player && playerIsWorking && playerIsWorking(player.playerId));
      applySeat(seat, cid, { working });
    });

    // Automatic Thomas Top animations driven strictly by real game state
    if (thomasActiveOnTop && videoMode() === 'full' && !thomasWorking) {
      const topPlayer = bySeat.top;
      const topPid = topPlayer ? String(topPlayer.playerId) : '';

      // 1. Round/match win: Trophy strictly ONLY if Thomas is the actual winner, else Applause
      const isRoundEnded = game.roundStatus === 'ended' || room?.status === 'finished';
      if (isRoundEnded) {
        const result = room?.status === 'finished' ? (game.matchResult || game.roundResult) : game.roundResult;
        const winnerId = result?.winnerId != null ? String(result.winnerId) : '';
        const oKey = `${room?.matchId || room?.code}_${game.roundNumber}_${room?.status}_${winnerId}`;
        if (winnerId && oKey !== lastOutcomeKey) {
          lastOutcomeKey = oKey;
          if (winnerId === topPid) {
            if (matchScene && room?.status === 'finished' && game.matchResult?.type === 'victory') return;
            playThomasFile('thomas-trophy-transparent.webm', { key: `trophy_${oKey}`, loop: false });
          } else {
            playThomasFile('thomas-applause-transparent.webm', { key: `applause_${oKey}`, loop: false });
          }
        }
        return;
      }

      // 2. Last action by Thomas (play domino or pass / BOUDÉÉÉ)
      const act = game.lastAction;
      if (act && String(act.playerId) === topPid) {
        const aKey = `${act.at || ''}_${act.type || ''}_${act.playerId || ''}`;
        if (aKey !== lastActionKey) {
          lastActionKey = aKey;
          if (act.type === 'play') {
            playThomasFile('thomas-play-transparent.webm', { key: `play_${aKey}`, loop: false });
            return;
          }
          if (act.type === 'pass') {
            playThomasFile('thomas-frustrated-transparent.webm', { key: `pass_${aKey}`, loop: false });
            return;
          }
        }
      }

      // 3. Thomas's active turn -> thinking gesture once per turn
      if (room?.status === 'playing' && game.roundStatus === 'playing' && String(game.currentTurnId) === topPid) {
        const tKey = `${room?.matchId || room?.code}_${game.roundNumber}_${game.board?.placements?.length || 0}_${topPid}`;
        if (tKey !== lastTurnKey) {
          lastTurnKey = tKey;
          playThomasFile('thomas-think-transparent.webm', { key: `think_${tKey}`, loop: false });
        }
      }
    }
  }

  function onReaction({ reaction, senderSeat, targetSeat }) {
    if (!reaction || !thomasActiveOnTop || videoMode() !== 'full') return;
    const effect = String(reaction.effect || '');
    const isSelfOnTop = reaction.kind === 'emotion' && (senderSeat === 'top' || targetSeat === 'top');
    const isOppFromTop = reaction.kind === 'opponent' && senderSeat === 'top';
    if (!isSelfOnTop && !isOppFromTop) return;

    const rKey = String(reaction.id || `${reaction.at}_${effect}_${reaction.targetId}`);
    if (rKey === lastReactionKey) return;
    lastReactionKey = rKey;

    if (isSelfOnTop) {
      const file = THOMAS_SELF_MAP[effect];
      if (file) {
        playThomasFile(file, { key: `self_${rKey}`, loop: effect === 'working' });
      }
      return;
    }

    if (isOppFromTop) {
      const slug = THOMAS_OPP_SLUG[effect];
      if (!slug) return;
      const dir = targetSeat === 'right' ? 'right' : 'left';
      playThomasFile(`thomas-to-${dir}-${slug}-transparent.webm`, { key: `opp_${dir}_${rKey}`, loop: false });
    }
  }

  // Trigger a specific Thomas Top clip directly (used ONLY by the offline preview page)
  function previewThomasClip(file, { loop = false } = {}) {
    if (!thomasActiveOnTop) return;
    playThomasFile(file, { key: `preview_${file}_${Date.now()}`, loop });
  }

  function clear() {
    lastTurnKey = '';
    lastActionKey = '';
    lastReactionKey = '';
    lastOutcomeKey = '';
    layer.classList.remove('is-active');
    for (const seat of SEATS) applySeat(seat, null);
  }

  return { syncRoom, syncThomasWorking, matchTrophyVideo, onReaction, applySeat, previewThomasClip, clear };
}
