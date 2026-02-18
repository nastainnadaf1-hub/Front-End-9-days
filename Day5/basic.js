let h1tag = document.getElementById("main-heading");
console.log(h1tag);

function change() {
  h1tag.textcontent = "good morning";
  h1tag.style.colour = "blue";
  buttontag.classlist.add("xyz");
}
function goback() {
  h1tag.textcontent = "hello world";
  h1tag.style.colour = "#000";
  buttontag.classlist.remove("xyz");
}
