const PICTURES_COUNT = 10;

const Filter = {
  DEFAULT: 'filter-default',
  RANDOM: 'filter-random',
  DISCUSSED: 'filter-discussed',
};

const filterElement = document.querySelector('.img-filters');
let activeButtonElement = filterElement.querySelector('.img-filters__button--active');
let currentFilter = Filter.DEFAULT;
let pictures = [];
let discussedPictures = [];

const sortRandomly = () => Math.random() - 0.5;

const sortByComments = (pictureA, pictureB) =>
  pictureB.comments.length - pictureA.comments.length;

const getFilteredPictures = () => {
  switch (currentFilter) {
    case Filter.RANDOM:
      return [...pictures].sort(sortRandomly).slice(0, PICTURES_COUNT);
    case Filter.DISCUSSED:
      return discussedPictures;
    default:
      return pictures;
  }
};

const setOnFilterClick = (callback) => {
  filterElement.addEventListener('click', (evt) => {
    if (!evt.target.classList.contains('img-filters__button')) {
      return;
    }

    const clickedButtonElement = evt.target;
    if (clickedButtonElement.id === currentFilter) {
      return;
    }

    activeButtonElement.classList.remove('img-filters__button--active');
    clickedButtonElement.classList.add('img-filters__button--active');
    activeButtonElement = clickedButtonElement;
    currentFilter = clickedButtonElement.id;

    callback(getFilteredPictures());
  });
};

const initFilter = (loadedPictures, callback) => {
  filterElement.classList.remove('img-filters--inactive');
  pictures = [...loadedPictures];
  discussedPictures = [...loadedPictures].sort(sortByComments);
  setOnFilterClick(callback);
};

export { initFilter, getFilteredPictures };
