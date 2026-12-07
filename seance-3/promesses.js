// Séance 3 – Atelier 2 : la cuisine de Chez John Doe.

import { verifier, bilan, pause } from "../outils/verifier.js";

function preparerPlat(nom, ms) {
  return new Promise((resolve, reject) => {
    if (nom === "Foutou sauce graine") {
      reject(new Error(`${nom} : plus d'ingrédients`));
      return;
    }

    setTimeout(() => resolve(`${nom} prêt`), ms);
  });
}

// ---------- Étape 1 : then, catch, finally ----------

function etape1(nom) {
  return preparerPlat(nom, 1000)
    .then((message) => console.log(message))
    .catch((erreur) => console.log("Erreur :", erreur.message))
    .finally(() => console.log("Ticket fermé"));
}

// ---------- Étape 2 : async / await ----------

async function servirMenu() {
  const debut = Date.now();

  const entree = await preparerPlat("Salade d'avocat", 500);
  console.log(entree);

  const plat = await preparerPlat("Kedjenou de poulet", 1000);
  console.log(plat);

  const dessert = await preparerPlat("Dêguê", 300);
  console.log(dessert);

  return Date.now() - debut;
}

// ---------- Étape 3 : les erreurs ----------

async function servirAvecSecours(nom) {
  try {
    return await preparerPlat(nom, 300);
  } catch (erreur) {
    console.log("Erreur :", erreur.message);
    return await preparerPlat("Garba", 300);
  } finally {
    console.log("Ticket fermé");
  }
}

async function verifierCommande(commande) {
  if (commande.lignes.length === 0) {
    throw new Error("Commande vide");
  }

  return "Commande valide";
}

// ---------- Exécution et vérifications : ne pas modifier ----------

console.log("\nÉtape 1");

await etape1("Garba");
await etape1("Foutou sauce graine");
await pause(100);

console.log("\nÉtape 2");

const duree = await servirMenu();

verifier(
  "servirMenu dure environ 1800 ms",
  typeof duree === "number" && duree >= 1750 && duree < 2100,
  true,
);

console.log("\nÉtape 3");

verifier(
  "servirAvecSecours(Alloco poisson)",
  await servirAvecSecours("Alloco poisson"),
  "Alloco poisson prêt",
);

verifier(
  "servirAvecSecours(Foutou) sert un Garba",
  await servirAvecSecours("Foutou sauce graine"),
  "Garba prêt",
);

verifier(
  "commande valide",
  await verifierCommande({
    lignes: [{ platId: "P01", quantite: 1 }],
  }),
  "Commande valide",
);

const resultat = await verifierCommande({ lignes: [] }).then(
  () => "pas d'erreur",
  (erreur) => erreur.message,
);

verifier("commande vide → promesse rompue", resultat, "Commande vide");

bilan();
