import { profile } from '../data/profile'
import { SectionLabel } from './SectionLabel'

export function Hero() {
  return (
    <section id="about" className="hero">
      <SectionLabel>About</SectionLabel>
      <h2>{profile.name}</h2>
      <div className="hero-latin">{profile.latinName}</div>
      {profile.about.map((paragraph, i) => (
        <p key={i}>{paragraph}</p>
      ))}
    </section>
  )
}
