/** Période d'un rapport : dates ISO `YYYY-MM-DD`, en heure locale (comme SocleDatePicker). */
export interface Periode {
  debut: string
  fin: string
}

const deuxChiffres = (n: number) => String(n).padStart(2, '0')

/** Date locale au format ISO `YYYY-MM-DD`. */
export const iso = (d: Date) => `${d.getFullYear()}-${deuxChiffres(d.getMonth() + 1)}-${deuxChiffres(d.getDate())}`

/** Premier et dernier jour du mois de `date` (aujourd'hui par défaut), décalé de `decalage` mois. */
export function moisDe(date: Date | string = new Date(), decalage = 0): Periode {
  const d = typeof date === 'string' ? new Date(`${date}T00:00`) : date
  return {
    debut: iso(new Date(d.getFullYear(), d.getMonth() + decalage, 1)),
    fin: iso(new Date(d.getFullYear(), d.getMonth() + decalage + 1, 0)),
  }
}

/** Premier et dernier jour de l'année de `date` (aujourd'hui par défaut), décalée de `decalage` années. */
export function anneeDe(date: Date | string = new Date(), decalage = 0): Periode {
  const d = typeof date === 'string' ? new Date(`${date}T00:00`) : date
  const annee = d.getFullYear() + decalage
  return { debut: `${annee}-01-01`, fin: `${annee}-12-31` }
}
