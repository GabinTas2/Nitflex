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
      afficheItem(item, itemType);
    } else {
      console.error("Erreur de chargement JSON :", xhr.status);
    }
  };

  // gérer les erreurs réseaux
  xhr.onerror = function () {
    console.error("erreur reseau lors du chargement du fichier xml");
    alert("impossible de charger les données. Vérifier votre connexion !");
  };
  // on envoie la request
  xhr.send();
}

function afficheItem(item, itemType) {
  // Récupérer le conteneur HTML où afficher les films
  let container = document.getElementById("image-choisi");
  container.textContent = "";

  // Créer un titre pour la section
  let titre = document.createElement("h2");
  titre.textContent = itemType;
  container.appendChild(titre);

  // Récupérer la liste des films
  let items = item;
  console.log(items);

  // Parcourir le tableau JSON de films
  let itemCard = creerCarteJSON(items);
  container.appendChild(itemCard);
}

function creerCarteJSON(item) {
  // Création du conteneur principal
  let card = document.createElement("div");
  card.className = "card";

  // Récupération des valeurs JSON
  let nom = item.nom;
  let genre = item.genre;
  let real = item.realisateur;
  let dateSortie = item.dateSortie;
  let resumer = item.resumer;
  let url = item.url;

  // Image
  let image = document.createElement("img");
  image.src = url;
  image.alt = nom;
  image.className = "card-image";

  // Conteneur d’infos
  let infoDiv = document.createElement("div");
  infoDiv.className = "card-info";

  // Titre
  let titreElement = document.createElement("h3");
  titreElement.textContent = nom;

  // Genre
  let genreElement = document.createElement("p");
  genreElement.innerHTML = `<strong>Genre:</strong> ${genre}`;

  // Réalisateur
  let realElement = document.createElement("p");
  realElement.innerHTML = `<strong>Réalisateur:</strong> ${real}`;

  // Date de sortie
  let dateElement = document.createElement("p");
  dateElement.innerHTML = `<strong>Date de sortie:</strong> ${dateSortie}`;

  // Résumé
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

function chercherItemById(data, itemType, itemId) {
  let categMap = {
    film: { categorie: "films", tableau: data.netflop.films.film },
    serie: { categorie: "series", tableau: data.netflop.series.serie },
    documentaire: {
      categorie: "documentaires",
      tableau: data.netflop.documentaires.documentaire,
    },
    manga: { categorie: "manga", tableau: data.netflop.mangas.manga },
  };

  let config = categMap[itemType];

  if(!config){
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

function getUrlParams() {
  let params = new URLSearchParams(window.location.search);
  return {
    id: params.get("id"),
    type: params.get("type"),
  };
}

chargerNitflexJson();
