'use strict';
{
  const swiper = new Swiper('.swiper', {
    //ループ
    loop:true,
    //初期表示のスライドは何枚目？「0」が1枚目
    initialSlide:0,
    //ページネーションが必要なら追加
    
    pagination:{
      el:".swiper-pagination"
    },
    // ナビボタンが必要なら追加
    nabigation:{
      nextEl:".swiper-button-next",
      prevEl:".swiper-button-prev"
    }
  });
}