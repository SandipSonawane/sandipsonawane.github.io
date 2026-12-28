import React, { useRef } from "react";
import { useParams } from "react-router-dom";
import blogs from "../blogs";
import { MDXProvider } from "@mdx-js/react";
import BlogsHeader from "../components/blogs_components/BlogsHeader";
import RelatedBlogs from "../components/blogs_components/RelatedBlogs";
import BlogsContent from "../components/blogs_components/BlogsContent";
import mdxComponents from "../components/blogs_components/customContent/mdxComponents";

const Blog = () => {
  const { id } = useParams();
  const blog = blogs.find((b) => String(b.id) === id);
  const contentRef = useRef(null);

  if (!blog) return <p>Blog not found</p>;

  return (
    <div className="container mx-auto mt-5 sm:mt-10">
      <BlogsHeader header={blog.meta} />

      <div className="block sm:flex gap-0 sm:gap-10 mt-12 md:ml-10">
        <BlogsContent contentRef={contentRef} />
        <div
          className="w-full sm:w-2/3 text-left mt-10 sm:mt-0 md:mx-10 px-4 mdx-content"
          ref={contentRef}
        >
          <MDXProvider components={mdxComponents}>
            <blog.Component />
          </MDXProvider>
        </div>
      </div>
      {blog.meta.RelatedBlogs && (
        <RelatedBlogs relatedBlogs={blog.meta.RelatedBlogs} />
      )}
    </div>
  );
};

export default Blog;
