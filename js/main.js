// ===== IMAGE URLS (عدّل الروابط هنا فقط) =====
// حط رابط الصورة قدام كل اسم. اتركه فاضي "" إذا ما عندك صورة بعد.
const IMAGE_URLS = {
  logo: "https://cdn.discordapp.com/attachments/1350520218706776238/1529613751093825546/lyd-logo.png?ex=6a629351&is=6a6141d1&hm=26c681213202fbf42316d3057db30843b0597a6378e9ff83806b3d59cd9120ea&",

  // المركبات
  vehicle_helicopter: "https://cdn.discordapp.com/attachments/1350520218706776238/1415990539681009726/image.png?ex=6a6285b4&is=6a613434&hm=82e8814858c0c900deea08a69cc73a5dea8b7d5aa6781a7027c016a35de284fd&",
  vehicle_jet: "https://cdn.discordapp.com/attachments/1350520218706776238/1415981085170339871/image.png?ex=6a627ce6&is=6a612b66&hm=40a7da2d4d25b1918eab48131f66e740a747056ac5e7c4a991ad4b48f807a13f&",
  vehicle_armored: "https://cdn.discordapp.com/attachments/1350520218706776238/1529608070085476353/armored.png?ex=6a628e06&is=6a613c86&hm=593a8b410c9f4ab4d509418b493fd72a1dc302a9053d8e09d346d94e6c0bd08e&",
  vehicle_bugatti: "https://cdn.discordapp.com/attachments/1350520218706776238/1529608069384765600/bugatti.png?ex=6a628e06&is=6a613c86&hm=160a28f0d8eeafeaa1c9182e8a874c778ee1c49d9fdb2acbc88a5fabe2f3fb3b&",

  // العقارات (حط رابط صورة كل عقار هنا)
  property1: "https://cdn.discordapp.com/attachments/1350520218706776238/1529644900038086746/mta-screen_2026-07-23_02-11-08.png?ex=6a62b053&is=6a615ed3&hm=c2bca0bda9a0b99c20b31e1d9353f68959325bcafe533b07726260f78736c0f9&",
  property2: "https://cdn.discordapp.com/attachments/1350520218706776238/1529644835378696382/mta-screen_2026-07-23_02-09-43.png?ex=6a62b044&is=6a615ec4&hm=5e4f7eac961265e666afd6332fee71e3f8ad92e3540f4f686bf07ef48c34681b&",
  property3: "https://cdn.discordapp.com/attachments/1350520218706776238/1529644899350089818/mta-screen_2026-07-23_02-19-26.png?ex=6a62b053&is=6a615ed3&hm=b6da7c755b03b1db188d488b5946bcd233e55ed72422162bacd8acc600df9efb&",
  property4: "https://cdn.discordapp.com/attachments/1350520218706776238/1529644834967781426/mta-screen_2026-07-23_02-10-29.png?ex=6a62b044&is=6a615ec4&hm=e1d670119b2f581fe58fc8785ad2a73a408432752c4e97609c58baf3a474aba9&",

  // الأماكن العامة
  location1: "https://cdn.discordapp.com/attachments/1350520218706776238/1529580560786264164/location1.png?ex=6a627467&is=6a6122e7&hm=d22a7229c7c583a3849a58949db72d191a21ba4fa3a51ba8ffed8d316066902c&",
  location2: "https://cdn.discordapp.com/attachments/1350520218706776238/1529607648582828133/location2.png?ex=6a628da2&is=6a613c22&hm=2a7136db8837719f2c6cefac21ba719e4622d471513a446679d7224ffcc29eca&",
  location3: "https://cdn.discordapp.com/attachments/1350520218706776238/1529607647974785135/location3.png?ex=6a628da2&is=6a613c22&hm=62b67794438506c32b751e3a53db79669c569ddc19bb1aa2d43bcd628ff23be8&",
  location4: "https://cdn.discordapp.com/attachments/1350520218706776238/1529608176658550874/location4.png?ex=6a628e20&is=6a613ca0&hm=40d29d530fb282f952418bd6675e2a06c9c8b01562c592765ac7e0b5f38de5db&",
  location5: "https://cdn.discordapp.com/attachments/1350520218706776238/1529608177354539058/location5.png?ex=6a628e20&is=6a613ca0&hm=26c9543439c4917a5ceb92d08a0e5be6ead9f1c0aa499f17530feb8ea63b752b&",
  location6: "https://cdn.discordapp.com/attachments/1350520218706776238/1529608342987866182/location6.png?ex=6a628e47&is=6a613cc7&hm=61cb0c088d96917b303dbe9f5d9032f5492aff41371cd740d2e6c05371882488&",
  location7: "https://cdn.discordapp.com/attachments/1350520218706776238/1529608342375366656/location7.png?ex=6a628e47&is=6a613cc7&hm=c6e891f7133899329ef736766959c40ac2a6f13ea420b1e609c38e69eb2e4dba&",
  location8: "https://cdn.discordapp.com/attachments/1350520218706776238/1529608407856840744/location8.png?ex=6a628e57&is=6a613cd7&hm=325eb5695dcd9dd5a2fb9d023bb361b20e8845f2c17d837ab8adda31f2065786&",
  location9: "https://cdn.discordapp.com/attachments/1350520218706776238/1529608407290482728/location9.png?ex=6a628e57&is=6a613cd7&hm=d851ad27e77d8b3ef3f9ccc47691b0e13348cc358e6908ac9b7df48a8f563acf&",
  location10: "https://cdn.discordapp.com/attachments/1350520218706776238/1529608445651714150/location10.png?ex=6a628e60&is=6a613ce0&hm=7ef0a92ac808ddf7ddc8bc8bf233bcec2b3b9c1abe5a99da2ea5316defb6820e&",
  location11: "https://cdn.discordapp.com/attachments/1350520218706776238/1529608445123100743/location11.png?ex=6a628e60&is=6a613ce0&hm=36c1496074d1289fb184bf30f893bf42841ce2b025ed60762c1e97442a565175&",
  location19: "https://cdn.discordapp.com/attachments/1350520218706776238/1529649431849336922/mta-screen_2026-07-23_02-37-57.png?ex=6a62b48c&is=6a61630c&hm=c8c396e7ac96b2ed978fc8e94345bc93b83548549dde8c78f7e7fd2a3d63dcfa&",
  location20: "https://cdn.discordapp.com/attachments/1350520218706776238/1529649431392026654/mta-screen_2026-07-23_02-37-24.png?ex=6a62b48b&is=6a61630b&hm=73616c0593a8ec4d8777d86ad73ebcb908a6b71fa2beca004e71ede3afc0f8e3&",

  // الأماكن الإجرامية
  location12: "https://cdn.discordapp.com/attachments/1350520218706776238/1529608510202187936/location12.png?ex=6a628e6f&is=6a613cef&hm=9101d970cd11e9881f37b74982327acbf220417218a4e690ac682afe4e9aeae3&",
  location13: "https://cdn.discordapp.com/attachments/1350520218706776238/1529608509631500319/location13.png?ex=6a628e6f&is=6a613cef&hm=74c1fbf61e0a46f37c6352d947286136e36ff2faa843014a20d273a546e90db0&",
  location14: "https://cdn.discordapp.com/attachments/1350520218706776238/1529608425653272697/location14.png?ex=6a628e5b&is=6a613cdb&hm=74d03950d5de6885def21a1e18f81925a588329fcb378aa5cc6565b798e2d71b&",
  location15: "https://cdn.discordapp.com/attachments/1350520218706776238/1529608425154285749/location15.png?ex=6a628e5b&is=6a613cdb&hm=2a6544b81afb12107d38772932872a603cf7f5c7ea344b9a03c1d52205296dee&",
  location16: "https://cdn.discordapp.com/attachments/1350520218706776238/1529608518066507998/location16.png?ex=6a628e71&is=6a613cf1&hm=bc352c3f216e025f72231004c009c28f846e0959e151be9c025d0a7905639908&",
  location17: "https://cdn.discordapp.com/attachments/1350520218706776238/1529608517567119520/location17.png?ex=6a628e71&is=6a613cf1&hm=b9a33f48b6d1f0907053d08cb78ea1aecc5eec0384e7b581e8f955e87003615f&",
  location18: "https://cdn.discordapp.com/attachments/1350520218706776238/1529608488085491782/location18.png?ex=6a628e6a&is=6a613cea&hm=0d37acaf5083fd6ff9d5171304e6a7e328e6913b187015557f79c3d9c54ac44d&",
};

