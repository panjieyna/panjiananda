import gemastik from '../assets/images/gemastik.webp'
import himasti from '../assets/images/himasti.webp'
import itdel from '../assets/images/itdel.webp'
import samsung from '../assets/images/samsung.webp'

export const cvCategories = [
  {
    title: '🎓 Education',
    items: [
      {
        logo: itdel,
        logoAlt: 'Institut Teknologi Del',
        title: 'Bachelor of Informatics',
        year: '2024 - Present',
        institution: 'Institut Teknologi Del',
        description: 'GPA: 3.30/4.0 | Focus: Software Engineering',
      },
    ],
  },
  {
    title: '💼 Organization',
    items: [
      {
        logo: himasti,
        logoAlt: 'Himasti',
        title: 'Member of Himasti',
        year: 'November 2025 - November 2026',
        institution: 'Himasti | Institut Teknologi Del',
        description:
          'Member of Himasti (Himpunan Mahasiswa Sarjana Informatika) in the Fund and Business (Danus) division.',
      },
    ],
  },
  {
    title: '🏆 Achievements',
    items: [
      {
        logo: samsung,
        logoAlt: 'Samsung',
        title: 'Participation in Samsung Solve for Tomorrow 2024',
        year: '2024',
        institution: 'Samsung',
        description: 'Authored a paper on creating a weather monitoring system.',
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
    ],
  },
]
