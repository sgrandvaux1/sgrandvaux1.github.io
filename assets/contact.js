/* Contact form: sends the message to Stéphane's inbox through Web3Forms */
(function () {
  'use strict';
  var KEY = '2e967f19-49d6-4214-bb07-b71bd79d3d8c';
  var form = document.getElementById('contact-form');
  var status = document.getElementById('contact-status');
  if (!form) return;
  var button = form.querySelector('button[type=submit]');

  /* Enter must not send the form: only the Send button does */
  form.addEventListener('keydown', function (e) {
    if (e.key === 'Enter' && e.target.tagName !== 'TEXTAREA' && e.target.tagName !== 'BUTTON') e.preventDefault();
  });

  form.addEventListener('submit', function (e) {
    e.preventDefault();
    var f = form.elements;
    if (!f.name.value.trim() || !f.message.value.trim() || !f.email.checkValidity() || !f.email.value.trim()) {
      status.className = 'test-status error';
      status.textContent = 'Please fill in your name, a valid email address and a message.';
      return;
    }
    if (f.botcheck.checked) return;
    var data = {
      access_key: KEY,
      subject: 'Website enquiry: ' + f.request.value + ' – ' + f.name.value.trim(),
      from_name: 'French in Focus website',
      name: f.name.value.trim(),
      email: f.email.value.trim(),
      Phone: f.phone.value.trim() || '(not given)',
      'I am': f.who.value,
      'Year group': f.year.value || '(not given)',
      'Exam board': f.board.value,
      Tier: f.tier.value,
      Lessons: f.lessons.value,
      Request: f.request.value,
      message: f.message.value.trim()
    };
    button.disabled = true;
    status.className = 'test-status';
    status.textContent = 'Sending…';
    var controller = window.AbortController ? new AbortController() : null;
    var timer = setTimeout(function () { if (controller) controller.abort(); }, 30000);
    fetch('https://api.web3forms.com/submit', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
      body: JSON.stringify(data),
      signal: controller ? controller.signal : undefined
    }).then(function (res) { return res.json(); })
      .then(function (r) {
        clearTimeout(timer);
        if (!r.success) throw new Error(r.message);
        form.innerHTML = '<h2 class="flush">Merci, ' + escapeHtml(data.name) + ' !</h2>' +
          '<p class="lead">Your message has been sent. I\'ll reply to ' + escapeHtml(data.email) + ', usually within 24 hours.</p>' +
          '<p>In the meantime, your child can try the <a href="placement-test.html">free placement tests</a>.</p>';
      })
      .catch(function () {
        clearTimeout(timer);
        button.disabled = false;
        status.className = 'test-status error';
        status.innerHTML = 'Sorry, your message could not be sent. Please try again in a minute, or email <a href="mailto:steph.grandvaux@gmail.com">steph.grandvaux@gmail.com</a> directly.';
      });
  });

  function escapeHtml(s) {
    return s.replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; });
  }
})();
