const input = document.getElementById("input");
const paswoard = document.getElementById("passwoard");

const formInput = document.getElementsByClassName("input")[0];
const formPW = document.getElementsByClassName("PW")[0];

formInput.addEventListener("mouseenter", function () {
  input.innerText = "masukkan username";
});

formInput.addEventListener("mouseleave", function () {
  input.innerText = "";
});

formPW.addEventListener("mouseenter", function () {
  paswoard.innerText = "masukkan passwoard";
});

formPW.addEventListener("mouseleave", function () {
  paswoard.innerText = "";
});
