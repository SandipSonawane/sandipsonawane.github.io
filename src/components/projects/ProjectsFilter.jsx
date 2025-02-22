// import {blogs} from '../../data/blogs.js';
import blogs from "../../blogs";
//

// const selectOptions = [
// 	'UI / Frontend',
// 	'Mobile / Frontend',
// 	'Machine Learning / AI',
// ];

// const blogsData = blogs.blogs;
const blogsData = blogs;
const selectOptions = [...new Set(blogsData.flatMap((blog) => blog.meta.tags))];

const ProjectsFilter = ({ setSelectProject }) => {
  return (
    <select
      onChange={(e) => {
        setSelectProject(e.target.value);
      }}
      className="mr-1 font-general-medium 
                px-2
                sm:px-4
                py-2
                border
                dark:border-secondary-dark
                rounded-lg
                text-sm
                sm:text-md
                dark:font-medium
                bg-secondary-light
                dark:bg-ternary-dark
                text-primary-dark
                dark:text-ternary-light 
            "
    >
      <option value={setSelectProject} className="text-sm sm:text-md">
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
