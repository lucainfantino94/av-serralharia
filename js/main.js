// AV Serralharia — comportamento do site

document.addEventListener('DOMContentLoaded', function () {
  initNavToggle();
  setFooterYear();
  initContactForm();
});

function initNavToggle() {
  var toggle = document.querySelector('.nav-toggle');
  var links = document.querySelector('.nav-links');

  if (!toggle || !links) return;

  toggle.addEventListener('click', function () {
    var isOpen = links.classList.toggle('is-open');
    toggle.setAttribute('aria-expanded', isOpen ? 'true' : 'false');
  });

  links.querySelectorAll('a').forEach(function (link) {
    link.addEventListener('click', function () {
      links.classList.remove('is-open');
      toggle.setAttribute('aria-expanded', 'false');
    });
  });
}

function setFooterYear() {
  var yearEl = document.querySelector('#footer-year');
  if (yearEl) {
    yearEl.textContent = new Date().getFullYear();
  }
}

// Envia o formulário de contacto através de um link mailto,
// já que o site é estático e não tem servidor para processar o envio.
function initContactForm() {
  var form = document.querySelector('#contact-form');
  var status = document.querySelector('#form-status');

  if (!form) return;

  form.addEventListener('submit', function (event) {
    event.preventDefault();

    var name = form.name.value.trim();
    var email = form.email.value.trim();
    var phone = form.phone.value.trim();
    var subject = form.subject.value.trim();
    var message = form.message.value.trim();

    if (!name || !email || !message) {
      showStatus(status, 'Por favor preencha os campos obrigatórios.', false);
      return;
    }

    var destination = form.dataset.recipient || 'geral@avserralharia.pt';
    var mailSubject = encodeURIComponent(subject || 'Pedido de orçamento — Website');
    var bodyLines = [
      'Nome: ' + name,
      'Email: ' + email,
      'Telefone: ' + (phone || 'não indicado'),
      '',
      message
    ];
    var mailBody = encodeURIComponent(bodyLines.join('\n'));

    window.location.href = 'mailto:' + destination + '?subject=' + mailSubject + '&body=' + mailBody;

    showStatus(status, 'A abrir o seu cliente de email com a mensagem preenchida...', true);
  });
}

function showStatus(el, message, success) {
  if (!el) return;
  el.textContent = message;
  el.classList.remove('is-success', 'is-error');
  el.classList.add(success ? 'is-success' : 'is-error');
}
