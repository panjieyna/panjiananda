import itrushCertificate from '../assets/certificates/itrush.webp'
import pandiCertificate from '../assets/certificates/pandi.webp'
import penaCertificate from '../assets/certificates/pena.webp'
import gemastik from '../assets/images/gemastik.webp'
import himasti from '../assets/images/himasti.webp'
import itdel from '../assets/images/itdel.webp'
import itrush from '../assets/images/itrush.webp'
import pandi from '../assets/images/pandi.webp'
import pena from '../assets/images/pena.webp'
import samsung from '../assets/images/samsung.webp'
import { GraduationCapIcon, TrophyIcon, UsersIcon } from '../components/icons'

export const cvCategories = [
  {
    title: 'Education',
    Icon: GraduationCapIcon,
    items: [
      {
        logo: itdel,
        logoAlt: 'Institut Teknologi Del',
        title: 'Bachelor of Informatics',
        year: '2024 - Present',
        institution: 'Institut Teknologi Del',
      },
    ],
  },
  {
    title: 'Organization',
    Icon: UsersIcon,
    items: [
      {
        logo: himasti,
        logoAlt: 'Himasti',
        title: 'Member of Himasti',
        year: 'November 2025 - November 2027',
        institution: 'Himasti | Institut Teknologi Del',
        description:
          'Member of Himasti (Himpunan Mahasiswa Sarjana Informatika) in the Fund and Business (Danus) division.',
      },
    ],
  },
  {
    title: 'Achievements',
    Icon: TrophyIcon,
    // Yang terbaru ditaruh paling atas. certificate boleh dikosongkan, tombolnya tidak akan tampil
    items: [
      {
        logo: itrush,
        logoAlt: 'IT RUSH',
        title: 'Participation in IT RUSH 2026',
        year: 'November 2026',
        institution: 'HIMATIF | Universitas Bengkulu',
        description:
          'Competed in the national web development competition on using AI to empower communities and sustain coastal areas and tropical forests.',
        certificate: itrushCertificate,
      },
      {
        logo: pena,
        logoAlt: 'Pena Competition',
        title: 'Finalist in PENA 2 (National Essay Week)',
        year: 'May 2026',
        institution: 'Pena Competition | Universitas Dhyana Pura',
        description: 'Reached the final of a national essay competition held in Bali.',
        certificate: penaCertificate,
      },
      {
        logo: pandi,
        logoAlt: 'PANDI',
        title: 'Certificate of Achievement, Batak Script Website',
        year: 'August 2025',
        institution: 'PANDI | .id Registry',
        description:
          'Recognized for dedication and creativity in developing boanaksara.id, a website that helps preserve the Batak script.',
        certificate: pandiCertificate,
      },
      {
        logo: gemastik,
        logoAlt: 'Gemastik',
        title: 'Participation in Gemastik 2025',
        year: '2025',
        institution: 'Gemastik',
        description:
          'Designed TanoGrow, an application that helps farmers manage farming activities more efficiently.',
      },
      {
        logo: samsung,
        logoAlt: 'Samsung',
        title: 'Participation in Samsung Solve for Tomorrow 2024',
        year: '2024',
        institution: 'Samsung',
        description: 'Authored a paper on creating a weather monitoring system.',
      },
    ],
  },
]
