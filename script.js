const question = document.querySelector(".click-event");
const btn1 = document.getElementById("btn1"); // Großes B
const btn2 = document.getElementById("btn2");
const btn3 = document.getElementById("btn3");
const answer = document.querySelector("p");
const mousemove = document.querySelector(".mousemove");
btn1.addEventListener("click", () => {
  answer.classList.toggle("show");
  answer.style.background = "red";
});
btn2.addEventListener("click", () => {
  answer.classList.toggle("show");
  answer.style.background = "green";
});
btn3.addEventListener("click", () => {
  answer.classList.toggle("show");
  answer.style.background = "red";
});
window.addEventListener("mousemove", (e) => {
  mousemove.style.left = e.pageX + "px";
  mousemove.style.top = e.pageY + "px";
});
window.addEventListener("mousedown", () => {
  mousemove.style.background = "red";
  mousemove.style.transform = "scale(2) translate(-25%,-25%)";
});
window.addEventListener("mouseup", () => {
  mousemove.style.background = "teal";
  mousemove.style.transform = "scale(1) translate(-50%,-50%)";
});
question.addEventListener("mouseenter", () => {
  question.style.background = "rgba(0,0,0,0.6)";
});
question.addEventListener("mouseout", () => {
  question.style.background = "pink";
  question.style.color = "black";
});
answer.addEventListener("mouseover",() => {
    answer.style.transform = "rotate(2deg)";
})

