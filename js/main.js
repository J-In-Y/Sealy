//2차메뉴
$(".gnb > li").hover(function () {
    $(this).find(".depth2").stop().fadeToggle();
});

//search
$(".btn_search").click(function () {
    $(".search").fadeIn();
});
$(".search_close").click(function () {
    $(".search").fadeOut();
});

//mgnb
$(".btn_ham").click(function () {
    $(".dim").fadeIn();
    $(".mgnb_wrap").animate({ "right": "0" }, 800);
});
$(".mgnb_close").click(function () {
    $(".dim").fadeOut();
    $(".mgnb_wrap").animate({ "right": "-100%" }, 800);
});



//visual
const swiper = new Swiper(".visual_list", {
    //옵션추가  
    navigation: {
        nextEl: ".swiper-button-next",
        prevEl: ".swiper-button-prev",
    },
    pagination: {
        el: ".swiper-pagination",
        type: "fraction", // 버튼 종류 설정..(bullets)
        clickable: true, //버튼 클릭여부
    },
    speed: 1000, // 슬라이드 넘어갈떄 속도 
    loop: true, //기본값 false 슬라이드 반복
    effect: "fade", //슬라이드 넘어갈떄 fade 효과
});

//about_txt_list
const about_txt_list = new Swiper(".about_txt_list", {
    effect: "fade",
    fadeEffect: {
        crossFade: true
    },
    autoplay: {//자동슬라이드
        delay: 3000,  //밀리세컨 2.5초
        disableOnInteraction: false,
    },

});

//about_img_list
const about_img_list = new Swiper(".about_img_list", {
    pagination: {
        el: ".swiper-pagination",
        type: "bullets",
    },
});

//슬라이드연결
about_txt_list.controller.control = about_img_list
about_img_list.controller.control = about_txt_list

//prd_list
const prd_list = new Swiper(".prd_list", {
    slidesPerView: 1,
    breakpoints: {
        750: {
            slidesPerView: 2,
        },
        1200: {
            slidesPerView: 3,
        },
    },
    centeredSlides: true, //액티브 가운데
    loop: true, //왼쪽비는슬라이드 채우기

    navigation: {
        nextEl: ".prd-next",
        prevEl: ".prd-prev",
    },

});

//collection
$(".collection ul li").click(function () {
    $(this).addClass("active").siblings().removeClass("active");

});