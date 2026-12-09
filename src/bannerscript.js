(() => {
  const el = document.querySelector(".testangka");
  if (!el) return;

  // ===== CONFIG =====
  const MIN_NUMBER = 1;
  const START_DATE_UTC = "2026-03-08T00:00:00Z";
  const START_VALUE = 1;

  // To get exactly 100-400 people a day (1 day = 86,400,000 ms):
  // Max possible rate: adding 2 every 432,000 ms (7.2 minutes) = 400 max/day
  // Min possible rate: adding 1 every 864,000 ms (14.4 minutes) = 100 min/day
  const MIN_INTERVAL = 432000; // 7.2 menit
  const MAX_INTERVAL = 864000; // 14.4 menit
  // ==================

  function format(n) {
    return n.toLocaleString("en-US");
  }

  function hash32(str) {
    let h = 2166136261;
    for (let i = 0; i < str.length; i++) {
      h ^= str.charCodeAt(i);
      h = Math.imul(h, 16777619);
    }
    return h >>> 0;
  }

  function rng(seed) {
    let x = seed >>> 0;
    return function () {
      x ^= x << 13;
      x >>>= 0;
      x ^= x >>> 17;
      x >>>= 0;
      x ^= x << 5;
      x >>>= 0;
      return x / 4294967296;
    };
  }

  const startTime = Date.parse(START_DATE_UTC);

  function calculateValue() {
    const now = Date.now();
    if (now <= startTime) return START_VALUE;

    // Seed stays the same so the random sequence is deterministic for all users
    const r = rng(hash32("global-seed-v2"));

    let t = startTime;
    let total = START_VALUE;

    while (t < now) {
      const interval =
        Math.floor(r() * (MAX_INTERVAL - MIN_INTERVAL + 1)) + MIN_INTERVAL;

      t += interval;

      if (t <= now) {
        const increase = r() < 0.5 ? 1 : 2;
        total += increase;
      }
    }

    return Math.max(total, MIN_NUMBER);
  }

  function update() {
    el.textContent = format(calculateValue());
  }

  update();
  setInterval(update, 2000); // refresh tampilan tiap 2 detik
})();
