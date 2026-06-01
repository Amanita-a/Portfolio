//affichage lettre par lettre du boot
document.addEventListener("DOMContentLoaded", async () => {
  const elements = document.querySelectorAll(".typewriter");

  for (const el of elements) {
    await typeWriter(el, 50);
    await new Promise(r => setTimeout(r, 450));
  }
});

//disparition des éléments du boot
document.addEventListener("DOMContentLoaded", () => {
  const elements = document.querySelectorAll(".typewriter");

  setTimeout(() => {
    elements.forEach(element => {
      element.style.display = "none";
    });
  }, 10000);
});

//apparition du main menu (10500)
document.addEventListener("DOMContentLoaded",() => {
  setTimeout(() => {
    scrambleTextName("name", 2000);
    show("mainMenu");
    inputMenu.focus();

},  10500); 
});

window.addEventListener("load", () => {
  inputMenu.value = ""; // réinitialise la valeur
});

// affichage des divs via l'input du menu
const inputMenu = document.getElementById("inputMainMenu");
let divAfficher = null;
const sectionMainMenu = document.getElementById("mainMenu");
const divCV = document.getElementById("aboutPage");
const divProject = document.getElementById("projectPage");
const divHelp = document.getElementById("contactPage");
const affichageInputMenu = document.getElementById("menuTexteAfficher");



inputMenu.addEventListener("input", () => {
  affichageInputMenu.innerHTML = inputMenu.value + `<span class="cursor">█</span>`;
});
inputMenu.addEventListener("keydown", (e)=> {
  if (e.key === 'Enter') {
    affichageInputMenu.innerHTML = `<span class="cursor">█</span>`;
  }
})





document.addEventListener("click", () => {
  if (inputMenu.offsetParent !== null) {
    inputMenu.focus();
  }
});



    

inputMenu.addEventListener("keydown", (e) => {
  if (e.key === "Enter") {
  const commande = inputMenu.value.toLowerCase().trim();

  switch (commande) {

    case "neofetch":
      divAfficher = 0;
      afficherDiv(divCV, divAfficher);
      break;

    case "project":
      divAfficher = 1;
      afficherDiv(divProject, divAfficher);
      break;

    case "help":
      divAfficher = 2;
      afficherDiv(divHelp, divAfficher);
      break;

    default:
      modificationTexteReponse("Unkown command");
  }

  inputMenu.value = "";
}
});

//Commande exit depuis les différentes divs
const inputSecondaire = document.querySelectorAll(".inputDiv");
document.querySelectorAll(".inputDiv").forEach(input => {
  document.addEventListener("click", () => {
  if (input.offsetParent !== null) {
    input.focus();
  }
});
  input.addEventListener("keydown", (e) => {
    if (e.key === "Enter") {
      const commande = input.value.toLowerCase().trim();

      if (commande === "exit") {
        afficherDiv(sectionMainMenu, null);
      }else{
        modificationTexteReponse("Unknown command");
      }

      input.value = "";
    }
  });
});

const affichageInputDiv = document.querySelectorAll(".divInputTexte");
inputSecondaire.forEach(input => {
  input.addEventListener("input", () => {
    affichageInputDiv.forEach(affichage => {
      input.addEventListener("keydown", (e)=> {
        affichage.innerHTML = input.value + `<span class="cursor">█</span>`;
      });
        affichage.innerHTML = input.value + `<span class="cursor">█</span>`;
    });
  });
});
;
