document.addEventListener("DOMContentLoaded", () => {
  let url =
    "https://andrey5.but24.iutn.o2switch.site/stan/api.php?target=reseau";

  fetch(url)
    .then((response) => response.json())
    .then((data) => {
      const lastIndex = data.lignes.length - 1;
      let CountArrets = 0;
      let CountLignes = 0;
      let tabArretsParLignes = [];
      let tabLongeurParcourueParLignes=[];
      let ChampListeArrets = document.getElementById("ListeArretLigne");
      let chaine_formatee = ``;
      // Compteur d'Arrets
      for (let refArret in data.arrets) {
        let station = data.arrets[refArret];
        CountArrets += 1;
      }
      // Compteur de Lignes
      for (let refligne in data.lignes) {
        CountLignes += 1;
        let CountArretsParLignes = 0;
        let chaine_formatee = ``;
        // Compteur d'arrets par lignes
        chaine_formatee += `<div class="Title" style='background-color: #${data.lignes[refligne].route_color};' onclick='show(${refligne})'>${data.lignes[refligne].numlignepublic}</div>`
        chaine_formatee += `<div class="ListeArrets" style='background-color: #${data.lignes[refligne].route_color};' id="${refligne}">`
        for (let ar in data.lignes[refligne].arrets) {
            CountArretsParLignes += 1;
            chaine_formatee += `<p class="arret">${data.arrets[data.lignes[refligne].arrets[ar]].stop_name}</p>`
        }
        chaine_formatee += `</div>`
        ChampListeArrets.innerHTML+=chaine_formatee
        let distanceParcourue = 0;
        for (let i=0;  i< data.lignes[refligne].shape.length;i++){
            // console.log("longueur"+data.lignes[refligne].shape[i].dist_traveled)
            distanceParcourue+=data.lignes[refligne].shape[i].dist_traveled
        }
        // Ajout du Nombre D'arrets par lignes dans un tableau
        tabArretsParLignes.push(CountArretsParLignes);
        let moyenne = distanceParcourue/data.lignes[refligne].shape.length
        document.getElementById("LongeurMoyenneLigne").innerHTML = Math.floor(moyenne) + ` (${moyenne}) m`;
      }
      let SommeArrets = 0;
      for (let i = 0; i < tabArretsParLignes.length; i++) {
        SommeArrets += tabArretsParLignes[i];
      }
      
      document.getElementById("NbTotalArret").innerHTML = CountArrets;
      document.getElementById("NbTotalLigne").innerHTML = CountLignes;
      document.getElementById("NbMoyenArret").innerHTML = Math.floor(SommeArrets/tabArretsParLignes.length) + ` (${SommeArrets/tabArretsParLignes.length})`;
      document.getElementById("HeureMAJ").innerHTML = data.datecreation;
    });
});

function show(id){
  // document.querySelector('.ListeArrets').classList.toggle('actif')
  document.getElementById(id).classList.toggle('actif')
}

// const titles = document.querySelectorAll('.Title')
// const Liste = document.querySelectorAll('.ListeArrets')

// document.querySelectorAll('.Title').forEach(title => {
//     title.addEventListener('click', () => {
//         title.nextElementSibling.classList.toggle('actif')
//         $(this).next(".ListeArrets").classListe.toggle("actif")
//         console.log("clické")
//     })
// })

