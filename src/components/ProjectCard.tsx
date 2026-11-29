import { ArrowUpRight, Download, Github, Instagram } from 'lucide-react';
import sandyLogo from '@assets/sandy.webp';
import jeibLogo from '@assets/jeib.png';
import emilieLogo from '@assets/emilie.webp';
import emilieOne from '@assets/emilie-1.webp';
import emilieTwo from '@assets/emilie-2.webp';
import emilieThree from '@assets/emilie-3.webp';
import type { Reveal } from '../site';

const projectImages = {
  sandy: sandyLogo,
  jeib: jeibLogo,
  emilie: emilieLogo,
};

// Real pieces from the studio's Instagram. Only the design project has a gallery;
// the alt text for each comes from the active language's project.gallery array.
const galleries: Record<string, string[]> = {
  emilie: [emilieOne, emilieTwo, emilieThree],
};

function ProjectCard({ project, index, reveal }: { project: any; index: number; reveal: Reveal }) {
  const isJeib = project.id === 'jeib';
  const LinkIcon = isJeib ? Download : project.id === 'emilie' ? Instagram : ArrowUpRight;

  return (
    <article {...reveal(`project-${project.id}`, index * 100, `project ${project.id}`)}>
      <div className="project-index">{project.index}</div>
      <div className="project-main">
        <div><div className="project-tag">{project.tag}</div><h3>{project.title}</h3><p className="project-description">{project.description}</p>{galleries[project.id] && (
            <div className="project-gallery">
              <span className="project-gallery-label">{project.galleryLabel}</span>
              <div className="project-gallery-grid">
                {galleries[project.id].map((src, position) => (
                  <figure key={src}>
                    <img src={src} alt={project.gallery?.[position] ?? `${project.title} design piece`} width={480} height={600} loading="lazy" decoding="async" />
                  </figure>
                ))}
              </div>
            </div>
          )}</div>
        <div className="project-footer">
          <div className="stack">{project.stack.map((item: string) => <span key={item}>{item}</span>)}</div>
          <div className="project-links">
            <a href={project.link} target="_blank" rel="noreferrer" className="project-link"><LinkIcon size={15} />{project.linkLabel}</a>
            {project.sourceLink && (
              <a href={project.sourceLink} target="_blank" rel="noreferrer" className="project-link"><Github size={15} />{project.sourceLinkLabel}</a>
            )}
          </div>
        </div>
      </div>
      <div className={`project-art ${project.id === 'sandy' ? 'bot' : project.id}`} aria-label={`${project.title} visual`}>
        <img src={projectImages[project.id as keyof typeof projectImages]} alt={`${project.title} logo`} width={isJeib ? 512 : 860} height={isJeib ? 512 : 645} loading="lazy" decoding="async" />
        <span className="art-label">{project.artLabel}</span>
      </div>
    </article>
  );
}

export default ProjectCard;
