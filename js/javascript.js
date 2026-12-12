const questions = [

    {
        intitule: "Quelle spécialité ai-je choisie en cycle ingénieur ?",
        choix: {
            A: "Génie logiciel",
            B: "Big Data & IA",
            C: "Réseaux et télécommunications",
            D: "Cybersécurité"
        },
        reponse: "B"
    },

    {
        intitule: "Quelle option complète ma spécialité ?",
        choix: {
            A: "Cloud Computing",
            B: "Systèmes embarqués",
            C: "Développement mobile",
            D: "Réseaux informatiques"
        },
        reponse: "B"
    },

    {
        intitule: "Quel domaine professionnel m'intéresse particulièrement ?",
        choix: {
            A: "Edge AI",
            B: "Comptabilité",
            C: "Marketing",
            D: "Gestion commerciale"
        },
        reponse: "A"
    },

    {
        intitule: "Quel est mon objectif professionnel à long terme ?",
        choix: {
            A: "Devenir ingénieure en IA et Edge AI",
            B: "Devenir enseignante en langues",
            C: "Travailler dans la finance",
            D: "Devenir architecte"
        },
        reponse: "A"
    },

    {
        intitule: "Dans quel établissement est-ce que je poursuis mes études d'ingénieur ?",
        choix: {
            A: "ISET Sfax",
            B: "ISIMS",
            C: "Institut International de Technologie (IIT)",
            D: "FST"
        },
        reponse: "C"
    },

    {
        intitule: "Quel diplôme ai-je obtenu avant le cycle ingénieur ?",
        choix: {
            A: "Licence en informatique",
            B: "Licence en gestion",
            C: "Licence en électronique",
            D: "Licence en mathématiques"
        },
        reponse: "A"
    },

    {
        intitule: "Quel était le domaine de ma licence ?",
        choix: {
            A: "Génie logiciel et systèmes d'information",
            B: "Réseaux et télécommunications",
            C: "Systèmes électroniques",
            D: "Sciences économiques"
        },
        reponse: "A"
    },

    {
        intitule: "Combien de stages ai-je effectués au total ?",
        choix: {
            A: "Un",
            B: "Deux",
            C: "Trois",
            D: "Quatre"
        },
        reponse: "C"
    },

    {
        intitule: "Dans quelle entreprise ai-je effectué deux stages ?",
        choix: {
            A: "Creativas",
            B: "BISOFTCOM",
            C: "OVH",
            D: "IIT"
        },
        reponse: "B"
    },

    {
        intitule: "Quel sujet ai-je découvert pendant mon stage d'initiation chez BISOFTCOM ?",
        choix: {
            A: "Linux et ses commandes",
            B: "Développement mobile",
            C: "Comptabilité",
            D: "Design graphique"
        },
        reponse: "A"
    },

    {
        intitule: "Sur quoi portait mon stage chez Creativas ?",
        choix: {
            A: "Développement d'une application mobile",
            B: "Tests automatisés avec Selenium et Python",
            C: "Administration de bases de données",
            D: "Création d'une boutique en ligne"
        },
        reponse: "B"
    },

    {
        intitule: "Dans quelle entreprise ai-je réalisé mon projet de fin d'études ?",
        choix: {
            A: "Creativas",
            B: "BISOFTCOM",
            C: "OVH",
            D: "Atlassian"
        },
        reponse: "B"
    },

    {
        intitule: "Quel est le nom de mon projet de fin d'études ?",
        choix: {
            A: "DataVision",
            B: "CorpView",
            C: "SmartSchool",
            D: "CompanyTrack"
        },
        reponse: "B"
    },

    {
        intitule: "Quel est l'objectif principal de CorpView ?",
        choix: {
            A: "Centraliser et consulter des informations sur les entreprises",
            B: "Gérer les inscriptions universitaires",
            C: "Créer des sites e-commerce",
            D: "Gérer des campagnes publicitaires"
        },
        reponse: "A"
    },

    {
        intitule: "Quelles fonctionnalités font partie de CorpView ? (Deux réponses)",
        choix: {
            A: "Recherche et consultation de fiches entreprises",
            B: "Montage vidéo",
            C: "Visualisation des relations entre dirigeants et sociétés",
            D: "Jeux en ligne"
        },
        reponse: ["A", "C"]
    },

    {
        intitule: "Quelle fonctionnalité permet de localiser les établissements des entreprises ?",
        choix: {
            A: "Une carte géographique",
            B: "Un calendrier",
            C: "Un lecteur vidéo",
            D: "Un système de messagerie"
        },
        reponse: "A"
    },

    {
        intitule: "Quel assistant est intégré dans CorpView ?",
        choix: {
            A: "Un assistant conversationnel",
            B: "Un assistant de dessin",
            C: "Un assistant de navigation",
            D: "Un assistant musical"
        },
        reponse: "A"
    },

    {
        intitule: "Quelles technologies ai-je utilisées pour développer CorpView ? (Deux réponses)",
        choix: {
            A: "Angular",
            B: "Flutter",
            C: "FastAPI et Python",
            D: "WordPress"
        },
        reponse: ["A", "C"]
    },

    {
        intitule: "Quelle base de données est utilisée dans CorpView ?",
        choix: {
            A: "MySQL",
            B: "MongoDB",
            C: "Oracle",
            D: "PostgreSQL"
        },
        reponse: "B"
    },

    {
        intitule: "Quel outil ai-je utilisé pour gérer les tâches en arrière-plan ?",
        choix: {
            A: "Celery",
            B: "Maven",
            C: "Gradle",
            D: "Figma"
        },
        reponse: "A"
    },

    {
        intitule: "Quelle technologie ai-je utilisée pour conteneuriser l'application ?",
        choix: {
            A: "Docker",
            B: "Photoshop",
            C: "Excel",
            D: "Canva"
        },
        reponse: "A"
    },

    {
        intitule: "Sur quel environnement ai-je déployé CorpView ?",
        choix: {
            A: "OVH avec Ubuntu",
            B: "Un ordinateur personnel uniquement",
            C: "Un serveur Windows local",
            D: "Un hébergement gratuit"
        },
        reponse: "A"
    },

    {
        intitule: "Quel mécanisme ai-je utilisé pour l'authentification ?",
        choix: {
            A: "JWT",
            B: "Un code PIN fixe",
            C: "Un mot de passe partagé",
            D: "Aucun mécanisme"
        },
        reponse: "A"
    },

    {
        intitule: "Quel outil ai-je utilisé pour les tests end-to-end ?",
        choix: {
            A: "Playwright",
            B: "Paint",
            C: "PowerPoint",
            D: "Notepad"
        },
        reponse: "A"
    },

    {
        intitule: "Quel langage ai-je utilisé pour les tests automatisés chez Creativas ?",
        choix: {
            A: "Java",
            B: "C",
            C: "Python",
            D: "PHP"
        },
        reponse: "C"
    },

    {
        intitule: "Quel outil de Business Intelligence ai-je mentionné dans mon profil ?",
        choix: {
            A: "Power BI",
            B: "Photoshop",
            C: "Visual Studio",
            D: "Blender"
        },
        reponse: "A"
    },

    {
        intitule: "Quels langages de programmation font partie de mes compétences ? (Deux réponses)",
        choix: {
            A: "Python",
            B: "Ruby",
            C: "C#",
            D: "Swift uniquement"
        },
        reponse: ["A", "C"]
    },

    {
        intitule: "Quel sujet de programmation en C ai-je récemment travaillé ?",
        choix: {
            A: "Les pointeurs et malloc",
            B: "Les interfaces graphiques JavaFX",
            C: "Les composants React",
            D: "Les animations CSS"
        },
        reponse: "A"
    },

    {
        intitule: "Quel thème de système d'exploitation ai-je révisé ?",
        choix: {
            A: "La synchronisation des processus",
            B: "Le référencement web",
            C: "Le montage vidéo",
            D: "La gestion commerciale"
        },
        reponse: "A"
    },

    {
        intitule: "Quel niveau de français est-ce que je souhaite atteindre ?",
        choix: {
            A: "A2",
            B: "B1",
            C: "B2",
            D: "C1"
        },
        reponse: "C"
    },

    {
        intitule: "Quel est mon objectif concernant l'anglais ?",
        choix: {
            A: "Atteindre B2",
            B: "Rester au niveau A1",
            C: "Arrêter son apprentissage",
            D: "Étudier uniquement la grammaire"
        },
        reponse: "A"
    },

    {
        intitule: "Sur quelle plateforme ai-je suivi des formations en informatique et en intelligence artificielle ?",
        choix: {
            A: "365 Data Science",
            B: "Netflix",
            C: "Pinterest",
            D: "Spotify"
        },
        reponse: "A"
    },

    {
        intitule: "Quels sujets ai-je étudiés dans mes formations en ligne ? (Deux réponses)",
        choix: {
            A: "AI Agents",
            B: "Montage audio",
            C: "Intermediate Python",
            D: "Cuisine"
        },
        reponse: ["A", "C"]
    },

    {
        intitule: "Quelle certification technique voulais-je préparer en priorité ?",
        choix: {
            A: "Edge AI",
            B: "Gestion hôtelière",
            C: "Comptabilité",
            D: "Photographie"
        },
        reponse: "A"
    },

    {
        intitule: "Quelle qualité correspond à mon attention aux détails dans le travail ?",
        choix: {
            A: "Rigoureuse",
            B: "Négligente",
            C: "Indifférente",
            D: "Désorganisée"
        },
        reponse: "A"
    },

    {
        intitule: "Quelle qualité correspond à mon envie de découvrir de nouvelles technologies ?",
        choix: {
            A: "Curieuse",
            B: "Passive",
            C: "Indifférente",
            D: "Réticente au changement"
        },
        reponse: "A"
    },

    {
        intitule: "Quelle qualité représente ma capacité à travailler avec les autres ?",
        choix: {
            A: "Esprit d'équipe",
            B: "Individualisme",
            C: "Isolement",
            D: "Manque de communication"
        },
        reponse: "A"
    },

    {
        intitule: "Quel type de planning me convient le mieux pour organiser mes études ?",
        choix: {
            A: "Un planning flexible",
            B: "Un planning rigide sans changement",
            C: "Aucun planning",
            D: "Un planning uniquement le dimanche"
        },
        reponse: "A"
    },

    {
        intitule: "Quelle méthode de révision me convient le mieux ?",
        choix: {
            A: "Des explications étape par étape avec des exercices corrigés",
            B: "Mémoriser sans comprendre",
            C: "Lire uniquement les titres",
            D: "Éviter les exercices"
        },
        reponse: "A"
    },

    {
        intitule: "Quel est l'un de mes objectifs personnels dans l'apprentissage ?",
        choix: {
            A: "Améliorer régulièrement mes compétences linguistiques et techniques",
            B: "Arrêter de découvrir de nouvelles technologies",
            C: "Éviter les projets pratiques",
            D: "Ne plus suivre de formations"
        },
        reponse: "A"
    },

    {
        intitule: "Quel type d'environnement professionnel m'attire ?",
        choix: {
            A: "Un environnement technologique et innovant",
            B: "Un environnement sans évolution",
            C: "Un travail sans apprentissage",
            D: "Un domaine sans outils numériques"
        },
        reponse: "A"
    },

    {
        intitule: "Quelles sont mes principales activités en dehors des cours ? (Deux réponses)",
        choix: {
            A: "Faire du sport",
            B: "Créer du contenu",
            C: "Réparer des voitures",
            D: "Faire de la mécanique"
        },
        reponse: ["A", "B"]
    }

];
let questionsAleatoires = [];
let indice = 0;
let scorecompt = 0;
let valide = false;
let minuteurAudio;

