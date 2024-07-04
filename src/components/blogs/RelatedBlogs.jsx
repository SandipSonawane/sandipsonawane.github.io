import React from 'react'
import { Link } from 'react-router-dom';


const RelatedBlogs = ({ relatedBlogs }) => {
  return (
    <>
      <div className="mt-10 mb-10 md:mb-24 pt-10 sm:pt-14 sm:mt-20 border-t-2 border-primary-light dark:border-secondary-dark">
        <p className="font-general-regular text-primary-dark dark:text-primary-light text-3xl font-bold mb-10 sm:mb-14 text-left">
          {relatedBlogs.title}
        </p>

        <div className="grid grid-cols-1 sm:grid-cols-4 gap-10">
          {relatedBlogs.Blogs.map((blg) => {
            return (

              <Link to={`/blogs/${blg.id}`} aria-label="Single Project">
                <div className="rounded-xl shadow-lg hover:shadow-xl cursor-pointer mb-10 sm:mb-0 bg-secondary-light dark:bg-ternary-dark">
                  <div>
                    <img
                      src={blg.img}
                      className="rounded-t-xl border-none h-40 md:h-52 w-full object-cover"
                      alt="Single Project"
                    />
                  </div>
                  <div className="text-center px-4 py-6">
                    <p className="font-general-medium text-lg md:text-xl text-ternary-dark dark:text-ternary-light mb-2">
                      {blg.title}
                    </p>
                    {/* <span className="text-lg text-ternary-dark dark:text-ternary-light">
                                            {blg.category}
                                        </span> */}
                  </div>
                </div>
              </Link>
            );
          })}
        </div>
      </div>
    </>
  )
}

export default RelatedBlogs