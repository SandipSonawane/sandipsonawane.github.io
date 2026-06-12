import blogs from "../../blogs";

const blogsData = blogs;
const selectOptions = [...new Set(blogsData.flatMap((blog) => blog.meta.tags))];

const ProjectsFilter = ({ setSelectProject }) => {
  return (
    <select
      onChange={(e) => {
        setSelectProject(e.target.value);
      }}
      className="rounded-full border border-base-300 bg-base-100 px-4 py-2.5 text-sm text-base-content focus:border-primary focus:outline-none transition-colors cursor-pointer"
      aria-label="Filter blogs by category"
    >
      <option value="" className="text-sm sm:text-md">
        All Blogs
      </option>

      {selectOptions.map((option) => (
        <option className="text-normal sm:text-md" key={option}>
          {option}
        </option>
      ))}
    </select>
  );
};

export default ProjectsFilter;