function generateQuestions() {

    questionsAleatoires = [];

    while (questionsAleatoires.length < 15) {
        const i = Math.floor(Math.random() * questions.length);
        const q = questions[i];

        if (!questionsAleatoires.includes(q)) {
            questionsAleatoires.push(q);
        }
    }

    afficherQuestion();
}


function afficherQuestion() {

    const q = questionsAleatoires[indice];
    valide = false;

    document.getElementById("question").textContent =
        "Question " + (indice + 1) + " / " + questionsAleatoires.length;
    document.getElementById("intitule").textContent = q.intitule;
    document.getElementById("feedback").hidden = true;

    // Réinitialiser les réponses
    document.querySelectorAll('input[name="answer"]').forEach(input => {
        input.checked = false;
        input.disabled = false;
    });

    if (Array.isArray(q.reponse)) {

        document.getElementById("choix").textContent = "Plusieurs réponses possibles";

        document.getElementById("quizFormRadio").hidden = true;
        document.getElementById("quizFormcheckbox").hidden = false;

        document.getElementById("labelcbA").textContent = "A : " + q.choix.A;
        document.getElementById("labelcbB").textContent = "B : " + q.choix.B;
        document.getElementById("labelcbC").textContent = "C : " + q.choix.C;
        document.getElementById("labelcbD").textContent = "D : " + q.choix.D;

    } else {

        document.getElementById("choix").textContent = "Une seule réponse";

        document.getElementById("quizFormRadio").hidden = false;
        document.getElementById("quizFormcheckbox").hidden = true;

        document.getElementById("labelA").textContent = "A : " + q.choix.A;
        document.getElementById("labelB").textContent = "B : " + q.choix.B;
        document.getElementById("labelC").textContent = "C : " + q.choix.C;
        document.getElementById("labelD").textContent = "D : " + q.choix.D;
    }

    document.getElementById("valider").textContent = "Valider";
}

