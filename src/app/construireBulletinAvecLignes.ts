import { BulletinAvecCotisations, Line } from "./types";

export const construireBulletinsAvecLignes = (
  bulletinAvecCotisations: BulletinAvecCotisations
): Line[] => {
  const { employe, cotisations } = bulletinAvecCotisations;

  const cotisationsParOrdre = cotisations.sort((a, b) => a.ordre - b.ordre);

  let base = employe.salaire;
  const lignes: Line[] = [
    {
      label: "Salaire brut",
      baseValue: base,
      percentage: null,
      value: base,
      supprimable: false,
      suppressionId: null,
    },
  ];

  for (const cotisation of cotisationsParOrdre) {
    const { libelle, pourcentage, id } = cotisation;
    const montant = Math.abs(base * pourcentage) / 100;
    lignes.push({
      label: libelle,
      baseValue: Math.round(base),
      percentage: Math.abs(pourcentage),
      value: Math.round(montant),
      supprimable: true,
      suppressionId: id,
    });
    base = Math.round(base - montant);
  }

  lignes.push({
    label: "Salaire net",
    baseValue: Math.round(base),
    percentage: null,
    value: Math.round(base),
    supprimable: false,
    suppressionId: null,
  });

  return lignes;
};
