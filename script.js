"use strict";

const backToTop = document.getElementsByClassName("back-to-top")[0];


function toggle() {
    if (window.scrollY > 20) {
        backToTop.classList.remove("hidden-by-scroll");
    } else {
        backToTop.classList.add("hidden-by-scroll");
    }
}


toggle();
window.addEventListener("scroll", toggle, { passive: true });
