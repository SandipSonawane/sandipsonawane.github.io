import { useContext } from "react";
import SingleProjectContext from "../../context/SingleProjectContext";
import ProjectSingle from "./ProjectSingle";

const ProjectRelatedProjects = () => {
  const { singleProjectData } = useContext(SingleProjectContext);

  return (
    <div className="mt-10 mb-10 md:mb-24 pt-10 sm:pt-14 sm:mt-20 border-t-2 border-primary-light dark:border-secondary-dark">
      <p className="font-general-regular text-primary-dark dark:text-primary-light text-3xl font-bold mb-10 sm:mb-14 text-left">
        {singleProjectData.RelatedProject.title}
      </p>

      <div className="grid grid-cols-1 sm:grid-cols-4 gap-10">
        {singleProjectData.RelatedProject.Projects.map((project) => {
          return (
            // <img
            // 	src={project.img}
            // 	className="rounded-xl cursor-pointer"
            // 	alt={project.title}
            // 	key={project.id}
            // />
            <ProjectSingle
              title={project.meta.title}
              category={project.meta.tags}
              image={project.meta.image}
              id={project.meta.id}
              alt={project.meta.title}
              key={project.meta.id}
            />
          );
        })}
      </div>
    </div>
  );
};

export default ProjectRelatedProjects;
