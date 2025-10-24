/**
 * ===============================
 *  NITFLEX - CHARGEMENT JSON
 * ===============================
 * Ce script permet de charger dynamiquement un fichier JSON contenant des films, séries,
 * documentaires et mangas, puis d'afficher ces données dans le DOM sous forme de cartes cliquables.
 */

/**
 * Fonction principale pour charger le fichier JSON "netflop.json" et afficher son contenu.
 * Elle utilise XMLHttpRequest pour récupérer les données de manière asynchrone,
 * puis appelle les fonctions d’affichage spécifiques à chaque catégorie.
 */
function chargerNitflexJson() {
  // Création d'un nouvel objet XMLHttpRequest pour communiquer avec le serveur
  let xhr = new XMLHttpRequest();

  // Configuration de la requête :
  // "GET" → méthode utilisée pour récupérer des données
  // "netflop.json" → fichier à charger
  // true → requête asynchrone (ne bloque pas l'exécution du reste du code)
  xhr.open("GET", "netflop.json", true);

  /**
   * Gestionnaire d'événement : se déclenche lorsque la requête est terminée.
   */
  xhr.onload = function () {
    // Vérifie si la requête a réussi (code HTTP 200 = OK)
    if (xhr.status === 200) {
      // Convertit la réponse JSON (texte brut) en objet JavaScript
      let data = JSON.parse(xhr.responseText);

      // Extraction des chemins des différentes catégories dans le fichier JSON
      let dataFilm = data.netflop.films;
      let dataSerie = data.netflop.series;
      let dataManga = data.netflop.mangas;
      let dataDocu = data.netflop.documentaires;

      // Appel des fonctions d'affichage pour chaque type de contenu
      afficheFilmJson(dataFilm);
      afficheSerieJson(dataSerie);
      afficheMangaJson(dataManga);
      afficheDocuJson(dataDocu);
    } else {
      // Si la requête échoue, afficher le code d’erreur dans la console
      console.error("Erreur de chargement JSON :", xhr.status);
    }
  };

  /**
   * Gestion des erreurs réseau (ex: pas de connexion, fichier manquant, etc.)
   */
  xhr.onerror = function () {
    console.error("Erreur réseau lors du chargement du fichier JSON");
    alert("Impossible de charger les données. Vérifiez votre connexion !");
  };

  // Envoi de la requête au serveur
  xhr.send();
}

/**
 * Affiche les films à partir d’un document JSON parsé.
 * @param {Object} data - Données JSON contenant la liste des films.
 */
function afficheFilmJson(data) {
  let container = document.getElementById("films");
  container.textContent = "";

  let titre = document.createElement("h2");
  titre.textContent = "Films";
  container.appendChild(titre);

  // Récupère la liste des films dans le nœud JSON
  let films = data.film;

  // Création dynamique des cartes pour chaque film
  for (let i = 0; i < films.length; i++) {
    let filmCard = creerCarteJSON(films[i], "film");
    container.appendChild(filmCard);
  }
}

/**
 * Affiche les séries à partir d’un document JSON parsé.
 * @param {Object} data - Données JSON contenant la liste des séries.
 */
function afficheSerieJson(data) {
  let container = document.getElementById("series");
  container.textContent = "";

  let titre = document.createElement("h2");
  titre.textContent = "Séries";
  container.appendChild(titre);

  let series = data.serie;

  for (let i = 0; i < series.length; i++) {
    let serieCard = creerCarteJSON(series[i], "serie");
    container.appendChild(serieCard);
  }
}

/**
 * Affiche les documentaires à partir d’un document JSON parsé.
 * @param {Object} data - Données JSON contenant la liste des documentaires.
 */
function afficheDocuJson(data) {
  let container = document.getElementById("docu");
  container.textContent = "";

  let titre = document.createElement("h2");
  titre.textContent = "Documentaires";
  container.appendChild(titre);

  let docu = data.documentaire;

  for (let i = 0; i < docu.length; i++) {
    let docuCard = creerCarteJSON(docu[i], "documentaire");
    container.appendChild(docuCard);
  }
}

/**
 * Affiche les mangas à partir d’un document JSON parsé.
 * @param {Object} data - Données JSON contenant la liste des mangas.
 */
function afficheMangaJson(data) {
  let container = document.getElementById("manga");
  container.textContent = "";

  let titre = document.createElement("h2");
  titre.textContent = "Mangas";
  container.appendChild(titre);

  let mangas = data.manga;

  for (let i = 0; i < mangas.length; i++) {
    let mangaCard = creerCarteJSON(mangas[i], "manga");
    container.appendChild(mangaCard);
  }
}

/**
 * Crée dynamiquement une carte (film, série, manga, documentaire) à partir des données JSON.
 * @param {Object} item - Élément JSON contenant les informations de la carte.
 * @param {string} type - Type de contenu ("film", "serie", "manga", "documentaire").
 * @returns {HTMLElement} - Élément HTML représentant la carte.
 */
function creerCarteJSON(item, type) {
  // Création du conteneur principal
  let card = document.createElement("div");
  card.className = "card";

  // Extraction des informations depuis l’objet JSON
  let nom = item.nom;
  let genre = item.genre;
  let real = item.realisateur;
  let dateSortie = item.dateSortie;
  let resumer = item.resumer;
  let url = item.url;
  let itemId = item.id;

  // Création de l’image
  let image = document.createElement("img");
  image.src = url;
  image.alt = nom;
  image.className = "card-image";

  // Création du conteneur d’informations
  let infoDiv = document.createElement("div");
  infoDiv.className = "card-info";

  // Titre
  let titreElement = document.createElement("h3");
  titreElement.textContent = nom;

  // Genre
  let genreElement = document.createElement("p");
  genreElement.innerHTML = `<strong>Genre :</strong> ${genre}`;

  // Réalisateur
  let realElement = document.createElement("p");
  realElement.innerHTML = `<strong>Réalisateur :</strong> ${real}`;

  // Date de sortie
  let dateElement = document.createElement("p");
  dateElement.innerHTML = `<strong>Date de sortie :</strong> ${dateSortie}`;

  // Résumé
  let resumerElement = document.createElement("p");
  resumerElement.className = "resume";
  resumerElement.innerHTML = `<strong>Résumé :</strong> ${resumer}`;

  // Assemblage des éléments
  infoDiv.appendChild(titreElement);
  infoDiv.appendChild(genreElement);
  infoDiv.appendChild(realElement);
  infoDiv.appendChild(dateElement);
  infoDiv.appendChild(resumerElement);

  card.appendChild(image);
  card.appendChild(infoDiv);

  // Ajout d’un événement : clic sur la carte → redirection vers la page de détails
  card.onclick = function () {
    window.location.href = `details.html?id=${itemId}&type=${type}`;
  };

  return card;
}

/**
 * Attente du chargement complet du DOM avant d’exécuter le script principal.
 */
document.addEventListener("DOMContentLoaded", function () {
  console.log("Le DOM est chargé, lancement de Nitflex avec JSON...");
  chargerNitflexJson(); // Lancement du chargement des données
});
