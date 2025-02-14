import { useParams } from 'react-router-dom';
import { FiClock, FiTag } from 'react-icons/fi';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';

import { blogs } from '../data/blogs.js';
import React, { useState, useEffect, useRef } from 'react';
import BlogsHeader from '../components/blogs/BlogsHeader';
import BlogsContent from '../components/blogs/BlogsContent';
import RelatedBlogs from '../components/blogs/RelatedBlogs';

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


            <BlogsHeader header={blog.blogHeader} />
            <BlogsContent blog={blog} />
            <RelatedBlogs relatedBlogs={blog.RelatedBlogs} />
            
        </motion.div>
    );
};

export default Blog;
