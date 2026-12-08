// Main-thread side of the in-browser Python runner. One shared worker; Stop = terminate + respawn.
import { S, save, touch, checkBadges } from "./store.js";
let worker, seq = 0, current = null;
function spawn() {
  worker = new Worker("assets/js/pyworker.js");
  worker.onmessage = e => {
    const m = e.data; if (!current) return;
    if (m.type === "out") current.onOut?.(m.text, false);
    else if (m.type === "err") current.onOut?.(m.text, true);
    else if (m.type === "status") current.onStatus?.(m.text);
    else if (m.type === "done" && m.id === current.id) { clearTimeout(current.timer); const c = current; current = null; c.resolve({ ok: !c.hadErr }); }
    if (m.type === "err" && current) current.hadErr = true;
  };
  worker.onerror = e => { current?.onOut?.("Worker error: " + (e.message || "could not start Python") + "\n", true); stop(); };
}
export function stop(reason) {
  if (!current) return; const c = current; current = null; clearTimeout(c.timer);
  worker.terminate(); spawn();
  c.onOut?.(reason || "⏹ Stopped.\n", true); c.resolve({ ok: false, stopped: true });
}
export const isRunning = () => !!current;
export function run(code, { stdin = "", onOut, onStatus, timeout = 20000 } = {}) {
  if (!worker) spawn(); if (current) stop("⏹ Replaced by a newer run.\n");
  S.stats.runs++; touch(.2); checkBadges(); save();
  return new Promise(resolve => {
    const id = ++seq;
    current = { id, resolve, onOut, onStatus, hadErr: false, timer: setTimeout(() => stop("⏱ Stopped after 20 seconds - is there an endless loop?\n"), timeout) };
    worker.postMessage({ id, code, stdin });
  });
}
// Things a browser tab can't do - we show "run locally" instead of a Run button.
export const NEEDS_LOCAL = /^\s*(?:import|from)\s+(threading|multiprocessing|subprocess|socket|socketserver|tkinter|curses|http\.server|smtplib|imaplib|poplib|ftplib|telnetlib|selectors|signal|fcntl|termios|pty|resource|winreg|msvcrt|ctypes|readline|webbrowser|concurrent\.futures)\b/m;
