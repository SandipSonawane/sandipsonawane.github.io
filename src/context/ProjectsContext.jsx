import { useState, createContext } from 'react';
// import { projectsData } from '../data/projects';
import { blogs } from '../data/blogs.js';

// Create projects context
export const ProjectsContext = createContext();

const projectsData = blogs.blogs;
// console.log(projectsData);

// Create the projects context provider
export const ProjectsProvider = (props) => {
	const [projects, setProjects] = useState(projectsData);
	const [searchProject, setSearchProject] = useState('');
	const [selectProject, setSelectProject] = useState('');

	// Search projects by project title
	const searchProjectsByTitle = projects.filter((item) => {
		const result = item.blogHeader[0].title
			.toLowerCase()
			.includes(searchProject.toLowerCase())
			? item
			: searchProject === ''
			? item
			: '';
		return result;
	});

	// Select projects by project category
	// const selectProjectsByCategory = projects.filter((item) => {
	// 	let category =
	// 		item.category.charAt(0).toUpperCase() + item.category.slice(1);
	// 	return category.includes(selectProject);
	// });

	const selectProjectsByCategory = projects.filter((item) => {
		let category =
			item.blogHeader[0].tags.charAt(0).toUpperCase() + item.blogHeader[0].tags.slice(1);
		return category.includes(selectProject);
	});

	return (
		<ProjectsContext.Provider
			value={{
				projects,
				setProjects,
				searchProject,
				setSearchProject,
				searchProjectsByTitle,
				selectProject,
				setSelectProject,
				selectProjectsByCategory,
			}}
		>
			{props.children}
		</ProjectsContext.Provider>
	);
};
