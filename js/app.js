const screens=[...document.querySelectorAll(".screen")];
const showScreen=id=>{screens.forEach(s=>s.classList.toggle("active",s.id===id));window.scrollTo({top:0,behavior:"smooth"});};
document.getElementById("homeBtn").addEventListener("click",e=>{e.preventDefault();showScreen("welcome");});
document.getElementById("startBtn").addEventListener("click",()=>showScreen("quiz"));

const answers=[...document.querySelectorAll(".answer")];let quizDone=false;
answers.forEach(btn=>btn.addEventListener("click",()=>{
 if(quizDone)return;quizDone=true;answers.forEach(a=>a.disabled=true);btn.classList.add("selected");
 document.getElementById("quizFeedback").textContent="¡Esa elección suena genial! Stitch aprueba tu plan. 💙";
 setTimeout(()=>showScreen("hearts"),1100);
}));

const tiles=[...document.querySelectorAll(".tile")];let winningTiles=new Set(),found=0;
function setWinners(){winningTiles.clear();while(winningTiles.size<3)winningTiles.add(Math.floor(Math.random()*tiles.length));}
function updateCounter(){document.getElementById("heartCounter").textContent=`${found} de 3 corazones encontrados`;document.getElementById("progressBar").style.width=`${found/3*100}%`;}
setWinners();
tiles.forEach((tile,i)=>tile.addEventListener("click",()=>{
 if(tile.disabled)return;tile.disabled=true;
 if(winningTiles.has(i)){tile.textContent="💙";tile.classList.add("found");found++;document.getElementById("gameFeedback").textContent="¡Lo encontraste! Stitch está feliz. 🌺";}
 else{tile.textContent="✨";tile.classList.add("empty");document.getElementById("gameFeedback").textContent="¡Casi! Sigue buscando, Nicole.";}
 updateCounter();
 if(found===3){document.getElementById("gameFeedback").textContent="¡Misión cumplida! Eres una experta encontrando corazones. 💙";setTimeout(()=>showScreen("gallery"),1200);}
}));
document.getElementById("complimentBtn").addEventListener("click",()=>showScreen("compliments"));
const compliments=[
 "Nicole, tienes una forma muy bonita de hacer especiales los momentos sencillos. 💙",
 "Nunca subestimes lo mucho que puede alegrar el día tu sonrisa. 🌺",
 "Mereces días tranquilos, sueños grandes y muchísimas razones para reír. ✨",
 "Que nunca te falten personas que te quieran ver feliz. 🌈",
 "Eres única, y eso es algo que vale la pena celebrar. 💗",
 "Ojalá hoy encuentres algo pequeño que te haga sonreír."
];
let last=-1;
function newCompliment(){let n;do{n=Math.floor(Math.random()*compliments.length)}while(n===last);last=n;document.getElementById("complimentText").textContent=compliments[n];}
document.getElementById("newCompliment").addEventListener("click",newCompliment);
document.getElementById("surpriseBtn").addEventListener("click",()=>showScreen("surprise"));
const gift=document.getElementById("giftBtn");
gift.addEventListener("click",()=>{gift.classList.add("opened");gift.textContent="🎉";gift.insertAdjacentHTML("beforeend","<span>¡SORPRESA!</span>");document.getElementById("giftResult").hidden=false;gift.disabled=true;});
document.getElementById("letterBtn").addEventListener("click",()=>showScreen("letter"));
const envelope=document.getElementById("envelope");
function openLetter(){envelope.classList.add("open");document.getElementById("letterMessage").hidden=false;document.getElementById("letterHint").textContent="Un pequeño mensaje, escrito especialmente para ti. 💙";}
envelope.addEventListener("click",openLetter);
envelope.addEventListener("keydown",e=>{if(e.key==="Enter"||e.key===" "){e.preventDefault();openLetter();}});
function reset(){
 quizDone=false;answers.forEach(a=>{a.disabled=false;a.classList.remove("selected")});document.getElementById("quizFeedback").textContent="";
 found=0;setWinners();tiles.forEach(t=>{t.disabled=false;t.textContent="🐚";t.classList.remove("found","empty")});
 document.getElementById("gameFeedback").textContent="";updateCounter();last=-1;newCompliment();
 gift.disabled=false;gift.classList.remove("opened");gift.innerHTML='🎁<span>TOCA PARA ABRIR</span>';document.getElementById("giftResult").hidden=true;
 envelope.classList.remove("open");document.getElementById("letterMessage").hidden=true;document.getElementById("letterHint").textContent="Toca el sobre para abrirlo.";showScreen("welcome");
}
document.getElementById("restartBtn").addEventListener("click",reset);
function bubbles(){const root=document.getElementById("bubbles");for(let i=0;i<24;i++){const b=document.createElement("span");b.className="bubble";const size=8+Math.random()*25;b.style.width=size+"px";b.style.height=size+"px";b.style.left=Math.random()*100+"%";b.style.animationDuration=(9+Math.random()*13)+"s";b.style.animationDelay=(-Math.random()*18)+"s";root.appendChild(b);}}
bubbles();newCompliment();updateCounter();
