
// ==================================
// INITIALISATION DES ICONES
// ==================================

if (typeof lucide !== "undefined") {
    lucide.createIcons();
}

const animationsReduites = window.matchMedia(
    "(prefers-reduced-motion: reduce)"
).matches;


// ==================================
// ECRAN DE CHARGEMENT
// ==================================

const chargement = document.getElementById("chargement");

setTimeout(function() {

    chargement.classList.add("termine");

}, 1200);


// ==================================
// CONSTELLATIONS ANIMEES
// ==================================

function creerReseau(idSection, idCanvas, nombreParticules, distanceMax) {

    const section = document.getElementById(idSection);
    const canvas = document.getElementById(idCanvas);

    if (!section || !canvas) {
        return;
    }

    const ctx = canvas.getContext("2d");

    if (!ctx) {
        return;
    }

    let particules = [];
    let sectionVisible = true;

    const souris = {
        x: null,
        y: null
    };

    // Position de la souris

    section.addEventListener("mousemove", function(event) {

        const rectangle = canvas.getBoundingClientRect();

        souris.x = event.clientX - rectangle.left;
        souris.y = event.clientY - rectangle.top;

    });

    section.addEventListener("mouseleave", function() {

        souris.x = null;
        souris.y = null;

    });


    // Dimensions du canvas

    function redimensionner() {

        canvas.width = section.clientWidth;
        canvas.height = section.clientHeight;

        particules = [];

        for (let i = 0; i < nombreParticules; i++) {

            particules.push({

                x: Math.random() * canvas.width,
                y: Math.random() * canvas.height,

                vx: (Math.random() - 0.5) * 0.8,
                vy: (Math.random() - 0.5) * 0.8,

                taille: Math.random() * 1.5 + 1

            });

        }

        if (animationsReduites) {
            dessiner();
        }

    }


    // Dessin des particules

    function dessiner() {

        ctx.clearRect(
            0,
            0,
            canvas.width,
            canvas.height
        );

        for (let i = 0; i < particules.length; i++) {

            const p = particules[i];

            if (!animationsReduites) {

                p.x += p.vx;
                p.y += p.vy;

                if (p.x <= 0 || p.x >= canvas.width) {
                    p.vx *= -1;
                }

                if (p.y <= 0 || p.y >= canvas.height) {
                    p.vy *= -1;
                }

                p.x = Math.max(
                    0,
                    Math.min(canvas.width, p.x)
                );

                p.y = Math.max(
                    0,
                    Math.min(canvas.height, p.y)
                );

            }


            // Points lumineux

            ctx.beginPath();

            ctx.arc(
                p.x,
                p.y,
                p.taille,
                0,
                Math.PI * 2
            );

            ctx.fillStyle = "#c084fc";
            ctx.shadowBlur = 12;
            ctx.shadowColor = "#a855f7";

            ctx.fill();

            ctx.shadowBlur = 0;


            // Connexions entre les particules

            for (let j = i + 1; j < particules.length; j++) {

                const autre = particules[j];

                const distance = Math.hypot(
                    p.x - autre.x,
                    p.y - autre.y
                );

                if (distance < distanceMax) {

                    const opacite =
                        (1 - distance / distanceMax) * 0.6;

                    ctx.beginPath();

                    ctx.moveTo(p.x, p.y);
                    ctx.lineTo(autre.x, autre.y);

                    ctx.strokeStyle =
                        "rgba(168, 85, 247, " + opacite + ")";

                    ctx.lineWidth = 1;

                    ctx.stroke();

                }

            }


            // Interaction avec la souris

            if (!animationsReduites && souris.x !== null) {

                const distanceSouris = Math.hypot(
                    p.x - souris.x,
                    p.y - souris.y
                );

                if (distanceSouris < 180) {

                    const opacite =
                        (1 - distanceSouris / 180) * 0.8;

                    ctx.beginPath();

                    ctx.moveTo(p.x, p.y);

                    ctx.lineTo(
                        souris.x,
                        souris.y
                    );

                    ctx.strokeStyle =
                        "rgba(192, 132, 252, " + opacite + ")";

                    ctx.stroke();

                }

            }

        }

    }


    // Animation

    function animer() {

        if (sectionVisible && !document.hidden) {
            dessiner();
        }

        requestAnimationFrame(animer);

    }


    // Optimisation des animations

    if ("IntersectionObserver" in window) {

        const observation = new IntersectionObserver(
            function(elements) {

                sectionVisible = elements[0].isIntersecting;

            }
        );

        observation.observe(section);

    }


    window.addEventListener("resize", redimensionner);

    if ("ResizeObserver" in window) {

        const observationTaille = new ResizeObserver(
            redimensionner
        );

        observationTaille.observe(section);

    }

    redimensionner();

    if (!animationsReduites) {
        animer();
    }

}


