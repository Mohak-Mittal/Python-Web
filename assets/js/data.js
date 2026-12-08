// Curriculum data + derived indexes + progress helpers.
import { fetchJSON } from "./util.js";
import { S } from "./store.js";
export const D = { levels: [], notes: {}, topics: {}, totals: {}, pos: {}, soon: {}, cards: null, search: null };
export async function loadData() {
  const c = await fetchJSON("data/curriculum.json");
  D.levels = c.levels; D.notes = c.notes; D.totals = c.totals; D.built = c.built;
  for (const lv of c.levels) for (const t of lv.topics) {
    t.level = lv; t.all = t.groups.flatMap(g => g.notes); t.ids = t.all.filter(i => !c.notes[i].soon); D.topics[t.n] = t;
    t.ids.forEach((id, i) => { D.pos[id] = { t: t.n, i }; });
    t.all.filter(i => c.notes[i].soon).forEach(id => { D.soon[id] = t.n; });
  }
  return D;
}
export const loadCards = async () => D.cards ||= await fetchJSON("data/cards.json");
export const loadSearch = async () => D.search ||= await fetchJSON("data/search-index.json");
export const levelById = n => D.levels.find(l => l.n === +n);
export const topicOf = id => D.topics[D.pos[id]?.t];
export const allTopics = () => D.levels.flatMap(l => l.topics);
export function neighbours(id) {
  const p = D.pos[id]; if (!p) return {}; const t = D.topics[p.t];
  let prev = t.ids[p.i - 1], next = t.ids[p.i + 1];
  if (!prev) { const pt = D.topics[p.t - 1]; prev = pt?.ids.at(-1); }
  if (!next) { const nt = D.topics[p.t + 1]; next = nt?.ids[0]; }
  return { prev, next, topic: t };
}
const prog = ids => { const done = ids.filter(i => S.done[i]).length; return { done, total: ids.length, pct: ids.length ? done / ids.length * 100 : 0 }; };
export const topicProgress = n => prog(D.topics[n].ids);
export const levelProgress = n => prog(levelById(n).topics.flatMap(t => t.ids));
export const totalProgress = () => prog(Object.keys(D.pos));
export function nextUp() {   // first unlearned note after the last-read one, else first unlearned overall
  const last = S.last && D.pos[S.last];
  if (last) { const t = D.topics[last.t]; for (let k = 0; k < t.ids.length; k++) { const id = t.ids[(last.i + 1 + k) % t.ids.length]; if (!S.done[id]) return id; } }
  for (const t of allTopics()) for (const id of t.ids) if (!S.done[id]) return id;
  return null;
}
