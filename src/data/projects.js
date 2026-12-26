import aksara from '../assets/images/aksara.webp'
import ananta from '../assets/images/ananta.webp'
import baribatao from '../assets/images/baribatao.webp'
import desain from '../assets/images/desain.webp'

// Untuk menambah proyek, tambahkan satu objek di sini.
// platform: 'github' atau 'figma'. Nama di tags harus ada di tech.js.
export const projects = [
  {
    title: 'Ananta-Resto Menu Management',
    year: 2025,
    image: ananta,
    imageAlt: 'Screenshot Ananta-Resto Menu Management',
    description: 'Ananta-Resto Menu Management built with Spring Boot, thymeleaf.',
    tags: ['Spring Boot', 'Thymeleaf'],
    link: 'https://github.com/ifs24044/ifs24044-pbo-proyek',
    platform: 'github',
  },
  {
    title: 'Boan Aksara',
    year: 2024,
    image: aksara,
    imageAlt: 'Screenshot Boan Aksara website',
    description:
      'Boan Aksara, website for learning more about Batak script, the history of the script, and learning to write Batak script.',
    tags: ['Laravel', 'HTML', 'CSS', 'JavaScript'],
    link: 'https://github.com/bryansiagian/BoanAksara',
    platform: 'github',
  },
  {
    title: 'TanoGrow',
    year: 2024,
    image: desain,
    imageAlt: 'Screenshot TanoGrow Figma design',
    description:
      'TanoGrow is designed to make it easier for farmers to find out news about agricultural products, weather and markets.',
    tags: ['Figma'],
    link: 'https://www.figma.com/proto/a7XZrJRBJtqRI3Sx3JYUbm/TanoGrow?node-id=3-2&t=XAnsORH50UgmRd1v-1&starting-point-node-id=3%3A2',
    platform: 'figma',
  },
  {
    title: 'Bariba Tao',
    year: 2024,
    image: baribatao,
    imageAlt: 'Screenshot Bariba Tao logistics system',
    description:
      'A system for ordering goods delivery services to regional areas in Indonesia. Built with Bootstrap.',
    tags: ['Bootstrap', 'HTML', 'CSS', 'JavaScript'],
    link: 'https://github.com/ifs24044/BaribaTao.Logistic',
    platform: 'github',
  },
]
