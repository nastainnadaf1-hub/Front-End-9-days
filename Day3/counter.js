let value=document.getElementById("counter");
console.log(value);

let count=0;

function increment(){
    count=count+1;
    value.textContent=count;
}
function decrement(){
    count=count-1;
    value.textContent=count;
}
function reset(){
    value.textContent=0;
}
