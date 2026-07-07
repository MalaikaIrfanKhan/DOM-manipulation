const button = document.querySelector(".changeTextButton");
const paragraph = document.querySelector(".textToChange");

button.addEventListener("click", function () {

  paragraph.textContent = "Changes Successfull !";

  paragraph.style.color = "red";
  paragraph.style.fontSize = "20px";
  paragraph.style.fontWeight = "bold";
});
