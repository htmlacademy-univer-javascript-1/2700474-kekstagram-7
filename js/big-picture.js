const COMMENTS_PER_PORTION = 5;

const bigPictureElement = document.querySelector('.big-picture');
const bigPictureImgElement = bigPictureElement.querySelector('.big-picture__img img');
const likesCountElement = bigPictureElement.querySelector('.likes-count');
const socialCommentsElement = bigPictureElement.querySelector('.social__comments');
const socialCaptionElement = bigPictureElement.querySelector('.social__caption');
const commentCountBlockElement = bigPictureElement.querySelector('.social__comment-count');
const commentShownCountElement = commentCountBlockElement.querySelector('.social__comment-shown-count');
const commentTotalCountElement = commentCountBlockElement.querySelector('.social__comment-total-count');
const commentsLoaderElement = bigPictureElement.querySelector('.comments-loader');
const closeButtonElement = bigPictureElement.querySelector('.big-picture__cancel');

let commentsShown = 0;
let currentComments = [];

const createCommentElement = ({ avatar, name, message }) => {
  const commentItemElement = document.createElement('li');
  commentItemElement.classList.add('social__comment');

  const commentImgElement = document.createElement('img');
  commentImgElement.classList.add('social__picture');
  commentImgElement.src = avatar;
  commentImgElement.alt = name;
  commentImgElement.width = 35;
  commentImgElement.height = 35;

  const commentTextElement = document.createElement('p');
  commentTextElement.classList.add('social__text');
  commentTextElement.textContent = message;

  commentItemElement.append(commentImgElement, commentTextElement);
  return commentItemElement;
};

const renderComments = () => {
  const nextCommentsShown = Math.min(commentsShown + COMMENTS_PER_PORTION, currentComments.length);

  if (nextCommentsShown >= currentComments.length) {
    commentsLoaderElement.classList.add('hidden');
  } else {
    commentsLoaderElement.classList.remove('hidden');
  }

  const fragment = document.createDocumentFragment();
  for (let i = commentsShown; i < nextCommentsShown; i++) {
    const commentElement = createCommentElement(currentComments[i]);
    fragment.append(commentElement);
  }

  commentsShown = nextCommentsShown;
  socialCommentsElement.append(fragment);
  commentShownCountElement.textContent = commentsShown;
  commentTotalCountElement.textContent = currentComments.length;
};

const onCommentsLoaderClick = () => {
  renderComments();
};

const onDocumentKeydown = (evt) => {
  if (evt.key === 'Escape') {
    evt.preventDefault();
    closeBigPicture();
  }
};

function closeBigPicture() {
  bigPictureElement.classList.add('hidden');
  document.body.classList.remove('modal-open');
  document.removeEventListener('keydown', onDocumentKeydown);
  closeButtonElement.removeEventListener('click', onCloseButtonClick);
  commentsLoaderElement.removeEventListener('click', onCommentsLoaderClick);
  commentsShown = 0;
}

function onCloseButtonClick() {
  closeBigPicture();
}

const openBigPicture = (photoData) => {
  bigPictureElement.classList.remove('hidden');
  document.body.classList.add('modal-open');

  bigPictureImgElement.src = photoData.url;
  bigPictureImgElement.alt = photoData.description;
  likesCountElement.textContent = photoData.likes;
  socialCaptionElement.textContent = photoData.description;

  commentCountBlockElement.classList.remove('hidden');

  socialCommentsElement.innerHTML = '';
  currentComments = photoData.comments;
  commentsShown = 0;
  renderComments();

  document.addEventListener('keydown', onDocumentKeydown);
  closeButtonElement.addEventListener('click', onCloseButtonClick);
  commentsLoaderElement.addEventListener('click', onCommentsLoaderClick);
};

export { openBigPicture };
