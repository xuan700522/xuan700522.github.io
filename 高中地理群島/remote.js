/* 把遊戲的成績傳到老師的 Google 試算表（網址設定在 config.js） */
(() => {
  const url = typeof SCORE_URL === 'string' ? SCORE_URL.trim() : '';
  const good = /^https:\/\/script\.google\.com\/.+\/exec$/.test(url);
  const send = (fn, arg) => {
    if (!good) return Promise.reject(new Error('尚未設定成績網址'));
    const stop = new AbortController(), t = setTimeout(() => stop.abort(), 40000);
    return fetch(url, { method: 'POST', body: JSON.stringify({ game: window.GAME, fn, arg }), signal: stop.signal })
      .then(r => r.text()).then(x => { if (!JSON.parse(x).ok) throw new Error('成績未寫入'); return x; })
      .finally(() => clearTimeout(t));
  };
  const run = (ok, no) => ({
    withSuccessHandler: f => run(f, no),
    withFailureHandler: f => run(ok, f),
    apiLoad: a => { send('apiLoad', a).then(ok, no); },
    apiSubmit: a => { send('apiSubmit', a).then(ok, no); }
  });
  window.google = { script: { run: run(() => {}, () => {}) } };
  window.SCORE_READY = good;
})();
