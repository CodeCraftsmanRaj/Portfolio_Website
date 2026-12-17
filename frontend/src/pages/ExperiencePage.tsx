import { OsMode, PageView, experienceList } from '../data/portfolioData';
import { WindowCard } from '../components/WindowCard';

interface ExperiencePageProps {
  mode: OsMode;
  onWindowClose?: (view: PageView) => void;
}

export function ExperiencePage({ mode, onWindowClose }: ExperiencePageProps) {
  return (
    <div className="work-page">
      <WindowCard mode={mode} activeView="experience" onClose={() => onWindowClose?.('experience')}>
        <div className="work-content">
          <header className="work-header">
            <h1>Work &amp; research</h1>
            <a className="btn-outline" href={`${import.meta.env.BASE_URL}Raj_resume.pdf`} download="Raj-Mathuria-Resume.pdf">Download résumé</a>
          </header>
          <ol className="work-roles">
            {experienceList.map((item) => (
              <li key={item.id}>
                <article className="work-card work-role">
                  <header className="work-role-heading">
                    <div>
                      <p className="work-meta">{item.company}</p>
                      <h2>{item.role}</h2>
                    </div>
                    <div className="work-period">
                      <span>{item.period}</span>
                      {item.location && <span>{item.location}</span>}
                    </div>
                  </header>
                  <div className="work-role-body">
                    <div>
                      <h3>{item.headline}</h3>
                      <p>{item.summary}</p>
                      <ul>{item.achievements.map((achievement) => <li key={achievement}>{achievement}</li>)}</ul>
                    </div>
                    <aside>
                      <p className="work-meta">{item.focus}</p>
                      <dl className="work-impact">
                        {item.metrics.map((metric) => (
                          <div key={metric.label}><dt>{metric.label}</dt><dd>{metric.value}</dd></div>
                        ))}
                      </dl>
                      {item.links.length > 0 && (
                        <div className="work-links">
                          {item.links.map((link) => (
                            <a key={link.url} href={link.url} target="_blank" rel="noopener noreferrer">{link.label} ↗</a>
                          ))}
                        </div>
                      )}
                    </aside>
                  </div>
                </article>
              </li>
            ))}
          </ol>
        </div>
      </WindowCard>
    </div>
  );
}
