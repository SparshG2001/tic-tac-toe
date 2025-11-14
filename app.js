let boxes=document.querySelectorAll(".box")
let msg=document.querySelector(".msg")
let msgcantainer=document.querySelector(".msg-cantainer")
let newgame=document.querySelector(".newgame")
let Reset=document.querySelector(".resetbtn")
let turn0=true;
const winpattern =[
[0,1,2],
[3,4,5],
[6,7,8],
[0,3,6],
[1,4,7],
[2,5,8],
[0,4,8],
[2,4,6],
]
const resetgame=() =>{
    turn0=true;
    enableboxes();
    msgcantainer.classList.add("hide")
}
boxes.forEach( (box) =>{
    box.addEventListener("click",()=>{
        console.log("box was clicked")
        if(turn0)
        {
            box.innerHTML="0"
            turn0=false;
        }
        else{
            box.innerHTML="X"
            turn0=true;
        }
        box.disabled=true;
        winnercheck();

    });
});
const disableboxes=() =>{
for(let box of boxes){
    box.disabled=true;
}
} 
const enableboxes=() =>{
for(let box of boxes){
    box.disabled=false;
    box.innerHTML="";
}
} 
const showwinner=(winner) =>{
    msg.innerHTML=`congratulation, winner is ${winner}`;
    msgcantainer.classList.remove("hide")
    disableboxes();
}

const winnercheck=() =>{
    for(let pattern of winpattern){
        let pos1val=boxes[pattern[0]].innerHTML
        let pos2val=boxes[pattern[1]].innerHTML
        let pos3val=boxes[pattern[2]].innerHTML
        if(pos1val!=""&&pos2val!=""&&pos3val!=""){
            if(pos1val===pos2val&&pos1val==pos3val){
                console.log("winner",pos1val)
                showwinner(pos1val);
            }
        }
    }
}
newgame.addEventListener("click",resetgame)
Reset.addEventListener("click",resetgame)