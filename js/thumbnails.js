import { openBigPicture } from './big-picture.js';

const thumbnailTemplateElement = document
  .querySelector('#picture')
  .content.querySelector('.picture');
const picturesContainerElement = document.querySelector('.pictures');

const createThumbnailElement = (photo) => {
  const thumbnailElement = thumbnailTemplateElement.cloneNode(true);
  const imageElement = thumbnailElement.querySelector('.picture__img');

  imageElement.src = photo.url;
  imageElement.alt = photo.description;
  thumbnailElement.querySelector('.picture__likes').textContent = photo.likes;
  thumbnailElement.querySelector('.picture__comments').textContent = photo.comments.length;

  thumbnailElement.addEventListener('click', (evt) => {
    evt.preventDefault();
    openBigPicture(photo);
  });

  return thumbnailElement;
};

const renderThumbnails = (pictures) => {
  const fragment = document.createDocumentFragment();
  picturesContainerElement.querySelectorAll('.picture').forEach((element) => element.remove());

  pictures.forEach((picture) => {
    const thumbnailElement = createThumbnailElement(picture);
    fragment.append(thumbnailElement);
  });

  picturesContainerElement.append(fragment);
};

export { renderThumbnails };
