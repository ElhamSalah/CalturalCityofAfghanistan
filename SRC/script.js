
document.addEventListener('DOMContentLoaded', function(){
    const slides = Array.from(document.querySelectorAll('.slide'));
    const dots = Array.from(document.querySelectorAll('.dot'));
    const prevBtn = document.querySelector('.carousel-btn.prev');
    const nextBtn = document.querySelector('.carousel-btn.next');
    let current = 0;
    let timer = null;

    function showSlide(n){
        slides.forEach(s => s.classList.remove('active'));
        dots.forEach(d => d.classList.remove('active'));
        slides[n].classList.add('active');
        dots[n].classList.add('active');
        current = n;
    }

    function nextSlide(){
        showSlide((current + 1) % slides.length);
    }
    function prevSlide(){
        showSlide((current - 1 + slides.length) % slides.length);
    }

    nextBtn.addEventListener('click', () => { nextSlide(); resetTimer(); });
    prevBtn.addEventListener('click', () => { prevSlide(); resetTimer(); });
    dots.forEach(dot => {
        dot.addEventListener('click', (e) => {
            const idx = parseInt(e.target.dataset.index, 10);
            showSlide(idx);
            resetTimer();
        });
    });

    function startTimer(){
        timer = setInterval(nextSlide, 5000);
    }
    function resetTimer(){
        clearInterval(timer);
        startTimer();
    }

    showSlide(0);
    startTimer();
});
