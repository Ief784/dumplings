"use strict";

let copyFailureNotified = false;
const copyTip = "点击复制";
const copyFailureTip = "点击复制不可用，请手动复制"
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
document.addEventListener("click", (e) => {
    if (copyFailureNotified) {
        return;
    }
    const el = e.target.closest(".copyable");
    if (!el) {
        return;
    }
    const text = el.dataset.copy ?? el.textContent.trim();
    navigator.clipboard.writeText(text).then(() => {
        alert(`复制成功：${text}`);
    }).catch(() => {
        copyFailureNotified = true;
        alert("复制失败，请手动复制\n为避免反复打断，后续复制失败不再弹窗");
    });
});
document.addEventListener("pointerover", (e) => {
    const el = e.target.closest(".copyable");
    if (!el) {
        return;
    }
    if (copyFailureNotified && ["", copyTip].includes(el.title)) {
        el.title = copyFailureTip;
    }
    if (!el.title) {
        el.title = copyTip;
    }
});
