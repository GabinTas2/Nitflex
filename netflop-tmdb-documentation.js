// ========================================
// NETFLOP - Version avec API TMDB
// Documentation du code (sans implémentation)
// ========================================

// Configuration de l'API TMDB
// Clé API personnelle pour accéder aux données de The Movie Database
const API_KEY = api_key;

// URL de base pour toutes les requêtes API (version 3 de l'API TMDB)
const BASE_URL = `https://api.themoviedb.org/3`;

// URL de base pour charger les images (affiches de films)
// w500 = largeur de 500 pixels pour les images
const IMAGE_BASE_URL = "https://image.tmdb.org/t/p/w500";

/**
 * Fonction principale pour charger toutes les données depuis TMDB
 * Fonction asynchrone (async) car elle doit attendre les réponses de l'API
 */
async function chargerNetflopTMDB() {
  // Afficher un message dans la console pour indiquer le début du chargement
  console.log("Chargement de la page ...");
  // Charger les 4 catégories en parallèle avec Promise.all()
  // await = attendre que toutes les promesses soient terminées
  // Promise.all() = exécuter plusieurs requêtes en même temps (plus rapide)
  try {
    await Promise.all([
      afficherFilmsPopulaires(),
      afficherSeriesPopulaires(),
      afficherDocumentaires(),
      afficherAnimes(),
    ]);

    // Message de succès quand tout est chargé
    console.log("Tout a été chargé");
  } catch (error) {
    // Si une erreur se produit, l'afficher dans la console
    // Afficher une alerte à l'utilisateur
    console.log("une erreur s'est produite", error);
    alert("erreur lors du téléchargements");
  }
}

//   let requetesSerie = fetch(`${BASE_URL}/discover/movie?api_key=${API_KEY}&language=fr-FR&page=1`)
//   let requetesDocu = fetch(`${BASE_URL}/tv/popular?api_key=${API_KEY}&language=fr-FR&page=1`)
//   let requetesAnime = fetch(`${BASE_URL}/discover/tv?api_key=${API_KEY}&language=fr-FR&page=1`)

/**
 * Fonction pour afficher les films populaires dans un slider
 * Fonction asynchrone car elle fait une requête à l'API
 */
async function afficherFilmsPopulaires() {
  // Construire l'URL de la requête API avec les paramètres
  // movie/popular = endpoint pour les films populaires
  // api_key = notre clé d'authentification
  // language=fr-FR = obtenir les résultats en français
  // page=1 = première page de résultats

  const url = `${BASE_URL}/movie/popular?api_key=${API_KEY}&language=fr-FR&page=1`;
  // ============================================
  // FETCH : ÉTAPE 1 - Lancer la requête HTTP
  // ============================================
  try {
    // fetch(url) envoie une requête HTTP GET à l'API TMDB
    // C'est une opération ASYNCHRONE (ne bloque pas le reste du code)
    // await = PAUSE : attendre que le serveur réponde avant de continuer
    // Résultat stocké dans 'response' = objet Response avec infos HTTP
    const response = await fetch(url);

    // ============================================
    // FETCH : ÉTAPE 2 - Vérifier le code HTTP
    // ============================================
    // response.ok vérifie si le code HTTP est 2xx (succès)
    // Exemples : 200 = OK, 404 = Not Found, 500 = Server Error
    // Si erreur (404, 500...), on lance une exception
    if (!response.ok) {
      throw new Error(`Erreur HTTP : ${response.status}`);
    }

    // ============================================
    // FETCH : ÉTAPE 3 - Convertir JSON → JavaScript
    // ============================================
    // Le serveur envoie les données au format JSON (texte)
    // response.json() les convertit en objet JavaScript utilisable
    // C'est aussi asynchrone, donc on utilise await
    // Résultat : 'data' contient un objet avec { results: [...films] }
    const data = await response.json();
    // Récupérer le conteneur HTML où afficher les films
    const container = document.getElementById("films");
    // Vider le conteneur (supprimer le loader animé)
    container.textContent = "";
    // Créer un élément h2 pour le titre de la section
    const titre = document.createElement("h2");
    // Définir le texte du titre
    titre.textContent = "Films";
    // Ajouter le titre au conteneur
    container.appendChild(titre);
    // Créer la structure du slider avec les 15 premiers films
    // data.results = tableau de films reçu de l'API
    // slice(0, 15) = prendre seulement les 15 premiers
    // 'movie' = type de contenu
    const film = data.results.slice(0, 15);
    const filmSlider = creerSlider(film, "movie");
    // Ajouter le slider au conteneur
    container.appendChild(filmSlider);
  } catch (erreur) {
    // ============================================
    // GESTION DES ERREURS avec catch
    // ============================================
    // Si une erreur se produit dans le bloc try :
    // - Erreur réseau (pas de connexion internet)
    // - Erreur HTTP (404, 500...)
    // - Erreur de parsing JSON
    // Le code "saute" directement ici dans le catch
    // On affiche l'erreur dans la console pour déboguer
    console.log("Erreur lors du chargement des films populaires :", erreur);
  }
}

