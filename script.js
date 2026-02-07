document.querySelectorAll('.image-box').forEach(box => {
    let slides = box.querySelectorAll('.slide');
    let index = 0;

    setInterval(() => {
        slides.forEach(s => s.classList.remove('active'));
        slides[index].classList.add('active');
        index = (index + 1) % slides.length;
    }, 3000);
});
