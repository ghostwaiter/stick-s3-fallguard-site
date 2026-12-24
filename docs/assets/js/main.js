(function () {
  'use strict';

  // 年份
  var yearEl = document.getElementById('year');
  if (yearEl) {
    yearEl.textContent = String(new Date().getFullYear());
  }

  // 导航栏滚动状态
  var nav = document.querySelector('.nav');
  var onScroll = function () {
    if (!nav) return;
    nav.classList.toggle('scrolled', window.scrollY > 8);
  };
  onScroll();
  window.addEventListener('scroll', onScroll, { passive: true });

  // 滚动显现
  var revealEls = Array.prototype.slice.call(document.querySelectorAll('.reveal'));
  var reduceMotion = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  if (!('IntersectionObserver' in window) || reduceMotion) {
    revealEls.forEach(function (el) {
      el.classList.add('in');
    });
  } else {
    var io = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            entry.target.classList.add('in');
            io.unobserve(entry.target);
          }
        });
      },
      { rootMargin: '0px 0px -8% 0px', threshold: 0.08 }
    );
    revealEls.forEach(function (el) {
      io.observe(el);
    });
  }

  // 烧录组件加载兜底：模块脚本被拦截或网络失败时给出离线烧录提示
  var checkInstaller = function () {
    var defined = false;
    try {
      defined = !!customElements.get('esp-web-install-button');
    } catch (err) {
      defined = false;
    }
    var card = document.getElementById('installer-card');
    var fallback = document.getElementById('flash-fallback');
    if (!defined) {
      if (fallback) fallback.hidden = false;
      if (card) card.classList.add('installer-missing');
    }
  };
  window.addEventListener('load', function () {
    window.setTimeout(checkInstaller, 1500);
  });
})();
