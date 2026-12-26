"use strict";

const backToTop = document.getElementsByClassName("back-to-top")[0];


function toggle() {
    if (window.scrollY > 20) {
        backToTop.classList.add('visible');
    } else {
        backToTop.classList.remove('visible');
    }
}


toggle();
window.addEventListener("scroll", toggle, { passive: true });
