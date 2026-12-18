import { initValidation } from './validation';
import { resetEffects } from './effects';
import { sendData } from './api';

const SCALE_STEP = 25;
const SCALE_MIN = 25;
const SCALE_MAX = 100;
const SCALE_DEFAULT = 100;

const uploadForm = document.querySelector('.img-upload__form');
const uploadInput = uploadForm.querySelector('.img-upload__input');
const uploadOverlay = uploadForm.querySelector('.img-upload__overlay');
const closeButton = uploadForm.querySelector('.img-upload__cancel');
const submitButton = uploadForm.querySelector('.img-upload__submit');

const scaleSmallerButton = uploadForm.querySelector('.scale__control--smaller');
const scaleBiggerButton = uploadForm.querySelector('.scale__control--bigger');
const scaleValueInput = uploadForm.querySelector('.scale__control--value');
const imagePreview = uploadForm.querySelector('.img-upload__preview img');

let scale = SCALE_DEFAULT;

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

uploadInput.addEventListener('change', (evt) => {
  const file = evt.target.files[0];
  if (file) {
    openUploadForm();
  }
});

const setUploadFormSubmit = (onSuccess, onError) => {
  uploadForm.addEventListener('submit', (evt) => {
    evt.preventDefault();

    if (!pristine.validate()) {
      return;
    }

    submitButton.disabled = true;

    sendData(new FormData(uploadForm))
      .then(onSuccess)
      .catch(onError)
      .finally(() => {
        submitButton.disabled = false;
      });
  });
};

export { setUploadFormSubmit, closeUploadForm };
