let size = parseInt(prompt("Choisissez la taille de la grille (max 100)"));

        if (size > 100) {
            size = 100
        }

const grille = document.querySelector(".grille")
const resetBtn = document.querySelector(".reset")

creerGrille();

resetBtn.addEventListener("click", () => {
    grille.innerHTML = "";

    creerGrille();
});

function creerGrille() {

    const tailleCase = 960 / size;
    grille.style.gridTemplateColumns = `repeat(${size}, ${tailleCase}px)`;
    for (let i = 0; i < size * size; i++) {
        const uneCase = document.createElement("div");
        grille.appendChild(uneCase);
        uneCase.style.width = tailleCase + "px";
        uneCase.style.height = tailleCase + "px";

        uneCase.addEventListener("mouseover", () => {
            uneCase.style.backgroundColor = "black";

            
        });
    }
}



