document.addEventListener("DOMContentLoaded", () => {
    const rainContainer = document.getElementById("rain-container");
    if (!rainContainer) return;

    const maxDrops = 120; // Nombre maximum de lignes de texte sur l'écran

    function createDrop() {
        const drop = document.createElement("div");
        drop.className = "drop";
        drop.innerText = "I love you";

        // Position horizontale aléatoire sur toute la largeur de l'écran
        const randomX = Math.random() * 98; 
        drop.style.left = `${randomX}%`;

        // Vitesse de chute aléatoire (entre 2.5 et 6 secondes)
        const duration = 2.5 + Math.random() * 3.5;
        drop.style.animationDuration = `${duration}s`;

        // Taille du texte aléatoire pour créer un effet de profondeur
        const size = 11 + Math.random() * 6;
        drop.style.fontSize = `${size}px`;

        // Ajoute un léger flou en arrière-plan pour les textes les plus lents
        if (duration > 4.5) {
            drop.style.filter = "blur(1px)";
            drop.style.opacity = "0.3";
        }

        rainContainer.appendChild(drop);

        // Supprime le texte de l'écran une fois qu'il a fini de tomber
        setTimeout(() => {
            drop.remove();
        }, duration * 1000);
    }

    // 1. Lancement du boost initial au chargement de la page
    for (let i = 0; i < maxDrops; i++) {
        setTimeout(createDrop, Math.random() * 3000);
    }

    // 2. Système de maintien de la tempête en continu
    // Toutes les 50ms, on recompte et on recrée TOUT ce qui a disparu d'un coup
    setInterval(() => {
        const currentDrops = rainContainer.children.length;
        const missingDrops = maxDrops - currentDrops;

        for (let i = 0; i < missingDrops; i++) {
            createDrop();
        }
    }, 50);
});