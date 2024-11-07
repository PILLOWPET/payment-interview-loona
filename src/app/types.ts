export type Month =
  | "1"
  | "2"
  | "3"
  | "4"
  | "5"
  | "6"
  | "7"
  | "8"
  | "9"
  | "10"
  | "11"
  | "12";

export type Line = {
  label: string;
  baseValue: number;
  percentage: number | null;
  value: number;
  supprimable: boolean;
  suppressionId: string | null;
};

export type Employe = {
  prenom: string;
  nom: string;
  salaire: number;
  id: string;
};

export type BulletinAvecCotisations = {
  annee: string;
  mois: string;
  employeId: string;
  cotisations: {
    id: string;
    libelle: string;
    ordre: number;
    pourcentage: number;
  }[];
  employe: Employe;
};

export type Bulletin = {
  annee: string;
  mois: string;
  employe: Employe;
};