function suivant() {

    // 1er clic : on valide la réponse et on affiche le feedback
    if (!valide) {

        if (document.querySelectorAll('input[name="answer"]:checked').length === 0) {
            const feedback = document.getElementById("feedback");
            feedback.className = "feedback incorrect";
            document.getElementById("feedbackTitre").textContent = "Choisis une réponse";
            document.getElementById("feedbackTexte").textContent =
                "Sélectionne au moins une réponse avant de valider.";
            feedback.hidden = false;
            return;
        }

        score();
        valide = true;

        document.querySelectorAll('input[name="answer"]').forEach(input => {
            input.disabled = true;
        });

        if (indice === questionsAleatoires.length - 1) {
            document.getElementById("valider").textContent = "Voir mon score";
        } else {
            document.getElementById("valider").textContent = "Suivant";
        }
        return;
    }

    // 2e clic : question suivante ou fin du quiz
    indice++;

    if (indice < questionsAleatoires.length) {
        afficherQuestion();

    } else {
        afficherScore();
        feliciter();
        afficherCorrections();
        song();

        document.getElementById("valider").hidden = true;
        document.getElementById("recommencer").hidden = false;

        document.getElementById("quizFormRadio").hidden = true;
        document.getElementById("quizFormcheckbox").hidden = true;
        document.getElementById("feedback").hidden = true;
        document.getElementById("resultat").hidden = false;

        document.getElementById("question").textContent = "Quiz terminé";
        document.getElementById("intitule").textContent =
            "Merci d'avoir participé au quiz !";
        document.getElementById("choix").textContent = "";
    }
}

