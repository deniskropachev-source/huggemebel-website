(() => {
  const form = document.getElementById('custom-request-form');
  const feedback = document.getElementById('custom-request-feedback');
  if (!form || !feedback) return;
  form.addEventListener('submit', event => {
    event.preventDefault();
    if (!form.reportValidity()) return;
    const data = new FormData(form);
    const value = name => String(data.get(name) || '').trim();
    if (!value('name') || !value('contact') || !data.has('consent')) {
      feedback.hidden = false;
      feedback.textContent = 'Укажите имя, контакт и согласие на обработку данных.';
      return;
    }
    const body = [
      'Имя: ' + value('name'),
      'Контакт: ' + value('contact'),
      'Тип мебели: ' + (value('category') || 'Не указан'),
      'Габариты: ' + (value('dimensions') || 'Не указаны'),
      'Пожелания: ' + (value('message') || 'Не указаны')
    ].join('\n');
    feedback.hidden = false;
    feedback.textContent = 'Письмо подготовлено. Отправьте его из почтовой программы, чтобы компания получила заявку.';
    window.location.href = 'mailto:info@huggemebel.com?subject=' + encodeURIComponent('Заявка на индивидуальный проект HuggeMebel') + '&body=' + encodeURIComponent(body);
  });
})();
