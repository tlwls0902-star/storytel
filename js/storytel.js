$(function(){
    let scrollLast = 0;

    $(window).scroll(function(){
        let scrollCurrent = $(window).scrollTop()
         if( scrollCurrent > scrollLast){
            $('header').css('top', '-100px')
         } else {$('header').css('top','0px')}
         scrollLast = scrollCurrent;
        
    })

    $('.starter .tabtitle li').click(function (){
        $('.starter .tabtitle li').removeClass('on')
        $(this).addClass('on')

        let idx = $(this).index()
        console.log(idx)
        $('.starter .tabcontent .tab').hide()
        $('.starter .tabcontent .tab').eq(idx).show()

    })

    $('.starter .tabtitle li').eq(0).trigger('click')
    
    $('.popular .tabtitle li').click(function (){
        $('.popular .tabtitle li').removeClass('on')
        $(this).addClass('on')

        let idx = $(this).index()
        console.log(idx)
        $('.popular .tabcontent .tab').hide()
        $('.popular .tabcontent .tab').eq(idx).show()

    })

    $('.popular .tabtitle li').eq(0).trigger('click')

    $('.subscribe > *').hover(function(){
        $('.subscribe > *').removeClass('on')
        $(this).addClass('on')
    })

    $(window).scroll(function(){
        if($(window).scrollTop()>= 500){$('.gotop, .golisten').fadeIn()
         }else {
        $('.gotop, .golisten').fadeOut()}
    })

    $('.gotop').click(function(e){
        e.preventDefault() 
        $('html,body').animate({
            scrollTop: 0
        }, 500)
    })
})