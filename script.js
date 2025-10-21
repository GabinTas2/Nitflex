// Nitflex version XMLHttpRequest

function chargerNitflexXml() {
  // créer un nouvel objet XMLHttpRequest
  let xhr = new XMLHttpRequest();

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
      afficheFilmsXml(xmlDoc);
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
console.log(chargerNitflexXml());

/**
 *Fonction pour afficher les films depuis le document XML
 * @param {Document} xmlDoc Document XML parsé  par DOMParser
 */
function afficheFilmsXml(xmlDoc) {
  // Récupérer le conteneur HTML où afficher les films
  let container = document.getElementById("films");

  // Créer un titre pour la section
  let titre = document.createElement("h2");
  titre.textContent = "Films";
  container.appendChild(titre);

  // Récupérer TOUS les Elements <film> du xml
  // getElementByTagName() retourne une collection de tous les elements avec ce nom de balise
  let films = xmlDoc.getElementsByTagName("film");
  console.log(films);

  //Parcourir tous les films (attention films est un HTMLCollection, du coup pas un vrai tableau !)
}
