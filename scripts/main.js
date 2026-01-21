const burgerElement = document.querySelector('[data-js-burger-button]');
const overlayElement = document.querySelector('[data-js-overlay]');


burgerElement.addEventListener('click', () => {
  console.log('CLICK');
  overlayElement.classList.toggle('is-active');
});


overlayElement.addEventListener('click', () => {
  overlayElement.classList.remove('is-active');
});