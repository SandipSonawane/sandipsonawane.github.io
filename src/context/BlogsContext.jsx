import { useState, createContext } from 'react';
import { blogs } from '../data/blogs.js'; // Use blogs instead of projectsData

// since blogs.blogs is an array of objects, extract the array of objects
const blogsData = blogs.blogs;
console.log(blogsData);

// Create blogs context
export const BlogsContext = createContext();

// Create the blogs context provider
export const BlogsProvider = (props) => {
    const [blogsData, setBlogsData] = useState(blogs); // Use blogs data
    const [searchBlog, setSearchBlog] = useState('');
    const [selectBlog, setSelectBlog] = useState('');

    // Search blogs by blog title
    const searchBlogsByTitle = blogsData.filter((item) => {
        const result = item.blogHeader[0].title // Adjusted to access title within blogHeader
            .toLowerCase()
            .includes(searchBlog.toLowerCase())
            ? item
            : searchBlog === ''
            ? item
            : '';
        return result;
    });

    // Select blogs by blog category
    const selectBlogsByCategory = blogsData.filter((item) => {
        let category = item.category.charAt(0).toUpperCase() + item.category.slice(1);
        return category.includes(selectBlog);
    });

    return (
        <BlogsContext.Provider
            value={{
                blogsData,
                setBlogsData,
                searchBlog,
                setSearchBlog,
                searchBlogsByTitle,
                selectBlog,
                setSelectBlog,
                selectBlogsByCategory,
            }}
        >
            {props.children}
        </BlogsContext.Provider>
    );
};