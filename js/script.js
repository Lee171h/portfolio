const hamburgerBtn = document.getElementById('hamburger-btn');
const menu = document.getElementById('menu');
hamburgerBtn.addEventListener('click',() => {
    menu.classList.toggle('active')
    hamburgerBtn.classList.toggle('active');
})

/*swiper 라이브러리*/
var swiper = new Swiper('.mySwiper', {
    pagination: {
        el: '.swiper-pagination',
        clickable: true,
        renderBullet: function (index, className) {
            return '<span class="' + className + '">' + (index + 1) + '</span>';
        },
    },
});
/*여기까지*/

const modal = document.querySelector('#modal');
const openBtn = document.querySelector('#open');
const closeBtn = modal.querySelector('.close');

openBtn.addEventListener('click', () => modal.classList.add('show'));
closeBtn.addEventListener('click', () => modal.classList.remove('show'));
modal.addEventListener('click', (e) => {
  if (e.target === modal) modal.classList.remove('show');
});