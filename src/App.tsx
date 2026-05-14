import { Sidebar } from './components/Sidebar'
import { Hero } from './components/Hero'
import { Work } from './components/Work'
import { Research } from './components/Research'
import { Education } from './components/Education'
import { Stack } from './components/Stack'
import { useActiveSection } from './hooks/useActiveSection'
import { profile } from './data/profile'

const NAV_ITEMS = [
  { id: 'about', label: 'About' },
  { id: 'work', label: 'Work' },
  { id: 'research', label: 'Research' },
  { id: 'education', label: 'Education' },
  { id: 'stack', label: 'Stack' },
]

const SECTION_IDS = NAV_ITEMS.map((item) => item.id)

export function App() {
  const activeId = useActiveSection(SECTION_IDS)

  return (
    <div className="container">
      <Sidebar navItems={NAV_ITEMS} activeId={activeId} />
      <main>
        <Hero />
        <Work />
        <Research />
        <Education />
        <Stack />
        <div className="footer">
          <span>© {profile.latinName}</span>
          <span>{profile.email}</span>
        </div>
      </main>
    </div>
  )
}
