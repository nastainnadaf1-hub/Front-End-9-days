let h1tag = document.getElementById("door-status");
console.log(h1tag);

function push() {
  h1tag.textContent ="Door is open";
}

function pull() {
  h1tag.textContent = "Door is closee....";
}
