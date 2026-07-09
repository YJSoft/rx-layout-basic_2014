/*
 * Original design/markup: Copyright (C) NAVER <http://www.navercorp.com>
 * (XE Contest 2014 Template A / Basic)
 *
 * Rhymix layout port: Copyright (C) YJSoft
 *
 * This program is free software; you can redistribute it and/or
 * modify it under the terms of the GNU General Public License
 * as published by the Free Software Foundation; either version 2
 * of the License, or (at your option) any later version.
 *
 * This program is distributed in the hope that it will be useful,
 * but WITHOUT ANY WARRANTY; without even the implied warranty of
 * MERCHANTABILITY or FITNESS FOR A PARTICULAR PURPOSE. See the
 * GNU General Public License for more details.
 */
(function($){
    $(function(){
        var $shrinkHeaderHeight = 72;
        var $fixedHeader = $('.fixed_header .header_wrap');
        var $gnb = $('.gnb');
        var $loginEl = $('.hover');
        var $searchEl = $('.click > a');

        // Fixed header
        $(window).scroll(function() {
        var scroll = getCurrentScroll();
            if( scroll >= $shrinkHeaderHeight ) {
               $fixedHeader.addClass('shrink');
            }
            else {
               $fixedHeader.removeClass('shrink');
            }
        });

        function getCurrentScroll() {
            return window.pageYOffset || document.documentElement.scrollTop;
        }

        // Gnb
        $gnb.find('>ul>li>ul').hide();
        $gnb.find('>ul>li>a')
        .mouseover(function(){
            $gnb.find('>ul>li>ul:visible').hide().parent('li').removeClass('on')
            $(this).next('ul:hidden').stop().fadeIn(200).parent('li').addClass('on')
        })
        .focus(function(){
            $(this).mouseover();
        })
        .end()
        .mouseleave(function(){
            $gnb.find('>ul>li>ul').hide().parent().removeClass('on')
        });

        // login popup
        $loginEl.hover(
            function(){
                $(this).find('.ly').stop().fadeIn(200);
            },
            function(){
                $(this).find('.ly').hide();
            }
        );

        // Search input popup
        $searchEl.click(function(){
            $(this).parent().find('.ly').toggle();
            return false;
        });

        // Scroll to top
        var scrollToTop = function() {
            var link = $('.btn_top');
            var windowW = window.innerWidth || document.documentElement.clientWidth || document.body.clientWidth;

            $(window).scroll(function() {
                if (($(this).scrollTop() > 150) && (windowW > 1000)) {
                    link.fadeIn(100);
                } else {
                    link.fadeOut(100);
                }
            });

            link.click(function() {
                $('html, body').animate({scrollTop: 0}, 400);
                return false;
            });
        };
        scrollToTop();

    })
})(jQuery);
