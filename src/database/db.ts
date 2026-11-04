import type { SQLiteDatabase } from 'expo-sqlite';
import type { Statut } from '../types';

// Initialisation de la base SQLite (appelée une seule fois par SQLiteProvider).
export const DATABASE_NAME = 'clinique.db';

export async function initDatabase(db: SQLiteDatabase): Promise<void> {
  await db.execAsync(`
    PRAGMA journal_mode = WAL;
    CREATE TABLE IF NOT EXISTS patients (
      id         INTEGER PRIMARY KEY AUTOINCREMENT,
      nom        TEXT    NOT NULL,
      age        INTEGER NOT NULL,
      motif      TEXT    NOT NULL,
      traitement TEXT    NOT NULL,
      statut     TEXT    NOT NULL CHECK (statut IN ('en traitement', 'guéri'))
    );
  `);

  // Données fictives de démonstration, insérées uniquement si la table est vide.
  const row = await db.getFirstAsync<{ total: number }>('SELECT COUNT(*) AS total FROM patients');
  if (row && row.total === 0) {
    const seed: [string, number, string, string, Statut][] = [
      ['Kossi Mensah', 34, 'Paludisme', 'Artéméther-luméfantrine, 3 jours', 'en traitement'],
      ['Afi Dossou', 7, 'Fracture du poignet', 'Plâtre, 6 semaines', 'en traitement'],
      ['Yao Agbodjan', 52, 'Hypertension', 'Antihypertenseur, 1 comprimé par jour', 'en traitement'],
      ['Ama Kpodar', 28, 'Infection urinaire', 'Antibiotique, 5 jours', 'guéri'],
    ];
    for (const p of seed) {
      await db.runAsync(
        'INSERT INTO patients (nom, age, motif, traitement, statut) VALUES (?, ?, ?, ?, ?)',
        p
      );
    }
  }
}
