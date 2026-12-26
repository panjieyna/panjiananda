import { EmailIcon, GitHubIcon, InstagramIcon, WhatsAppIcon } from '../components/icons'

// Link kecil di sidebar
export const socialLinks = [
  {
    label: 'Email',
    href: 'https://mail.google.com/mail/u/0/?view=cm&fs=1&tf=1&to=panjianandalumbantoruan@gmail.com',
    Icon: EmailIcon,
  },
  { label: 'GitHub', href: 'https://github.com/ifs24044', Icon: GitHubIcon },
  { label: 'Instagram', href: 'https://instagram.com/panjianandaaa', Icon: InstagramIcon },
]

// Kartu di bagian Contact. id dipakai sebagai class warna di index.css
export const contacts = [
  { id: 'whatsapp', label: 'WhatsApp', value: '+62 821-6338-8600', href: 'https://wa.me/6282163388600', Icon: WhatsAppIcon },
  { id: 'email', label: 'Email', value: 'panjianandalumbantoruan@gmail.com', href: 'mailto:panjianandalumbantoruan@gmail.com', Icon: EmailIcon },
  { id: 'instagram', label: 'Instagram', value: '@panjianandaaa', href: 'https://instagram.com/panjianandaaa', Icon: InstagramIcon },
  { id: 'github', label: 'GitHub', value: '@ifs24044', href: 'https://github.com/ifs24044', Icon: GitHubIcon },
]
