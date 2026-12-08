// Progress, XP, streaks, badges - everything lives in localStorage ("pyquest.v1").
import { todayKey, toast, confetti, beep, esc } from "./util.js";
const KEY = "pyquest.v1";
export const RANKS = [
  { xp: 0, name: "Egg", emoji: "🥚" }, { xp: 100, name: "Hatchling", emoji: "🐣" }, { xp: 300, name: "Garter Snake", emoji: "🐍" },
  { xp: 650, name: "Pythonista", emoji: "🧑‍💻" }, { xp: 1100, name: "Loop Wrangler", emoji: "🔁" }, { xp: 1800, name: "Decorator Dancer", emoji: "🎀" },
  { xp: 2800, name: "Dunder Master", emoji: "🪄" }, { xp: 4200, name: "Async Acrobat", emoji: "🤸" }, { xp: 6000, name: "Metaclass Wizard", emoji: "🧙" },
  { xp: 8500, name: "CPython Whisperer", emoji: "🔮" }, { xp: 12000, name: "Benevolent Dictator", emoji: "👑" }];
const fresh = () => ({ v: 1, done: {}, checks: {}, notes: {}, bookmarks: {}, xp: 0, activity: {}, quiz: {}, cards: {}, wrong: [], badges: {}, daily: {},
  streak: { count: 0, best: 0, last: null }, last: null, stats: { runs: 0, cardsSeen: 0, pomos: 0, perfect: 0, searches: 0 },
  settings: { theme: "dark", size: 17, sound: false, goal: 2 } });
let state;
try { state = { ...fresh(), ...JSON.parse(localStorage.getItem(KEY) || "{}") }; state.settings = { ...fresh().settings, ...state.settings }; state.stats = { ...fresh().stats, ...state.stats }; } catch { state = fresh(); }
export const S = state;
let saveT;
export function save() { clearTimeout(saveT); saveT = setTimeout(() => { try { localStorage.setItem(KEY, JSON.stringify(state)); } catch { /* private mode */ } }, 150); document.dispatchEvent(new CustomEvent("pq:change")); }
export const exportData = () => JSON.stringify(state, null, 1);
export function importData(txt) { const o = JSON.parse(txt); if (!o || typeof o !== "object" || !("xp" in o)) throw new Error("Not a Python Quest backup"); Object.keys(state).forEach(k => delete state[k]); Object.assign(state, fresh(), o); save(); }
export function reset() { Object.keys(state).forEach(k => delete state[k]); Object.assign(state, fresh()); try { localStorage.removeItem(KEY); } catch { } document.dispatchEvent(new CustomEvent("pq:change")); }

export function rankOf(xp = state.xp) { let i = 0; RANKS.forEach((r, k) => { if (xp >= r.xp) i = k; }); const cur = RANKS[i], nxt = RANKS[i + 1]; return { i, ...cur, next: nxt, pct: nxt ? (xp - cur.xp) / (nxt.xp - cur.xp) * 100 : 100 }; }

export function addXP(n, why = "") {
  const before = rankOf().i; state.xp += n; const after = rankOf();
  toast(`+${n} XP${why ? `<small>${esc(why)}</small>` : ""}`, { kind: "xp", icon: "⚡", ms: 2200 });
  if (after.i > before) setTimeout(() => { confetti(220); beep("up", state.settings.sound); toast(`Rank up! You're now a <b>${after.name}</b> ${after.emoji}`, { icon: "🎉", ms: 5200 }); }, 500);
  save(); document.querySelector("#xpPill")?.classList.add("bump"); setTimeout(() => document.querySelector("#xpPill")?.classList.remove("bump"), 600);
}

// a "study action" bumps the streak and the activity heatmap
export function touch(weight = 1) {
  const k = todayKey(), s = state.streak;
  state.activity[k] = (state.activity[k] || 0) + weight;
  if (s.last !== k) {
    const y = new Date(); y.setDate(y.getDate() - 1);
    s.count = s.last === todayKey(y) ? s.count + 1 : 1; s.last = k; s.best = Math.max(s.best, s.count);
    if (s.count > 1) toast(`<b>${s.count}-day streak!</b><small>Keep the flame alive</small>`, { icon: "🔥" });
  }
  if (new Date().getHours() >= 22 || new Date().getHours() < 4) award("owl");
  save();
}
export const streakAlive = () => { const l = state.streak.last; if (!l) return false; const y = new Date(); y.setDate(y.getDate() - 1); return l === todayKey() || l === todayKey(y); };
export const doneToday = () => state.activity[todayKey()] || 0;

// ---------- badges ----------
export const BADGES = [
  { id: "first", e: "🌱", n: "First steps", d: "Learn your first note" }, { id: "ten", e: "📗", n: "Bookworm", d: "Learn 10 notes" },
  { id: "hundred", e: "📚", n: "Library card", d: "Learn 100 notes" }, { id: "fivehundred", e: "🏛️", n: "Walking encyclopedia", d: "Learn 500 notes" },
  { id: "topic", e: "🏅", n: "Topic cleared", d: "Finish every note in a topic" }, { id: "level", e: "🏆", n: "World cleared", d: "Finish every topic in a level" },
  { id: "quiz", e: "🎯", n: "Quiz taker", d: "Finish a quiz" }, { id: "perfect", e: "💯", n: "Flawless", d: "Score 100% on a quiz" },
  { id: "boss", e: "🐉", n: "Boss slayer", d: "Beat a level boss battle" }, { id: "streak3", e: "🔥", n: "On fire", d: "3-day streak" },
  { id: "streak7", e: "☄️", n: "Unstoppable", d: "7-day streak" }, { id: "cards50", e: "🃏", n: "Card shark", d: "Review 50 flashcards" },
  { id: "runner", e: "▶️", n: "Hello, world", d: "Run code in the browser 10 times" }, { id: "pomo", e: "🍅", n: "Focused", d: "Finish a focus session" },
  { id: "owl", e: "🦉", n: "Night owl", d: "Study late at night" }, { id: "daily", e: "📅", n: "Daily driver", d: "Complete a daily challenge" },
  { id: "note", e: "📝", n: "Note taker", d: "Write a personal note" }, { id: "konami", e: "🎮", n: "Cheat code", d: "↑↑↓↓←→←→BA" }];
export function award(id) {
  if (state.badges[id]) return; state.badges[id] = Date.now(); const b = BADGES.find(x => x.id === id); if (!b) return;
  setTimeout(() => { toast(`Badge unlocked: <b>${b.n}</b><small>${b.d}</small>`, { icon: b.e, ms: 4200 }); beep("ok", state.settings.sound); }, 700); save();
}
export const doneCount = () => Object.keys(state.done).length;
export function checkBadges() {
  const n = doneCount(); if (n >= 1) award("first"); if (n >= 10) award("ten"); if (n >= 100) award("hundred"); if (n >= 500) award("fivehundred");
  if (state.streak.count >= 3) award("streak3"); if (state.streak.count >= 7) award("streak7");
  if (state.stats.cardsSeen >= 50) award("cards50"); if (state.stats.runs >= 10) award("runner"); if (state.stats.pomos >= 1) award("pomo");
}
