const cards = document.querySelectorAll(".product");


cards.forEach(card => {


card.addEventListener("mousemove",(e)=>{


let box = card.getBoundingClientRect();


let x = e.clientX - box.left;

let y = e.clientY - box.top;


let centerX = box.width / 2;

let centerY = box.height / 2;


let rotateX = (y-centerY) / 12;

let rotateY = (centerX-x) / 12;


card.style.transform =
`
perspective(700px)
rotateX(${rotateX}deg)
rotateY(${rotateY}deg)
translateY(-8px)
`;

});




card.addEventListener("mouseleave",()=>{


card.style.transform =
`
perspective(700px)
rotateX(0)
rotateY(0)
translateY(0)
`;


});


});



// زر استكشاف

const explore = document.querySelector(".explore");


if(explore){

explore.onclick=()=>{

document.querySelector(".products")
.scrollIntoView({

behavior:"smooth"

});

}

}