import { PLAYER_CUTOUT_ORDER } from '../config/player-assets.js?v=20261005T162819119';
import { DOMINO_FIREWORK_TIMES, runDominoCelebrationEffects } from './domino-celebration-effects.js?v=58-r7';
import * as sound from './sound-player.js?v=20261005T162819119';
import { personalizedDominoPose } from '../config/domino-personalized.js?v=60';

const assets = new URL('../../assets/v58-celebrations/', import.meta.url);
const source = file => new URL(file, assets).href;
const pose = (characterId, seat, kind) => {
  const personalized = personalizedDominoPose(characterId, seat, kind);
  return personalized ? new URL(personalized, document.baseURI).href
    : source(`poses/${characterId}-${seat}-${kind}.webp`);
};
const supported = characterId => PLAYER_CUTOUT_ORDER.includes(characterId);
export const hasDominoMatchScene = players => players.length === 3 && players.every(player => supported(player.characterId));

export function createDominoCelebration(stage, { matchWinnerVideo = () => '' } = {}) {
  const create = (tag, name) => Object.assign(stage.ownerDocument.createElement(tag), { className: name });
  const image = (name, alt = '') => Object.assign(create('img', name), { alt, draggable: false });
  const lounge = image('domino-ceremony-lounge');
  const back = create('canvas', 'domino-ceremony-back');
  const front = create('canvas', 'domino-ceremony-front');
  const actors = create('div', 'domino-ceremony-actors');
  const award = create('section', 'domino-ceremony-award');
  const plaque = image('domino-ceremony-art');
  const medal = create('div', 'domino-ceremony-medal');
  const portrait = image('domino-ceremony-portrait');
  const name = create('strong', 'domino-ceremony-name');
  medal.append(portrait);
  award.append(plaque, medal, name);
  for (const layer of [lounge, back, actors, front]) layer.setAttribute('aria-hidden', 'true');
  stage.append(lounge, back, actors, award, front);
  const loaded = new Map();
  let currentKey = '', castKey = '', stopEffects, stopSound, winnerVideo;

  function warm(url) {
    if (!loaded.has(url)) {
      const item = new Image();
      item.src = url;
      loaded.set(url, item);
    }
  }

  function prepare(players) {
    for (const file of ['round-plaque.webp', 'match-ribbon.webp', 'match-lounge.webp']) warm(source(file));
    for (const { characterId, seat } of players) {
      if (!supported(characterId)) continue;
      warm(pose(characterId, seat, 'applause'));
      warm(pose(characterId, seat, 'trophy'));
      warm(pose(characterId, 'top', 'applause'));
    }
  }

  function clear() {
    stopEffects?.();
    stopSound?.();
    stopEffects = stopSound = null;
    currentKey = '';
    castKey = '';
    clearActors();
    delete stage.dataset.dominoCeremony;
  }

  function clearActors() {
    winnerVideo?.pause();
    winnerVideo = null;
    actors.replaceChildren();
  }

  function animateWinner(frame, poseImage, url) {
    const video = create('video', 'domino-ceremony-winner-video');
    video.muted = true;
    video.playsInline = true;
    video.hidden = true;
    video.preload = 'auto';
    const restorePose = () => {
      video.hidden = true;
      poseImage.hidden = false;
    };
    video.addEventListener('playing', () => {
      if (winnerVideo !== video) return;
      video.hidden = false;
      poseImage.hidden = true;
    });
    video.addEventListener('ended', restorePose);
    video.addEventListener('error', restorePose);
    winnerVideo = video;
    frame.append(video);
    video.src = url;
    video.play().catch(restorePose);
  }

  function updateCast(players, winnerId) {
    if (!stage.dataset.dominoCeremony?.startsWith('match')) return;
    const hasMatchScene = hasDominoMatchScene(players);
    const winner = players.find(player => String(player.playerId) === String(winnerId));
    const videoUrl = hasMatchScene && winner ? matchWinnerVideo(winner) : '';
    const next = JSON.stringify([players, winnerId, videoUrl]);
    if (next === castKey) return;
    castKey = next;
    clearActors();
    stage.dataset.dominoCeremony = hasMatchScene ? 'match' : 'match-ribbon';
    if (!hasMatchScene) return;
    lounge.src = source('match-lounge.webp');
    actors.replaceChildren(...players.map(player => {
      const frame = create('div', `domino-ceremony-seat domino-ceremony-seat--${player.seat}`);
      const won = String(player.playerId) === String(winnerId);
      frame.classList.toggle('is-winner', won);
      const actor = image('domino-ceremony-pose');
      actor.src = pose(player.characterId, player.seat, won ? 'trophy' : 'applause');
      frame.append(actor);
      if (won && videoUrl) animateWinner(frame, actor, videoUrl);
      return frame;
    }));
  }

  function show({ kind, key, elapsed, players, winnerId, winnerName, audible }) {
    if (key === currentKey) return;
    clear();
    currentKey = key;
    const match = kind === 'match';
    const winner = players.find(player => String(player.playerId) === String(winnerId));
    stage.dataset.dominoCeremony = match ? 'match-ribbon' : 'round';
    plaque.src = source(match ? 'match-ribbon.webp' : 'round-plaque.webp');
    plaque.alt = match ? `${winnerName} gagne la partie` : 'Manche gagnée !';
    name.textContent = winnerName;
    if (!match && supported(winner?.characterId)) {
      portrait.hidden = false;
      portrait.src = pose(winner.characterId, 'top', 'applause');
    } else {
      portrait.hidden = true;
    }
    if (match) updateCast(players, winnerId);
    stopEffects = runDominoCelebrationEffects(back, front, kind, elapsed);
    if (audible) {
      if (sound.playDominoCelebrationSound) stopSound = sound.playDominoCelebrationSound(kind, match ? elapsed : 0, DOMINO_FIREWORK_TIMES);
      else if (elapsed < 1000) sound.playSound('victory');
    }
  }

  return { prepare, show, clear, updateCast };
}
