import { initValidation } from './validation';
import { resetEffects } from './effects';
import { sendData } from './api';
import { errorMessage, showErrorMessage } from './util';

const SCALE_STEP = 25;
const SCALE_MIN = 25;
const SCALE_MAX = 100;
const SCALE_DEFAULT = 100;
const FILE_TYPES = ['jpg', 'jpeg', 'png', 'webp', 'gif'];

const uploadForm = document.querySelector('.img-upload__form');
const uploadInput = uploadForm.querySelector('.img-upload__input');
const uploadOverlay = uploadForm.querySelector('.img-upload__overlay');
const closeButton = uploadForm.querySelector('.img-upload__cancel');
const submitButton = uploadForm.querySelector('.img-upload__submit');

const scaleSmallerButton = uploadForm.querySelector('.scale__control--smaller');
const scaleBiggerButton = uploadForm.querySelector('.scale__control--bigger');
const scaleValueInput = uploadForm.querySelector('.scale__control--value');
const imagePreview = uploadForm.querySelector('.img-upload__preview img');
const effectsPreviews = document.querySelectorAll('.effects__preview');

let currentUrl = null;
let scale = SCALE_DEFAULT;
let isSending = false;

const updateScale = (value) => {
  scale = value;
  scaleValueInput.value = `${scale}%`;
  imagePreview.style.transform = `scale(${scale / 100})`;
};

const pristine = initValidation(uploadForm);

const onCloseButtonClick = () => {
  closeUploadForm();
};

const onDocumentEscKeydown = (evt) => {
  if (evt.key === 'Escape') {
    evt.preventDefault();
    closeUploadForm();
  }
};

function closeUploadForm() {
  if (isSending) {
    return;
  }

  resetEffects();
  pristine.reset();
  uploadForm.reset();
  updateScale(SCALE_DEFAULT);

  uploadOverlay.classList.add('hidden');
  document.body.classList.remove('modal-open');

  closeButton.removeEventListener('click', onCloseButtonClick);
  document.removeEventListener('keydown', onDocumentEscKeydown);
}

scaleSmallerButton.addEventListener('click', () => {
  updateScale(Math.max(scale - SCALE_STEP, SCALE_MIN));
});

scaleBiggerButton.addEventListener('click', () => {
  updateScale(Math.min(scale + SCALE_STEP, SCALE_MAX));
});

const openUploadForm = () => {
  resetEffects();

  uploadOverlay.classList.remove('hidden');
  document.body.classList.add('modal-open');

  closeButton.addEventListener('click', onCloseButtonClick);
  document.addEventListener('keydown', onDocumentEscKeydown);
};

const isValidFile = (file) => {
  const fileName = file.name.toLowerCase();
  return FILE_TYPES.some((type) => fileName.endsWith(`.${type}`));
};

const resetPreview = () => {
  if (currentUrl) {
    URL.revokeObjectURL(currentUrl);
    currentUrl = null;
  }
};

const showPreview = (file) => {
  resetPreview();
  currentUrl = URL.createObjectURL(file);
  imagePreview.src = currentUrl;
  effectsPreviews.forEach((effect) => {
    effect.style.backgroundImage = `url(${currentUrl})`;
  });
};

uploadInput.addEventListener('change', (evt) => {
  const file = evt.target.files[0];
  if (file && isValidFile(file)) {
    openUploadForm();
    showPreview(file);
  } else {
    showErrorMessage(errorMessage.FILE_TYPES);
  }
});

const setUploadFormSubmit = (onSuccess, onError) => {
  uploadForm.addEventListener('submit', (evt) => {
    evt.preventDefault();

    if (!pristine.validate()) {
      return;
    }

    isSending = true;
    submitButton.disabled = true;

    sendData(new FormData(uploadForm))
      .then(
        () => {
          isSending = false;
          onSuccess();
        },
        () => {
          isSending = false;
          onError();
        }
      )
      .finally(() => {
        isSending = false;
        submitButton.disabled = false;
      });
  });
};

export { setUploadFormSubmit, closeUploadForm };
