import { Home, Route, MessageCircleQuestion } from 'lucide-react';

const NAV_ITEMS = [
  { id: 'home', icon: Home, labelKey: 'home' },
  { id: 'journey', icon: Route, labelKey: 'journey' },
  { id: 'ask', icon: MessageCircleQuestion, labelKey: 'askDHR' },
];

function Navigation({ currentPage, onNavigate, t }) {
  return (
    <nav className="bottom-nav" aria-label="Main navigation">
      {NAV_ITEMS.map(({ id, labelKey, icon: Icon }) => (
        <button
          key={id}
          type="button"
          className={`bottom-nav-item ${currentPage === id ? 'is-active' : ''}`}
          onClick={() => onNavigate(id)}
          aria-current={currentPage === id ? 'page' : undefined}
        >
          <Icon size={22} aria-hidden="true" />
          <span>{t(labelKey)}</span>
        </button>
      ))}
    </nav>
  );
}

export default Navigation;