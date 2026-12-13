import { useContext } from "react";
import { FiSearch } from "react-icons/fi";
import ProjectSingle from "./ProjectSingle";
import { ProjectsContext } from "../../context/ProjectsContext";
import ProjectsFilter from "./ProjectsFilter";

const byNewest = (a, b) =>
  new Date(b.meta.publishDate) - new Date(a.meta.publishDate);

const ProjectsGrid = () => {
  const {
    searchProject,
    setSearchProject,
    searchProjectsByTitle,
    selectProject,
    setSelectProject,
    selectProjectsByCategory,
  } = useContext(ProjectsContext);

  // searchProjectsByTitle already returns everything when the search is empty.
  const visibleBlogs = (
    selectProject ? selectProjectsByCategory : searchProjectsByTitle
  )
    .slice()
    .sort(byNewest);

  return (
    <section className="py-6 sm:py-10 px-6">
      <div className="text-center">
        <h1 className="font-mulish text-3xl sm:text-4xl font-bold text-base-content">
          My Blogs
        </h1>
        <p className="mt-2 text-sm text-base-content/60">
          {visibleBlogs.length} article{visibleBlogs.length === 1 ? "" : "s"} on
          machine learning, statistics, and leadership
        </p>
      </div>

      <div className="mt-8 flex flex-wrap justify-center items-center gap-3 border-b border-base-300 pb-8">
        <label className="relative">
          <FiSearch className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-base-content/40" />
          <input
            onChange={(e) => setSearchProject(e.target.value)}
            value={searchProject}
            className="w-56 sm:w-72 rounded-full border border-base-300 bg-base-100 py-2.5 pl-10 pr-4 text-sm text-base-content placeholder:text-base-content/40 focus:border-primary focus:outline-none transition-colors"
            id="name"
            name="name"
            type="search"
            placeholder="Search blogs…"
            aria-label="Search blogs"
          />
        </label>
        <ProjectsFilter setSelectProject={setSelectProject} />
      </div>

      <div className="mx-auto mt-10 grid max-w-6xl grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {visibleBlogs.map((project, i) => (
          <ProjectSingle
            title={project.meta.title}
            subtitle={project.meta.subtitle}
            category={project.meta.tags}
            publishDate={project.meta.publishDate}
            id={project.meta.id}
            index={i}
            key={project.meta.id}
          />
        ))}
      </div>

      {visibleBlogs.length === 0 && (
        <p className="mt-10 text-center text-base-content/60">
          No blogs match your search.
        </p>
      )}
    </section>
  );
};

export default ProjectsGrid;
