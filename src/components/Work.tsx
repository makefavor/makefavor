import { Fragment } from 'react'
import { work } from '../data/work'
import { SectionLabel } from './SectionLabel'

function renderEmphasis(text: string) {
  const parts = text.split(/(\*[^*]+\*)/g)
  return parts.map((part, i) => {
    if (part.startsWith('*') && part.endsWith('*')) {
      return <em key={i}>{part.slice(1, -1)}</em>
    }
    return <Fragment key={i}>{part}</Fragment>
  })
}

export function Work() {
  return (
    <section id="work">
      <SectionLabel>Work</SectionLabel>
      {work.map((item) => (
        <div className="work-item" key={item.company + item.period}>
          <div className="work-head">
            <h3>{item.company}</h3>
            <div className="period">{item.period}</div>
          </div>
          <div className="work-role">{item.role}</div>
          {item.summary && <div className="work-body">{renderEmphasis(item.summary)}</div>}
          {item.bullets && (
            <ul>
              {item.bullets.map((bullet, i) => (
                <li key={i}>{bullet}</li>
              ))}
            </ul>
          )}
        </div>
      ))}
    </section>
  )
}
