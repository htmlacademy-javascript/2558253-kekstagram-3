import { generatePhotos } from './data';
import { renderThumbnails } from './thumbnails';
import './img-upload-form';

const pictures = generatePhotos();
renderThumbnails(pictures);

window.console.log(pictures);
