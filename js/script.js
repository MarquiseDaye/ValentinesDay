const buttonYes = document.querySelector(".button-yes");
const buttonNo = document.querySelector(".button-no");

const moveNoButton = () => {
  var x = Math.random() * (window.innerWidth - buttonNo.offsetWidth);
  var y = Math.random() * (window.innerHeight - buttonNo.offsetHeight);

  buttonNo.style.position = "absolute";
  buttonNo.style.left = `${x}px`;
  buttonNo.style.top = `${y}px`;
};

buttonYes.addEventListener("click", () => {
  question.textContent = "Yessss I knew you would say yes";
});

buttonNo.addEventListener("click", moveNoButton);
buttonNo.addEventListener("mouseover", moveNoButton);
