let title = document.getElementById("title");
let btn1 = document.getElementById("btn1");

btn1.onclick = function() {
  title.textContent = "Новий текст";
  title.style.color = "blue";
  title.style.fontSize = "36px";
};

let input = document.getElementById("name");
let btn2 = document.getElementById("btn2");
let btn3 = document.getElementById("btn3");
let result = document.getElementById("result");

btn2.onclick = function() {
  let name = input.value.trim();
  if (name === "") {
    result.textContent = "Помилка: введіть ім'я!";
    result.style.color = "red";
  } else {
    result.textContent = "Привіт, " + name + "!";
    result.style.color = "green";
  }
};

btn3.onclick = function() {
  input.value = "";
  result.textContent = "";
};