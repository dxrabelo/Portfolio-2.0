document.addEventListener('DOMContentLoaded', () => {
  setupContactActions();
});


function setupContactActions() {
  const buttons = document.querySelectorAll('[data-action]');

  buttons.forEach(button => {
    button.addEventListener('click', () => {
      const action = button.dataset.action;
      handleAction(action);
    });
  });
}


function handleAction(action) {
  switch (action) {
    case 'whatsapp':
      openWhatsApp('https://wa.me/5511993594825');
      break;
    case 'linkedin':
      redirectTo('https://www.linkedin.com/in/daliane-rabelo');
      break;
    case 'github':
      redirectTo('https://github.com/dxrabelo');
      break;
    case 'email':
      sendEmail('daliane.rabelo01@gmail.com');
      break;
    default:
      alert('Ação não reconhecida');
  }
}


function openWhatsApp() {
  const message = encodeURIComponent(
    'Olá! Vim pelo seu portfólio e gostaria de conversar sobre oportunidades.'
  );

  const phone = '5511993594825';

  window.open(`https://wa.me/${phone}?text=${message}`, '_blank');
}


function redirectTo(url) {
  window.open(url, '_blank');
}


function sendEmail() {
  const subject = encodeURIComponent('Contato via portfólio');
  const body = encodeURIComponent(
    'Olá Daliane,\n\nVi seu portfólio e gostaria de conversar.'
  );

  window.location.href = `mailto:daliane@email.com?subject=${subject}&body=${body}`;
}
