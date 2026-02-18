let red_light = document.getElementById("red");
console.log(red_light);
let yellow_light = document.getElementById("yellow");
let green_light = document.getElementById("green");

function red() {
  red_light.style.backgroundColor = "red";
  console.log(red_light);
  yellow_light.style.backgroundColor = "black";
  green_light.style.backgroundColor = "black";
}

function ready() {
  yellow_light.style.backgroundColor = "yellow";
  red_light.style.backgroundColor = "black";
  green_light.style.backgroundColor = "black";
}

function go() {
  green_light.style.backgroundColor = "green";
  red_light.style.backgroundColor = "black";
  yellow_light.style.backgroundColor = "black";
}
