function showMessage(){

let msg = document.getElementById("message")

msg.classList.add("show")

confetti()

}

function confetti(){

for(let i=0;i<80;i++){

let el = document.createElement("div")

el.style.position="fixed"
el.style.width="8px"
el.style.height="8px"
el.style.background="hsl("+Math.random()*360+",100%,50%)"

el.style.left=Math.random()*100+"%"
el.style.top="-10px"

el.style.borderRadius="50%"
el.style.zIndex="999"

document.body.appendChild(el)

let fall = setInterval(()=>{

let top = parseFloat(el.style.top)

if(top>100){
clearInterval(fall)
el.remove()
}

el.style.top = top + 1 + "%"
},20)

}

}