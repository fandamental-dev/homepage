// 방문자 통계(구글 애널리틱스 4). ID가 비어 있으면 아무것도 하지 않아요.
// 광고용 기능(Google 신호·광고 개인 최적화)은 꺼 둠. 스토어 버튼은 app_store_click·google_play_click으로 셈.
(function () {
  var ID = 'G-F21W1S9H36';
  if (!ID || window.hsMoved || !/(^|\.)fandamental\.app$/.test(location.hostname)) return;
  var opt = { allow_google_signals: false, allow_ad_personalization_signals: false };
  try { // 언어·포스터 자동 이동 전에 들어온 곳(hsMove가 적어 둠)
    var ref = sessionStorage.getItem('hs-ref');
    sessionStorage.removeItem('hs-ref');
    if (ref !== null) opt.page_referrer = ref;
  } catch (e) {}
  window.dataLayer = window.dataLayer || [];
  function gtag() { dataLayer.push(arguments); }
  gtag('js', new Date());
  gtag('config', ID, opt);
  var s = document.createElement('script');
  s.async = true;
  s.src = 'https://www.googletagmanager.com/gtag/js?id=' + ID;
  document.head.appendChild(s);
  document.addEventListener('click', function (e) {
    var a = e.target.closest && e.target.closest('a[href]');
    if (!a) return;
    if (a.hostname === 'apps.apple.com') gtag('event', 'app_store_click');
    else if (a.hostname === 'play.google.com') gtag('event', 'google_play_click');
  }, true);
})();
