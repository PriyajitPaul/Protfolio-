const texts=[
    "FRONT-END DEVOLOPER",
    "WEB DEVOLOPER",
    "YOUTUBER"
]
let speed = 100;
const textElements = document.querySelector(".typewriter-text");

let textindex = 0;
let charcterindex = 0;

function typewriter(){
    if(charcterindex < texts[textindex].length){
        textElements.innerHTML += texts[textindex].charAt(charcterindex)
        charcterindex++;
        setTimeout(typewriter,speed)
    }
    else{
        setTimeout(eraseText,1000)
    }
}

function eraseText(){
    if(textElements.innerHTML.length > 0){
        textElements.innerHTML=textElements.innerHTML.slice(0,-1)
        setTimeout(eraseText,50)
    }
    else{
        textindex=(textindex + 1)% texts.length;
        charcterindex=0;
        setTimeout(typewriter,500)
    }
}
window.onload=typewriter