/**
 * Fonction pour afficher les séries TV populaires dans un slider
 * Fonctionne de la même manière que afficherFilmsPopulaires()
 */
async function afficherSeriesPopulaires() {
  // Construire l'URL pour récupérer les séries populaires
  // tv/popular = endpoint pour les séries TV populaires
  const url = `${BASE_URL}/tv/popular?api_key=${API_KEY}&language=fr-FR&page=1`;
  try {
    // Faire la requête fetch et attendre la réponse
    const response = await fetch(url);
    // Vérifier si la requête a réussi
    if (!response.ok) {
      throw new Error(`Erreur HTTP : ${response.status}`);
    }
    // Convertir la réponse JSON en objet JavaScript
    const data = await response.json();
    // Récupérer le conteneur HTML pour les séries
    const container = document.getElementById("series");
    // Vider le conteneur (supprimer le loader)
    container.textContent = "";
    // Créer le titre de la section
    const titre = document.createElement("h2");
    titre.textContent = "Series";
    // Ajouter le titre au conteneur
    container.appendChild(titre);
    // Créer le slider avec les 15 premières séries
    // 'tv' = type de contenu (série TV)
    const tv = data.results.slice(0, 15);
    const tvSlider = creerSlider(tv, "tv");
    // Ajouter le slider au conteneur
    container.appendChild(tvSlider);
  } catch (erreur) {
    // Afficher l'erreur dans la console
    console.log("Erreur lors du chargement des films populaires :", erreur);
  }
}

/**
 * Fonction pour afficher les documentaires dans un slider
 * Utilise l'endpoint 'discover' pour filtrer par genre
 */
async function afficherDocumentaires() {
  // Construire l'URL pour découvrir des films par genre
  // discover/movie = endpoint pour découvrir des films avec filtres
  // with_genres=99 = ID 99 correspond au genre "Documentaire"
  // sort_by=popularity.desc = trier par popularité décroissante
  const url = `${BASE_URL}/discover/movie?api_key=${API_KEY}&language=fr-FR&with_genres=99&sort_by=popularity.desc&page=1`;

  try {
    // Faire la requête fetch et attendre la réponse
    const response = await fetch(url);

    // Vérifier si la requête a réussi
    if (!response.ok) {
      throw new Error(`Erreur HTTP : ${response.status}`);
    }

    // Convertir la réponse JSON en objet JavaScript
    const data = await response.json();

    // Récupérer le conteneur HTML pour les documentaires
    const container = document.getElementById("docu");

    // Vider le conteneur (supprimer le loader)
    container.textContent = "";

    // Créer le titre de la section
    const titre = document.createElement("h2");
    titre.textContent = "Documentaires";
    // Ajouter le titre au conteneur
    container.appendChild(titre);

    // Créer le slider avec les 15 premiers documentaires
    // 'movie' car les documentaires sont considérés comme des films
    const docs = data.results.slice(0, 15);
    const docsSlider = creerSlider(docs, "movie");
    // Ajouter le slider au conteneur
    container.appendChild(docsSlider);
  } catch (erreur) {
    // Afficher l'erreur dans la console
    console.log(
      "Erreur lors du chargement des documentaires populaires :",
      erreur
    );
  }
}

/**
 * Fonction pour afficher les animes (séries d'animation japonaises) dans un slider
 * Combine plusieurs filtres pour obtenir uniquement les animes
 */
