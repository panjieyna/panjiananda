import { EmailIcon, GitHubIcon, InstagramIcon, LinkedInIcon, WhatsAppIcon } from '../components/icons'

const email = 'panjianandalumbantoruan@gmail.com'

// HP: buka aplikasi email. Laptop: buka Gmail, karena mailto: tidak bereaksi kalau tidak ada aplikasi email.
const isPhone = window.matchMedia('(hover: none) and (pointer: coarse)').matches
const emailLink = isPhone ? `mailto:${email}` : `https://mail.google.com/mail/?view=cm&fs=1&tf=1&to=${email}`

const linkedIn = 'https://www.linkedin.com/in/panji-ananda-lumbantoruan-79852b350/'

// Semua link dibuka di tab baru, kecuali mailto: yang langsung membuka aplikasi
export const linkTarget = (href) => (href.startsWith('mailto:') ? undefined : '_blank')

export const campusWebsite = 'https://www.del.ac.id/'

// Peta kampus, dibuka dari lokasi di sidebar
export const campusMap = 'https://www.google.com/maps/search/?api=1&query=Institut+Teknologi+Del'

// Link kecil di sidebar
export const socialLinks = [
  { label: 'Email', href: emailLink, Icon: EmailIcon },
  { label: 'LinkedIn', href: linkedIn, Icon: LinkedInIcon },
  { label: 'GitHub', href: 'https://github.com/panjieyna', Icon: GitHubIcon },
  { label: 'Instagram', href: 'https://instagram.com/panjianandaaa', Icon: InstagramIcon },
]

// Kartu di bagian Contact. id dipakai sebagai class warna di index.css
export const contacts = [
  { id: 'whatsapp', label: 'WhatsApp', value: '+62 821-6338-8600', href: 'https://wa.me/6282163388600', Icon: WhatsAppIcon },
  { id: 'email', label: 'Email', value: email, href: emailLink, Icon: EmailIcon },
  { id: 'linkedin', label: 'LinkedIn', value: 'Panji Ananda Lumbantoruan', href: linkedIn, Icon: LinkedInIcon },
  { id: 'github', label: 'GitHub', value: '@panjieyna', href: 'https://github.com/panjieyna', Icon: GitHubIcon },
]
