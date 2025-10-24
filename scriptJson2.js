/**
 * Charge dynamiquement le fichier JSON principal (netflop.json),
 * récupère les paramètres d'URL (id et type),
 * puis affiche l'élément correspondant sur la page.
 * 
 * @function chargerNitflexJson
 * @returns {void}
 */
function chargerNitflexJson() {
  let urlParams = getUrlParams();
  let itemId = urlParams.id;
  let itemType = urlParams.type;
  console.log(itemId, itemType);
  let xhr = new XMLHttpRequest();

  xhr.open("GET", "netflop.json", true);

  xhr.onload = function () {
    if (xhr.status === 200) {
      let data = JSON.parse(xhr.responseText);
      let item = chercherItemById(data, itemType, itemId);
      console.log(item)
      afficheItem(item, itemType);
    } else {
      console.error("Erreur de chargement JSON :", xhr.status);
    }
  };

  xhr.onerror = function () {
    console.error("erreur reseau lors du chargement du fichier xml");
    alert("impossible de charger les données. Vérifier votre connexion !");
  };

  xhr.send();
}

/**
 * Affiche un élément spécifique (film, série, manga ou documentaire)
 * dans le conteneur HTML principal.
 * 
 * @function afficheItem
 * @param {Object} item - Élément JSON contenant les informations à afficher.
 * @param {string} itemType - Type de l'élément ("film", "serie", "documentaire", "manga").
 * @returns {void}
 */
function afficheItem(item, itemType) {
  let container = document.getElementById("image-choisi");
  container.textContent = "";

  let titre = document.createElement("h2");
  titre.textContent = itemType;
  container.appendChild(titre);

  let items = item;
  console.log(items);

  let itemCard = creerCarteJSON(items);
  container.appendChild(itemCard);
}

/**
 * Crée dynamiquement une carte (film, série, manga, documentaire)
 * à partir des données JSON fournies.
 * 
 * @function creerCarteJSON
 * @param {Object} item - Élément JSON contenant les informations de la carte.
 * @returns {HTMLElement} - Élément HTML représentant la carte complète.
 */
function creerCarteJSON(item) {
  let card = document.createElement("div");
  card.className = "card";

  // Récupération des valeurs JSON
  let nom = item.nom;
  let genre = item.genre;
  let real = item.realisateur;
  let dateSortie = item.dateSortie;
  let resumer = item.resumer;
  let url = item.url;

  // Image principale
  let image = document.createElement("img");
  image.src = url;
  image.alt = nom;
  image.className = "card-image";

  // Conteneur des infos
  let infoDiv = document.createElement("div");
  infoDiv.className = "card-info";

  let titreElement = document.createElement("h3");
  titreElement.textContent = nom;

  let genreElement = document.createElement("p");
  genreElement.innerHTML = `<strong>Genre:</strong> ${genre}`;

  let realElement = document.createElement("p");
  realElement.innerHTML = `<strong>Réalisateur:</strong> ${real}`;

  let dateElement = document.createElement("p");
  dateElement.innerHTML = `<strong>Date de sortie:</strong> ${dateSortie}`;

  let resumerElement = document.createElement("p");
  resumerElement.className = "resume";
  resumerElement.innerHTML = `<strong>Résumé:</strong> ${resumer}`;

  // Assemblage
  infoDiv.appendChild(titreElement);
  infoDiv.appendChild(genreElement);
  infoDiv.appendChild(realElement);
  infoDiv.appendChild(dateElement);
  infoDiv.appendChild(resumerElement);

  card.appendChild(image);
  card.appendChild(infoDiv);

  return card;
}

/**
 * Recherche un élément précis dans le fichier JSON selon son type et son identifiant.
 * 
 * @function chercherItemById
 * @param {Object} data - Données JSON complètes provenant du fichier netflop.json.
 * @param {string} itemType - Type de contenu à rechercher ("film", "serie", "documentaire", "manga").
 * @param {string} itemId - Identifiant unique de l'élément à trouver.
 * @returns {Object|null} - L'élément JSON correspondant, ou null si introuvable.
 */
function chercherItemById(data, itemType, itemId) {
  let categMap = {
    film: { categorie: "films", tableau: data.netflop.films.film },
    serie: { categorie: "series", tableau: data.netflop.series.serie },
    documentaire: {
      categorie: "documentaires",
      tableau: data.netflop.documentaires.documentaire,
    },
    manga: { categorie: "manga", tableau: data.netflop.mangas.manga }
  };

  let config = categMap[itemType];
  console.log(config)

  if (!config) {
    return null;
  }

  if (config.tableau && Array.isArray(config.tableau)) {
    for (i = 0; i < config.tableau.length; i++) {
      if (config.tableau[i].id === itemId) {
        return config.tableau[i];
      }
    }
  }
  return null;
}

/**
 * Extrait les paramètres 'id' et 'type' présents dans l'URL de la page.
 * 
 * @function getUrlParams
 * @returns {{id: string|null, type: string|null}} - Objet contenant les paramètres d'URL.
 */
function getUrlParams() {
  let params = new URLSearchParams(window.location.search);
  return {
    id: params.get("id"),
    type: params.get("type"),
  };
}

// Lancement automatique du chargement du JSON au chargement de la page
chargerNitflexJson();
