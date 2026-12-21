import { debounce } from './util';

const RANDOM_PICTURES_COUNT = 10;
const ACTIVE_CLASS = 'img-filters__button--active';

const filtersElement = document.querySelector('.img-filters');
const filtersForm = filtersElement.querySelector('.img-filters__form');

const getRandomPictures = (pictures) => [...pictures].sort(() => Math.random() - 0.5).slice(0, RANDOM_PICTURES_COUNT);

const getDiscussedPictures = (pictures) => [...pictures].sort((a, b)=> b.comments.length - a.comments.length);

const filterPictures = {
  'filter-default': (pictures) => pictures,
  'filter-random': getRandomPictures,
  'filter-discussed': getDiscussedPictures,
};

const initFilters = (pictures, callback) => {
  filtersElement.classList.remove('img-filters--inactive');

  const debouncedRender = debounce(callback);
  let activeButton = filtersForm.querySelector(`.${ACTIVE_CLASS}`);

  filtersForm.addEventListener('click', (evt) => {
    const button = evt.target.closest('.img-filters__button');

    if (!button || button === activeButton) {
      return;
    }

    activeButton.classList.remove(ACTIVE_CLASS);
    button.classList.add(ACTIVE_CLASS);
    activeButton = button;

    debouncedRender(filterPictures[button.id](pictures));
  });
};

export { initFilters };
