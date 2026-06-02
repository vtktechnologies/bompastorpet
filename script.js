window.addEventListener('load', () => {

    // MENU MOBILE

    const menuToggle = document.getElementById('menuToggle');
    const navMenu = document.getElementById('navMenu');

    if (menuToggle && navMenu) {

        menuToggle.addEventListener('click', () => {

            navMenu.classList.toggle('active');

            const icon = menuToggle.querySelector('i');

            if (navMenu.classList.contains('active')) {
                icon.classList.remove('fa-bars');
                icon.classList.add('fa-times');
            } else {
                icon.classList.remove('fa-times');
                icon.classList.add('fa-bars');
            }

        });

        document.querySelectorAll('.nav-menu a').forEach(link => {

            link.addEventListener('click', () => {

                navMenu.classList.remove('active');

                const icon = menuToggle.querySelector('i');

                icon.classList.remove('fa-times');
                icon.classList.add('fa-bars');

            });

        });

    }

    // CARROSSEL

    const track = document.getElementById('carouselTrack');
    const nextButton = document.getElementById('nextBtn');
    const prevButton = document.getElementById('prevBtn');

    if (!track || !nextButton || !prevButton) return;

    const slides = Array.from(track.children);

    let currentIndex = 0;
    let autoPlay;

    function getSlidesPerView() {

        if (window.innerWidth > 992) return 3;
        if (window.innerWidth > 768) return 2;

        return 1;

    }

    function moveCarousel() {

        const slidesPerView = getSlidesPerView();

        const maxIndex = slides.length - slidesPerView;

        if (currentIndex > maxIndex) currentIndex = 0;

        if (currentIndex < 0) currentIndex = maxIndex;

        const slideWidth = slides[0].getBoundingClientRect().width;

        track.style.transform =
            `translateX(-${currentIndex * slideWidth}px)`;

    }

    nextButton.addEventListener('click', () => {

        currentIndex++;

        moveCarousel();

        restartAutoPlay();

    });

    prevButton.addEventListener('click', () => {

        currentIndex--;

        moveCarousel();

        restartAutoPlay();

    });

    function startAutoPlay() {

        autoPlay = setInterval(() => {

            currentIndex++;

            moveCarousel();

        }, 4000);

    }

    function restartAutoPlay() {

        clearInterval(autoPlay);

        startAutoPlay();

    }

    window.addEventListener('resize', () => {

        clearTimeout(window.resizeTimer);

        window.resizeTimer = setTimeout(() => {

            moveCarousel();

        }, 150);

    });

    moveCarousel();

    startAutoPlay();

});