// Types partagés par toute l'application.

export type Statut = 'en traitement' | 'guéri';

// Une ligne de la table « patients ».
export interface Patient {
  id: number;
  nom: string;
  age: number;
  motif: string;
  traitement: string;
  statut: Statut;
}

// Données saisies dans le formulaire d'ajout (l'âge est du texte tant qu'il n'est pas validé).
export interface PatientForm {
  nom: string;
  age: string;
  motif: string;
  traitement: string;
  statut: Statut;
}

// Écrans de la navigation et paramètres attendus par chacun.
export type RootStackParamList = {
  PatientList: undefined;
  AddPatient: undefined;
  PatientDetail: { id: number };
};
