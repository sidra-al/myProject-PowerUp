let slides = document.querySelectorAll('.slide');
let dots = document.querySelectorAll('.dot');
let current = 0;

function showSlide(index) {
    slides[current].classList.remove('active');
    dots[current].classList.remove('active-dot');
    current = (index + slides.length) % slides.length;
    slides[current].classList.add('active');
    dots[current].classList.add('active-dot');
}

function showNextSlide() {
    showSlide(current + 1);
}

function showPrevSlide() {
    showSlide(current - 1);
}

document.querySelector('.next-btn').addEventListener('click', showNextSlide);
document.querySelector('.prev-btn').addEventListener('click', showPrevSlide);


setInterval(showNextSlide, 2000);
// -----------------------------------------------------------------------------------

const slider = document.querySelector('.needs-slider');
const prevBtn = document.querySelector('.prev-btn');
const nextBtn = document.querySelector('.next-btn');

prevBtn.addEventListener('click', () => {
    slider.scrollBy({ left: -200, behavior: 'smooth' });
});

nextBtn.addEventListener('click', () => {
    slider.scrollBy({ left: 200, behavior: 'smooth' });
});
// ----------------------------------------------------------------------------------


function scrollCarousel(button, direction) {
    const carousel = button.closest('.carousel-wrapper, .new-wrapper').querySelector('.bestsellers-container, .new-container');
    const scrollAmount = 250;
    carousel.scrollBy({
        left: direction * scrollAmount,
        behavior: 'smooth'
    });
}

function scrollCarousel(button, direction) {
    const carousel = button.closest('.carousel-wrapper, .new-wrapper').querySelector('.bestsellers-container, .new-container');
    const scrollAmount = 250;
    carousel.scrollBy({ left: direction * scrollAmount, behavior: 'smooth' });
}