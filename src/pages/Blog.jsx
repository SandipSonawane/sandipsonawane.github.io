import React from 'react';
import { useParams } from 'react-router-dom';
import { FiClock, FiTag } from 'react-icons/fi';


import ProjectGallery from '../components/projects/ProjectGallery';
import ProjectHeader from '../components/projects/ProjectHeader';
import ProjectInfo from '../components/projects/ProjectInfo';
import ProjectRelatedProjects from '../components/projects/ProjectRelatedProjects';
import { SingleProjectProvider } from '../context/SingleProjectContext';
import { motion } from 'framer-motion';

import {blogs} from '../data/blogs.js';
import { Prism as SyntaxHighlighter } from 'react-syntax-highlighter';

const Blog = () => {
    const { id } = useParams();
    const blog = blogs.blogs.find((blog) => blog.id === id);


    return (
        <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1, delay: 1 }}
            transition={{
                ease: 'easeInOut',
                duration: 0.6,
                delay: 0.15,
            }}
            className="container mx-auto mt-5 sm:mt-10"
        >


            {/* Project Header */}
            <div>
                <p className="font-general-medium text-left text-3xl sm:text-4xl font-bold text-primary-dark dark:text-primary-light mt-14 sm:mt-20 mb-7">
                    {blog.blogHeader[0].title}
                </p>
                <div className="flex">
                    <div className="flex items-center mr-10">
                        <FiClock className="text-lg text-ternary-dark dark:text-ternary-light" />
                        <span className="font-general-regular ml-2 leading-none text-primary-dark dark:text-primary-light">
                            {blog.blogHeader[0].publishDate}
                        </span>
                    </div>
                    <div className="flex items-center">
                        <FiTag className="text-lg text-ternary-dark dark:text-ternary-light" />
                        <span className="font-general-regular ml-2 leading-none text-primary-dark dark:text-primary-light">
                            {blog.blogHeader[0].tags}
                        </span>
                    </div>
                </div>
            </div>

            {/* Project Info */}
            <div className="block sm:flex gap-0 sm:gap-10 mt-12">
                <div className="w-full sm:w-1/5 text-left">


                    {/* show content using detail.headings */}
                    <div className='mb-7 hidden sm:block'>
                        <p className="font-general-regular text-2xl font-semibold text-ternary-dark dark:text-ternary-light mb-2">
                            Content
                        </p>

                        {blog.details.map((detail) => {
                            return (
                                <div key={detail.id}>
                                    {detail.heading && <hr />}
                                    <h3 className="font-general-regular text-sm text-ternary-dark dark:text-ternary-light m-2">
                                        {detail.heading}
                                    </h3>
                                </div>

                            );
                        })}
                    </div>
                </div>

                {/*  Single blog right section */}
                <div className="w-full sm:w-2/3 text-left mt-10 sm:mt-0">

                    {blog.details.map((details) => {
                        return (
                            <div key={details.id}>
                                <h3 className="text-evr-500 font-general-regular text-primary-dark dark:text-primary-light text-xl font-bold mb-4">
                                    {details.heading}
                                </h3>

                                {details.image && (
                                    <img
                                        src={details.image}
                                        alt={details.heading}
                                        className="w-full block mx-auto rounded-md mb-5 shadow-lg"
                                    />
                                )}

                                {details.quote && (
                                    <blockquote className="mb-4 p-4 italic border-l-4 bg-evr-100 text-evr-500 border-evr-400 quote">
                                        <p className="mb-2">{details.quote}</p>
                                    </blockquote>
                                )}

                                {details.code && (
                                    <SyntaxHighlighter language={details.code.language}>
                                        {details.code.code}
                                    </SyntaxHighlighter>
                                )}

                                <p className="text-evr-500 font-general-regular mb-7 text-lg text-ternary-dark dark:text-ternary-light">
                                    {details.details}
                                </p>
                            </div>
                        );
                    })}
                </div>
            </div>

        </motion.div>
    );
};

export default Blog;