async function afficherAnimes() {
  // Construire l'URL pour découvrir des séries TV avec filtres
  // discover/tv = endpoint pour découvrir des séries avec filtres
  // with_genres=16 = ID 16 correspond au genre "Animation"
  // with_origin_country=JP = filtrer par pays d'origine = Japon
  // sort_by=popularity.desc = trier par popularité décroissante
  const url = `${BASE_URL}/discover/tv?api_key=${API_KEY}&language=fr-FR&with_genres=16&with_origin_country=JP&sort_by=popularity.desc&page=1`;

  try {
    // Faire la requête fetch et attendre la réponse
    const response = await fetch(url);

    // Vérifier si la requête a réussi
    if (!response.ok) {
      throw new Error(`Erreur HTTP : ${response.status}`);
    }

    // Convertir la réponse JSON en objet JavaScript
    const data = await response.json();

    // Récupérer le conteneur HTML pour les animes
    const container = document.getElementById("manga");

    // Vider le conteneur (supprimer le loader)
    container.textContent = "";

    // Créer le titre de la section
    const titre = document.createElement("h2");
    titre.textContent = "Mangas";
    // Ajouter le titre au conteneur
    container.appendChild(titre);

    // Créer le slider avec les 15 premiers animes
    // 'tv' car les animes sont des séries TV
    const animes = data.results.slice(0, 15);
    const animeSlider = creerSlider(animes, "tv");
    // Ajouter le slider au conteneur
    container.appendChild(animeSlider);
  } catch (erreur) {
    // Afficher l'erreur dans la console
    console.log("Erreur lors du chargement des animes populaires :", erreur);
  }
}

/**
 * Créer la structure complète du slider avec boutons de navigation
 * @param {Array} items - Tableau des films/séries à afficher
 * @param {String} type - Type de contenu : 'movie' ou 'tv'
 * @returns {HTMLElement} - Conteneur complet du slider
 */
function creerSlider(items, type) {
  // Créer le conteneur principal qui va contenir tout le slider
  const containerSlider = document.createElement("div");
  // Ajouter la classe CSS 'slider-container'
  containerSlider.classList.add("slider-container");

  // === BOUTON PRÉCÉDENT (gauche) ===
  // Créer un bouton pour naviguer vers la gauche
  const btnG = document.createElement("button");
  // Ajouter les classes CSS pour le style et la position
  btnG.classList.add("slider-but", "btn-gauche");
  // Ajouter le symbole flèche gauche (◄) avec code HTML
  btnG.innerHTML = "&#9664;";
  // Désactiver le bouton par défaut (on est au début)
  btnG.disabled = true;

  // === BOUTON SUIVANT (droite) ===
  // Créer un bouton pour naviguer vers la droite
  const btnD = document.createElement("button");
  // Ajouter les classes CSS pour le style et la position
  btnD.classList.add("slider-but", "btn-droite");
  // Ajouter le symbole flèche droite (►) avec code HTML
  btnD.innerHTML = "&#9654;";

  // === WRAPPER DES CARTES ===
  // Créer le conteneur qui va contenir toutes les cartes
  const wrapper = document.createElement("div");
  wrapper.classList.add("wrapper");
  // Ajouter la classe CSS (display: flex, overflow-x: hidden)
  wrapper.style.display = "flex";
  wrapper.style.overflowX = "hidden";

  // === AJOUTER TOUTES LES CARTES ===
  // Parcourir chaque élément (film ou série) du tableau items
  for (let i = 0; i < items.length; i++) {
    // Créer une carte pour cet élément
    let itemCard = creerCarteTMDB(items[i], type);
    // Ajouter la carte au wrapper
    wrapper.appendChild(itemCard);
  }

  // === FONCTION DE SCROLL ===
  // Fonction pour faire défiler le slider vers la gauche ou la droite
  function defile(direction) {
    // Calculer la distance de scroll (80% de la largeur visible)
    const scrollDistance = wrapper.clientWidth * 0.8;
    // Si direction est 'droite', scroller vers la droite
    if (direction === "droite") {
      wrapper.scrollBy({ left: scrollDistance, behavior: "smooth" });
    }
    // Sinon, scroller vers la gauche
    else {
      wrapper.scrollBy({ left: -scrollDistance, behavior: "smooth" });
    }
  }

  // === FONCTION POUR METTRE À JOUR LES BOUTONS ===
  // Active ou désactive les boutons selon la position du scroll
  function btnUpdate() {
    // Désactiver le bouton précédent si on est tout à gauche (début)
    // scrollLeft <= 0 signifie qu'on ne peut plus aller à gauche
    btnG.disabled = wrapper.scrollLeft <= 0;
    // Calculer la position maximale du scroll (largeur totale - largeur visible)
    const maxScroll = wrapper.scrollWidth - wrapper.clientWidth;
    // Désactiver le bouton suivant si on est tout à droite (fin)
    // -10 pour une petite marge d'erreur
    btnD.disabled = wrapper.scrollLeft >= maxScroll - 10;
  }

  // === ÉVÉNEMENTS DES BOUTONS ===
  // Quand on clique sur le bouton précédent
  btnG.addEventListener("click", function () {
    // Scroller vers la gauche
    defile("gauche");
    // Après 300ms, mettre à jour l'état des boutons (attendre la fin de l'animation)
    setTimeout(btnUpdate, 300);
  });
  // Quand on clique sur le bouton suivant
  btnD.addEventListener("click", function () {
    // Scroller vers la droite
    defile("droite");
    // Après 300ms, mettre à jour l'état des boutons
    setTimeout(btnUpdate, 300);
  });

  // === ÉVÉNEMENT DE SCROLL ===
  // Quand l'utilisateur scroll manuellement, mettre à jour les boutons
  wrapper.addEventListener("scroll", btnUpdate);

  // === INITIALISATION ===
  // Vérifier l'état initial des boutons après un court délai
  // (nécessaire pour que le DOM soit bien rendu)
  setTimeout(btnUpdate, 100);

  // === ASSEMBLER LE SLIDER ===
  // Ajouter le bouton précédent au conteneur
  containerSlider.appendChild(btnG);
  // Ajouter le wrapper des cartes au conteneur
  containerSlider.appendChild(wrapper);
  // Ajouter le bouton suivant au conteneur
  containerSlider.appendChild(btnD);
  // Retourner le slider complet
  return containerSlider;
}


