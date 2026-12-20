const DATA_ERROR_SHOW_TIME = 5000;

const errorLoadDataTemplate = document.querySelector('#data-error').content.firstElementChild;

const errorMessage = {
  FILE_TYPES: 'Неверный формат файла. Допустимые форматы: jpg, jpeg, png, webp, gif.',
  LOAD_DATA: 'Ошибка загрузки данных. Попробуйте обновить страницу.',
  SEND_DATA: 'Ошибка отправки данных. Попробуйте еще раз.',
};

const showErrorMessage = (message) => {
  const errorElement = errorLoadDataTemplate.cloneNode(true);

  if (message) {
    errorElement.querySelector('.data-error__title').textContent = message;
  }

  document.body.append(errorElement);

  setTimeout(() => {
    errorElement.remove();
  }, DATA_ERROR_SHOW_TIME);
};

const showSubmitSuccessMessage = () => {
  const template = document.querySelector('#success');
  const successElement = template.content.firstElementChild.cloneNode(true);
  const closeButton = successElement.querySelector('.success__button');

  const closeMessage = () => {
    successElement.remove();
    document.removeEventListener('keydown', onDocumentKeydown);
    document.removeEventListener('click', onDocumentClick);
  };

  function onDocumentKeydown(evt) {
    if (evt.key === 'Escape') {
      evt.preventDefault();
      closeMessage();
    }
  }

  function onDocumentClick(evt) {
    if (!evt.target.closest('.success__inner')) {
      closeMessage();
    }
  }

  closeButton.addEventListener('click', closeMessage);
  document.addEventListener('keydown', onDocumentKeydown);
  document.addEventListener('click', onDocumentClick);

  document.body.append(successElement);
};

const showSubmitErrorMessage = () => {
  const template = document.querySelector('#error');
  const errorElement = template.content.firstElementChild.cloneNode(true);

  const closeButton = errorElement.querySelector('.error__button');

  const closeMessage = () => {
    errorElement.remove();
    document.removeEventListener('keydown', onDocumentKeydown, true);
    document.removeEventListener('click', onDocumentClick);
  };

  function onDocumentKeydown(evt) {
    if (evt.key === 'Escape') {
      evt.preventDefault();
      evt.stopPropagation();
      closeMessage();
    }
  }

  function onDocumentClick(evt) {
    if (!evt.target.closest('.error__inner')) {
      closeMessage();
    }
  }

  closeButton.addEventListener('click', closeMessage);
  document.addEventListener('keydown', onDocumentKeydown, true);
  document.addEventListener('click', onDocumentClick);

  document.body.append(errorElement);
};

const getRandomInt = (min, max) => {
  const minInteger = Math.ceil(Math.min(Math.abs(min),Math.abs(max)));
  const maxInteger = Math.floor(Math.max(Math.abs(min),Math.abs(max)));
  const result = Math.random() * (maxInteger - minInteger + 1) + minInteger;

  return Math.floor(result);
};

const getRandomArrayElement = (array) => array[getRandomInt(0, array.length - 1)];

const getUniqueId = (min, max) => {
  const previousValues = [];

  return function() {
    let currentValue = getRandomInt(min, max);

    if (previousValues.length >= max - min + 1) {
      window.console.error(`Перебраны все числа из диапазона от ${ min } до ${ max}`);
      return null;
    }

    while(previousValues.includes(currentValue)) {
      currentValue = getRandomInt(min, max);
    }
    previousValues.push(currentValue);

    return currentValue;
  };
};

function debounce (callback, timeoutDelay = 500) {
  let timeoutId;

  return (...rest) => {
    clearTimeout(timeoutId);

    timeoutId = setTimeout(() => callback.apply(this, rest), timeoutDelay);
  };
}

function throttle (callback, delayBetweenFrames) {
  let lastTime = 0;

  return (...rest) => {
    const now = Date.now();

    if (now - lastTime < delayBetweenFrames){
      callback.apply(this, rest);
      lastTime = now;
    }
  };
}

export { showErrorMessage, showSubmitSuccessMessage, showSubmitErrorMessage, getRandomInt, getRandomArrayElement, getUniqueId, debounce, throttle, errorMessage };
