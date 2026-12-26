const NAVBAR_SPACE = 80

// Link ke section di halaman ini, dengan jarak supaya judul tidak tertutup navbar
export default function SectionLink({ to, onClick, ...props }) {
  function handleClick(e) {
    e.preventDefault()
    onClick?.()
    window.scrollTo({
      top: document.getElementById(to).offsetTop - NAVBAR_SPACE,
      behavior: 'smooth',
    })
  }

  return <a href={`#${to}`} onClick={handleClick} {...props} />
}
