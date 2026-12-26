import Reveal from './Reveal'

export default function Section({ id, children }) {
  return (
    <Reveal as="section" id={id} className="section" duration={0.6}>
      {children}
    </Reveal>
  )
}
