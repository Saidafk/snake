// ⚠️ EXERCICE STAGIAIRE ⚠️
// Le code fonctionne MAIS :
// - l'indentation est mauvaise
// - les noms de variables ne sont pas adaptés
// 👉 À corriger et améliorer
//
// 📍 MDN — JavaScript guide (variables & conventions de nommage)
// https://developer.mozilla.org/fr/docs/Web/JavaScript/Guide
//
// 📍 MDN — Guide de style et conventions
// https://developer.mozilla.org/fr/docs/Mozilla/Developer_guide/Introduction

(function(){

const trucCanvas=document.createElement("canvas")
trucCanvas.width=400
trucCanvas.height=400
trucCanvas.style.background="#000"
document.body.appendChild(trucCanvas)

let contexte=trucCanvas.getContext("2d")

var tailleCase=20
let tableauSerpent=[{positionX:10*tailleCase,positionY:10*tailleCase}]
let trucANourrir={positionX:Math.floor(Math.random()*20)*tailleCase,
positionY:Math.floor(Math.random()*20)*tailleCase}

var sensActuel="DROITE"
let nombrePoint=0

document.addEventListener("keydown",function(evenement){
if(evenement.key=="ArrowUp"&&sensActuel!="BAS")sensActuel="HAUT"
else if(evenement.key=="ArrowDown"&&sensActuel!="HAUT")sensActuel="BAS"
else if(evenement.key=="ArrowLeft"&&sensActuel!="DROITE")sensActuel="GAUCHE"
else if(evenement.key=="ArrowRight"&&sensActuel!="GAUCHE")sensActuel="DROITE"
})

function fonctionPrincipale(){
contexte.clearRect(0,0,trucCanvas.width,trucCanvas.height)

tableauSerpent.forEach(function(element,i){
contexte.fillStyle=i==0?"lime":"green"
contexte.fillRect(element.positionX,element.positionY,tailleCase,tailleCase)
})

contexte.fillStyle="red"
contexte.fillRect(trucANourrir.positionX,trucANourrir.positionY,tailleCase,tailleCase)

let teteSerpent={positionX:tableauSerpent[0].positionX,positionY:tableauSerpent[0].positionY}

if(sensActuel=="HAUT")teteSerpent.positionY-=tailleCase
if(sensActuel=="BAS")teteSerpent.positionY+=tailleCase
if(sensActuel=="GAUCHE")teteSerpent.positionX-=tailleCase
if(sensActuel=="DROITE")teteSerpent.positionX+=tailleCase

if(teteSerpent.positionX==trucANourrir.positionX&&teteSerpent.positionY==trucANourrir.positionY){
nombrePoint++
trucANourrir={positionX:Math.floor(Math.random()*20)*tailleCase,
positionY:Math.floor(Math.random()*20)*tailleCase}
}else{
tableauSerpent.pop()
}

if(
teteSerpent.positionX<0||
teteSerpent.positionY<0||
teteSerpent.positionX>=trucCanvas.width||
teteSerpent.positionY>=trucCanvas.height||
tableauSerpent.some(function(bout){
return bout.positionX==teteSerpent.positionX&&bout.positionY==teteSerpent.positionY
})
){
clearInterval(boucleJeu)
alert("Perdu ! Score : "+nombrePoint)
}

tableauSerpent.unshift(teteSerpent)
}

let boucleJeu=setInterval(fonctionPrincipale,100)

})()
