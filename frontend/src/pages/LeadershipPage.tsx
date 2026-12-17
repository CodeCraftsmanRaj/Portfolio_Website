import React from 'react';
import { OsMode, PageView, leadershipRoles, extracurricularCards, achievements, beyondTheCode } from '../data/portfolioData';
import { WindowCard } from '../components/WindowCard';
import { useScrollReveal } from '../hooks/useScrollReveal';

interface LeadershipPageProps {
  mode: OsMode;
  onWindowClose?: (view: PageView) => void;
}

export const LeadershipPage: React.FC<LeadershipPageProps> = ({ mode, onWindowClose }) => {
  const containerRef = useScrollReveal({ staggerDelayMs: 90 });

  return (
    <div ref={containerRef} style={{ maxWidth: '1120px', width: '100%', margin: '0 auto', flex: 1, display: 'flex', flexDirection: 'column' }}>
      <WindowCard mode={mode} activeView="leadership" title="man ldext(1)" onClose={() => onWindowClose?.('leadership')}>
        <div style={{ padding: '36px 40px 48px' }}>
          <div className="man-layout-grid">
            {/* Leadership Column */}
            <section>
              <h2 data-reveal className="man-column-title">Leadership</h2>
              <div className="leadership-timeline-list">
                {leadershipRoles.map((role, idx) => (
                  <article key={idx} data-reveal="left" className="leadership-article hover-lift">
                    <div className="leadership-bullet-square"></div>
                    <h3>{role.role}</h3>
                    <div className="org-meta">{role.organization}</div>
                    <p>{role.description}</p>
                    <ul className="leadership-bullets-list">
                      {role.bullets.map((bullet, bIdx) => (
                        <li key={bIdx}>
                          <span className="crimson-text">&gt;</span>
                          <span>{bullet}</span>
                        </li>
                      ))}
                    </ul>
                    {role.links && role.links.length > 0 && (
                      <div style={{ display: 'flex', flexWrap: 'wrap', gap: '12px', marginTop: '10px', fontFamily: 'var(--font-mono)', fontSize: '12px' }}>
                        {role.links.map((l) => (
                          <a
                            key={l.url}
                            href={l.url}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="crimson-text"
                            style={{ textDecoration: 'underline', display: 'inline-flex', alignItems: 'center', gap: '4px' }}
                          >
                            <span>{l.label}</span>
                            <span className="material-symbols-outlined" style={{ fontSize: 14 }}>arrow_outward</span>
                          </a>
                        ))}
                      </div>
                    )}
                  </article>
                ))}
              </div>
            </section>

            {/* Extracurriculars Column */}
            <section>
              <h2 data-reveal className="man-column-title">Extracurriculars</h2>
              <div className="extracurricular-cards-list">
                {extracurricularCards.map((extra, idx) => (
                  <div key={idx} data-reveal="right" className="extra-card group hover-lift">
                    <div className="extra-card-header">
                      <h3>{extra.title}</h3>
                      <span className="material-symbols-outlined muted-text" style={{ fontSize: 20 }}>
                        {extra.icon}
                      </span>
                    </div>
                    <p>{extra.description}</p>
                    {extra.highlight && (
                      <div className="extra-card-highlight">
                        {extra.highlight}
                      </div>
                    )}
                  </div>
                ))}
              </div>
            </section>
          </div>

          <section className="leadership-lower-grid">
            <div className="achievement-list">
              <h2 data-reveal className="man-column-title">Achievements</h2>
              {achievements.map((achievement) => (
                <div key={achievement} data-reveal className="achievement-item">
                  <span className="crimson-text">&gt;</span>
                  <span>{achievement}</span>
                </div>
              ))}
            </div>
            <div>
              <h2 data-reveal className="man-column-title">Beyond the Code</h2>
              <div className="sports-grid">
                {beyondTheCode.map((activity) => (
                  <article key={activity.title} data-reveal className="extra-card hover-lift">
                    <span className="material-symbols-outlined crimson-text">{activity.icon}</span>
                    <h3>{activity.title}</h3>
                    <p>{activity.description}</p>
                  </article>
                ))}
              </div>
            </div>
          </section>
        </div>
      </WindowCard>
    </div>
  );
};