function score() {

    const reponseCorrecte = questionsAleatoires[indice].reponse;
    let bonneReponse = false;

    if (Array.isArray(reponseCorrecte)) {

        let reponsesSelectionnees = [];

        for (let i = 0; i < 4; i++) {
            const checkbox = document.getElementById(
                `cb${String.fromCharCode(65 + i)}`
            );

            if (checkbox.checked) {
                reponsesSelectionnees.push(checkbox.value);
            }
        }

        if (
            reponsesSelectionnees.length === reponseCorrecte.length &&
            reponseCorrecte.every(rep =>
                reponsesSelectionnees.includes(rep)
            )
        ) {
            bonneReponse = true;
        }

    } else {

        for (let i = 0; i < 4; i++) {
            const radio = document.getElementById(
                String.fromCharCode(65 + i)
            );

            if (radio.checked && radio.value === reponseCorrecte) {
                bonneReponse = true;
            }
        }
    }

    const feedback = document.getElementById("feedback");
    const titre = document.getElementById("feedbackTitre");
    const texte = document.getElementById("feedbackTexte");

    feedback.hidden = false;

    if (bonneReponse) {
        scorecompt++;

        feedback.className = "feedback correct";
        titre.textContent = "✓ Bonne réponse !";
        texte.textContent = "Bravo ! Tu as trouvé la bonne réponse.";

    } else {

        const reponses = Array.isArray(reponseCorrecte)
            ? reponseCorrecte
            : [reponseCorrecte];

        feedback.className = "feedback incorrect";
        titre.textContent = "✗ Mauvaise réponse !";

        texte.textContent = "La bonne réponse est : " +
            reponses.map(rep => rep + " - " + questionsAleatoires[indice].choix[rep]).join(", ");
    }

    return bonneReponse;
}

function afficherScore() {
    document.getElementById("note").textContent =
        scorecompt + " / " + questionsAleatoires.length;
}

function afficherCorrections() {
    let liste = document.getElementById("corrections");
    liste.innerHTML = "";

    questionsAleatoires.forEach(q => {
        let li = document.createElement("li");

        let reponses = Array.isArray(q.reponse)
            ? q.reponse
            : [q.reponse];

        li.textContent = q.intitule + " : " +
            reponses.map(rep => rep + " - " + q.choix[rep]).join(", ");

        liste.appendChild(li);
    });
}

