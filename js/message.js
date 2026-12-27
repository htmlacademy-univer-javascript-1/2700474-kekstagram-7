const ALERT_SHOW_TIME = 5000;

const successTemplateElement = document.querySelector('#success').content.querySelector('.success');
const errorTemplateElement = document.querySelector('#error').content.querySelector('.error');

const showAlert = (message) => {
  const alertContainerElement = document.createElement('div');
  alertContainerElement.classList.add('data-error');
  alertContainerElement.style.zIndex = '100';
  alertContainerElement.style.position = 'fixed';
  alertContainerElement.style.left = '0';
  alertContainerElement.style.top = '0';
  alertContainerElement.style.right = '0';
  alertContainerElement.style.padding = '12px 10px';
  alertContainerElement.style.fontSize = '18px';
  alertContainerElement.style.textAlign = 'center';
  alertContainerElement.style.backgroundColor = '#e94e4e';
  alertContainerElement.style.color = '#ffffff';
  alertContainerElement.textContent = message;

  document.body.append(alertContainerElement);

  setTimeout(() => {
    alertContainerElement.remove();
  }, ALERT_SHOW_TIME);
};

const showMessage = (templateElement, buttonSelector) => {
  const messageElement = templateElement.cloneNode(true);
  messageElement.style.zIndex = '10';
  const closeButtonElement = messageElement.querySelector(buttonSelector);

  const onDocumentKeydown = (evt) => {
    if (evt.key === 'Escape') {
      evt.preventDefault();
      evt.stopPropagation();
      closeMessage();
    }
  };

  const onOverlayClick = (evt) => {
    if (evt.target === messageElement) {
      closeMessage();
    }
  };

  const onCloseButtonClick = () => {
    closeMessage();
  };

  function closeMessage() {
    messageElement.remove();
    closeButtonElement.removeEventListener('click', onCloseButtonClick);
    messageElement.removeEventListener('click', onOverlayClick);
    document.removeEventListener('keydown', onDocumentKeydown, true);
  }

  closeButtonElement.addEventListener('click', onCloseButtonClick);
  messageElement.addEventListener('click', onOverlayClick);
  document.addEventListener('keydown', onDocumentKeydown, true);

  document.body.append(messageElement);
};

const showSuccessMessage = () => showMessage(successTemplateElement, '.success__button');
const showErrorMessage = () => showMessage(errorTemplateElement, '.error__button');

export { showAlert, showSuccessMessage, showErrorMessage };
