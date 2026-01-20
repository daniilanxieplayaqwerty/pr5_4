import Swiper from 'https://unpkg.com/swiper@8/swiper-bundle.esm.browser.min.js';

export function initSlider() {
    new Swiper('.swiper', {
        loop: true,
        autoplay: {
            delay: 3000,
            disableOnInteraction: false,
        },
        pagination: {
            el: '.swiper-pagination',
            clickable: true,
        },
        slidesPerView: 1,
        spaceBetween: 20,
    });
}
