let boxes=document.querySelectorAll(".box");
let resestbtn=document.querySelector("#resestbtn");
let newbtn=document.querySelector("#newbtn");
let msgContainer=document.querySelector(".msg-container");
let msg=document.querySelector("#winner-msg");
let turnO=true;
const win=[
    [0,1,2],
    [0,3,6],
    [0,4,8],
    [1,4,7],
    [2,5,8],
    [2,4,6],
    [3,4,5],
    [6,7,8],
];
const resestGame=()=>{
    turnO=true;
    unabledbtn();    
    msgContainer.classList.add("hide");
};


boxes.forEach((box) =>{
    box.addEventListener("click",()=>{
        if(turnO){
            box.innerText="O";
            turnO=false;
        }else{
            box.innerText="X";
            turnO=true;
        }
        box.disabled=true;
        checkWinner();
    });
});


const disabledbtn=()=>{
    for(let box of boxes){
        box.disabled=true;
    }
};

const unabledbtn=()=>{
    for(let box of boxes){
        box.disabled=false;
        box.innerText="";
    }
};

const showWinner=(winner)=>{
    msg.innerText=`Congragulations, Winner is ${winner}`;
    msgContainer.classList.remove("hide");
    disabledbtn();
};

const checkWinner=()=>{
    for(let pattern of win){
        let pos1val=boxes[pattern[0]].innerText;
        let post2val =boxes[pattern[1]].innerText;
        let pos3val  =boxes[pattern[2]].innerText;

        if(pos1val!=""&& post2val !=""&&pos3val!=""){
            if(pos1val===post2val && post2val===pos3val){
                console.log("winner",pos1val);
                showWinner(pos1val);
            }
        }
    };
};
newbtn.addEventListener("click",resestGame);
resestbtn.addEventListener("click",resestGame);