/**
 * Créer une carte HTML complète pour afficher un film ou une série
 * @param {Object} item - Objet contenant toutes les données d'un film/série depuis l'API TMDB
 * @param {String} type - Type de contenu : 'movie' (film) ou 'tv' (série)
 * @returns {HTMLElement} - Élément div représentant la carte complète
 */
function creerCarteTMDB(item, type) {
  console.log(item, type);

  const IMAGE_BASE_URL = "https://image.tmdb.org/t/p/w500";

  // === CRÉER LE CONTENEUR PRINCIPAL ===
  // Créer un div qui va contenir toute la carte
  const containerCard = document.createElement("div");
  // Ajouter la classe CSS 'card' pour le style
  containerCard.classList.add("card");

  // === EXTRAIRE LES DONNÉES SELON LE TYPE ===
  // Si c'est un film, utiliser 'title', sinon utiliser 'name' (pour les séries)
  let nom;
  if (type === "movie") {
    nom = item.title;
    console.log(nom);
  } else {
    nom = item.name;
    console.log(nom);
  }

  // Si c'est un film, utiliser 'release_date', sinon 'first_air_date' (séries)
  let date;
  if (type === "movie") {
    date = item.release_date;
    console.log(date);
  } else {
    date = item.first_air_date;
    console.log(date);
  }

  // Récupérer le résumé, ou mettre un message par défaut s'il n'existe pas
  let resumer;
  if (!item.overview) {
    resumer = "Résumé indisponible.";
    console.log("Pas de résumer");
  } else {
    resumer = item.overview;
    console.log(resumer);
  }

  // Récupérer la note moyenne et la formater à 1 décimale (ex: 7.3)
  // Si pas de note, afficher 'N/A'
  let note;
  if (!item.vote_average) {
    note = "N/A";
    console.log("N/A");
  } else {
    note = item.vote_average.toFixed(1);
    console.log(note);
  }

  // Construire l'URL complète de l'image (affiche du film)
  // Si poster_path existe, utiliser l'URL TMDB, sinon image placeholder
  let imageUrl;
  if (!item.poster_path) {
    imageUrl = "image/placeholder.webp";
    console.log("wait");
  } else {
    imageUrl = `${IMAGE_BASE_URL}${item.poster_path}`;
    console.log(imageUrl);
  }

  // === CRÉER L'IMAGE ===
  // Créer un élément img pour l'affiche du film
  const img = document.createElement("img");
  // Définir la source de l'image
  img.src = imageUrl;
  // Définir le texte alternatif (pour l'accessibilité)
  img.alt = `image du ${type}`;
  // Ajouter la classe CSS pour le style
  img.classList.add("affiche");
  // Gérer les erreurs de chargement d'image
  // Si l'image ne charge pas, afficher une image placeholder
  img.onerror = function () {
    console.error("l'image ne charge pas");
    img.src = "image/placeholder.webp";
  };

  // === CRÉER LE CONTENEUR DES INFORMATIONS ===
  // Créer un div pour contenir toutes les informations textuelles
  const containerInfo = document.createElement("div");
  // Ajouter la classe CSS pour le style
  containerInfo.classList.add("conteneur-info");

  // === CRÉER LE TITRE ===
  // Créer un élément h3 pour le titre du film/série
  const titre = document.createElement("h3");
  // Définir le texte du titre
  titre.textContent = nom;
  containerInfo.appendChild(titre);

  // === CRÉER LE BADGE DE TYPE ===
  // Créer un span pour afficher le type (Film ou Série)
  const badge = document.createElement("span");
  // Ajouter la classe CSS
  badge.classList.add("badge-type");
  // Si type est 'movie', afficher "🎬 Film", sinon "📺 Série"
  if (type === "movie") {
    badge.textContent = "🎬 Film";
  } else if (type === "tv") {
    badge.textContent = "📺 Série";
  } else {
    badge.textContent = "📁 Autre";
  }
  // Ajouter des styles inline pour le badge (fond rouge, texte blanc, arrondi)
  badge.style.backgroundColor = "red";
  badge.style.color = "white";
  badge.style.padding = "4px 8px";
  badge.style.borderRadius = "12px";
  badge.style.fontWeight = "bold";
  badge.style.fontSize = "0.9em";
  badge.style.display = "inline-block";
  badge.style.marginBottom = "6px";
  containerInfo.appendChild(badge);

  // === CRÉER L'ÉLÉMENT NOTE ===
  // Créer un paragraphe pour afficher la note
  const notation = document.createElement("p");
  // Définir le contenu HTML avec l'étoile et la note
  notation.textContent = note;
  // === AJOUTER UNE COULEUR SELON LA NOTE ===
  // Convertir la note en nombre pour la comparer
  if (!isNaN(note)) {
    // Si note >= 7, couleur verte (bonne note)
    if (note >= 7) notation.style.color = "green";
    // Si note entre 5 et 7, couleur orange (note moyenne)
    else if (note > 5 && note < 7) notation.style.color = "orange";
    // Si note < 5, couleur rouge (mauvaise note)
    else notation.style.color = "red";
  }
  containerInfo.appendChild(notation);

  // === CRÉER L'ÉLÉMENT DATE DE SORTIE ===
  // Créer un paragraphe pour la date de sortie
  const dateP = document.createElement("p");
  // Si dateSortie existe, la formater en français (jj/mm/aaaa)
  if (date) {
    const [annee, mois, jours] = date.split("-");
    const dateFormat = `${jours}/${mois}/${annee}`;
    dateP.textContent = `Sortie: ${dateFormat}`;
  } else {
    dateP.textContent = "Date inconnue";
  }
  containerInfo.appendChild(dateP);

  // === CRÉER LE CONTENEUR DU RÉSUMÉ ===
  // Créer un div pour contenir le résumé
  const resumeDiv = document.createElement("div");
  // Ajouter la classe CSS
  resumeDiv.classList.add("resume-container");

  // === CRÉER L'ÉLÉMENT RÉSUMÉ ===
  // Créer un paragraphe pour le résumé
  const resumeP = document.createElement("p");
  // Ajouter la classe CSS
  resumeP.classList.add("resume");
  // Ajouter des styles inline pour limiter à 3 lignes avec ellipsis (...)
  resumeP.style.overflow = "hidden"; // cacher le débordement
  resumeP.style.textOverflow = "ellipsis"; // ajouter ... à la fin
  resumeP.style.display = "-webkit-box"; // nécessaire pour le line-clamp
  resumeP.style.webkitBoxOrient = "vertical"; // orientation verticale du texte
  resumeP.style.webkitLineClamp = "3"; // limiter à 3 lignes
  // Définir le contenu HTML avec le résumé
  resumeP.textContent = resumer;
  // Ajouter le paragraphe dans le conteneur
  resumeDiv.appendChild(resumeP);
  // Ajouter le conteneur du résumé dans containerInfo
  containerInfo.appendChild(resumeDiv);

  // === ASSEMBLER TOUS LES ÉLÉMENTS ===
  // Ajouter l'image à la carte
  containerCard.appendChild(img);
  // Ajouter les informations à la carte
  containerCard.appendChild(containerInfo);

   // === AJOUTER UN ÉVÉNEMENT DE CLIC ===
  // Changer le curseur en pointeur (main) au survol
  // Ajouter un événement click pour ouvrir la page de détails
  // Vérifier que ce n'est pas un bouton de slider qui a été cliqué
  // Si c'est un bouton slider, ne rien faire
  // Construire l'URL de la page de détails selon le type (film ou série)
  // Ouvrir l'URL dans la même fenêtre
  // Retourner la carte complète

  return containerCard;
}


