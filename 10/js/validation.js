const MAX_HASHTAGS = 5;
const MAX_HASHTAG_LENGTH = 20;
const HASHTAG_REGEX = /^#[a-zа-яё0-9]{1,19}$/i;
const MAX_COMMENT_LENGTH = 140;

const getHashtags = (value) => value
  .trim()
  .toLowerCase()
  .split(/\s+/)
  .filter(Boolean);

const validateHashtagCount = (value) => getHashtags(value).length <= MAX_HASHTAGS;

const validateUniqueHashtags = (value) => {
  const hashtags = getHashtags(value);

  return new Set(hashtags).size === hashtags.length;
};

const validateHashtagFormat = (value) => {
  const hashtags = getHashtags(value);

  return hashtags.every((hashtag) => HASHTAG_REGEX.test(hashtag));
};

const validateComment = (value) => value.trim().length <= MAX_COMMENT_LENGTH;

const initValidation = (form) => {
  const pristine = new Pristine(form, {
    classTo: 'img-upload__field-wrapper',
    errorClass: 'img-upload__field-wrapper--error',
    successClass: 'img-upload__field-wrapper--valid',
    errorTextParent: 'img-upload__field-wrapper',
    errorTextTag: 'div',
    errorTextClass: 'img-upload__error'
  });

  const hashtagInput = form.querySelector('[name="hashtags"]');
  const commentInput = form.querySelector('[name="description"]');

  pristine.addValidator(
    hashtagInput,
    validateHashtagCount,
    'Нельзя указать больше пяти хэштегов',
    3,
    true
  );

  pristine.addValidator(
    hashtagInput,
    validateUniqueHashtags,
    'Один и тот же хэштег нельзя использовать повторно',
    2,
    true
  );

  pristine.addValidator(
    hashtagInput,
    validateHashtagFormat,
    `Хэштег должен начинаться с #, содержать только буквы и цифры, быть не длиннее ${MAX_HASHTAG_LENGTH - 1} символов`,
    1,
    true
  );

  pristine.addValidator(
    commentInput,
    validateComment,
    `Длина комментария не должна превышать ${MAX_COMMENT_LENGTH} символов`
  );

  const stopEscPropagation = (evt) => {
    if (evt.key === 'Escape') {
      evt.stopPropagation();
    }
  };

  hashtagInput.addEventListener('keydown', stopEscPropagation);
  commentInput.addEventListener('keydown', stopEscPropagation);

  return pristine;
};

export { initValidation };
