// One HTTP task at a time; coalesce status ticks without dropping user actions.
export default class RequestQueue {
  constructor() { this.items = []; this.running = false; this.closed = false; }
  enqueue(task, tick = false) {
    if (this.closed || (tick && (this.running || this.items.length))) return false;
    if (this.items.length >= 64) return false;
    this.items.push(task);
    this.drain();
    return true;
  }
  async drain() {
    if (this.running) return;
    this.running = true;
    while (!this.closed && this.items.length) {
      const task = this.items.shift();
      try { await task(); } catch { /* task owns its error presentation */ }
    }
    this.running = false;
  }
  close() { this.closed = true; this.items = []; }
}
