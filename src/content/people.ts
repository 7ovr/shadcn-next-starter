import type { StaticImageData } from 'next/image'

import danielReyes from '@/content/images/people/daniel-reyes.webp'
import emilyCarver from '@/content/images/people/emily-carver.webp'
import graceEllis from '@/content/images/people/grace-ellis.webp'
import inesCastellano from '@/content/images/people/ines-castellano.webp'
import leylaAksoy from '@/content/images/people/leyla-aksoy.webp'
import milanGray from '@/content/images/people/milan-gray.webp'
import niamhGallagher from '@/content/images/people/niamh-gallagher.webp'
import signeAaberg from '@/content/images/people/signe-aaberg.webp'
import sophieLaurent from '@/content/images/people/sophie-laurent.webp'
import yuiSakamoto from '@/content/images/people/yui-sakamoto.webp'

export type Person = { name: string; role: string; company?: string; photo: StaticImageData }

export const people = {
  // Wylam, the studio in the drawings.
  grace: { name: 'Grace Ellis', role: 'Founder', photo: graceEllis },
  milan: { name: 'Milan Gray', role: 'Lead Developer', photo: milanGray },
  ines: { name: 'Ines Castellano', role: 'Design Lead', photo: inesCastellano },
  // Byrness House, their client.
  signe: { name: 'Signe Aaberg', role: 'Client', photo: signeAaberg },
  // The people who are quoted, from the companies in the hero and one client.
  emily: { name: 'Emily Carver', role: 'Co-Founder', company: 'Alnmouth', photo: emilyCarver },
  yui: { name: 'Yui Sakamoto', role: 'Head of Design', company: 'Amble', photo: yuiSakamoto },
  daniel: { name: 'Daniel Reyes', role: 'Head of Product', company: 'Craster', photo: danielReyes },
  leyla: { name: 'Leyla Aksoy', role: 'Product Designer', company: 'Ovingham', photo: leylaAksoy },
  sophie: {
    name: 'Sophie Laurent',
    role: 'Marketing Lead',
    company: 'Hepple Tea',
    photo: sophieLaurent,
  },
  niamh: {
    name: 'Niamh Gallagher',
    role: 'Head of Design',
    company: 'Craster',
    photo: niamhGallagher,
  },
} satisfies Record<string, Person>
