(function () {
  function say(button, text) {
    button.textContent = text;
    clearTimeout(button._t);
    button._t = setTimeout(function () { button.textContent = '복사'; }, 1600);
  }
  function select(el) {
    var range = document.createRange();
    range.selectNodeContents(el);
    var s = window.getSelection();
    s.removeAllRanges();
    s.addRange(range);
  }
  // 카카오톡 안에서 열면 클립보드 기능이 막힐 수 있어 예전 방식도 함께 씁니다.
  function fallback(button, el) {
    select(el);
    var ok = false;
    try { ok = document.execCommand('copy'); } catch (e) { ok = false; }
    say(button, ok ? '복사됨' : '선택됨');
  }
  document.querySelectorAll('button[data-copy]').forEach(function (button) {
    button.addEventListener('click', function () {
      var el = document.getElementById(button.getAttribute('data-copy'));
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(el.textContent).then(
          function () { say(button, '복사됨'); },
          function () { fallback(button, el); }
        );
      } else {
        fallback(button, el);
      }
    });
  });
})();
