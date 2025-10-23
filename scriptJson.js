function chargerNitflexJson() {
  let xhr = new XMLHttpRequest();

  xhr.open("GET", "netflop.json", true);

  xhr.onload = function () {
    if (xhr.status === 200) {
      let data = JSON.parse(xhr.responseText);
      console.log(data);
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

chargerNitflexJson()