// يطبّق الروابط أعلاه على كل صورة عندها data-img-key
function applyImageUrls() {
  document.querySelectorAll('[data-img-key]').forEach((img) => {
    const key = img.getAttribute('data-img-key');
    const url = IMAGE_URLS[key];
    if (url) {
      img.style.display = '';
      img.src = url;
    } else {
      // ما فيه رابط بعد لهذي الصورة، نخفيها بدل ما تظهر مكسورة
      img.style.display = 'none';
    }
  });
}

document.addEventListener('DOMContentLoaded', applyImageUrls);

// ===== HORIZONTAL PAGES SYSTEM =====

const TOTAL_PAGES = 9;
let currentPage = 0;
let isAnimating = false;

const track = document.getElementById('pagesTrack');
const pages = document.querySelectorAll('.page');
const dots = document.querySelectorAll('.dot');
const navLinks = document.querySelectorAll('.nav-link');

// RTL: page 0 is at far right (translateX = 0)
// page 1 is 100vw to the left, etc.
function goToPage(index) {
  if (index < 0 || index >= TOTAL_PAGES || index === currentPage || isAnimating) return;

  isAnimating = true;

  // Remove active from current
  pages[currentPage].classList.remove('is-active');

  currentPage = index;

  // In RTL, move track: page N is at translateX = +N * 100vw
  const offset = currentPage * 100;
  track.style.transform = `translateX(${offset}vw)`;

  // Activate new page after transition starts
  setTimeout(() => {
    pages[currentPage].classList.add('is-active');
    isAnimating = false;
  }, 200);

  updateUI();
}

