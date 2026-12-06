
function scrollCarousel(direction) {
    const carousel = document.getElementById("productCarousel");

    carousel.scrollBy({
        left: direction * 250,
        behavior: "smooth"
    });
}