// Constellations de l'accueil

creerReseau("accueil", "reseau", 100, 140);


// Constellations du CV

creerReseau("cv", "reseau-cv", 200, 150);


// ==================================
// EFFET DE TEXTE AUTOMATIQUE
// ==================================

const phrasesPortfolio = [

    "Étudiant en BTS SIO",

    "Passionné d'informatique",

    "Passionné de cybersécurité",

    "Futur professionnel de l'informatique"

];

const texteDynamique =
    document.getElementById("texte-dynamique");

let phraseActuelle = 0;
let lettreActuelle = 0;
let effacement = false;

function ecrireTexte() {

    const phrase = phrasesPortfolio[phraseActuelle];

    texteDynamique.textContent =
        phrase.substring(0, lettreActuelle);

    if (!effacement) {

        if (lettreActuelle < phrase.length) {

            lettreActuelle++;

            setTimeout(ecrireTexte, 80);

        } else {

            effacement = true;

            setTimeout(ecrireTexte, 2000);

        }

    } else {

        if (lettreActuelle > 0) {

            lettreActuelle--;

            setTimeout(ecrireTexte, 40);

        } else {

            effacement = false;

            phraseActuelle =
                (phraseActuelle + 1) %
                phrasesPortfolio.length;

            setTimeout(ecrireTexte, 300);

        }

    }

}

if (!animationsReduites) {
    ecrireTexte();
}


// ==================================
// HALO LUMINEUX DE LA SOURIS
// ==================================

const haloSouris =
    document.getElementById("halo-souris");

if (!animationsReduites &&
    window.matchMedia("(pointer: fine)").matches) {

    document.addEventListener("mousemove", function(event) {

        haloSouris.style.left = event.clientX + "px";
        haloSouris.style.top = event.clientY + "px";
        haloSouris.style.opacity = "1";

    });

    document.addEventListener("mouseleave", function() {

        haloSouris.style.opacity = "0";

    });

}


// ==================================
// BARRE DE PROGRESSION
// ==================================

const barreProgression =
    document.getElementById("progression-page");

const boutonRetour =
    document.getElementById("retour-haut");

function actualiserProgression() {

    const hauteurTotale =
        document.documentElement.scrollHeight -
        window.innerHeight;

    const progression = hauteurTotale > 0
        ? window.scrollY / hauteurTotale * 100
        : 0;

    barreProgression.style.width =
        Math.max(0, Math.min(100, progression)) + "%";

    if (window.scrollY > 400) {

        boutonRetour.classList.add("visible");

    } else {

        boutonRetour.classList.remove("visible");

    }

}

window.addEventListener(
    "scroll",
    actualiserProgression
);

window.addEventListener(
    "resize",
    actualiserProgression
);

window.addEventListener(
    "load",
    actualiserProgression
);

actualiserProgression();


// ==================================
// BOUTON RETOUR EN HAUT
// ==================================

boutonRetour.addEventListener("click", function() {

    window.scrollTo({

        top: 0,

        behavior: animationsReduites
            ? "auto"
            : "smooth"

    });

});


// ==================================
// TERMINAL INFORMATIQUE ANIME
// ==================================

const terminalTexte =
    document.getElementById("terminal-texte");

const commandesTerminal =
`enzo@portfolio:~$ whoami
Enzo Lieffroy

enzo@portfolio:~$ formation
BTS SIO - Première année

enzo@portfolio:~$ competences
HTML | CSS | C# | Linux | SQL | Réseaux

enzo@portfolio:~$ objectif
Spécialisation en cybersécurité

enzo@portfolio:~$ cv
Curriculum vitae disponible.

[OK] System initialized.

enzo@portfolio:~$ █`;

