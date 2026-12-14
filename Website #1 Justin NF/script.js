const btn = document.querySelector(".imOKBtn");
const box = document.getElementById("mainpart");

btn.addEventListener('click', () => {
    box.classList.remove("hidden");
    btn.classList.add("hidden");
});
