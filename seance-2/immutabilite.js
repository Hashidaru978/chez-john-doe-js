// Séance 2 – Atelier 2 : un panier qui ne se modifie jamais.

import { plats, commandes } from "../donnees/menu.js";
import { verifier, bilan } from "../outils/verifier.js";

// Gèle un objet à tous les niveaux
function gelerTout(valeur) {
  if (valeur && typeof valeur === "object") {
    Object.values(valeur).forEach(gelerTout);
    Object.freeze(valeur);
  }
  return valeur;
}

// ---------- Étape 1 : observer le problème ----------
// Ne pas corriger cette fonction

function ajouterAuPanierMauvais(panier, ligne) {
  panier.push(ligne);
  return panier;
}

// ---------- Étape 2 : le panier immuable ----------

// 3. Ajouter une ligne au panier
function ajouterAuPanier(panier, ligne) {
  return [...panier, ligne];
}

// 4. Retirer un plat du panier
function retirerDuPanier(panier, platId) {
  return panier.filter((l) => l.platId !== platId);
}

// 5. Changer la quantité d'un plat
function changerQuantite(panier, platId, quantite) {
  return panier.map((l) => (l.platId === platId ? { ...l, quantite } : l));
}

// 6. Trier du plus grand au plus petit
function trierParQuantite(panier) {
  return panier.toSorted((a, b) => b.quantite - a.quantite);
}

// ---------- Étape 3 : commandes et carte ----------

// 7. Changer le statut d'une commande
function changerStatut(liste, id, statut) {
  return liste.map((c) => (c.id === id ? { ...c, statut } : c));
}

// 8. Augmenter les prix
function augmenterLesPrix(liste, pourcentage) {
  return liste.map((p) => ({
    ...p,
    prix: Math.round(p.prix * (1 + pourcentage / 100)),
  }));
}

// 9. Modifier le quartier d'une commande
function demenager(commande, quartier) {
  return {
    ...commande,
    adresse: {
      ...commande.adresse,
      quartier,
    },
  };
}

// ---------- Vérifications : ne pas modifier ----------

const essayer = (fn) => {
  try {
    return fn();
  } catch (e) {
    return `Erreur : ${e.message}`;
  }
};

const panier = gelerTout([
  { platId: "P01", quantite: 2 },
  { platId: "B01", quantite: 1 },
]);

const carte = gelerTout(structuredClone(plats));
const liste = gelerTout(structuredClone(commandes));

console.log("\nÉtape 1");

console.log(
  "  ajouterAuPanierMauvais →",
  essayer(() => ajouterAuPanierMauvais(panier, { platId: "D01", quantite: 1 })),
);

console.log("\nÉtape 2");

verifier(
  "3. ajouterAuPanier",
  essayer(() => ajouterAuPanier(panier, { platId: "D01", quantite: 1 })),
  [
    { platId: "P01", quantite: 2 },
    { platId: "B01", quantite: 1 },
    { platId: "D01", quantite: 1 },
  ],
);

verifier(
  "4. retirerDuPanier",
  essayer(() => retirerDuPanier(panier, "P01")),
  [{ platId: "B01", quantite: 1 }],
);

verifier(
  "5. changerQuantite",
  essayer(() => changerQuantite(panier, "B01", 4)),
  [
    { platId: "P01", quantite: 2 },
    { platId: "B01", quantite: 4 },
  ],
);

verifier(
  "6. trierParQuantite",
  essayer(() => trierParQuantite([...panier].reverse())),
  [
    { platId: "P01", quantite: 2 },
    { platId: "B01", quantite: 1 },
  ],
);

verifier("le panier d'origine n'a pas changé", panier, [
  { platId: "P01", quantite: 2 },
  { platId: "B01", quantite: 1 },
]);

console.log("\nÉtape 3");

const statuts = essayer(() => changerStatut(liste, 103, "livree"));

verifier(
  "7. changerStatut : la 103 est livrée",
  statuts?.find?.((c) => c.id === 103)?.statut,
  "livree",
);

verifier(
  "7. changerStatut : les autres n'ont pas changé",
  statuts?.find?.((c) => c.id === 102)?.statut,
  "en_preparation",
);

verifier(
  "7. la liste d'origine n'a pas changé",
  liste.find((c) => c.id === 103).statut,
  "en_attente",
);

const augmentes = essayer(() => augmenterLesPrix(carte, 10));

verifier("8. augmenterLesPrix : Garba à 1100", augmentes?.[0]?.prix, 1100);

verifier("8. augmenterLesPrix : Dêguê à 770", augmentes?.at?.(-1)?.prix, 770);

verifier(
  "8. augmenterLesPrix garde les autres propriétés",
  augmentes?.[0]?.nom,
  "Garba",
);

const demenagee = essayer(() => demenager(liste[0], "Riviera"));

verifier(
  "9. demenager : nouveau quartier",
  demenagee?.adresse?.quartier,
  "Riviera",
);

verifier(
  "9. demenager : la ville est gardée",
  demenagee?.adresse?.ville,
  "Abidjan",
);

verifier(
  "9. l'adresse d'origine n'a pas changé",
  liste[0].adresse.quartier,
  "Cocody",
);

bilan();
