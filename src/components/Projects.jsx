import { useState } from "react";
import ProjectCard from "../ui/ProjectCard.jsx";
import ProjectModal from "../ui/ProjectModal.jsx";
import { projectsData } from "../data/projects.js";

function Projects() {
  const [selectedProject, setSelectedProject] = useState(null);

  return (
    <>
      <div className="projects-container">
        {projectsData.map((project, index) => (
          <ProjectCard
            key={index}
            link={project.link}
            name={project.name}
            description={project.description}
            img={project.img}
            alt={project.alt}
            stack={project.stack}
            linkFront={project.linkFront}
            linkDeploy={project.linkDeploy}
            images={project.images}
            onOpen={() => setSelectedProject(project)}
          />
        ))}
      </div>
      {selectedProject && (
        <ProjectModal
          project={selectedProject}
          onClose={() => setSelectedProject(null)}
        />
      )}
    </>
  );
}

export default Projects;
