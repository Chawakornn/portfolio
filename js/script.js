/* ============================================
   PARALLAX BLOBS SCROLL ANIMATION
   ============================================ */

const blobs = document.querySelectorAll('.blob');
let scrollProgress = 0;

window.addEventListener('scroll', () => {

    const scrollTop = window.scrollY;
    const docHeight = document.documentElement.scrollHeight - window.innerHeight;
    scrollProgress = docHeight > 0 ? (scrollTop / docHeight) * 100 : 0;

    blobs.forEach((blob, index) => {

        const speed = (index + 1) * 100;
        const offset = (scrollProgress / 100) * speed;

        blob.style.transform = `translateY(${offset}px)`;

    });

}, { passive: true });

/* ============================================
   SCROLL REVEAL ANIMATION
   ============================================ */

const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -100px 0px'
};

const observer = new IntersectionObserver((entries) => {

    entries.forEach(entry => {

        if (entry.isIntersecting) {

            entry.target.classList.add('visible');
            observer.unobserve(entry.target);

        }

    });

}, observerOptions);

// Observe section headers
document.querySelectorAll('.section-header h2').forEach(el => {
    observer.observe(el);
});

// Observe content with data-scroll
document.querySelectorAll('[data-scroll]').forEach(el => {
    observer.observe(el);
});

/* ============================================
   NAVBAR HIDE/SHOW ON SCROLL
   ============================================ */

let lastScrollTop = 0;
const navbar = document.querySelector('.navbar');

window.addEventListener('scroll', () => {

    const scrollTop = window.scrollY;
    const isScrollingDown = scrollTop > lastScrollTop;

    if (isScrollingDown && scrollTop > 200) {
        navbar.classList.add('hidden');
    } else {
        navbar.classList.remove('hidden');
    }

    lastScrollTop = scrollTop <= 0 ? 0 : scrollTop;

});

/* ============================================
   VIDEO HOVER CONTROL
   ============================================ */

const videos = document.querySelectorAll('.project-video');

videos.forEach(video => {

    video.addEventListener('mouseenter', () => {

        videos.forEach(other => {
            if (other !== video) {
                other.pause();
                other.currentTime = 0;
            }
        });

        video.play();

    });

    video.addEventListener('mouseleave', () => {

        video.pause();
        video.currentTime = 0;

    });

});

// Mobile touch support for videos
videos.forEach(video => {

    video.addEventListener('touchstart', () => {

        if (video.paused) {
            videos.forEach(other => {
                if (other !== video) {
                    other.pause();
                    other.currentTime = 0;
                }
            });
            video.play();
        } else {
            video.pause();
        }

    });

});
