import { renderThumbnails } from './thumbnails';
import { getData } from './api';
import { showDataErrorMessage, showSubmitSuccessMessage, showSubmitErrorMessage } from './util';
import { setUploadFormSubmit, closeUploadForm } from './img-upload-form';

import './img-upload-form';
import './effects';

getData()
  .then((picture) => {
    renderThumbnails(picture);
  })
  .catch(() => {
    showDataErrorMessage();
  });

const onUploadSuccess = () => {
  closeUploadForm();
  showSubmitSuccessMessage();
};

setUploadFormSubmit(onUploadSuccess, showSubmitErrorMessage);
