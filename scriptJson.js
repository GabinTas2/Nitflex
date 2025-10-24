function chargerNitflexJson() {
  let xhr = new XMLHttpRequest();

  xhr.open("GET", "netflop.json", true);

  xhr.onload = function () {
    if (xhr.status === 200) {
      let data = JSON.parse(xhr.responseText);
      console.log(data);
      let dataFilm = data.netflop.films;
      console.log(dataFilm);
      let dataSerie = data.netflop.series;
      console.log(dataSerie);
      let dataManga = data.netflop.mangas;
      console.log(dataManga);
      let dataDocu = data.netflop.documentaires;
      console.log(dataDocu);
      afficheFilmJson(dataFilm);
      afficheSerieJson(dataSerie);
      afficheMangaJson(dataManga);
      afficheDocuJson(dataDocu);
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

function afficheFilmJson(data) {
  // Récupérer le conteneur HTML où afficher les films
  let container = document.getElementById("films");
  container.textContent = "";

  // Créer un titre pour la section
  let titre = document.createElement("h2");
  titre.textContent = "Films";
  container.appendChild(titre);

  // Récupérer la liste des films
  let films = data.film;
  console.log(films);

  // Parcourir le tableau JSON de films
  for (let i = 0; i < films.length; i++) {
    let filmCard = creerCarteJSON(films[i],"film");
    container.appendChild(filmCard);
  }
}

function afficheSerieJson(data) {
  // Récupérer le conteneur HTML où afficher les films
  let container = document.getElementById("series");
  container.textContent = "";

  // Créer un titre pour la section
  let titre = document.createElement("h2");
  titre.textContent = "Series";
  container.appendChild(titre);

  // Récupérer la liste des films
  let series = data.serie;
  console.log(series);

  // Parcourir le tableau JSON de films
  for (let i = 0; i < series.length; i++) {
    let serieCard = creerCarteJSON(series[i],"serie");
    container.appendChild(serieCard);
  }
}

function afficheDocuJson(data) {
  // Récupérer le conteneur HTML où afficher les films
  let container = document.getElementById("docu");
  container.textContent = "";

  // Créer un titre pour la section
  let titre = document.createElement("h2");
  titre.textContent = "Documentaires";
  container.appendChild(titre);

  // Récupérer la liste des films
  let docu = data.documentaire;
  console.log(docu);

  // Parcourir le tableau JSON de films
  for (let i = 0; i < docu.length; i++) {
    let docuCard = creerCarteJSON(docu[i],"documentaire");
    container.appendChild(docuCard);
  }
}

function afficheMangaJson(data) {
  // Récupérer le conteneur HTML où afficher les films
  let container = document.getElementById("manga");
  container.textContent = "";

  // Créer un titre pour la section
  let titre = document.createElement("h2");
  titre.textContent = "Mangas";
  container.appendChild(titre);

  // Récupérer la liste des films
  let mangas = data.manga;
  console.log(mangas);

  // Parcourir le tableau JSON de films
  for (let i = 0; i < mangas.length; i++) {
    let mangaCard = creerCarteJSON(mangas[i],"manga");
    container.appendChild(mangaCard);
  }
}

function creerCarteJSON(item,type) {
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
  let itemId = item.id; // on récupère bien ton identifiant
  let itemType = type;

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

  card.onclick = function () {
    window.location.href = `details.html?id=${itemId}&type=${type}`;
  };

  return card;
}

document.addEventListener("DOMContentLoaded", function () {
  console.log("Le DOM est chargé, lancement de nitflex avec DOMParser...");

  // Execute la fonction chargerNitflexXml
  chargerNitflexJson();
});
