// Appel principal
async function fetchWeather() {

  // Récupérer les coordonnées du port choisi
  const select = document.getElementById('portSelect');
  const valeur = select.value.split(',');
  const lat  = valeur[0];
  const lon  = valeur[1];
  const port = valeur[2];

  // Appel à l'API météo marine (Open-Meteo)
  const url = 'https://marine-api.open-meteo.com/v1/marine'
            + '?latitude=' + lat
            + '&longitude=' + lon
            + '&current=wave_height,wave_period,sea_surface_temperature';

  // Appel à l'API vent (Open-Meteo)
  const urlVent = 'https://api.open-meteo.com/v1/forecast'
                + '?latitude=' + lat
                + '&longitude=' + lon
                + '&current=wind_speed_10m,wind_direction_10m,wind_gusts_10m'
                + '&wind_speed_unit=kmh';

  try {
    // Envoyer les deux requêtes
    const reponseMer  = await fetch(url);
    const reponseVent = await fetch(urlVent);

    // Convertir les réponses en objets JS
    const mer  = await reponseMer.json();
    const vent = await reponseVent.json();

    // Lire les valeurs reçues
    const vague     = mer.current.wave_height;
    const periode   = mer.current.wave_period;
    const tempMer   = mer.current.sea_surface_temperature;
    const vitVent   = vent.current.wind_speed_10m;
    const dirVent   = vent.current.wind_direction_10m;
    const rafales   = vent.current.wind_gusts_10m;

    // Afficher les valeurs dans la page
    document.getElementById('vague').textContent     = vague.toFixed(1) + ' m';
    document.getElementById('periode').textContent   = periode.toFixed(0) + ' s';
    document.getElementById('temp').textContent      = tempMer.toFixed(1) + ' °C';
    document.getElementById('vent').textContent      = vitVent.toFixed(0) + ' km/h';
    document.getElementById('direction').textContent = dirVent.toFixed(0) + '°';
    document.getElementById('rafale').textContent    = rafales.toFixed(0) + ' km/h';
    document.getElementById('nomPort').textContent   = port;

    // Calculer et afficher le niveau de sécurité
    const alerte = document.getElementById('alerte');

    if (vague > 2.5 || vitVent > 50) {
      alerte.textContent = '🔴 Mer dangereuse — Sortie déconseillée';
      alerte.className   = 'alerte danger';
    } else if (vague > 1.5 || vitVent > 30) {
      alerte.textContent = '🟡 Prudence — Conditions modérées';
      alerte.className   = 'alerte warning';
    } else {
      alerte.textContent = '🟢 Mer favorable — Bonnes conditions';
      alerte.textContent = '🟢 Mer favorable — Bonnes conditions';
      alerte.className   = 'alerte safe';
    }

    // Afficher la section résultats
    document.getElementById('result').style.display = 'block';
    document.getElementById('error').style.display  = 'none';

  } catch (erreur) {
    // Afficher un message si l'API ne répond pas
    document.getElementById('error').textContent   = '⚠️ Impossible de charger les données. Vérifiez votre connexion.';
    document.getElementById('error').style.display = 'block';
  }
}

// Lier le bouton à la fonction
document.getElementById('btnRecherche').addEventListener('click', fetchWeather);