function updateUI() {
  // Update dots
  dots.forEach((dot, i) => {
    dot.classList.toggle('active', i === currentPage);
  });

  // Update nav links
  navLinks.forEach((link, i) => {
    link.classList.toggle('active', i === currentPage);
  });
}

// Init first page
function init() {
  pages[0].classList.add('is-active');
  updateUI();
}

// ===== SCROLL WHEEL =====
let scrollAccum = 0;
let scrollTimer = null;
const SCROLL_THRESHOLD = 80;

window.addEventListener('wheel', (e) => {
  e.preventDefault();

  clearTimeout(scrollTimer);
  scrollAccum += e.deltaY;

  scrollTimer = setTimeout(() => {
    scrollAccum = 0;
  }, 300);

  if (Math.abs(scrollAccum) >= SCROLL_THRESHOLD) {
    if (scrollAccum > 0) {
      // Scroll down / right → next page (in RTL = go left = increase index)
      goToPage(currentPage + 1);
    } else {
      // Scroll up / left → prev page
      goToPage(currentPage - 1);
    }
    scrollAccum = 0;
  }
}, { passive: false });

// ===== KEYBOARD =====
window.addEventListener('keydown', (e) => {
  if (e.key === 'ArrowLeft' || e.key === 'ArrowDown') goToPage(currentPage + 1);
  if (e.key === 'ArrowRight' || e.key === 'ArrowUp') goToPage(currentPage - 1);
});

// ===== TOUCH SWIPE =====
let touchStartX = 0;
let touchStartY = 0;

window.addEventListener('touchstart', (e) => {
  touchStartX = e.touches[0].clientX;
  touchStartY = e.touches[0].clientY;
}, { passive: true });

