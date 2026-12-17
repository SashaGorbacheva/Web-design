(function () {
  'use strict';

  var dropdown = document.getElementById('aspects-dropdown');
  if (!dropdown) return;

  var toggle = document.getElementById('aspects-toggle');
  var list = document.getElementById('aspects-list');
  var options = Array.prototype.slice.call(list.querySelectorAll('.aspects__option'));
  var tilesBox = document.getElementById('aspects-tiles');
  var tiles = Array.prototype.slice.call(tilesBox.querySelectorAll('.tile'));
  var card = document.getElementById('aspect-card');
  var cardImg = document.getElementById('aspect-img');
  var cardTitle = document.getElementById('aspect-title');
  var cardText = document.getElementById('aspect-text');

  var current = null;

  function tileName(tile) {
    return tile.querySelector('.tile__name').textContent.trim();
  }

  function openList() {
    list.hidden = false;
    dropdown.classList.add('is-open');
    toggle.setAttribute('aria-expanded', 'true');
  }

  function closeList() {
    list.hidden = true;
    dropdown.classList.remove('is-open');
    toggle.setAttribute('aria-expanded', 'false');
  } 

  function showDirection(name) {
    // повторный выбор того же направления сбрасывает выбор
    current = name === current ? null : name;

    options.forEach(function (opt) {
      opt.setAttribute('aria-checked', opt.getAttribute('data-value') === current ? 'true' : 'false');
    });

    if (!current) {
      tilesBox.hidden = false;
      card.hidden = true;
      return;
    }

    var tile = tiles.filter(function (t) { return tileName(t) === current; })[0];
    if (!tile) return;

    cardImg.src = tile.querySelector('.tile__img').getAttribute('src');
    cardImg.alt = current;
    cardTitle.textContent = current;
    cardText.textContent = tile.getAttribute('data-text');

    tilesBox.hidden = true;
    card.hidden = false;

    // перезапуск анимации появления
    card.style.animation = 'none';
    void card.offsetWidth;
    card.style.animation = '';
  }

  toggle.addEventListener('click', function () {
    if (list.hidden) { openList(); } else { closeList(); }
  });

  options.forEach(function (opt) {
    opt.addEventListener('click', function () {
      showDirection(opt.getAttribute('data-value'));
      closeList();
      toggle.focus();
    });
  });

  // клик по плитке открывает то же направление
  tiles.forEach(function (tile) {
    tile.addEventListener('click', function (e) {
      e.preventDefault();
      showDirection(tileName(tile));
    });
  });

  document.addEventListener('click', function (e) {
    if (!dropdown.contains(e.target)) closeList();
  });

  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape' && !list.hidden) {
      closeList();
      toggle.focus();
    }
  });
})();
