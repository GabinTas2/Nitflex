function getUrlParams(){
  let params = new URLSearchParams(window.location.search);
  return{
    id : params.get("id"),
    type : params.get("type")
  }
}

function chercherItemById(xmlDoc, itemId, itemType){
  // On cherche l'element dans notre xml par son type (films,series,etc...)
  let items = xmlDoc.getElementsByTagName(itemType);
  console.log(items)

  // On parcours la liste des items
  for(i = 0; i<items.length ;i++){
    let item = items[i]
    // on verifie so l'item a un attribut id
    // .hasAttribute = regarde si l'element a un attribut
    if(item.hasAttribute('id') && item.getAttribute('id') === itemId ){
      return item;
    }  
  }
}


// function afficheitem(item){

//     // Récupérer le conteneur HTML où afficher les documentaires
//   let container = document.getElementById("image-choisi");

//   // Créer un titre pour la section
//   let titre = document.createElement("h2");
//   titre.textContent =  itemType;
//   container.appendChild(titre); 

//   // Récupérer TOUS les Elements <manga> du xml
//   // getElementByTagName() retourne une collection de tous les elements avec ce nom de balise
//   let item = xmlDoc.getElementsByTagName(itemType);
//   console.log(item);

//   //Parcourir tous les mangas (attention manga est un HTMLCollection, du coup pas un vrai tableau !)
//   for (let i = 0; i < item.length; i++) {
//     let itemCard = creerCarteXML(item[i]);
//     container.appendChild(itemCard);  
//   }
// }

  



function chargerItemDetail(){
  let urlParams = getUrlParams();
  let itemId = urlParams.id;
  let itemType = urlParams.type;
  console.log(itemId, itemType)
  
  let xhr = new XMLHttpRequest()

  // Configurer une requete
  // utiliser la méthode 'GET' = pour récupérer des données
  // le nom du fichié à charger
  // - true = requete asynchrone (ne bloque pas le navigateur et l'execution du code)
  xhr.open("GET", "netflop.xml", true);

  // Définir le gestionnaire d'evenement pour le chargement
  xhr.onload = function () {
    // verifie si la requete réussi
    // status 200 = ok (succès)
    if (xhr.status === 200) {
      // Parser la reponse du serveur avec JSON.parse();
      // On créé une instance  de DOMParser
      let parser = new DOMParser();
      // console.log(parser)
      // Parser le text xml recu et le convertir en Document XML
      // xhr.responseText  = contenu du fichier XML en texte
      // 'text/xml' = type MIME pour indiquer que c'est du XML
      let xmlDoc = parser.parseFromString(xhr.responseText, "text/xml");
      let item = chercherItemById(xmlDoc, itemId, itemType);
      console.log(item);

      console.log(xmlDoc);
    } else {
      console.error("erreur lors du chargement du fichier XML");
      console.error("status :", xhr.status);
      console.error("message:", xhr.statusText);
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

console.log(chargerItemDetail())



function creerCarteXML(item) {
  // Creer le conteneur de la carte
  // creer une div pour la carte
  let card = document.createElement("div");
  card.className = "card";

  // extraire du xml
  // recuperer le nom depuis la balise <nom>
  let nom = item.getElementsByTagName("nom")[0].textContent;
  // recuperer le genre depuis la balise <genre>
  let genre = item.getElementsByTagName("genre")[0].textContent;
  // reciperer le realisateur depuis la balise <realisateur>
  let real = item.getElementsByTagName("realisateur")[0].textContent;
  // recuperer la date de sortie depuis la balise <DateSortie>
  let dateSortie = item.getElementsByTagName("dateSortie")[0].textContent;
  // recuperer le résumé depuis la balise <resumer>
  // trim() = supprimer les espaces au début et à la fin
  let resumer = item.getElementsByTagName("resumer")[0].textContent.trim();
  // recuperer l'url de l'image depuis la balise <url>
  let url = item.getElementsByTagName("url")[0].textContent;


  // creer un element img pour afficher l'image
  let image = document.createElement("img");
  // definir la source de l'image
  image.src = url;
  image.alt = nom;
  image.className = "card-image";

  // creer le conteneur pour les informations
  // creer un div pour contenir toutes les infos textuelles
  let infoDiv = document.createElement("div");
  infoDiv.className = "card-info";

  // Creer le titre
  // Creer un element H3 pour le titre
  let titreElement = document.createElement("h3");
  titreElement.textContent = nom;

  // Creer l'element genre
  // Creer un paragraphe pour le genre
  let genreElement = document.createElement("p");
  // innerHTML permet d'insérer du html
  genreElement.innerHTML = "<strong>Genre:</strong>" + genre;

  // creer l'element realisateur
  // Creer un paragraphe pour le realisateur
  let realElement = document.createElement("p");
  realElement.innerHTML = "<strong>Realisateur:</strong>" + real;

  // creer l'element dateSortie
  // Creer un paragraphe pour la date de sortie
  let dateSortieElement = document.createElement("p");
  dateSortieElement.innerHTML = "<strong>Date de sortie:</strong>" + dateSortie;

  // creer un conteneur resumer
  // Creer un div pour contenir le resumer et le bouton
  let resumerContainer = document.createElement("div");
  resumerContainer.className = "resume-container";

  // creer l'element resumer
  // Creer un paragraphe pour le resumer
  let resumerElement = document.createElement("p");
  resumerElement.className = "resume";
  resumerElement.innerHTML = "<strong>Resumé:</strong>" + resumer;

  //   ajouter le resumé au conteneur
  resumerContainer.appendChild(resumerElement);

  // Verifier si le resumé dépasse 4 lignes(on le fera apres)
  // on utiliser le setTimeout pour laisser le dom se mettre à jour
  // permettre aussi de mesurer la hauteur réelle

  // assembler tous les elements
  // ajouter tous les elements au conteneur d'information
  infoDiv.appendChild(titreElement);
  infoDiv.appendChild(genreElement);
  infoDiv.appendChild(realElement);
  infoDiv.appendChild(dateSortieElement);
  infoDiv.appendChild(resumerContainer);

  // on ajoute l'image et les informations à la carte
  card.appendChild(image);
  card.appendChild(infoDiv);
  // On retourne la carte complete
  return card;
}


