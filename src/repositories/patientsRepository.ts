import type { SQLiteDatabase } from 'expo-sqlite';
import type { Patient, Statut } from '../types';

// Toutes les requêtes SQL sur la table « patients » sont ici (CRUD).
// `db` est l'objet renvoyé par useSQLiteContext().

export function getAllPatients(db: SQLiteDatabase): Promise<Patient[]> {
  return db.getAllAsync<Patient>('SELECT * FROM patients ORDER BY id DESC');
}

export function getPatientById(db: SQLiteDatabase, id: number): Promise<Patient | null> {
  return db.getFirstAsync<Patient>('SELECT * FROM patients WHERE id = ?', [id]);
}

export async function addPatient(db: SQLiteDatabase, patient: Omit<Patient, 'id'>): Promise<number> {
  const { nom, age, motif, traitement, statut } = patient;
  const result = await db.runAsync(
    'INSERT INTO patients (nom, age, motif, traitement, statut) VALUES (?, ?, ?, ?, ?)',
    [nom, age, motif, traitement, statut]
  );
  return result.lastInsertRowId;
}

export async function updatePatient(
  db: SQLiteDatabase,
  id: number,
  changes: { traitement: string; statut: Statut }
): Promise<void> {
  await db.runAsync('UPDATE patients SET traitement = ?, statut = ? WHERE id = ?', [
    changes.traitement,
    changes.statut,
    id,
  ]);
}

export async function deletePatient(db: SQLiteDatabase, id: number): Promise<void> {
  await db.runAsync('DELETE FROM patients WHERE id = ?', [id]);
}
