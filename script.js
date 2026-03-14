(function () {
  const header = document.querySelector('.site-header');
  const body = document.body;
  const toggle = document.querySelector('.menu-toggle');
  const overlay = document.querySelector('.menu-overlay');

  if (header) {
    const isHome = body.classList.contains('page-home');
    if (isHome) {
      header.classList.add('home-overlay');
      const onScroll = () => {
        if (window.scrollY > 40) {
          header.classList.add('scrolled');
        } else {
          header.classList.remove('scrolled');
        }
      };
      onScroll();
      window.addEventListener('scroll', onScroll, { passive: true });
    } else {
      header.classList.add('solid');
    }
  }

  if (toggle && overlay) {
    toggle.addEventListener('click', function () {
      const open = overlay.classList.toggle('open');
      toggle.setAttribute('aria-expanded', String(open));
      document.body.style.overflow = open ? 'hidden' : '';
    });

    overlay.querySelectorAll('a').forEach((link) => {
      link.addEventListener('click', function () {
        overlay.classList.remove('open');
        toggle.setAttribute('aria-expanded', 'false');
        document.body.style.overflow = '';
      });
    });
  }

  const gallery = document.querySelector('.gallery');
  if (gallery && window.matchMedia('(min-width: 901px)').matches) {
    let down = false;
    let startX = 0;
    let scrollLeft = 0;

    gallery.addEventListener('mousedown', function (e) {
      down = true;
      gallery.style.cursor = 'grabbing';
      startX = e.pageX - gallery.offsetLeft;
      scrollLeft = gallery.scrollLeft;
    });

    gallery.addEventListener('mouseleave', function () {
      down = false;
      gallery.style.cursor = 'grab';
    });

    gallery.addEventListener('mouseup', function () {
      down = false;
      gallery.style.cursor = 'grab';
    });

    gallery.addEventListener('mousemove', function (e) {
      if (!down) return;
      e.preventDefault();
      const x = e.pageX - gallery.offsetLeft;
      const walk = (x - startX) * 1.4;
      gallery.scrollLeft = scrollLeft - walk;
    });
  }
})();
