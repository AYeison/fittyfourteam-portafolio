$(document).ready(function(){
    var headerArea = $('#header-area');
    var wdw = $(window);
    var btn = $('#btntoggle');
    var lastScrollTop = 0;

    scrollInit()


    wdw.on('resize', function(){
 
         if($(this).width() > 992 && 'false' === btn.attr('aria-expanded')){
             if($('#mbnavbar').hasClass('show') === false) $('#mbnavbar').addClass("show");
             btn.attr('aria-expanded', 'true');
           }
           if($(this).width() <= 992 && 'true' === btn.attr('aria-expanded')){
             btn.attr('aria-expanded', 'false');
            
             if($('#mbnavbar').hasClass('show')){
             
                     $('#mbnavbar').removeClass("show");
                 
             }
           }
           if($(this).width() > 992 && 'true' === btn.attr('aria-expanded')){
               if(headerArea.hasClass('cus-nav')){
                 headerArea.removeClass("cus-nav");
               }
           }else if($(this).width() <= 992 && 'true' === btn.attr('aria-expanded') ){
             if(headerArea.hasClass('cus-nav')){
                 return;
               }else{
                 headerArea.addClass("cus-nav");
               }
           }
           
      
     
           
       });



    


// # detect scroll
wdw.on("scroll", function () {
    var scrollTop = $(this).scrollTop();

    
     //detect scrolled top
   if (scrollTop < lastScrollTop && $(this).width() > 992) {
    headerArea.css('top', '-50px');
}
if(scrollTop > lastScrollTop){
headerArea.css('top', '0px');
}

if(scrollTop < lastScrollTop  && 'false' === btn.attr('aria-expanded') && $(this).width() < 992){
headerArea.css('top', '-50px');
}


//detect down or top
if ($(this).scrollTop() > 0 ){
headerArea.addClass("cus-nav")
} 
if($(this).scrollTop() === 0 && 'true' === btn.attr('aria-expanded') && $(this).width() > 992){
// console.log( btn.attr('aria-expanded'));
headerArea.removeClass("cus-nav")
}else if($(this).scrollTop() === 0 && 'false' === btn.attr('aria-expanded')){
headerArea.removeClass("cus-nav")
}

 //last user scrolled
      lastScrollTop = scrollTop; 

      //check if scroll in toped
      if(0 ===  lastScrollTop){
        headerArea.css('top', '0px');
        }

});
// # Detect button click
btn.on('click', function(){


      
    addOrRemoveClass(btn);



});

function addOrRemoveClass(aria){
// console.log(wdw.scrollTop(), aria.attr('aria-expanded'));
if('false' === aria.attr('aria-expanded') && wdw.scrollTop() === 0){
headerArea.addClass("cus-nav")

}else if('true' === aria.attr('aria-expanded') && wdw.scrollTop() === 0){
headerArea.removeClass("cus-nav")
}
}
//# onload functions
function scrollInit(){
    if (wdw.scrollTop() > 0 ){
        if(headerArea.hasClass('cus-nav') === false){
            headerArea.addClass("cus-nav")
        }
        headerArea.addClass("cus-nav")
    } else if(wdw.scrollTop() === 0 && 'false' === btn.attr('aria-expanded')){
            if( headerArea.hasClass('cus-nav')){
                headerArea.removeClass("cus-nav")
            }
    }
 }




    $('.owl-carousel').owlCarousel({
        autoplay: 1000,
        loop:true,
        margin:0,
        autoplay:true,
        nav: false,
        responsiveClass:true,
        lazyLoad: true,
        dots: false,

        responsive:{
            0:{
                items:1,
                nav:false
            },
            600:{
                items:3,
                nav:false
            },
            1000:{
                items:4,
                nav:false,
            }
        }
    })
})