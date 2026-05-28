function scrambleTextName(elementId, duration = 2000, charset = "£]à[{}@#$%&") {
  const title = document.getElementById(elementId);
  const originalText = "Amanitaa";
  let iteration = 0;
  const step = originalText.length / (duration / 30); // vitesse

  const interval = setInterval(() => {
    title.innerText = originalText
      .split("")
      .map((letter, index) => {
        if(index < iteration) return originalText[index];
        return charset[Math.floor(Math.random() * charset.length)];
      })
      .join("");

    iteration += step;
    if(iteration >= originalText.length) clearInterval(interval);
  }, 30);
}
function show(elementID){
    const ID = document.getElementById(elementID);
    ID.style.visibility = "visible";
}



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