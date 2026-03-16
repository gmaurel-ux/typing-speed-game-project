const mots = [
	"chat",
	"chien",
	"pain",
	"lait",
	"eau",
	"sucre",
	"table",
	"chaise",
	"porte",
	"mur",
	"main",
	"pied",
	"tête",
	"nez",
	"yeux",
	"bras",
	"jambe",
	"dos",
	"ami",
	"amie",
	"père",
	"mère",
	"frère",
	"sœur",
	"jour",
	"nuit",
	"matin",
	"soir",
	"hier",
	"demain",
	"ici",
	"là",
	"oui",
	"non",
	"bien",
	"mal",
	"vite",
	"lent",
	"haut",
	"bas",
	"gros",
	"petit",
	"beau",
	"laid",
	"vrai",
	"faux",
	"bon",
	"mauvais",
	"chaud",
	"froid",
	"plein",
	"vide",
	"dur",
	"mou",
	"clair",
	"sombre",
	"neuf",
	"vieux",
];
const mots2 = [
	"maison",
	"voiture",
	"ordinateur",
	"clavier",
	"écran",
	"téléphone",
	"fenêtre",
	"cuisine",
	"salon",
	"chambre",
	"bureau",
	"travail",
	"école",
	"collège",
	"université",
	"professeur",
	"élève",
	"étudiant",
	"exercice",
	"question",
	"réponse",
	"solution",
	"problème",
	"histoire",
	"géographie",
	"science",
	"nature",
	"animal",
	"plante",
	"montagne",
	"rivière",
	"océan",
	"forêt",
	"prairie",
	"désert",
	"nuage",
	"pluie",
	"orage",
	"vent",
	"soleil",
	"étoile",
	"planète",
	"galaxie",
	"univers",
	"énergie",
	"force",
	"vitesse",
	"distance",
	"volume",
	"surface",
	"température",
	"pression",
	"matière",
	"atome",
	"molécule",
	"réaction",
	"expérience",
	"analyse",
	"mesure",
	"calcul",
];
const mots3 = [
	"administration",
	"organisationnelle",
	"responsabilité",
	"professionnel",
	"développement",
	"implémentation",
	"international",
	"communication",
	"interprétation",
	"collaboration",
	"coordination",
	"expérimentale",
	"documentation",
	"classification",
	"transformation",
	"optimisation",
	"configuration",
	"synchronisation",
	"visualisation",
	"représentation",
	"identification",
	"authentification",
	"autorisation",
	"infrastructure",
	"architecture",
	"algorithmique",
	"programmation",
	"compilation",
	"interopérabilité",
	"compatibilité",
	"virtualisation",
	"automatisation",
	"orchestration",
	"distribution",
	"sauvegarde",
	"restauration",
	"supervision",
	"monitoring",
	"performance",
	"scalabilité",
	"résilience",
	"tolérance",
	"redondance",
	"migration",
	"intégration",
	"déploiement",
	"validation",
	"vérification",
	"évaluation",
	"amélioration",
	"innovation",
	"technologique",
	"scientifique",
	"méthodologie",
	"statistique",
	"probabilité",
	"modélisation",
	"simulation",
	"corrélation",
	"causalité",
];
let currentWordList = mots;
let currentText = "";
let position = 0;
let nbCorrects = 0;
let nbTapes = 0;
let tempsRestant = 60;
let heureDebut = null;
let jeuEnCours = false;
let timerInterval = null;

function genererTexte() {
	const words = melangerTableau(currentWordList);
	return words.slice(0, 50).join(" ");
}

function afficherTexte(texte) {
	currentText = texte;
	document.getElementById("ref-text").textContent = texte;
}

function getStatsElements() {
	const els = document.querySelectorAll(".stats h2");
	return {
		wpm: els[0],
		acc: els[1],
		time: els[2],
	};
}
function handleInput() {
	if (!jeuEnCours) return;
	const input = document.getElementById("hidden-input");
	const typed = input.value;
	nbTapes = typed.length;
	let correct = 0;
	for (let i = 0; i < typed.length; i += 1) {
		if (typed[i] === currentText[i]) correct += 1;
	}
	nbCorrects = correct;
	mettreAJourStats();
	if (!heureDebut && typed.length > 0) {
		heureDebut = Date.now();
		runTimer();
	}
	if (typed === currentText) {
		stopGame();
	}
}

function setupInputListener() {
	const input = document.getElementById("hidden-input");
	input.addEventListener("input", handleInput);
}

setupInputListener();

function startGame() {
	var texte = genererTexte();
	afficherTexte(texte);

	position = 0;
	nbCorrects = 0;
	nbTapes = 0;
	tempsRestant = 60;
	heureDebut = null;
	jeuEnCours = true;

	document.getElementById("ref-text").style.filter = "none";

	document.getElementById("start-overlay").classList.add("hidden");
	document.getElementById("result-overlay").classList.remove("show");

	mettreAJourStats();
	afficherTimer();

	document.getElementById("hidden-input").disabled = false;
	document.getElementById("hidden-input").value = "";
	document.getElementById("hidden-input").focus();
}

function melangerTableau(tableau) {
	const copie = [...tableau];
	for (let i = copie.length - 1; i > 0; i--) {
		const j = Math.floor(Math.random() * (i + 1));
		[copie[i], copie[j]] = [copie[j], copie[i]];
	}
	return copie;
}

function afficherMots(tableau, nomTableau) {
	const melange = melangerTableau(tableau);
	console.log(`\n=== ${nomTableau} (mélangé) ===`);
	console.log(melange);
}

document.getElementById("btn1").addEventListener("click", () => {
	currentWordList = mots;
	afficherMots(mots, "Tableau 1");
	startGame();
});

document.getElementById("btn2").addEventListener("click", () => {
	currentWordList = mots2;
	afficherMots(mots2, "Tableau 2");
	startGame();
});

document.getElementById("btn3").addEventListener("click", () => {
	currentWordList = mots3;
	afficherMots(mots3, "Tableau 3");
	startGame();
});
