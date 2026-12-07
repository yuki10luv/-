$(function () {

    $('.menu-slider').each(function () {

        const slider = $(this);
        const track = slider.find('.menu-track');

        let cards = track.find('.menu-card');
        const visibleCards = 3;
        let currentIndex = 0;

        // 最初の3枚を最後にコピー
        cards.slice(0, visibleCards).clone().appendTo(track);

        // 最後の3枚を最初にコピー
        cards.slice(-visibleCards).clone().prependTo(track);

        // コピー後のカード
        cards = track.find('.menu-card');

        function updateSlider(animate = true) {

            const cardWidth = cards.first().outerWidth();
            const gap = parseFloat(track.css('gap')) || 0;
            const moveDistance = (cardWidth + gap) * currentIndex;

            track.css('transition', animate ? 'transform 0.5s ease' : 'none');

            track.css(
                'transform',
                'translateX(-' + moveDistance + 'px)'
            );
        }

        // 最初の表示位置
        currentIndex = visibleCards;
        updateSlider(false);

        // 次へ
        slider.find('.next').on('click', function () {
            currentIndex++;
            updateSlider();
        });

        // 前へ
        slider.find('.prev').on('click', function () {
            currentIndex--;
            updateSlider();
        });

        track.on('transitionend', function () {

            const originalCount = cards.length - visibleCards * 2;

            if (currentIndex >= originalCount + visibleCards) {
                currentIndex = visibleCards;
                updateSlider(false);
            }

            if (currentIndex < visibleCards) {
                currentIndex = originalCount + visibleCards - 1;
                updateSlider(false);
            }
        });

    });

});
