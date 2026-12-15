import { projectDestination, projectRepositoryUrl } from '../../radman-data';

export default function ProjectActions({ project }) {
  const destination = projectDestination(project) || project.url;
  const repository = projectRepositoryUrl(project);
  return <div className="project-actions">
    {destination && <a aria-label={`Open ${project.name || project.title} ↗`} href={destination} target="_blank" rel="noopener noreferrer">{project.live ? 'Visit website' : project.repo ? 'View repository' : 'Open link'} ↗</a>}
    {repository && repository !== destination && <a href={repository} target="_blank" rel="noopener noreferrer">Source code ↗</a>}
    {project.apk && <a href={project.apk} target="_blank" rel="noopener noreferrer">Download APK ↓</a>}
    {!destination && <span>Public link not available</span>}
  </div>;
}
