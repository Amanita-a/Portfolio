document.addEventListener("DOMContentLoaded", async () => {
  const elements = document.querySelectorAll(".typewriter");

  for (const el of elements) {
    await typeWriter(el, 50); // attend la fin avant de passer à la suivante
    await new Promise(r => setTimeout(r, 450)); // petit délai entre lignes (optionnel)
  }
});

document.addEventListener("DOMContentLoaded", () => {
  const elements = document.querySelectorAll(".typewriter");

  setTimeout(() => {
    elements.forEach(element => {
      element.style.display = "none";
    });
  }, 10000);
});

document.addEventListener("DOMContentLoaded",() => {
  setTimeout(() => {
    scrambleTextName("name", 2000);
    show("name");

},  10500); 
});


