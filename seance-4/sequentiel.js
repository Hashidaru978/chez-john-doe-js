// Séance 4 – Atelier 1 : le stock de toute la carte.
// node seance-4/sequentiel.js

import { plats } from "../donnees/menu.js";
import { API, obtenirJSON, chronometrer } from "../outils/api.js";
import { verifier, bilan } from "../outils/verifier.js";

// 1. Version séquentielle
async function stocksSequentiels(liste) {
  const stocks = [];

  for (const plat of liste) {
    const stock = await obtenirJSON(`${API}/stock/${plat.id}`);
    stocks.push(stock);
  }

  return stocks;
}

// 3. Version concurrente
async function stocksConcurrents(liste) {
  return await Promise.all(
    liste.map((plat) => obtenirJSON(`${API}/stock/${plat.id}`)),
  );
}

// ---------- Exécution : ne pas modifier ----------
console.log("\nVersion séquentielle… (patience)");
const seq = await chronometrer(() => stocksSequentiels(plats));
console.log(`  Durée : ${seq.ms} ms`);
verifier("12 stocks reçus", seq.resultat?.length, 12);
verifier("stock de P01", seq.resultat?.[0], { platId: "P01", quantite: 21 });

console.log("\nVersion concurrente…");
const conc = await chronometrer(() => stocksConcurrents(plats));
console.log(`  Durée : ${conc.ms} ms`);
verifier("mêmes résultats", conc.resultat, seq.resultat);
verifier("au moins 5 fois plus rapide", conc.ms * 5 < seq.ms, true);
bilan();
