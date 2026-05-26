const mainBannerSwiper = new Swiper("#mainBannerSection", {
  effect: "fade",
  fadeEffect: {
    crossFade: true,
  },

  speed: 900,
  loop: true,

  autoplay: {
    delay: 4000,
    disableOnInteraction: false,
  },

  pagination: {
    el: ".hero-pagination",
    clickable: true,
  },


});