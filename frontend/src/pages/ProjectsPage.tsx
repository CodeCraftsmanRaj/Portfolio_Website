import { useState } from 'react';
import { OsMode, PageView, projectsList } from '../data/portfolioData';
import { WindowCard } from '../components/WindowCard';

interface ProjectsPageProps {
  mode: OsMode;
  onWindowClose?: (view: PageView) => void;
}

export function ProjectsPage({ mode, onWindowClose }: ProjectsPageProps) {
  const [query, setQuery] = useState('');
  const [video, setVideo] = useState<{ label: string; url: string }>();
  const term = query.trim().toLowerCase();
  const projects = projectsList.filter((project) =>
    [project.title, project.event, project.description, ...project.tags].some((text) => text?.toLowerCase().includes(term)),
  );

  return (
    <div className="work-page">
      <WindowCard mode={mode} activeView="projects" onClose={() => onWindowClose?.('projects')}>
        <div className="work-content">
          <header className="work-header">
            <h1>Projects</h1>
            <label className="work-search">
              <span>Filter projects</span>
              <input type="search" value={query} onChange={(event) => setQuery(event.target.value)} />
            </label>
          </header>

          {projects.length === 0 && <p role="status">No projects match “{query}”.</p>}
          <div className="work-projects">
            {projects.map((project) => (
              <article className="work-card" key={project.id}>
                {project.preview && (
                  <figure className="work-preview">
                    <img src={import.meta.env.BASE_URL + project.preview.image} alt={project.preview.alt} loading="lazy" />
                    <figcaption>{project.preview.caption}</figcaption>
                  </figure>
                )}
                <div className="work-card-content">
                  {project.event && <p className="work-meta">{project.event}</p>}
                  <h2>{project.title}</h2>
                  <p>{project.description}</p>
                  <ul className="work-tags" aria-label="Technologies">
                    {project.tags.map((tag) => <li key={tag}>{tag}</li>)}
                  </ul>
                  {project.workflow?.length && (
                    <details className="work-workflow">
                      <summary>Architecture</summary>
                      <ol>
                        {project.workflow.map((layer) => (
                          <li key={layer.label}><strong>{layer.label}</strong><span>{layer.components.join(' · ')}</span></li>
                        ))}
                      </ol>
                    </details>
                  )}
                  {!!project.links?.length && (
                    <div className="work-links">
                      {project.links.map((link) => link.kind === 'video'
                        ? <button key={link.url} type="button" onClick={() => setVideo(link)}>{link.label} <span aria-hidden="true">▶</span></button>
                        : <a key={link.url} className={link.url === project.live ? 'work-live' : undefined} href={link.url} target="_blank" rel="noopener noreferrer">
                            {link.label} <span aria-hidden="true">↗</span>
                          </a>)}
                    </div>
                  )}
                  {video && project.links?.some((link) => link.url === video.url) && (
                    <div className="work-video">
                      <video controls autoPlay playsInline src={video.url} aria-label={video.label} />
                      <div className="work-links">
                        <button type="button" onClick={() => setVideo(undefined)}>Close demo</button>
                        <a href={video.url} target="_blank" rel="noopener noreferrer">Open video ↗</a>
                      </div>
                    </div>
                  )}
                </div>
              </article>
            ))}
          </div>
        </div>
      </WindowCard>
    </div>
  );
}
