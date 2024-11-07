import { BulletinAvecCotisations, Line } from "./types";

export const construireBulletinsAvecLignes = (
  bulletinAvecCotisations: BulletinAvecCotisations
): Line[] => {
  const { employe, cotisations } = bulletinAvecCotisations;

  const cotisationsParOrdre = cotisations.sort((a, b) => a.ordre - b.ordre);

  let base = employe.salaire;
  const lignes: Line[] = [
    { label: "Salaire brut", baseValue: base, percentage: null, value: base },
  ];

  for (const cotisation of cotisationsParOrdre) {
    const { libelle, pourcentage } = cotisation;
    const montant = Math.abs(base * pourcentage) / 100;
    lignes.push({
      label: libelle,
      baseValue: Math.round(base),
      percentage: Math.abs(pourcentage),
      value: Math.round(montant),
    });
    base = Math.round(base - montant);
  }

  lignes.push({
    label: "Salaire net",
    baseValue: Math.round(base),
    percentage: null,
    value: Math.round(base),
  });

  return lignes;
};
