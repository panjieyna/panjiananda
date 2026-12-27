import { ArrowUpIcon } from './icons'

const currentYear = new Date().getFullYear()

function scrollToTop() {
  window.scrollTo({ top: 0, behavior: 'smooth' })
}

export default function Footer() {
  return (
    <footer className="footer">
      <div className="footer-container">
        <div className="footer-main">
          <div>
            <p className="footer-name">Panji Ananda</p>
            <p>Informatics Student at Institut Teknologi Del</p>
          </div>
          <button type="button" className="btn-secondary footer-top" onClick={scrollToTop}>
            Back to top
            <ArrowUpIcon className="icon" />
          </button>
        </div>

        <p className="footer-bottom">
          &copy; {currentYear} Panji Ananda. Built with React by{' '}
          <a href="https://github.com/panjieyna" target="_blank" rel="noopener noreferrer">panjieyna</a>
        </p>
      </div>
    </footer>
  )
}
