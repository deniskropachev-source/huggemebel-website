(() => {
  const form = document.getElementById('review-form');
  const feedback = document.getElementById('review-feedback');
  if (!form || !feedback) return;
  form.addEventListener('submit', event => {
    event.preventDefault();
    if (!form.reportValidity()) return;
    const data = new FormData(form);
    const name = String(data.get('name') || '').trim();
    const model = String(data.get('model') || '').trim();
    const message = String(data.get('message') || '').trim();
    const rating = String(data.get('rating') || '');
    if (!name || !message || !['1','2','3','4','5'].includes(rating)) {
      feedback.hidden = false;
      feedback.textContent = 'Укажите имя, оценку и текст отзыва.';
      return;
    }
    const subject = 'Отзыв о мебели HuggeMebel';
    const body = [
      'Оценка: ' + rating + ' из 5',
      'Имя: ' + name,
      'Модель: ' + (model || 'Не указана'),
      'Разрешение на публикацию: ' + (data.has('publish') ? 'Да' : 'Нет'),
      '',
      message
    ].join('\n');
    feedback.hidden = false;
    feedback.textContent = 'Письмо подготовлено. Для завершения отправки используйте свою почтовую программу.';
    window.location.href = 'mailto:info@huggemebel.com?subject=' + encodeURIComponent(subject) + '&body=' + encodeURIComponent(body);
  });
})();