function song() {
    const audio = document.getElementById("audio");

    if (scorecompt <= 7) {
        audio.src = "../audio/lose.mp3";
    } else if (scorecompt <= 14) {
        audio.src = "../audio/medium.mp3";
    } else {
        audio.src = "../audio/win.mp3";
    }

    audio.currentTime = 0;

    audio.play().then(function () {
        minuteurAudio = setTimeout(function () {
            audio.pause();
            audio.currentTime = 0;
        }, 15000);
    }).catch(function (erreur) {
        console.log("Erreur de lecture audio :", erreur);
    });
}

function resetQuiz() {
    const audio = document.getElementById("audio");
    clearTimeout(minuteurAudio);
    audio.pause();
    audio.currentTime = 0;
    audio.removeAttribute("src");
    audio.load();

    indice = 0;
    scorecompt = 0;
    questionsAleatoires = [];

    document.getElementById("feedback").hidden = true;
    document.getElementById("resultat").hidden = true;
    document.getElementById("valider").hidden = false;
    document.getElementById("recommencer").hidden = true;

    generateQuestions();
}

function feliciter() {
    if (typeof confetti === "function" && scorecompt >= 8) {
        confetti({
            particleCount: 200,
            spread: 120,
            startVelocity: 45,
            origin: { y: 0.6 }
        });
    }
}


async function envoyer(event) {
    event.preventDefault();

    const nom = document.getElementById("nom").value.trim();
    const email = document.getElementById("email").value.trim();
    const sujet = document.getElementById("sujet").value.trim();
    const message = document.getElementById("message").value.trim();

    const erreur = document.getElementById("erreur");
    const succes = document.getElementById("succes");

    // Masquer les anciens messages
    erreur.hidden = true;
    erreur.textContent = "";
    succes.hidden = true;

    if (!nom || !email || !sujet || !message) {
        erreur.textContent = "Merci de remplir tous les champs.";
        erreur.hidden = false;
        return;
    }

    const formatEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!formatEmail.test(email)) {
        erreur.textContent = "L'adresse email n'est pas valide.";
        erreur.hidden = false;
        return;
    }

    try {
        const resultat = await emailjs.send(
            "service_m0ct0ta",
            "template_8yh7clo",
            {
                name: nom,
                email: email,
                title: sujet,
                message: message,
                time: new Date().toLocaleString()
            },
            {
                publicKey: "KQ2UnXJmOiRD14px3"
            }
        );

        console.log("Envoi réussi :", resultat);

        // Afficher le message de succès
        succes.hidden = false;

        // Réinitialiser le formulaire
        document.getElementById("formContact").reset();

    } catch (error) {
        console.error("Erreur EmailJS :", error);

        erreur.textContent = "Échec de l'envoi. Vérifie ta configuration EmailJS.";
        erreur.hidden = false;
        succes.hidden = true;
    }
}



document.body.insertAdjacentHTML("afterbegin", `
<header>
    <nav class="nav">
        <a class="nomPrenom" href="Accueil.html">Farah Mkaouar</a>
        <ul>
            <li><a href="../html/Accueil.html">Accueil</a></li>
            <li><a href="../html/Parcours.html">Parcours</a></li>
            <li><a href="../html/Competences.html">Compétences</a></li>
            <li><a href="../html/Stages.html">Stages</a></li>
            <li><a href="../html/Evenements.html">Événements</a></li>
            <li><a href="../html/Matieres.html">Matières</a></li>
            <li><a href="../html/Passion.html">Passion</a></li>
            <li><a href="../html/Quizz.html">Quizz</a></li>
            <li><a href="../html/Contact.html">Contact</a></li>
            <li><a href="../html/IIT.html">IIT</a></li>
        </ul>
    </nav>
</header>
`);

document.body.insertAdjacentHTML("beforeend", `
<footer>
    <p>&copy; 2026 Farah Mkaouar · IIT · 1ère année GI</p>
</footer>
`);

document.querySelectorAll("header ul a").forEach(lien => {
    if (lien.href === location.href) {
        lien.classList.add("active");
    }
});

const flower = document.createElement("div");
flower.className = "flower";
flower.textContent = "🌸";
document.body.appendChild(flower);

document.addEventListener("mousemove", (e) => {
    flower.style.left = e.clientX + "px";
    flower.style.top = e.clientY + "px";
});

document.querySelectorAll("a, button").forEach(element => {
    element.addEventListener("mouseenter", () => {
        flower.classList.add("grand");
    });

    element.addEventListener("mouseleave", () => {
        flower.classList.remove("grand");
    });
});