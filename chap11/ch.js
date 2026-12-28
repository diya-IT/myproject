'use strict';


const display = document.getElementById("display");
let timer = null;
let startime = 0;
let elapsedtime =0;
let isRunning = false;
function start(){
      if(!isRunning){
         startime = Date.now() - elapsedtime;
         timer = setInterval(update,10);
         console.log(timer);
         isRunning = true;
      }
}
function stop(){
     
}
function reset(){
     
}

function update(){
    const currentTime = Date.now();
    elapsedtime = currentTime - startime;
    let hours = Math.floor(elapsedtime / (1000*60*60)); 
    let minutes = Math.floor(elapsedtime /(100*60) % 60);
    let seconds = Math.floor(elapsedtime / 1000%60);
    let milliseconds = Math.floor(elapsedtime% 1000/10);
    display.textContent = `${hours}:${minutes}:${seconds}:${milliseconds}`;
}