let positionTerminal = 0;

function animerTerminal() {

    if (positionTerminal < commandesTerminal.length) {

        terminalTexte.textContent +=
            commandesTerminal.charAt(positionTerminal);

        positionTerminal++;

        setTimeout(animerTerminal, 25);

    }

}

if (animationsReduites ||
    !("IntersectionObserver" in window)) {

    terminalTexte.textContent = commandesTerminal;

} else {

    const observationTerminal =
        new IntersectionObserver(function(elements) {

            elements.forEach(function(element) {

                if (element.isIntersecting) {

                    animerTerminal();

                    observationTerminal.unobserve(
                        element.target
                    );

                }

            });

        });

    observationTerminal.observe(
        document.querySelector(".terminal")
    );

}


// ==================================
// APPARITION PROGRESSIVE
// ==================================

const sectionsAnimees = document.querySelectorAll(

    "#presentation, #parcours, #cv, #competences, " +
    "#projets, #veille, #contact"

);

if (!animationsReduites &&
    "IntersectionObserver" in window) {

    const observationSections =
        new IntersectionObserver(function(elements) {

            elements.forEach(function(element) {

                if (element.isIntersecting) {

                    element.target.classList.add("visible");

                    observationSections.unobserve(
                        element.target
                    );

                }

            });

        }, {

            threshold: 0.05

        });

    sectionsAnimees.forEach(function(section) {

        section.classList.add("apparition");

        observationSections.observe(section);

    });

}


// ==================================
// INDICATEURS DE COMPETENCES
// ==================================

const niveauxPortfolio = {

    "HTML": ["En apprentissage", 3],

    "CSS": ["En apprentissage", 3],

    "C#": ["En apprentissage", 3],

    "Réseaux informatiques": ["En apprentissage", 3],

    "VirtualBox": ["En apprentissage", 3],

    "Visual Studio": ["En apprentissage", 3],

    "Linux": ["En apprentissage", 3],

    "SQL": ["Initiation", 2]

};

document.querySelectorAll("#competences .carte")
    .forEach(function(carte) {

        const nom =
            carte.querySelector("h3").textContent.trim();

        const niveau = niveauxPortfolio[nom];

        if (niveau) {

            const indicateur =
                document.createElement("div");

            indicateur.className = "niveau-competence";

            indicateur.textContent = niveau[0];

            const barre =
                document.createElement("div");

            barre.className = "niveau-barre";

            barre.setAttribute("aria-hidden", "true");

            for (let i = 0; i < 8; i++) {

                const segment =
                    document.createElement("span");

                segment.className = "niveau-segment";

                if (i < niveau[1]) {

                    segment.classList.add("actif");

                }

                barre.appendChild(segment);

            }

            indicateur.appendChild(barre);

            carte.appendChild(indicateur);

        }

    });


// ==================================
// EFFET 3D SUR LES CARTES
// ==================================

if (!animationsReduites &&
    window.matchMedia("(pointer: fine)").matches) {

    document.querySelectorAll(".carte, .projet")
        .forEach(function(carte) {

            carte.addEventListener("mousemove", function(event) {

                const rectangle =
                    carte.getBoundingClientRect();

                const x =
                    event.clientX - rectangle.left;

                const y =
                    event.clientY - rectangle.top;

                const rotationX = Math.max(
                    -10,
                    Math.min(
                        10,
                        (y - rectangle.height / 2) / -20
                    )
                );

                const rotationY = Math.max(
                    -10,
                    Math.min(
                        10,
                        (x - rectangle.width / 2) / 20
                    )
                );

                carte.style.transform =

                    "perspective(800px) " +

                    "rotateX(" + rotationX + "deg) " +

                    "rotateY(" + rotationY + "deg) " +

                    "translateY(-5px)";

            });

            carte.addEventListener("mouseleave", function() {

                carte.style.transform = "";

            });

        });

}


// ==================================
// MESSAGE DANS LA CONSOLE
// ==================================

console.log(
    "%c PORTFOLIO ENZO LIEFFROY - SYSTEM ONLINE",
    "color: #c084fc; font-size: 20px; font-weight: bold;"
);
