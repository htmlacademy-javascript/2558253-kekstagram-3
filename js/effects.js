const EFFECTS = {
  none:   { filter: '', min: 0, max: 100, step: 1, unit: '' },
  chrome: { filter: 'grayscale', min: 0, max: 1, step: 0.1, unit: '' },
  sepia:  { filter: 'sepia', min: 0, max: 1, step: 0.1, unit: '' },
  marvin: { filter: 'invert', min: 0, max: 100, step: 1, unit: '%' },
  phobos: { filter: 'blur', min: 0, max: 3, step: 0.1, unit: 'px' },
  heat:   { filter: 'brightness', min: 1, max: 3, step: 0.1, unit: '' }
};

const uploadForm = document.querySelector('.img-upload__form');
const imagePreview = uploadForm.querySelector('.img-upload__preview img');
const effectsList = uploadForm.querySelector('.effects__list');
const levelContainer = uploadForm.querySelector('.img-upload__effect-level');
const slider = uploadForm.querySelector('.effect-level__slider');
const levelValue = uploadForm.querySelector('.effect-level__value');

let currentEffect = 'none';

noUiSlider.create(slider, {
  range: { min: 0, max: 100 },
  start: 100,
  step: 1,
  connect: 'lower',
  format: {
    to: (value) => Number(value),
    from: (value) => parseFloat(value),
  },
});

const applyEffect = (value) => {
  const effect = EFFECTS[currentEffect];
  levelValue.value = value;

  imagePreview.style.filter = currentEffect === 'none' ? '' : `${effect.filter}(${value}${effect.unit})`;
};

slider.noUiSlider.on('update', () => {
  applyEffect(slider.noUiSlider.get());
});

const setEffect = (name) => {
  currentEffect = name;
  const effect = EFFECTS[name];

  if (name === 'none') {
    levelContainer.classList.add('hidden');
    imagePreview.style.filter = '';
    levelValue.value = '';
    return;
  }

  levelContainer.classList.remove('hidden');
  slider.noUiSlider.updateOptions({
    range: { min: effect.min, max: effect.max },
    start: effect.max,
    step: effect.step
  });
};

effectsList.addEventListener('change', (evt) => {
  if (evt.target.name === 'effect') {
    setEffect(evt.target.value);
  }
});

const resetEffects = () => {
  const original = uploadForm.querySelector('#effect-none');
  original.checked = true;
  setEffect('none');
};

export { resetEffects };
