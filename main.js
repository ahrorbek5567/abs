window.addEventListener('keypress',(e)=>{
    if(e.code=='KeyB'){
        playB();
    }else if(e.code=='KeyC'){
        playC();
    }else if(e.code=='KeyD'){
        playD();
    }else if(e.code=='KeyE'){
        playE();
    }else if(e.code=='KeyF'){
        playF();
    }
});

let playB = () => new Audio("B.mp3").play();
let playC = () => new Audio("C.mp3").play();
let playD = () => new Audio("D.mp3").play();
let playE = () => new Audio("E.mp3").play();
let playF = () => new Audio("F.mp3").play();