let inputValue = document.getElementById("userinputvalueid");
console.log(inputValue);

let status1 = document.getElementById("status10");
console.log(status1);

let randomNumber = Math.ceil(Math.random() * 20);
console.log(randomNumber);

function check() {
  if (inputValue.value == "") {
    alert("please enter any value");
  } else {
    let uservalue = parseInt(inputValue.value);
    if (uservalue === randomNumber) {
      status1.textContent = "status: You are the winner!";
    } else if (uservalue > randomNumber) {
      status1.textContent = "status: you number is large";
    } else if (uservalue < randomNumber) {
      status1.textContent = "status: you number is small";
    }
  }
}
