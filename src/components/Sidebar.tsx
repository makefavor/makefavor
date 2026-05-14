import { profile } from '../data/profile'

type NavItem = { id: string; label: string }

type Props = {
  navItems: NavItem[]
  activeId: string
}

export function Sidebar({ navItems, activeId }: Props) {
  return (
    <aside className="sidebar">
      <div>
        <div className="sidebar-header">
          <h1>{profile.name}</h1>
          <div className="latin">{profile.latinName}</div>
        </div>
        <nav className="nav">
          {navItems.map((item) => (
            <a
              key={item.id}
              href={`#${item.id}`}
              className={activeId === item.id ? 'active' : undefined}
            >
              {item.label}
            </a>
          ))}
        </nav>
      </div>
      <div className="sidebar-footer">
        <a href={`mailto:${profile.email}`}>{profile.email}</a>
        <br />
        {profile.location}
        <br />
        <br />
        © {new Date().getFullYear()}
      </div>
    </aside>
  )
}
