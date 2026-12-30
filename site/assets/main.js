'use strict';

const menu = document.querySelector('.menu');
const navigation = document.getElementById('navigation');

const memberNav = navigation.querySelector('.member-nav');
const dropdown = memberNav.querySelector('details');
const compactMenu = matchMedia('(max-width: 680px)');
let openTimer;

function closeDropdown() {
  clearTimeout(openTimer);
  dropdown.open = false;
}

function setMenu(open) {
  menu.setAttribute('aria-expanded', String(open));
  if (!open) closeDropdown();
}

menu.hidden = false;
menu.addEventListener('click', () => setMenu(menu.getAttribute('aria-expanded') !== 'true'));
compactMenu.addEventListener('change', () => setMenu(false));

// The Members link opens the full roster. The separate disclosure also works without JS.
memberNav.addEventListener('pointerenter', event => {
  if (event.pointerType === 'mouse' && !compactMenu.matches) {
    openTimer = setTimeout(() => { dropdown.open = true; }, 120);
  }
});
memberNav.addEventListener('pointerleave', () => {
  clearTimeout(openTimer);
  if (!compactMenu.matches && !memberNav.querySelector(':focus-visible')) closeDropdown();
});
dropdown.querySelector('summary').addEventListener('click', () => clearTimeout(openTimer));
memberNav.addEventListener('keydown', event => {
  if (event.key === 'ArrowDown' && !event.target.closest('.member-links')) {
    event.preventDefault();
    dropdown.open = true;
    dropdown.querySelector('a').focus();
  }
});
document.addEventListener('click', event => {
  if (!menu.contains(event.target) && (!navigation.contains(event.target) || event.target.closest('a'))) {
    setMenu(false);
  }
});
document.addEventListener('keydown', event => {
  if (event.key !== 'Escape') return;
  if (dropdown.open) {
    closeDropdown();
    dropdown.querySelector('summary').focus();
  } else if (menu.getAttribute('aria-expanded') === 'true') {
    setMenu(false);
    menu.focus();
  }
});
navigation.parentElement.addEventListener('focusout', event => {
  if (!event.relatedTarget) return;
  if (!memberNav.contains(event.relatedTarget)) closeDropdown();
  if (!navigation.parentElement.contains(event.relatedTarget)) setMenu(false);
});

function slideshow(root) {
  const slides = [...root.querySelectorAll('.slide')];
  if (slides.length < 2) return;
  const motion = window.matchMedia('(prefers-reduced-motion: reduce)');
  const dotsBox = root.querySelector('.dots');
  const prev = root.querySelector('.prev');
  const next = root.querySelector('.next');
  // The dots and the side buttons are optional: the carousel fades on its own either way.
  const dots = slides.map((slide, position) => {
    if (!dotsBox) return null;
    const button = document.createElement('button');
    button.type = 'button';
    button.setAttribute('aria-label', 'Show slide ' + (position + 1) + ' of ' + slides.length);
    button.addEventListener('click', () => go(position));
    dotsBox.append(button);
    return button;
  });
  let active = 0;
  let playing = !motion.matches;
  let timer;
  let hovered = false;

  function schedule() {
    clearTimeout(timer);
    if (playing && !hovered && !document.hidden) {
      timer = setTimeout(() => go(active + 1), 5000);
    }
  }

  function settle() {
    slides.forEach((slide, index) => {
      slide.hidden = index !== active;
      slide.classList.remove('leaving', 'entering');
      slide.removeAttribute('inert');
    });
  }

  function go(to) {
    settle();
    const from = active;
    active = (to + slides.length) % slides.length;
    if (dots[from]) dots[from].removeAttribute('aria-current');
    if (dots[active]) dots[active].setAttribute('aria-current', 'true');
    if (active !== from && !motion.matches) {
      slides[from].setAttribute('inert', '');
      slides[from].classList.add('leaving');
      slides[active].hidden = false;
      slides[active].classList.add('entering');
    } else {
      settle();
    }
    schedule();
  }

  // The incoming photo fades over the opaque outgoing photo, including at wraparound.
  root.addEventListener('animationend', event => {
    if (event.target === slides[active] && event.animationName === 'dissolve') settle();
  });
  // Manual controls exist only when the controls block is present in the markup.
  if (prev) prev.addEventListener('click', () => go(active - 1));
  if (next) next.addEventListener('click', () => go(active + 1));
  root.addEventListener('keydown', event => {
    if (event.key !== 'ArrowRight' && event.key !== 'ArrowLeft') return;
    event.preventDefault();
    const back = event.key === 'ArrowLeft';
    go(active + (back ? -1 : 1));
    if (event.target.closest('.slide')) slides[active].focus({preventScroll: true});
  });
  root.addEventListener('focusin', event => {
    if (event.target.matches(':focus-visible') && !root.contains(event.relatedTarget)) {
      playing = false;
      schedule();
    }
  });
  root.addEventListener('pointerenter', event => {
    hovered = event.pointerType === 'mouse';
    schedule();
  });
  root.addEventListener('pointerleave', () => {
    hovered = false;
    schedule();
  });
  motion.addEventListener('change', () => {
    settle();
    playing = !motion.matches;
    schedule();
  });
  document.addEventListener('visibilitychange', schedule);
  go(0);
}

function gallery(dialog) {
  if (typeof dialog.showModal !== 'function') return;
  const pictures = [...document.querySelectorAll('.photo')];
  const image = dialog.querySelector('#large-photo');
  const caption = dialog.querySelector('#caption');
  const original = dialog.querySelector('#original');
  let selected = 0;
  let opener;
  function change(index) {
    selected = (index + pictures.length) % pictures.length;
    const photo = pictures[selected];
    image.src = original.href = photo.href;
    image.alt = photo.querySelector('img').alt;
    caption.textContent = photo.querySelector('figcaption').textContent.trim();
  }
  pictures.forEach((photo, index) => photo.addEventListener('click', event => {
    if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
    event.preventDefault();
    opener = photo;
    change(index);
    dialog.showModal();
  }));
  dialog.querySelector('[data-action="close"]').addEventListener('click', () => dialog.close());
  dialog.querySelector('[data-action="prev"]').addEventListener('click', () => change(selected - 1));
  dialog.querySelector('[data-action="next"]').addEventListener('click', () => change(selected + 1));
  dialog.addEventListener('click', event => {
    if (event.target === dialog) dialog.close();
  });
  dialog.addEventListener('close', () => opener?.focus({preventScroll: true}));
  dialog.addEventListener('keydown', event => {
    if (event.key === 'ArrowLeft') change(selected - 1);
    if (event.key === 'ArrowRight') change(selected + 1);
  });
}

function copyAddress(button) {
  const postal = document.querySelector('#postal');
  const message = document.querySelector('.copy-status');
  button.hidden = false;
  button.addEventListener('click', async () => {
    try {
      await navigator.clipboard.writeText(postal.innerText);
      message.textContent = 'Address copied.';
    } catch {
      const range = document.createRange();
      range.selectNodeContents(postal);
      const selection = window.getSelection();
      selection.removeAllRanges();
      selection.addRange(range);
      message.textContent = 'Address selected. Use Copy to finish.';
    }
  });
}

document.querySelectorAll('.carousel').forEach(slideshow);
document.querySelectorAll('#viewer').forEach(gallery);
document.querySelectorAll('.copy').forEach(copyAddress);
