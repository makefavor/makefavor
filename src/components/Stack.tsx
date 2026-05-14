import { stackGroups } from '../data/stack'
import { SectionLabel } from './SectionLabel'

export function Stack() {
  return (
    <section id="stack">
      <SectionLabel>Stack</SectionLabel>
      {stackGroups.map((group, gi) => (
        <div className="stack-group" key={gi}>
          <p className="stack-intro">{group.intro}</p>
          {group.rows.map((row) => (
            <div className="stack-row" key={row.key}>
              <span className="key">{row.key}</span>
              <span className="val">{row.val}</span>
            </div>
          ))}
        </div>
      ))}
    </section>
  )
}
