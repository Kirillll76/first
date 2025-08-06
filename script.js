


const h1 = document.querySelector("h1");
const button = document.querySelector("button");
const counter = document.getElementById("counter");

button.addEventListener("click", () => {
    const value = counter.textContent;
    counter.innerText = Number(value) + 1;
})