window.addEventListener('touchend', (e) => {
  const dx = touchStartX - e.changedTouches[0].clientX;
  const dy = touchStartY - e.changedTouches[0].clientY;
  if (Math.abs(dx) > Math.abs(dy) && Math.abs(dx) > 50) {
    // Swipe left → next, swipe right → prev (standard touch for RTL feel)
    if (dx > 0) goToPage(currentPage + 1);
    else goToPage(currentPage - 1);
  }
}, { passive: true });

// ===== NAV LINKS =====
navLinks.forEach((link) => {
  link.addEventListener('click', (e) => {
    e.preventDefault();
    const pageIndex = parseInt(link.getAttribute('data-page'));
    goToPage(pageIndex);
  });
});

// ===== DOTS =====
dots.forEach((dot) => {
  dot.addEventListener('click', () => {
    const pageIndex = parseInt(dot.getAttribute('data-page'));
    goToPage(pageIndex);
  });
});

// ===== BUTTON LINKS INSIDE PAGES =====
document.querySelectorAll('[data-page]').forEach(el => {
  if (!el.classList.contains('nav-link') && !el.classList.contains('dot')) {
    el.addEventListener('click', (e) => {
      e.preventDefault();
      const pageIndex = parseInt(el.getAttribute('data-page'));
      goToPage(pageIndex);
    });
  }
});

// ===== COPY IP =====
function copyIP() {
  const ip = document.getElementById('ip-text').textContent;
  navigator.clipboard.writeText(ip).then(() => {
    const btn = document.querySelector('.copy-btn');
    const orig = btn.textContent;
    btn.textContent = '✓ تم';
    btn.style.background = '#d4d4d4';
    setTimeout(() => {
      btn.textContent = orig;
      btn.style.background = '';
    }, 2000);
  });
}

// ===== RULES TABS =====
document.querySelectorAll('.rules-tab').forEach(tab => {
  tab.addEventListener('click', () => {
    const target = tab.dataset.tab;
    document.querySelectorAll('.rules-tab').forEach(t => t.classList.remove('active'));
    document.querySelectorAll('.rules-panel').forEach(p => p.classList.remove('active'));
    tab.classList.add('active');
    document.getElementById('tab-' + target).classList.add('active');
  });
});

// ===== CRIME TABS =====
document.querySelectorAll('.crime-tab').forEach(tab => {
  tab.addEventListener('click', () => {
    const target = tab.dataset.ctab;
    document.querySelectorAll('.crime-tab').forEach(t => t.classList.remove('active'));
    document.querySelectorAll('.crime-panel').forEach(p => p.classList.remove('active'));
    tab.classList.add('active');
    document.getElementById('ctab-' + target).classList.add('active');
  });
});

// ===== IMAGE LIGHTBOX =====
const lightbox = document.getElementById('imgLightbox');
const lightboxImg = document.getElementById('lightboxImg');
const lightboxClose = document.getElementById('lightboxClose');

function openLightbox(src, alt) {
  lightboxImg.src = src;
  lightboxImg.alt = alt || '';
  lightbox.classList.add('active');
}
function closeLightbox() {
  lightbox.classList.remove('active');
}

document.querySelectorAll('.vehicle-photo, .location-photo, .property-photo').forEach(img => {
  img.addEventListener('click', (e) => {
    e.stopPropagation();
    if (img.style.display === 'none') return; // لا تفتح صورة مفقودة (onerror)
    openLightbox(img.currentSrc || img.src, img.alt);
  });
});

lightboxClose.addEventListener('click', closeLightbox);
lightbox.addEventListener('click', (e) => {
  if (e.target === lightbox) closeLightbox();
});
document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape') closeLightbox();
});

// ===== LOCATIONS TABS =====
document.querySelectorAll('.loc-tab').forEach(tab => {
  tab.addEventListener('click', () => {
    const target = tab.dataset.ltab;
    document.querySelectorAll('.loc-tab').forEach(t => t.classList.remove('active'));
    document.querySelectorAll('.loc-panel').forEach(p => p.classList.remove('active'));
    tab.classList.add('active');
    document.getElementById('ltab-' + target).classList.add('active');
  });
});

// ===== INIT =====
init();
