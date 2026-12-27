import { initScale, resetScale, destroyScale } from './scale.js';
import { initEffects, resetEffects, destroyEffects } from './effect.js';
import { sendData } from './api.js';
import { showSuccessMessage, showErrorMessage } from './message.js';

const FILE_TYPES = ['jpg', 'jpeg', 'png'];
const MAX_HASHTAG_COUNT = 5;
const MAX_COMMENT_LENGTH = 140;
const VALID_HASHTAG_REGEX = /^#[a-zа-яё0-9]{1,19}$/i;

const SubmitButtonText = {
  IDLE: 'Опубликовать',
  SENDING: 'Публикую...',
};

const ErrorText = {
  INVALID_COUNT: `Максимум ${MAX_HASHTAG_COUNT} хэш-тегов`,
  NOT_UNIQUE: 'Хэш-теги не должны повторяться',
  INVALID_PATTERN: 'Неправильный формат хэш-тега',
  INVALID_COMMENT_LENGTH: `Длина комментария не может составлять больше ${MAX_COMMENT_LENGTH} символов`,
};

const imgUploadFormElement = document.querySelector('.img-upload__form');
const imgUploadInputElement = imgUploadFormElement.querySelector('.img-upload__input');
const imgUploadOverlayElement = imgUploadFormElement.querySelector('.img-upload__overlay');
const cancelButtonElement = imgUploadFormElement.querySelector('.img-upload__cancel');
const hashtagInputElement = imgUploadFormElement.querySelector('.text__hashtags');
const commentInputElement = imgUploadFormElement.querySelector('.text__description');
const submitButtonElement = imgUploadFormElement.querySelector('.img-upload__submit');
const photoPreviewElement = imgUploadFormElement.querySelector('.img-upload__preview img');
const effectsPreviewsElements = imgUploadFormElement.querySelectorAll('.effects__preview');

const pristine = new Pristine(imgUploadFormElement, {
  classTo: 'img-upload__field-wrapper',
  errorTextParent: 'img-upload__field-wrapper',
  errorTextClass: 'img-upload__field-wrapper--error',
});

const normalizeTags = (tagString) => tagString
  .trim()
  .split(/\s+/)
  .filter((tag) => tag.length);

const hasValidTags = (value) => normalizeTags(value).every((tag) => VALID_HASHTAG_REGEX.test(tag));
const hasValidCount = (value) => normalizeTags(value).length <= MAX_HASHTAG_COUNT;

const hasUniqueTags = (value) => {
  const lowerCaseTags = normalizeTags(value).map((tag) => tag.toLowerCase());
  return lowerCaseTags.length === new Set(lowerCaseTags).size;
};

const hasValidCommentLength = (value) => value.length <= MAX_COMMENT_LENGTH;

pristine.addValidator(hashtagInputElement, hasValidCount, ErrorText.INVALID_COUNT, 3, true);
pristine.addValidator(hashtagInputElement, hasUniqueTags, ErrorText.NOT_UNIQUE, 2, true);
pristine.addValidator(hashtagInputElement, hasValidTags, ErrorText.INVALID_PATTERN, 1, true);
pristine.addValidator(commentInputElement, hasValidCommentLength, ErrorText.INVALID_COMMENT_LENGTH);

const blockSubmitButton = () => {
  submitButtonElement.disabled = true;
  submitButtonElement.textContent = SubmitButtonText.SENDING;
};

const unblockSubmitButton = () => {
  submitButtonElement.disabled = false;
  submitButtonElement.textContent = SubmitButtonText.IDLE;
};

const onDocumentKeydown = (evt) => {
  if (evt.key === 'Escape' && !document.querySelector('.error')) {
    evt.preventDefault();
    closeImgUploadModal();
  }
};

const onInputKeydown = (evt) => {
  if (evt.key === 'Escape') {
    evt.stopPropagation();
  }
};

const onCancelButtonClick = () => closeImgUploadModal();

const onFormSubmit = (evt) => {
  evt.preventDefault();

  const isValid = pristine.validate();
  if (!isValid) {
    return;
  }

  blockSubmitButton();
  sendData(new FormData(evt.target))
    .then(() => {
      closeImgUploadModal();
      showSuccessMessage();
    })
    .catch(() => {
      showErrorMessage();
    })
    .finally(unblockSubmitButton);
};

function closeImgUploadModal() {
  imgUploadOverlayElement.classList.add('hidden');
  document.body.classList.remove('modal-open');

  document.removeEventListener('keydown', onDocumentKeydown);
  cancelButtonElement.removeEventListener('click', onCancelButtonClick);
  hashtagInputElement.removeEventListener('keydown', onInputKeydown);
  commentInputElement.removeEventListener('keydown', onInputKeydown);
  imgUploadFormElement.removeEventListener('submit', onFormSubmit);

  imgUploadFormElement.reset();
  pristine.reset();
  resetScale();
  destroyScale();
  resetEffects();
  destroyEffects();
  imgUploadInputElement.value = '';
}

const openImgUploadModal = () => {
  imgUploadOverlayElement.classList.remove('hidden');
  document.body.classList.add('modal-open');

  initScale();
  initEffects();

  document.addEventListener('keydown', onDocumentKeydown);
  cancelButtonElement.addEventListener('click', onCancelButtonClick);
  hashtagInputElement.addEventListener('keydown', onInputKeydown);
  commentInputElement.addEventListener('keydown', onInputKeydown);
  imgUploadFormElement.addEventListener('submit', onFormSubmit);
};

const onFileInputChange = () => {
  const file = imgUploadInputElement.files[0];
  const fileName = file.name.toLowerCase();
  const matches = FILE_TYPES.some((fileType) => fileName.endsWith(fileType));

  if (matches) {
    const url = URL.createObjectURL(file);
    photoPreviewElement.src = url;
    effectsPreviewsElements.forEach((previewElement) => {
      previewElement.style.backgroundImage = `url(${url})`;
    });
  }

  openImgUploadModal();
};

const initUploadForm = () => {
  imgUploadInputElement.addEventListener('change', onFileInputChange);
};

export { initUploadForm };
