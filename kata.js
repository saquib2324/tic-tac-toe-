let boxes=document.querySelectorAll(".box");
let restbtn=document.querySelector(".reset-btn");
let newBtn=document.querySelector(".new-button");
let winmsj=document.querySelector("#msg");
let newContainer=document.querySelector(".msj-container");
let hide=document.querySelector(".hide");

let turnO=true;

const winP=[          //possible wins
    [0,1,2],
    [0,4,8],
    [0,3,6],
    [1,4,7],
    [2,5,8],
    [2,4,6],
    [3,4,5],
    [6,7,8]
];

const newwGame = () => {       //reset game
    turnO=true;
    anableGame();
    newContainer.classList.add("hide");

    
}


boxes.forEach((box)=>{  // main box start

 box.addEventListener("click",()=>{

    console.log("you pressed that button");
   if(turnO){
    box.innerText="O";
    turnO=false;
    box.style.color="green";

   }
    else{
        box.innerText="X";
         box.style.color="blue";

        turnO=true;
    }
    box.disabled=true;

    cW();
});                        //main box end

});
const disableGame=()=>{   // disable game 
   for(let box of boxes){
    box.disabled=true;

   }
}
      
    const  anableGame=()=>{     //enable game
   for(let box of boxes){
    box.disabled=false;
    box.innerText="";

   }
}                


const showWinner=(winner)=>{                             // show winner
    winmsj.innerText=`Congradulation! The winner is ${winner}.`;
    newContainer.classList.remove("hide");
disableGame();




}

const cW=()=>{                     //check winner
    for(pattern of winP){
        let val1 =boxes[pattern[0]].innerText;
        let val2 =boxes[pattern[1]].innerText;
        let val3 =boxes[pattern[2]].innerText;
        
        if(val1!=""&& val2!="" && val3!=""){
            if(val1===val2 && val2===val3 && val3===val1){
                console.log("Winner",val1);
                showWinner(val1);


            }
        }
    }


}

newBtn.addEventListener("click",newwGame);
restbtn.addEventListener("click",newwGame);