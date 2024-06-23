// src/context/BlogContext.js
import React, { createContext, useContext, useState } from 'react';
import {blogs} from '../data/blogs.js';

// Create a Context
const BlogContext = createContext();

// Provider Component
export const BlogProvider = ({ blog_data }) => {
    const [blog, setBlogs] = useState(blog_data); // Initialize your blogs state

    return (
        <BlogContext.Provider value={{ blog, setBlogs }}>
            {blog_data}
        </BlogContext.Provider>
    );
};

// Custom hook to use the BlogContext
export default BlogContext;