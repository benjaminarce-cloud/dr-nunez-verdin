export type DoctorConfig = {
  name: string;
  shortName: string;
  title: string;
  cmcper: string;
  cedula: string;
  experience: string;
  whatsapp: string;
  calUsername: string;
  clinic: string;
  address: string;
  hospital: string;
  credentials: string[];
  procedures: {
    key: string;
    highlight: boolean;
  }[];
  stats: {value: string; labelKey: string}[];
  instagram?: string;
  facebook?: string;
  website?: string;
  reviewScore?: string;
  reviewCount?: string;
  reviewSource?: string;
  metaDescription: {es: string; en: string};
};

const doctorConfig: DoctorConfig = {
  name: 'Dr. Ricardo Núñez Verdín',
  shortName: 'Dr. Núñez',
  title: 'Cirujano Plástico, Estético y Reconstructivo · Plastic, Aesthetic & Reconstructive Surgeon',
  cmcper: 'Certificación vigente CMCPER (número no público)',
  cedula: 'Cédulas 2050454 y 3625979',
  experience: 'Más de 25 años de experiencia',
  whatsapp: '523336421902',
  calUsername: 'dr-nunez-verdin',
  clinic: 'NOVAPEL',
  address: 'Blvd. Puerta de Hierro 5150 Torre C Piso 3 Int. 310, Zapopan, Jalisco',
  hospital: 'Centro Medico Puerta de Hierro Especialidades, Av. Empresarios 150, Zapopan',
  credentials: [
    'AMCPER',
    'CMCPER (certificación vigente, número no público)',
    'Cédula profesional 2050454',
    'Cédula de especialidad 3625979'
  ],
  procedures: [
    {key: 'rinoplastia', highlight: true},
    {key: 'abdominoplastia', highlight: true},
    {key: 'liposuccion-lipoescultura', highlight: false},
    {key: 'botox-acido-hialuronico', highlight: false},
    {key: 'mesoterapia', highlight: false},
    {key: 'trasplante-cabello', highlight: false},
    {key: 'cirugia-facial-estetica', highlight: false},
    {key: 'cirugia-reconstructiva', highlight: false}
  ],
  stats: [
    {value: '+25 años', labelKey: 'statsLabels.yearsExperience'},
    {value: '2', labelKey: 'statsLabels.boardCertified'},
    {value: 'Puerta de Hierro', labelKey: 'statsLabels.reviewScore'}
  ],
  instagram: undefined,
  facebook: undefined,
  website: undefined,
  reviewScore: '4.9',
  reviewCount: '4',
  reviewSource: 'Doctoralia',
  metaDescription: {
    es: 'Cirujano plástico Guadalajara Puerta de Hierro: Dr. Ricardo Núñez Verdín, cirugía estética y reconstructiva con más de 25 años de experiencia.',
    en: 'Plastic surgeon Guadalajara Mexico for plastic surgery medical tourism Mexico: Dr. Ricardo Núñez Verdín, board-certified aesthetic and reconstructive care.'
  }
};

export default doctorConfig;
