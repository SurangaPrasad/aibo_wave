export interface Album {
  id: string
  name: string
  /** Public folder under /public, for example /gallery/silent-echo */
  localDir?: string
  s3Prefix?: string
  photographer: string
  date: string
  location: string
  guest?: string
}

export const ALBUMS: Album[] = [
  {
    id: 'TheSocietyAtSilentEcho',
    name: 'The Society at Silent Echo',
    localDir: '/gallery/silent-echo',
    photographer: 'Photography by Lumora Captures – Isuru',
    date: 'January 2, 2026',
    location: 'Kulttuuritalo Valve, Oulu, Finland',
    guest: 'Bhante M Anomadassi Thero',
  },
]
