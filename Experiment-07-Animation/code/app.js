const revealIO = new IntersectionObserver((items) => {
    items.forEach((item) => {
        if (item.isIntersecting) {
            item.target.classList.add("shown");
            revealIO.unobserve(item.target);
        }
    });
}, { threshold: 0.1 });

document.querySelectorAll(".watch-reveal").forEach((node) => {
    revealIO.observe(node);
});
