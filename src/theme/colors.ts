// Palette volontairement limitée : chaque couleur garde le même rôle partout.
export const colors = {
  primary: '#EC3013', // actions principales, focus, statut « guéri »
  primaryDark: '#7C1405', // texte sur fond primaire clair
  primarySoft: '#FFF2EF', // fond du statut « en traitement »
  text: '#201E1D', // texte
  textMuted: '#444141',
  background: '#F3F2F2',
  surface: '#FFFFFF',
  border: '#C9C6C6',
  error: '#B00020',
} as const;

// Taille tactile minimale demandée par le cahier des charges (48 dp).
export const MIN_TOUCH = 48;
