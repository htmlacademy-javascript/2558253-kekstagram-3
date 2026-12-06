const COMMENTS_STEP_COUNT = 5;
const SOCIAL_PICTURE_WIDTH = 35;
const SOCIAL_PICTURE_HEIGHT = 35;

const bigPictureContainer = document.querySelector('.big-picture');
const bigPictureImg = bigPictureContainer.querySelector('.big-picture__img img');
const likesCount = bigPictureContainer.querySelector('.likes-count');
const commentShownCount = bigPictureContainer.querySelector('.social__comment-shown-count');
const commentTotalCout = bigPictureContainer.querySelector('.social__comment-total-count');
const commentsList = bigPictureContainer.querySelector('.social__comments');
const bigPictureDescription = bigPictureContainer.querySelector('.social__caption');
const commentsLoaderButton = bigPictureContainer.querySelector('.comments-loader');
const closeButton = bigPictureContainer.querySelector('.big-picture__cancel');

let currentComments = [];
let currentCommentCount = 0;

const createComment = ({avatar, name, message}) => {
  const socialComment = document.createElement('li');
  socialComment.classList.add('social__comment');

  const socialPicture = document.createElement('img');
  socialPicture.classList.add('social__picture');
  socialPicture.src = avatar;
  socialPicture.alt = name;
  socialPicture.width = SOCIAL_PICTURE_WIDTH;
  socialPicture.height = SOCIAL_PICTURE_HEIGHT;

  const socialText = document.createElement('p');
  socialText.classList.add('social__text');
  socialText.textContent = message;

  socialComment.append(socialPicture, socialText);

  return socialComment;
};

const renderComments = () => {
  const commentPortion = currentComments.slice(currentCommentCount, currentCommentCount + COMMENTS_STEP_COUNT);
  const commentsFragment = document.createDocumentFragment();

  commentPortion.forEach((comment) => {
    commentsFragment.appendChild(createComment(comment));
  });

  commentsList.appendChild(commentsFragment);

  currentCommentCount += commentPortion.length;
  commentShownCount.textContent = currentCommentCount;

  if (currentCommentCount >= currentComments.length) {
    commentsLoaderButton.classList.add('hidden');
  }
};

const onCommetsLoaderButtonClick = () => {
  renderComments();
};

const onCloseButtonClick = () => {
  closeBigPicture();
};

const onDocumentEscKeydown = (evt) => {
  if (evt.key === 'Escape') {
    evt.preventDefault();
    closeBigPicture();
  }
};

function closeBigPicture () {
  bigPictureContainer.classList.add('hidden');
  document.body.classList.remove('modal-open');

  closeButton.removeEventListener('click', onCloseButtonClick);
  document.removeEventListener('keydown', onDocumentEscKeydown);
  commentsLoaderButton.removeEventListener('click', onCommetsLoaderButtonClick);
}

const openBigPicture = ({url, description, likes, comments}) => {
  commentsList.innerHTML = '';
  currentComments = comments;
  currentCommentCount = 0;

  commentsLoaderButton.classList.remove('hidden');

  bigPictureImg.src = url;
  likesCount.textContent = likes;
  commentTotalCout.textContent = comments.length;
  bigPictureDescription.textContent = description;

  renderComments();

  bigPictureContainer.classList.remove('hidden');
  document.body.classList.add('modal-open');

  closeButton.addEventListener('click', onCloseButtonClick);
  document.addEventListener('keydown', onDocumentEscKeydown);
  commentsLoaderButton.addEventListener('click', onCommetsLoaderButtonClick);
};

export { openBigPicture };
