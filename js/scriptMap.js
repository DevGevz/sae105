document.addEventListener("DOMContentLoaded", () => {
  var map = L.map("map").setView([48.692054, 6.184417], 13);
  let ARRETS ;
  let ValueInputLongitude = document.getElementById('inputlongitude')
  let circle = null
  let circlee = null
  let ValueInputLatitude = document.getElementById('inputlatitude')
  let ValueInputsubmit= document.getElementById('submit')
  ValueInputsubmit.addEventListener('click', () =>{
    let LON = parseFloat(ValueInputLongitude.value)
    let LAT = parseFloat(ValueInputLatitude.value)
    if(circlee!== null){
            circlee.remove()
          }
    circlee = L.circle(
      [LAT, LON],
      {
              color: "transparent",
              fillColor: "rgb(21, 0, 255)",
              fillOpacity: 0.5,
              radius: 50,
            }
          ).addTo(map);
      circlee.bindPopup("Position entrée !")
      circlee.openPopup();
          
    })
  function clicSurCarte(event) {
    // var latlong = event.latlng;
    // alert("Vous avez cliqué sur la carte à la position : " + latlong);
    // console.log(ARRETS)
    let dmin = Infinity
    let arretmin = ''
    for (let ar in ARRETS){
      let dist =  Math.sqrt((ARRETS[ar].stop_lat- event.latlng.lat)**2 + (ARRETS[ar].stop_lon - event.latlng.lng)**2)
      if (dist < dmin){
        dmin=dist
        arretmin= ar
      }
    }
    console.log("Arret le plus proche: "+ ARRETS[arretmin].stop_name)
    // console.log(event.latlng.lng)
    let ValueInputLongitude = document.getElementById('inputlongitude')
    let ValueInputLatitude = document.getElementById('inputlatitude')
    ValueInputLongitude.value=ARRETS[arretmin].stop_lon
    ValueInputLatitude.value=ARRETS[arretmin].stop_lat
    if(circle!== null){
      circle.remove()
    }
       circle = L.circle(
            [ARRETS[arretmin].stop_lat, ARRETS[arretmin].stop_lon],
            {
              color: "transparent",
              fillColor: "#f0f",
              fillOpacity: 0.5,
              radius: 50,
            }
          ).addTo(map);
          circle.bindPopup(ARRETS[arretmin].stop_name)
          circle.openPopup();
}

  L.tileLayer("https://tile.openstreetmap.org/{z}/{x}/{y}.png", {
    maxZoom: 19,
    attribution: "&copy; OpenStreetMap",
  }).addTo(map);

  let url =
    "https://andrey5.but24.iutn.o2switch.site/stan/api.php?target=reseau";


  fetch(url)
    .then((response) => response.json())
    .then((data) => {
      ARRETS= data.arrets
      for (let code in data.arrets) {
        let station = data.arrets[code];
        // let dmin = Math.sqrt((station.stop_lat- e.latlng(0))**2 + (station.stop_lon - e.latlng(1))**2)
        // console.log(dmin)
        let marker = L.marker([
          parseFloat(station.stop_lat),
          parseFloat(station.stop_lon),
        ]).addTo(map);
        
        marker.on("click", () => {
          document.getElementById("Direction").innerHTML = "";
          document.getElementById("ProchainPassage").innerHTML = "";
          let chainePopup = "";
          // console.log("clic sur :", station.stop_name);
          // console.log("osmid :", station.osmid);
          let url2 = `https://andrey5.but24.iutn.o2switch.site/stan/api.php?target=passages&arret_osmid=${station.osmid}`;
          fetch(url2)
            .then((rs) => rs.json())
            .then((DATA) => {
              for (let l in DATA.lignes) {
                let ligne = DATA.lignes[l];
                chainePopup += `<br> ${ligne.route_short_name} ${ligne.direction}: ${ligne.passages[0].temps_min} minutes`;
                document.getElementById("Direction").innerHTML += `<br>${ligne.direction}: ${ligne.passages[0].temps_min}`;
              }
              console.log(chainePopup);
              marker.bindPopup(`<div>${station.stop_name}:<br>${chainePopup}</div>`);
              marker.openPopup();
            });
          document.getElementById("NomArret").textContent =station.stop_name;
        });
      }
    });
    map.on("click", clicSurCarte);
});