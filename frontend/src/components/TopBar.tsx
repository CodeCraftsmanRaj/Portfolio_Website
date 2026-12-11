import React, { useState, useEffect } from 'react';
import { OsMode, PageView, navItems, ThemeName, themes } from '../data/portfolioData';
import { OsSwitcher } from './OsSwitcher';

interface TopBarProps {
  mode: OsMode;
  activeView: PageView;
  onViewChange: (view: PageView) => void;
  onModeChange: (mode: OsMode) => void;
  terminalOpen: boolean;
  onToggleTerminal: () => void;
  mobileMenuOpen: boolean;
  onToggleMobileMenu: () => void;
  theme: ThemeName;
  onThemeChange: (theme: ThemeName) => void;
}

const BRAND = 'Raj Mathuria';

function useClock(): string {
  const [time, setTime] = useState('');
  useEffect(() => {
    const update = () => {
      const now = new Date();
      setTime(now.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }));
    };
    update();
    const id = setInterval(update, 10000);
    return () => clearInterval(id);
  }, []);
  return time;
}

export const TopBar: React.FC<TopBarProps> = ({
  mode,
  activeView,
  onViewChange,
  onModeChange,
  terminalOpen,
  onToggleTerminal,
  mobileMenuOpen,
  onToggleMobileMenu,
  theme,
  onThemeChange,
}) => {
  const time = useClock();
  const [activitiesOpen, setActivitiesOpen] = useState(false);
  const isMobileOs = mode === 'ANDROID' || mode === 'IOS';

  const go = (view: PageView) => {
    onViewChange(view);
    if (mobileMenuOpen) onToggleMobileMenu();
    setActivitiesOpen(false);
  };

  const themePicker = (
    <div className="theme-picker" role="group" aria-label="Colour theme">
      {themes.map((option) => (
        <button
          key={option.id}
          type="button"
          className={`theme-swatch ${theme === option.id ? 'active' : ''}`}
          style={{ backgroundColor: option.swatch }}
          title={option.label}
          aria-label={`${option.label} theme`}
          aria-pressed={theme === option.id}
          onClick={() => onThemeChange(option.id)}
        />
      ))}
    </div>
  );

  const terminalButton = (
    <button
      type="button"
      className={`topbar-text-btn ${terminalOpen ? 'active' : ''}`}
      onClick={onToggleTerminal}
      aria-pressed={terminalOpen}
      title="Terminal (Ctrl + `)"
    >
      <span className="material-symbols-outlined" aria-hidden="true">terminal</span>
      <span className="topbar-text-label">Terminal</span>
    </button>
  );

  /* One labelled set of page tabs, shared by every desktop OS. */
  const pageTabs = (
    <nav className={`topbar-nav ${mobileMenuOpen ? 'open' : ''}`} aria-label="Pages">
      {navItems.map((item) => (
        <button
          key={item.id}
          type="button"
          className={activeView === item.id ? 'active' : ''}
          aria-current={activeView === item.id ? 'page' : undefined}
          onClick={() => go(item.id)}
        >
          {item.label}
        </button>
      ))}
    </nav>
  );

  const menuToggle = (
    <button
      type="button"
      className="mobile-menu-toggle topbar-icon-btn"
      onClick={onToggleMobileMenu}
      aria-expanded={mobileMenuOpen}
      aria-label={mobileMenuOpen ? 'Close menu' : 'Open menu'}
    >
      <span className="material-symbols-outlined">{mobileMenuOpen ? 'close' : 'menu'}</span>
    </button>
  );

  if (isMobileOs) {
    return (
      <header className="topbar">
        <div className="topbar-left">
          <button type="button" className="topbar-brand" onClick={() => go('home')}>
            {BRAND}
          </button>
        </div>
        <div className="topbar-right">
          <OsSwitcher mode={mode} onModeChange={onModeChange} />
          {themePicker}
          {terminalButton}
        </div>
      </header>
    );
  }

  return (
    <>
      {mode === 'LINUX' && activitiesOpen && (
        <div className="activities-overlay" onClick={() => setActivitiesOpen(false)}>
          <div className="activities-panel" onClick={(e) => e.stopPropagation()} role="dialog" aria-label="All pages">
            <div className="activities-heading">
              <h2>All pages</h2>
              <button type="button" className="activities-close" onClick={() => setActivitiesOpen(false)} aria-label="Close">
                <span className="material-symbols-outlined">close</span>
              </button>
            </div>
            <div className="activities-grid">
              {navItems.map((item) => (
                <button key={item.id} type="button" className="activities-window-preview" onClick={() => go(item.id)}>
                  <div className="activities-preview-header">
                    <span className="material-symbols-outlined activities-preview-icon">{item.icon}</span>
                    <span className="activities-preview-title">{item.label}</span>
                  </div>
                  <div className="activities-preview-path">{item.path.linux}</div>
                </button>
              ))}
            </div>
          </div>
        </div>
      )}

      <header className="topbar">
        <div className="topbar-left">
          {mode === 'LINUX' ? (
            <button
              type="button"
              className={`topbar-text-btn ${activitiesOpen ? 'active' : ''}`}
              onClick={() => setActivitiesOpen(!activitiesOpen)}
              aria-expanded={activitiesOpen}
            >
              Activities
            </button>
          ) : (
            <button type="button" className="topbar-brand" onClick={() => go('home')}>
              {BRAND}
            </button>
          )}
          {pageTabs}
        </div>

        <div className="topbar-right">
          <OsSwitcher mode={mode} onModeChange={onModeChange} />
          {themePicker}
          {terminalButton}
          <span className="topbar-date">{time}</span>
          {menuToggle}
        </div>
      </header>
    </>
  );
};
