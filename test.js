const mainTitle = document.querySelector(".main-title");
mainTitle.style.color = "red";

// Ex 3 Changer la taille d'écriture du lien "infos pratique"

const infosPratiques = document.querySelector("#infos");

infoPratiques.style.fontSize = "1px";

//EXO

//exo 4
// Quand je clique sur le boutton "Allumer la scene"
// -> Le background de l'élement HTML avec la classe ".platine"
//

const button = document.querySelector(".interrupteur");

button.addEventListener("click", () => {
  console.log("ok pour le click");
});

//exo
const scene = document.querySelector;
("#scene");
console.log(scene);

// 2  créer une variable "interrupteur" qui selectionne dans le DOM
// l'élement qui a l'id "#interrupteur"
let interrupteur = document.querySelector("#interrupteur");
console.log(interrupteur);

// 3 créer une variable "texte" ui selectionne dans le DOM
// l'élement qui a l'id "#libelle-scene"
let texte = document.querySelector("#libelle-scene");
console.log(texte);
// 4 Créer un ecouteur de type "click" sur l'element "interrupteur"

interrupteur.addEventListener("click", () => {
  console.log("j'ai été clqué");

  scene.classList.add("allumee");
});

// 5 Ajouter la classe "allumee" à l'élement "scene"
