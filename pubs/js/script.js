$(function(){
    // $('.board .tabmenu > ul').children().css('display', 'none');
    // $('.board .tabmenu > ul > li:first-child').css('display', 'block');
    $('.board .popbox').children().css('display', 'none');
    $('.board .popbox > ul:first-child').css('display', 'block');
    $('.board .tabmenu > ul > li:first-child').addClass('on');
        $('.tabmenu > ul > li').on('click', function() {
            var index = $(this).index();
            $(this).siblings().removeClass('on');
            $(this).addClass('on');
            $(this).parent().next().children().css('display','none');
            $(this).parent().next().children().eq(index).css('display','block');
        });
});


$(function(){
    $('.tabmenu > ul > li').on('mouseover', function() {
        var index = $(this).index();
        $(this).siblings().removeClass('on');
        $(this).addClass('on');
        $(this).parent().next().children().css('display','none');
        $(this).parent().next().children().eq(index).css('display','block');
    });
    
    $('.tabmenu').on('mouseleave', function(e) {
        var currentElement = e.currentTarget;
        var isMouseOnElement = $.contains(currentElement, e.relatedTarget);
        if (!isMouseOnElement) {
            $('.tabmenu > ul > li').removeClass('on');
            $('.tabmenu > ul > li:first-child').addClass('on');
            $('.board .popbox').children().css('display', 'none');
            $('.board .popbox > ul:first-child').css('display', 'block');
        }
    });
    
})