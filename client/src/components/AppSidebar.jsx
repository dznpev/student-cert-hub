import { useState } from 'react'
import hutechLogo from '../assets/hutech-logo.png'
import hutechMark from '../assets/hutech-mark.png'

export default function AppSidebar({ navigationId, navigationLabel, sections, activeSectionId, onSelectSection, onHome, children }) {
  const [menuOpen, setMenuOpen] = useState(false)
  const [collapsed, setCollapsed] = useState(false)

  const className = 'portal-sidebar'
    + (menuOpen ? ' portal-sidebar--open' : '')
    + (collapsed ? ' portal-sidebar--collapsed' : '')

  const logo = (
    <span className="portal-logo-chip portal-logo-chip--framed">
      <img className="portal-logo-chip__img portal-logo-chip__img--full"
        src={hutechLogo} alt="HUTECH" width={927} height={234} />
      <img className="portal-logo-chip__img portal-logo-chip__img--mark"
        src={hutechMark} alt="HUTECH" width={180} height={180} />
    </span>
  )

  return (
    <aside className={className}>
      {/* The trigger comes before the panel in DOM order so opening the overlay
          keeps it inside the tab sequence (a Tab from the trigger enters the
          nav). It is position:fixed below 992px, so it stays reachable without
          being a descendant of the sliding surface (R37). Icon only: the word
          "Menu" belongs in the accessible name, not in the chrome. */}
      <button type="button" className="portal-sidebar__toggle"
        aria-label={menuOpen ? 'Đóng menu điều hướng' : 'Mở menu điều hướng'}
        aria-controls={navigationId} aria-expanded={menuOpen} onClick={() => setMenuOpen((open) => !open)}>
        <svg className="portal-sidebar__toggle-icon portal-sidebar__toggle-icon--open"
          width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor"
          strokeWidth="1.8" strokeLinecap="round" aria-hidden="true">
          <path d="M4 7h16M4 12h16M4 17h16" />
        </svg>
        <svg className="portal-sidebar__toggle-icon portal-sidebar__toggle-icon--close"
          width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor"
          strokeWidth="1.8" strokeLinecap="round" aria-hidden="true">
          <path d="m6 6 12 12M18 6 6 18" />
        </svg>
      </button>

      {/* The sliding surface is this inner panel, never the trigger. */}
      <div className="portal-sidebar__panel">
        {/* Brand block: the logo alone, framed so it reads on the white rail.
            Its height matches the topbar, so the two headers share one hairline
            across the shell instead of two unrelated sizes. The shield mark is
            the favicon, shown only on the 72px rail where the wordmark would be
            illegible. */}
        <div className="portal-sidebar__brand">
          {onHome ? (
            <button type="button" className="portal-sidebar__logo-button" aria-label="HUTECH — Về trang chủ"
              title="HUTECH" onClick={() => { setMenuOpen(false); onHome() }}>
              {logo}
            </button>
          ) : logo}
        </div>

        <nav id={navigationId} aria-label={navigationLabel} className="portal-nav">
          {sections.map(({ group, items }, index) => (
            <div className="portal-nav__group" key={group ?? index}>
              {group && <p className="portal-nav__group-label">{group}</p>}
              <ul className="portal-nav__list">
                {items.map((item) => {
                  const active = item.id === activeSectionId
                  return (
                    <li key={item.id}>
                      <button type="button"
                        className={'portal-nav__item' + (active ? ' portal-nav__item--active' : '')}
                        aria-current={active ? 'page' : undefined}
                        title={collapsed ? item.title : undefined}
                        onClick={() => { setMenuOpen(false); onSelectSection(item.id) }}>
                        {item.icon && <span className="portal-nav__icon" aria-hidden="true">{item.icon}</span>}
                        <span className="portal-nav__label">{item.title}</span>
                        {item.badge > 0 && <span className="portal-nav__badge">{item.badge}</span>}
                      </button>
                    </li>
                  )
                })}
              </ul>
            </div>
          ))}
          {children}
        </nav>

        {/* Desktop-only collapse control, pinned to the foot so the logo keeps
            the top of the rail to itself. */}
        <div className="portal-sidebar__foot">
          <button type="button" className="portal-sidebar__collapse"
            aria-label={collapsed ? 'Mở rộng thanh điều hướng' : 'Thu gọn thanh điều hướng'}
            aria-expanded={!collapsed} aria-controls={navigationId}
            onClick={() => setCollapsed((value) => !value)}>
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor"
              strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <path d="m15 6-6 6 6 6" />
            </svg>
            <span className="portal-sidebar__collapse-label">Thu gọn</span>
          </button>
        </div>
      </div>
    </aside>
  )
}
