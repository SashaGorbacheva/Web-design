(function () {
  'use strict';

  var stepTickets = document.getElementById('step-tickets');
  var stepOrder = document.getElementById('step-order');
  var stepDone = document.getElementById('step-done');

  var qtyInputs = Array.prototype.slice.call(document.querySelectorAll('.qty'));
  var totalEl = document.getElementById('total');
  var errorEl = document.getElementById('tickets-error');

  var timeLabel = document.getElementById('time-label');
  var dateLabel = document.getElementById('date-label');
  var dateInput = document.getElementById('date-input');

  var form = document.getElementById('order-form');
  var chosenTime = '';
  var chosenDate = '';

  // показать нужный шаг (остальные Bootstrap закрывает сам, data-bs-parent)
  function showStep(el) {
    bootstrap.Collapse.getOrCreateInstance(el, { parent: '#steps', toggle: false }).show();
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  function readQty(input) {
    var n = parseInt(input.value, 10);
    if (isNaN(n) || n < 0) n = 0;
    if (n > 10) n = 10;
    return n;
  }

  function totalCount() {
    return qtyInputs.reduce(function (sum, i) { return sum + readQty(i); }, 0);
  }

  function updateTotal() {
    var sum = qtyInputs.reduce(function (s, i) {
      return s + readQty(i) * parseInt(i.getAttribute('data-price'), 10);
    }, 0);
    totalEl.textContent = sum.toLocaleString('ru-RU') + ' ₽';
  }

  // строка вида «Билеты 2 × Взрослый, 1 × Детский»
  function ticketsText() {
    var parts = [];
    qtyInputs.forEach(function (i) {
      var n = readQty(i);
      if (n > 0) parts.push(n + ' × ' + i.getAttribute('data-name'));
    });
    return 'Билеты ' + parts.join(', ');
  }

  function formatDate(iso) {
    var p = iso.split('-');
    return p[2] + '.' + p[1] + '.' + p[0];
  }

  function showError(text) {
    errorEl.textContent = text;
    errorEl.hidden = false;
  }

  qtyInputs.forEach(function (i) {
    i.addEventListener('input', function () {
      updateTotal();
      errorEl.hidden = true;
    });
  });

  // выбор времени
  document.getElementById('time-list').addEventListener('click', function (e) {
    var item = e.target.closest('.dropdown-item');
    if (!item) return;
    chosenTime = item.getAttribute('data-time');
    timeLabel.textContent = chosenTime;
    errorEl.hidden = true;
  });

  // выбор даты
  dateInput.addEventListener('change', function () {
    chosenDate = dateInput.value;
    dateLabel.textContent = chosenDate ? formatDate(chosenDate) : 'Дата';
    errorEl.hidden = true;
  });

  // шаг 1 → шаг 2
  document.getElementById('to-order').addEventListener('click', function () {
    if (totalCount() === 0) { showError('Выберите хотя бы один билет'); return; }
    if (!chosenDate) { showError('Выберите дату визита'); return; }
    if (!chosenTime) { showError('Выберите время визита'); return; }

    errorEl.hidden = true;
    document.getElementById('order-summary').textContent =
      formatDate(chosenDate) + ', ' + chosenTime + ' · ' + ticketsText();
    showStep(stepOrder);
  });

  document.getElementById('back-to-tickets').addEventListener('click', function () {
    showStep(stepTickets);
  });

  // шаг 2 → шаг 3: стандартная проверка формы Bootstrap
  form.addEventListener('submit', function (e) {
    e.preventDefault();
    if (!form.checkValidity()) {
      form.classList.add('was-validated');
      var firstBad = form.querySelector(':invalid');
      if (firstBad) firstBad.focus();
      return;
    }

    document.getElementById('done-date').textContent = formatDate(chosenDate);
    document.getElementById('done-time').textContent = chosenTime;
    document.getElementById('done-tickets').textContent = ticketsText();
    showStep(stepDone);
  });

  // «Отправить на e-mail»: уведомление Bootstrap Toast
  document.getElementById('send-email').addEventListener('click', function () {
    bootstrap.Toast.getOrCreateInstance(document.getElementById('mail-toast')).show();
  });

  updateTotal();
})();
