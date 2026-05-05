import React from 'react';
import ProjectsGrid from '../components/projects/ProjectsGrid';
import { ProjectsProvider } from '../context/ProjectsContext';
import { Link } from 'react-router-dom';
import { BlogsProvider } from '../context/BlogsContext';

const HomePage = () => {
    return (
        <>
            {/* Hero Section */}
            <section className="flex flex-col items-center justify-center py-24 text-center px-4 mb-12 sm:mb-20">
                <div className="w-full max-w-4xl space-y-6">
                    <h1 className="text-5xl sm:text-6xl md:text-7xl font-extrabold text-gray-900 tracking-tight leading-tight">
                        Hi, I'm <span className="text-indigo-600">Sandip</span>
                    </h1>
                    <p className="text-lg sm:text-xl md:text-2xl text-gray-600 max-w-3xl mx-auto font-light">
                        A software engineer and tech enthusiast. I write about machine learning, web development, and my journey through code.
                    </p>
                    <div className="flex flex-wrap justify-center gap-4 pt-6">
                        <Link to="/about" className="px-8 py-3 bg-indigo-600 text-white text-lg font-medium rounded-full shadow hover:bg-indigo-700 transition duration-300">
                            More About Me
                        </Link>
                        <Link to="/blogs" className="px-8 py-3 bg-white text-gray-800 text-lg font-medium rounded-full shadow border-2 border-gray-200 hover:border-gray-300 hover:bg-gray-50 transition duration-300">
                            Read My Blogs
                        </Link>
                    </div>
                </div>
            </section>

            <div className="container mx-auto px-4">
                <h2 className="text-3xl font-bold text-gray-800 mb-8 pb-2 border-b-2 border-gray-100 flex items-center">
                    <span className="bg-indigo-600 w-2 h-8 mr-3 rounded-full"></span>
                    Recent Posts
                </h2>
            </div>

            <ProjectsProvider>
                <div className="container mx-auto px-4">
                    <ProjectsGrid location={'homePage'}/>
                </div>
            </ProjectsProvider>

            <div className="mt-12 sm:mt-16 flex justify-center">
				<Link
					to="/blogs"
					className="font-general-medium flex items-center px-8 py-4 rounded-full shadow-lg hover:shadow-xl bg-gray-900 text-white hover:bg-black focus:ring-2 focus:ring-gray-400 text-lg transition duration-300 mb-10 sm:mb-20"
					aria-label="View All Posts"
				>
					View All Posts
				</Link>
			</div>

        </>
    )
};

export default HomePage;