// ========================================
// FONCTIONS BONUS (non utilisées dans l'interface actuelle)
// ========================================

/**
 * Fonction bonus pour rechercher des films/séries par mot-clé
 * Peut être appelée depuis la console pour tester : rechercherContenu('Avengers')
 * @param {String} query - Mot-clé de recherche (ex: 'Avengers', 'Matrix')
 * @returns {Promise<Array>} - Tableau des résultats trouvés
 */
async function rechercherContenu(query) {
  // Construire l'URL de recherche
  // search/multi = rechercher dans films ET séries en même temps
  // encodeURIComponent() = encoder les caractères spéciaux pour l'URL
  // Faire la requête fetch et attendre la réponse
  // Vérifier si la requête a réussi
  // Convertir la réponse JSON en objet JavaScript
  // Afficher les résultats dans la console
  // Retourner le tableau des résultats
  // En cas d'erreur, l'afficher dans la console
  // Retourner un tableau vide
}

/**
 * Fonction bonus pour obtenir tous les détails d'un film spécifique
 * Inclut les acteurs, réalisateur, bande-annonce, etc.
 * Exemple : obtenirDetailsFilm(550) pour Fight Club
 * @param {Number} movieId - ID du film sur TMDB (visible dans l'URL TMDB)
 * @returns {Promise<Object|null>} - Objet contenant tous les détails ou null si erreur
 */
