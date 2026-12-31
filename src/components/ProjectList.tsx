import { ArrowUpRight } from 'lucide-react';
import allProjects from '@/src/data/projects.json';

export default function ProjectList({ projects }: { projects: typeof allProjects }) {
  return (
    <ul className="border-b border-overlay/10">
      {projects.map((project) => (
        <li key={project.name} className="border-t border-overlay/10">
          <a
            href={project.url}
            target="_blank"
            rel="noopener noreferrer"
            className="group grid grid-cols-[1fr_auto] md:grid-cols-[1fr_2fr_auto] gap-x-8 gap-y-2 items-center py-6"
          >
            <span className="text-xl font-bold group-hover:text-accent transition-colors">{project.name}</span>
            <span className="text-neutral-400 leading-relaxed row-start-2 col-span-2 md:row-start-1 md:col-span-1 md:col-start-2">
              {project.description}
            </span>
            <ArrowUpRight className="w-5 h-5 text-primary row-start-1 col-start-2 md:col-start-3" />
          </a>
        </li>
      ))}
    </ul>
  );
}
