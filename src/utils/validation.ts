import type { PatientForm } from '../types';

export type FormErrors = Partial<Record<'nom' | 'age' | 'motif' | 'traitement', string>>;

// Validation du formulaire : renvoie un objet { champ: "message d'erreur" }.
// Un objet vide signifie que le formulaire est valide.
export function validatePatient({ nom, age, motif, traitement }: PatientForm): FormErrors {
  const errors: FormErrors = {};
  if (!nom.trim()) errors.nom = 'Veuillez saisir le nom du patient.';
  const ageNumber = Number(age);
  if (!age.trim()) errors.age = "Veuillez saisir l'âge.";
  else if (!Number.isInteger(ageNumber) || ageNumber < 0 || ageNumber > 120)
    errors.age = "L'âge doit être un nombre entre 0 et 120.";
  if (!motif.trim()) errors.motif = 'Veuillez indiquer le motif de visite.';
  if (!traitement.trim()) errors.traitement = 'Veuillez indiquer le traitement.';
  return errors;
}
