import aksara from '../assets/images/aksara.webp'
import ksdas from '../assets/images/ksdas.webp'
import rimbaguard from '../assets/images/rimbaguard.webp'
import ruangstok from '../assets/images/ruangstok.webp'
import tenggat from '../assets/images/tenggat.webp'

// Untuk menambah proyek, tambahkan satu objek di sini. Urutannya sama dengan di halaman.
// - contributions: boleh dikosongkan
// - tags: icon-nya diatur di tech.js
// - links: type 'live', 'github', atau 'figma'. Link pertama dibuka saat gambar diklik.
export const projects = [
  {
    title: 'KSDAS - Partnership Data & Analytics System, Institut Teknologi Del',
    year: 2026,
    image: ksdas,
    imageAlt: 'Screenshot KSDAS login page',
    description:
      'A web system for the Partnership Office (Biro Kerjasama) of Institut Teknologi Del to manage cooperation documents (MoU, PKS, and IA) and analyze partnerships for accreditation. Built by three teams in Scrum sprints; I worked as a frontend developer in Module C (Analytics & Reporting).',
    contributions: [
      'Analytics dashboard with summary cards, charts by document type, status, and scope, a study-program filter, and a partner distribution map.',
      'SPMI & AMI (internal quality audit) pages with year-over-year trends, carry-over documents, and a Dikti report view.',
      'An evidence panel that lets accreditation assessors trace real benefits and supporting links from each cooperation document.',
      'Non-conformity comments on MoU, PKS, and IA pages, with an admin notification bell to track follow-ups.',
      'Responsive layouts across all three modules and fixes for issues found in QA.',
    ],
    tags: ['Laravel', 'Livewire', 'Tailwind CSS', 'PostgreSQL'],
    links: [
      { type: 'live', href: 'https://kerjasama.del.ac.id', note: 'institutional sign-in' },
      { type: 'github', href: 'https://github.com/rantydevianasiahaan01/KSDAS-Kerjasama-Data-and-Analytic-System-' },
    ],
  },
  {
    title: 'RimbaGuard - AI-Assisted Forest Threat Reporting',
    year: 2026,
    image: rimbaguard,
    imageAlt: 'Screenshot RimbaGuard home page',
    description:
      'A web app that helps communities report forest threats such as illegal logging and forest fires, and helps officers decide which reports to inspect first.',
    tags: ['Nuxt.js', 'TypeScript', 'Supabase', 'Google Gemini API', 'Leaflet'],
    links: [
      { type: 'live', href: 'https://rimbaguard.vercel.app' },
      { type: 'github', href: 'https://github.com/panjieyna/rimbaguard' },
    ],
  },
  {
    title: 'Ruang Stok',
    year: 2026,
    image: ruangstok,
    imageAlt: 'Screenshot Ruang Stok login page',
    description: 'A web app to record items, monitor stock levels, and manage inventory in one workspace.',
    tags: ['Laravel', 'Livewire', 'PHP', 'Tailwind CSS', 'MySQL'],
    links: [
      { type: 'live', href: 'https://ruangstok.vercel.app' },
      { type: 'github', href: 'https://github.com/panjieyna/ruang-stok' },
    ],
  },
  {
    title: 'Tenggat',
    year: 2026,
    image: tenggat,
    imageAlt: 'Screenshot Tenggat task board',
    description:
      'A web app for students to track assignments, deadlines, and progress on a three-column board (To do, In progress, Done).',
    tags: ['Vue.js', 'Bun', 'SQLite', 'Vite', 'Vitest'],
    links: [
      { type: 'live', href: 'https://tenggat-manage.vercel.app' },
      { type: 'github', href: 'https://github.com/panjieyna/Tenggat' },
    ],
  },
  {
    title: 'Boan Aksara',
    year: 2024,
    image: aksara,
    imageAlt: 'Screenshot Boan Aksara website',
    description:
      'Boan Aksara, website for learning more about Batak script, the history of the script, and learning to write Batak script.',
    tags: ['Laravel', 'HTML', 'CSS', 'JavaScript'],
    links: [{ type: 'github', href: 'https://github.com/bryansiagian/BoanAksara' }],
  },
]
