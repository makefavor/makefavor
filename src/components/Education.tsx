import { SectionLabel } from './SectionLabel'

export function Education() {
  return (
    <section id="education">
      <SectionLabel>Education</SectionLabel>
      <div className="education-item">
        <h3>세종대학교 대학원 · 정보통신공학과 공학석사</h3>
        <div className="meta">2003 — 2006</div>
        <div className="thesis">
          학위 논문: <em>Efficient Motion Estimation Algorithms for H.264/MPEG-4 Part 10</em>
        </div>
      </div>
      <div className="education-item">
        <h3>세종대학교 · 정보통신공학과 공학사</h3>
      </div>
    </section>
  )
}
