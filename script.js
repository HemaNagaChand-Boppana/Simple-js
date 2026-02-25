const msg = document.getElementsByTagName('h1')[0]
const greet_button = document.getElementById('greet-button')

greet_button.addEventListener("click",()=>{
    const name = document.getElementById('input-bx').value;
    if(name!="")
    msg.innerText = "Hello, "+name+"!";
})

const red = document.getElementById("red");
const blue = document.getElementById("blue");
const green = document.getElementById("green");
const yellow = document.getElementById("yellow");

red.addEventListener("click",()=>{
    red.classList.toggle('set-red');
})

blue.addEventListener("click",()=>{
    blue.classList.toggle('set-blue');
})

green.addEventListener("click",()=>{
    green.classList.toggle('set-green');
})

yellow.addEventListener("click",()=>{
    yellow.classList.toggle('set-yellow');

})
