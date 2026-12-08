import { generatePhotos } from './data';
import { renderThumbnails } from './thumbnails';
import './img-upload-form';
import './effects';

const pictures = generatePhotos();
renderThumbnails(pictures);

window.console.log(pictures);
