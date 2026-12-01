import { createContext, useCallback, useContext, useMemo, useState } from 'react';
import { LEVELS, legendDef, defForLevelNumber } from '../data/levels.js';
import { useToast } from './ToastContext.jsx';

const STORE_KEY = 'unit11_progress_v2';

/**
 * Returns today's date as a YYYY-MM-DD string, used to reset daily missions.
 * @returns {string}
 */
function todayStr() {
  const d = new Date();
  const m = d.getMonth() + 1;
  const day = d.getDate();
  return d.getFullYear() + '-' + (m < 10 ? '0' + m : m) + '-' + (day < 10 ? '0' + day : day);
}

/**
 * Returns a fresh, empty progress record (no name, no XP, no visits).
 * @returns {{name:string,xp:number,visits:number,lastVisit:string,bestScore:(number|null),missionsDate:string,missionsDone:Object}}
 */
function defaultProgress() {
  return { name: '', xp: 0, visits: 0, lastVisit: '', bestScore: null, missionsDate: '', missionsDone: {} };
}

/**
 * Loads progress from localStorage, bumps the visit counter, and resets the
 * daily missions if the stored missionsDate is not today.
 * @returns {{progress: object, wasReturningUser: boolean}}
 */
function loadProgress() {
  let progress = defaultProgress();
  try {
    const raw = localStorage.getItem(STORE_KEY);
    if (raw) {
      const p = JSON.parse(raw);
      if (p && typeof p === 'object') progress = Object.assign(defaultProgress(), p);
    }
  } catch (e) { /* localStorage unavailable */ }
  const wasReturningUser = progress.visits > 0;
  progress.visits = (progress.visits || 0) + 1;
  progress.lastVisit = todayStr();
  if (progress.missionsDate !== todayStr()) {
    progress.missionsDate = todayStr();
    progress.missionsDone = {};
  }
  try { localStorage.setItem(STORE_KEY, JSON.stringify(progress)); } catch (e) { /* ignore */ }
  return { progress, wasReturningUser };
}

/**
 * Returns the level definition (including Legend ranks) that a given XP total has reached.
 * @param {number} x - Total XP.
 * @returns {object} Level definition.
 */
function levelDefForXP(x) {
  const top = LEVELS[LEVELS.length - 1];
  if (x >= top.need) {
    const extra = Math.floor((x - top.need) / 850);
    return extra <= 0 ? top : legendDef(top.level + extra);
  }
  let cur = LEVELS[0];
  for (let i = 0; i < LEVELS.length; i++) { if (x >= LEVELS[i].need) cur = LEVELS[i]; }
  return cur;
}

const ProgressContext = createContext(null);

/**
 * Provides the XP / level / daily-mission / localStorage progress engine used across the whole
 * site, ported from the original vanilla-JS progress tracker (same storage key "unit11_progress_v2",
 * same level thresholds and the same XP amounts and triggers).
 * @param {{children: React.ReactNode}} props
 * @returns {JSX.Element}
 */
export function ProgressProvider({ children }) {
  const toast = useToast();
  const [initial] = useState(() => loadProgress());
  const [progress, setProgress] = useState(initial.progress);
  const wasReturningUser = initial.wasReturningUser;
  const [levelUpMessage, setLevelUpMessage] = useState('');

  const save = useCallback((next) => {
    setProgress(next);
    try { localStorage.setItem(STORE_KEY, JSON.stringify(next)); } catch (e) { /* ignore */ }
  }, []);

  const xp = progress.xp || 0;
  const currentLevelDef = useCallback(() => levelDefForXP(xp), [xp]);
  const nextLevelDef = useCallback(() => defForLevelNumber(currentLevelDef().level + 1), [currentLevelDef]);

  /**
   * Awards XP, persists it, and - if this crosses a level boundary - shows the level-up banner
   * and toast instead of the plain XP toast.
   * @param {number} n - XP to award.
   * @param {string} [msg] - Toast message to show when no level-up occurs.
   */
  const addXP = useCallback((n, msg) => {
    const before = levelDefForXP(xp).level;
    const newXp = xp + n;
    const next = { ...progress, xp: newXp };
    save(next);
    const after = levelDefForXP(newXp).level;
    if (after > before) {
      const def = levelDefForXP(newXp);
      setLevelUpMessage('🎉 Level up! You are now Level ' + def.level + ' — ' + def.title + '. New unlocks: ' + def.unlock + '. Your next test and mission are now bigger.');
      toast('🎉 LEVEL UP! Level ' + def.level + ' — ' + def.title + '  •  ' + def.unlock);
    } else if (msg) {
      toast(msg + '  +' + n + ' XP');
    }
  }, [xp, progress, save, toast]);

  /**
   * Marks a daily mission task as done (if not already) and awards +10 XP.
   * @param {number} i - Index of the mission task in ALL_MISSIONS.
   */
  const completeMission = useCallback((i) => {
    if (progress.missionsDone[i]) return;
    const next = { ...progress, missionsDone: { ...progress.missionsDone, [i]: 1 }, missionsDate: todayStr() };
    save(next);
    addXP(10, 'Mission task done');
  }, [progress, save, addXP]);

  /**
   * Saves the learner's first name on initial setup (not a returning user after this).
   * @param {string} name
   */
  const saveLearnerName = useCallback((name) => {
    const v = (name || '').trim().slice(0, 24);
    if (!v) { toast('Add your first name first — then we can remember you.'); return false; }
    save({ ...progress, name: v });
    toast('Saved — welcome, ' + v + '! We’ll remember you on this device.');
    return true;
  }, [progress, save, toast]);

  /**
   * Updates the learner's saved first name.
   * @param {string} name
   */
  const saveEditedName = useCallback((name) => {
    const v = (name || '').trim().slice(0, 24);
    if (!v) { toast('Name can’t be empty.'); return false; }
    save({ ...progress, name: v });
    toast('Name updated to ' + v);
    return true;
  }, [progress, save, toast]);

  /** Records a new best Score Check percentage if it beats the stored one. */
  const recordBestScore = useCallback((pct) => {
    if (progress.bestScore === null || progress.bestScore === undefined || pct > progress.bestScore) {
      save({ ...progress, bestScore: pct });
    }
  }, [progress, save]);

  /** Fully resets progress back to Level 1 / 0 XP / no name. */
  const resetProgress = useCallback(() => {
    try { localStorage.removeItem(STORE_KEY); } catch (e) { /* ignore */ }
    const next = defaultProgress();
    next.visits = 1;
    next.lastVisit = todayStr();
    next.missionsDate = todayStr();
    save(next);
    setLevelUpMessage('');
    toast('Progress reset — you are back at Level 1.');
  }, [save, toast]);

  const value = useMemo(() => ({
    progress, xp, wasReturningUser, levelUpMessage,
    currentLevelDef, nextLevelDef,
    addXP, completeMission, saveLearnerName, saveEditedName, recordBestScore, resetProgress,
  }), [progress, xp, wasReturningUser, levelUpMessage, currentLevelDef, nextLevelDef, addXP, completeMission, saveLearnerName, saveEditedName, recordBestScore, resetProgress]);

  return <ProgressContext.Provider value={value}>{children}</ProgressContext.Provider>;
}

/**
 * Returns the shared progress engine: XP, current/next level, and the actions that mutate it.
 * @returns {object}
 */
export function useProgress() {
  const ctx = useContext(ProgressContext);
  if (!ctx) throw new Error('useProgress must be used within a ProgressProvider');
  return ctx;
}
