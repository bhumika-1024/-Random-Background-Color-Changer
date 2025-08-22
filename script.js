function getRandomColor() {
  let hex = "0123456789ABCDEF";
  let color = "#";
  for (let i = 0; i < 6; i++) {
    color += hex[Math.floor(Math.random() * 16)];
  }
  return color;
}
let intervalId;
let startColorChange = function(){
   if(!intervalId){
     intervalId = setInterval(bgColor, 1000)
   }
  
    function bgColor() {
    document.querySelector("body").style.backgroundColor = getRandomColor();
}
}

const stopColorChange  = function(){
clearInterval(intervalId)
intervalId = null
}

document.querySelector("#start").addEventListener("click", startColorChange )
document.querySelector("#stop").addEventListener("click", stopColorChange)