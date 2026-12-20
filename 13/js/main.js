import { renderThumbnails } from './thumbnails';
import { getData } from './api';
import { showErrorMessage, showSubmitSuccessMessage, showSubmitErrorMessage } from './util';
import { setUploadFormSubmit, closeUploadForm } from './img-upload-form';
import { initFilters } from './filters';

import './img-upload-form';
import './effects';

getData()
  .then((pictures) => {
    renderThumbnails(pictures);
    initFilters(pictures, renderThumbnails);
  })
  .catch(() => {
    showErrorMessage();
  });

const onUploadSuccess = () => {
  closeUploadForm();
  showSubmitSuccessMessage();
};

setUploadFormSubmit(onUploadSuccess, showSubmitErrorMessage);
