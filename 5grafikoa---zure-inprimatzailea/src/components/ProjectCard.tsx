import type { ReactNode } from "react";
import { localImage } from "../assets";
import projectsJson from "../data/projects.json";

export type Project = (typeof projectsJson)[number];

export const projects: Project[] = projectsJson;

export const DISCIPLINES: Record<string, string> = {
  print: "Impression & Édition",
  identite: "Identité visuelle",
  packaging: "Packaging",
  web: "Web éco-conçu",
};

export function ProjectCard({ project, children }: { project: Project; children?: ReactNode }) {
  return (
    <article className="card flex flex-col overflow-hidden">
      <img src={localImage(project.imageUrl)} alt={project.title} className="aspect-[4/3] w-full object-cover" loading="lazy" />
      <div className="flex flex-1 flex-col p-5 text-center">
        <p className="text-[13px] font-medium text-brand-olive">
          {DISCIPLINES[project.discipline]} · {project.year}
        </p>
        <h3 className="mt-1 text-[21px] font-medium">{project.title}</h3>
        <p className="mt-1 text-[13px] italic text-title/80">{project.clientType}</p>
        <p className="mt-3 text-left text-[15px]">{project.summary}</p>
        {children && <div className="mt-auto pt-4">{children}</div>}
      </div>
    </article>
  );
}
