const counters = document.querySelectorAll('.counter');

counters.forEach(counter => {
    let start = 0;
    const end = parseInt(counter.dataset.target);

    const updateCounter = () => {
        if (start < end) {
            start += Math.ceil(end / 100);
            counter.textContent = start;
            setTimeout(updateCounter, 20);
        } else {
            counter.textContent = end + "+";
        }
    };

    updateCounter();
});
document.querySelectorAll('a[href^="#"]').forEach(link => {
    link.addEventListener('click', function(e) {
        e.preventDefault();

        document.querySelector(this.getAttribute('href'))
            .scrollIntoView({
                behavior: 'smooth'
            });
    });
});