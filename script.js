const reveals = document.querySelectorAll('.reveal');

window.addEventListener('scroll', () => {
    reveals.forEach((el) => {
        const top = el.getBoundingClientRect().top;
        const triggerPoint = window.innerHeight * 0.85;

        if (top < triggerPoint) {
            el.classList.add('active');
        }
    });
});
