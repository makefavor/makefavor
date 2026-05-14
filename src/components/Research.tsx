import { publications, patents } from '../data/research'
import { SectionLabel } from './SectionLabel'

export function Research() {
  return (
    <section id="research">
      <SectionLabel>Research</SectionLabel>

      <div className="research-block">
        <p className="intro">석사 과정에서 비디오 코덱(H.264/MPEG-4) 관련 연구를 했습니다.</p>

        <h3>Publications</h3>
        <ul>
          {publications.map((pub, i) => (
            <li key={i}>
              <em>{pub.title}</em>
              <br />
              {pub.venue}
            </li>
          ))}
        </ul>
      </div>

      <div className="research-block">
        <h3>Patents</h3>
        <ul>
          {patents.map((patent, i) => (
            <li key={i}>{patent}</li>
          ))}
        </ul>
      </div>
    </section>
  )
}
