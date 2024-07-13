import React from 'react';
import ProjectsGrid from '../components/projects/ProjectsGrid';
import { ProjectsProvider } from '../context/ProjectsContext';
import { Link } from 'react-router-dom';
import { BlogsProvider } from '../context/BlogsContext';

const HomePage = () => {
    return (
        <>

            <ProjectsProvider>
                <div className="container mx-auto">
                    <ProjectsGrid />
                </div>
            </ProjectsProvider>

            <div className="mt-8 sm:mt-10 flex justify-center">
				<Link
					to="/projects"
					className="font-general-medium flex items-center px-6 py-3 rounded-lg shadow-lg hover:shadow-xl bg-indigo-500 hover:bg-indigo-600 focus:ring-1 focus:ring-indigo-900 text-white text-lg sm:text-xl duration-300 mb-6 sm:mb-16"
					aria-label="More Projects"
				>
					More Blogs
				</Link>
			</div>

            {/* <BlogsProvider>
                <div className="container mx-auto">
                    <ProjectsGrid />
                </div>
            </BlogsProvider> */}

        </>
    )
};

export default HomePage;