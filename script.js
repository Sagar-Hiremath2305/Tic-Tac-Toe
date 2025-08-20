let turn ="X"
let gameover=false;

//change turn
const changeTurn=()=>{
    return turn === "X" ?"O":"X" 
}


// check for win
const checkwin=()=>{
    let boxtext=document.getElementsByClassName('box')
     let wins=[
        [0,1,2],
        [3,4,5],
        [6,7,8],
        [0,3,6],
        [1,4,7],
        [2,5,8],
        [0,4,8],
        [2,4,6]
     ]

    wins.forEach(e =>{
        if((boxtext[e[0]].innerText===boxtext[e[1]].innerText) && (boxtext[e[1]].innerText===boxtext[e[2]].innerText) && boxtext[e[0]].innerText!== ""){
             document.querySelector('.info').innerText= boxtext[e[0]].innerText+ " won the game.";
             document.getElementById('imgbox').style.width='200px';
             
             return true;
     }
    })

    return false;
}

// logic


let boxes=document.getElementsByClassName("box");




Array.from(boxes).forEach(element=>{
    
    
    let boxtext=document.querySelector('.text');
    
    element.addEventListener('click',()=>{
        if(element.innerText==='' && !gameover){
            element.innerText=turn;
            turn=changeTurn();
            gameover=checkwin();
            turning.innerText=turn;
            
            
        }
    })
    
})

//reset

let reset=document.getElementById('reset');

reset.addEventListener('click',()=>{
    let boxs=document.getElementsByClassName("box");

    Array.from(boxs).forEach(e =>{
        e.innerText="";
    })
    turn ="X";
    turning.innerText=turn;

    document.getElementById('imgbox').style.width='0';
    document.querySelector('.info').innerText="";
    gameover=false;
});



