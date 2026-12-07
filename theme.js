// ヘッダーのトグルスイッチを動かす処理(</body> の直前で読み込む)
(function () {
  var KEY = 'theme';
  var root = document.documentElement;
  var mq = window.matchMedia('(prefers-color-scheme: dark)');

  function apply(theme) {
    root.setAttribute('data-theme', theme);
    document.querySelectorAll('.theme-toggle').forEach(function (btn) {
      var dark = theme === 'dark';
      btn.setAttribute('aria-checked', String(dark));
      btn.setAttribute('aria-label', dark ? 'ライトモードに切り替え' : 'ダークモードに切り替え');
      var icon = btn.querySelector('.theme-toggle__thumb');
      if (icon) icon.textContent = dark ? '🌙' : '☀️';
    });
  }

  apply(root.getAttribute('data-theme') || (mq.matches ? 'dark' : 'light'));

  document.addEventListener('click', function (e) {
    var btn = e.target.closest('.theme-toggle');
    if (!btn) return;
    var next = root.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
    try { localStorage.setItem(KEY, next); } catch (_) {}
    apply(next);
  });

  // ユーザーがまだ選んでいなければ、OSの設定変更に追従する
  mq.addEventListener('change', function (e) {
    var saved = null;
    try { saved = localStorage.getItem(KEY); } catch (_) {}
    if (!saved) apply(e.matches ? 'dark' : 'light');
  });
})();