async function obtenirDetailsFilm(movieId) {
  // Construire l'URL pour obtenir les détails d'un film spécifique
  // movie/{movieId} = endpoint pour un film précis
  // append_to_response=credits,videos = inclure aussi les acteurs et vidéos
  // Faire la requête fetch et attendre la réponse
  // Vérifier si la requête a réussi
  // Convertir la réponse JSON en objet JavaScript
  // Afficher les détails dans la console
  // Retourner l'objet contenant tous les détails
  // En cas d'erreur, l'afficher dans la console
  // Retourner null pour indiquer qu'il y a eu une erreur
}

/**
 * Fonction bonus pour obtenir des films filtrés par genre
 * Exemple : obtenirFilmsParGenre(27) pour les films d'horreur
 * @param {Number} genreId - ID du genre TMDB (voir liste ci-dessous)
 * @returns {Promise<Array>} - Tableau des films du genre demandé
 */
async function obtenirFilmsParGenre(genreId) {
  /**
   * === LISTE COMPLÈTE DES GENRES TMDB ===
   * 28 = Action
   * 12 = Aventure
   * 16 = Animation
   * 35 = Comédie
   * 80 = Crime
   * 99 = Documentaire
   * 18 = Drame
   * 14 = Fantastique
   * 27 = Horreur
   * 10402 = Musique
   * 9648 = Mystère
   * 10749 = Romance
   * 878 = Science-Fiction
   * 53 = Thriller
   * 10752 = Guerre
   * 37 = Western
   */
  // Construire l'URL pour découvrir des films par genre
  // discover/movie = découvrir des films avec filtres
  // with_genres = filtrer par ID de genre
  // sort_by=popularity.desc = trier par popularité décroissante
  // Faire la requête fetch et attendre la réponse
  // Vérifier si la requête a réussi
  // Convertir la réponse JSON en objet JavaScript
  // Afficher les résultats dans la console
  // Retourner le tableau des films
  // En cas d'erreur, l'afficher dans la console
  // Retourner un tableau vide
}

// ========================================
// INITIALISATION DE L'APPLICATION
// ========================================

/**
 * Fonction d'initialisation qui se lance au chargement de la page
 * DOMContentLoaded = événement déclenché quand le HTML est complètement chargé
 */
document.addEventListener("DOMContentLoaded", function () {
  // Afficher un message dans la console pour confirmer que le DOM est chargé

  console.log("Chargement du DOM ...");

  // === VÉRIFICATION DE LA CLÉ API ===
  // Vérifier si la clé API a été remplacée par une vraie clé
  // Si la clé n'a pas été changée, afficher une alerte
  // Afficher un message d'erreur dans la console
  // Afficher les instructions pour obtenir une clé API
  // Arrêter l'exécution (ne pas charger les données)

  // === LANCEMENT DE L'APPLICATION ===
  // Si la clé API est valide, charger toutes les données

  chargerNetflopTMDB();
});
