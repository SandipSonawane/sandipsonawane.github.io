import { useContext } from "react";
import { FiSearch } from "react-icons/fi";
import ProjectSingle from "./ProjectSingle";
import { ProjectsContext } from "../../context/ProjectsContext";
import ProjectsFilter from "./ProjectsFilter";

const ProjectsGrid = ({ location = "blogs" }) => {
  const {
    projects,
    searchProject,
    setSearchProject,
    searchProjectsByTitle,
    selectProject,
    setSelectProject,
    selectProjectsByCategory,
  } = useContext(ProjectsContext);

  let Blogs;
  if (location !== "blogs") {
    projects.sort((a, b) => {
      const dateA = new Date(a.meta.publishDate);
      const dateB = new Date(b.meta.publishDate);
      return dateB - dateA;
    });
    Blogs = projects.slice(0, 4); // Assuming `projects` can be reassigned
  } else {
    Blogs = projects;
  }

  // console.log(Blogs.length);
  return (
    <section className="py-4 sm:py-6 mt-0 sm:mt-6">
      <div className="text-center">
        <p className="font-general-medium text-2xl sm:text-4xl mb-1 text-ternary-dark dark:text-ternary-light">
          {location === "blogs" ? "My Blogs" : "My Recent Blogs"}
        </p>
      </div>

      {/* Show Filter when on blogs page */}
      {location === "blogs" && (
        <div className="mt-6 sm:mt-12">
          <div
            className="
                        flex
                        justify-center
                        border-b border-primary-light
                        dark:border-secondary-dark
                        pb-5
                        sm:pb-10
                        gap-2
                        md:gap-5
						            my-5
                        "
          >
            <div className="flex justify-between gap-2">
              <span
                className="
                                hidden
                                sm:block
                                bg-gray-200
                                dark:bg-ternary-dark
                                p-2.5
                                shadow-sm
                                rounded-xl
                                cursor-pointer
                                
                                "
              >
                <FiSearch className="text-ternary-dark dark:text-ternary-light w-5 h-5"></FiSearch>
              </span>
              <input
                onChange={(e) => {
                  setSearchProject(e.target.value);
                }}
                className="font-general-medium 
                                pl-3
                                pr-1
                                sm:px-4
                                py-2
                                border 
                            border-gray-200
                                dark:border-secondary-dark
                                rounded-lg
                                text-sm
                                sm:text-md
                                bg-secondary-light
                                dark:bg-ternary-dark
                                text-primary-dark
                                dark:text-ternary-light
                                "
                id="name"
                name="name"
                type="search"
                required=""
                placeholder="Search Blogs"
                aria-label="Name"
              />
            </div>

            <ProjectsFilter setSelectProject={setSelectProject} />
          </div>
        </div>
      )}

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 mt-12 sm:gap-10 mx-4">
        {selectProject
          ? selectProjectsByCategory.map((project) => (
              <ProjectSingle
                title={project.meta.title}
                category={project.meta.tags}
                image={project.meta.image}
                id={project.meta.id}
                key={project.meta.id}
              />
            ))
          : searchProject
          ? searchProjectsByTitle.map((project) => (
              <ProjectSingle
                title={project.meta.title}
                category={project.meta.tags}
                image={project.meta.image}
                id={project.meta.id}
                key={project.meta.id}
              />
            ))
          : Blogs.map((project) => (
              <ProjectSingle
                title={project.meta.title}
                category={project.meta.tags}
                image={project.meta.image}
                id={project.meta.id}
                key={project.meta.id}
              />
            ))}
      </div>
    </section>
  );
};

export default ProjectsGrid;
