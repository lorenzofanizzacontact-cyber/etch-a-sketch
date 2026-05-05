let size = parseInt(prompt("Choisissez la taille de la grille (max 100)"));

const grille = document.querySelector(".grille")
const resetBtn = document.querySelector(".reset")

creerGrille();

resetBtn.addEventListener("click", () => {
    grille.innerHTML = "";

    creerGrille();
});

function creerGrille() {
    grille.style.gridTemplateColumns = `repeat(${size}, 50px)`;
    for (let i = 0; i < size * size; i++) {
        const uneCase = document.createElement("div");
        grille.appendChild(uneCase);

        uneCase.addEventListener("mouseover", () => {
            uneCase.style.backgroundColor = "black";
        });
    }
}