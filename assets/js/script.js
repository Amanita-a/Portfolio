const chars = "!<>-_\\/[]{}—=+*^?#";

document.querySelectorAll(".scramble").forEach(element => {

  const finalText = element.textContent;

  let iteration = 0;

  const interval = setInterval(() => {

    element.textContent = finalText
      .split("")
      .map((letter, index) => {

        if (index < iteration) {
          return finalText[index];
        }

        return chars[
          Math.floor(Math.random() * chars.length)
        ];

      })
      .join("");

    if (iteration >= finalText.length) {
      clearInterval(interval);
    }

    iteration += 2 / 3;

  }, 10);

});


function typeWriter(element, speed = 60) {
  return new Promise((resolve) => {
    const text = element.textContent;
    element.textContent = "";
    element.style.visibility = "visible";

    let i = 0;

    function type() {
      if (i < text.length) {
        element.textContent += text.charAt(i);
        i++;
        setTimeout(type, speed);
      } else {
        resolve(); // finit l'animation
      }
    }

    type();
  });
}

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
      element.style.visibility = "hidden";
    });
  }, 10000);
});


